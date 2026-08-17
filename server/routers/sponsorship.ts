import { sql } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getDb } from "../db";
import { notifyOwner } from "../_core/notification";
import { storagePut } from "../storage";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
  }
  return next({ ctx });
});

const inventoryTypeSchema = z.enum([
  "sitewide", "landing_page", "hub", "condition", "guide", "crisis_resource",
  "directory", "directory_category", "geographic", "resource", "tool",
]);
const placementTypeSchema = z.enum([
  "presented_by", "supporting_partner", "end_of_guide", "sidebar",
  "featured_resource", "category_sponsor", "hub_sponsor", "site_sponsor",
]);

const inventoryInput = z.object({
  slug: z.string().min(3).max(256).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only"),
  label: z.string().min(3).max(256),
  description: z.string().max(3000).optional(),
  tier: z.enum(["A", "B", "C"]).default("C"),
  inventoryType: inventoryTypeSchema,
  placementType: placementTypeSchema,
  targetPath: z.string().startsWith("/").max(512),
  pageType: z.string().min(2).max(128),
  sectionKey: z.string().max(128).optional(),
  conditionKey: z.string().max(128).optional(),
  categoryKey: z.string().max(128).optional(),
  country: z.string().max(128).optional(),
  subdivision: z.string().max(128).optional(),
  city: z.string().max(128).optional(),
  sensitive: z.boolean().default(false),
  enabled: z.boolean().default(true),
  maxSponsors: z.number().int().min(1).max(3).default(1),
  durationDays: z.number().int().min(7).max(366).default(30),
  priceCents: z.number().int().min(50).max(10_000_000),
  currency: z.string().length(3).default("usd"),
  configuration: z.string().max(5000).optional(),
});

const profileInput = z.object({
  organizationName: z.string().min(2).max(256),
  contactName: z.string().min(2).max(256),
  contactEmail: z.string().email().max(320),
  phone: z.string().max(64).optional(),
  websiteUrl: z.string().url().max(1024).optional().or(z.literal("")),
  country: z.string().min(2).max(128),
  description: z.string().max(3000).optional(),
  logoUrl: z.string().url().max(1024).optional().or(z.literal("")),
  logoStorageKey: z.string().max(512).optional(),
  acceptedTerms: z.literal(true),
});

function asRows(result: unknown): Record<string, unknown>[] {
  return (result as [Record<string, unknown>[], unknown])[0] ?? [];
}

function inventoryRow(row: Record<string, unknown>) {
  return {
    id: Number(row.id), slug: String(row.slug), label: String(row.label), description: row.description ? String(row.description) : "",
    tier: String(row.tier) as "A" | "B" | "C",
    inventoryType: String(row.inventory_type) as z.infer<typeof inventoryTypeSchema>,
    placementType: String(row.placement_type) as z.infer<typeof placementTypeSchema>,
    targetPath: String(row.target_path), pageType: String(row.page_type), sectionKey: row.section_key ? String(row.section_key) : null,
    conditionKey: row.condition_key ? String(row.condition_key) : null, categoryKey: row.category_key ? String(row.category_key) : null,
    country: row.country ? String(row.country) : null, subdivision: row.subdivision ? String(row.subdivision) : null,
    city: row.city ? String(row.city) : null, sensitive: Boolean(row.sensitive), enabled: Boolean(row.enabled),
    maxSponsors: Number(row.max_sponsors), durationDays: Number(row.duration_days), priceCents: Number(row.price_cents),
    currency: String(row.currency), activePlacements: Number(row.active_placements ?? 0),
  };
}

async function requireProfile(userId: number) {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
  const rows = asRows(await db.execute(sql`SELECT * FROM sponsor_profiles WHERE user_id = ${userId} ORDER BY updated_at DESC LIMIT 1`));
  if (!rows[0]) throw new TRPCError({ code: "BAD_REQUEST", message: "Create a sponsor profile before starting a campaign." });
  return { db, profile: rows[0] };
}

export const sponsorshipRouter = router({
  listInventory: publicProcedure.input(z.object({
    query: z.string().max(120).optional(), inventoryType: inventoryTypeSchema.optional(), tier: z.enum(["A", "B", "C"]).optional(),
    country: z.string().max(128).optional(), includeSensitive: z.boolean().default(false),
  }).optional()).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return [];
    const rows = asRows(await db.execute(sql`
      SELECT i.*, COUNT(p.id) AS active_placements
      FROM sponsorship_inventory i
      LEFT JOIN sponsorship_placements p ON p.inventory_id = i.id AND p.status IN ('approved','active')
      WHERE i.enabled = true
      GROUP BY i.id
      ORDER BY FIELD(i.tier, 'A', 'B', 'C'), i.price_cents DESC, i.label ASC
    `));
    const q = input?.query?.trim().toLowerCase();
    return rows.map(inventoryRow).filter(item => {
      if (!input?.includeSensitive && item.sensitive) return false;
      if (input?.inventoryType && item.inventoryType !== input.inventoryType) return false;
      if (input?.tier && item.tier !== input.tier) return false;
      if (input?.country && item.country !== input.country) return false;
      return !q || [item.label, item.description, item.targetPath, item.country, item.categoryKey, item.conditionKey].filter(Boolean).join(" ").toLowerCase().includes(q);
    });
  }),

  publicPlacements: publicProcedure.input(z.object({ targetPath: z.string().startsWith("/").max(512), placementType: placementTypeSchema.optional() })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return [];
    const rows = asRows(await db.execute(sql`
      SELECT p.id, p.headline, p.short_description, p.cta_label, p.destination_url, p.creative_url,
             i.placement_type, i.sensitive, sp.organization_name, sp.logo_url
      FROM sponsorship_placements p
      JOIN sponsorship_campaigns c ON c.id = p.campaign_id AND c.status IN ('approved','active')
      JOIN sponsor_profiles sp ON sp.id = c.sponsor_profile_id AND sp.status = 'approved'
      JOIN sponsorship_inventory i ON i.id = p.inventory_id AND i.enabled = true
      WHERE i.target_path = ${input.targetPath}
        AND p.status IN ('approved','active')
        AND (p.start_at IS NULL OR p.start_at <= NOW())
        AND (p.end_at IS NULL OR p.end_at >= NOW())
    `));
    return rows.filter(row => !input.placementType || row.placement_type === input.placementType);
  }),

  recordMetric: publicProcedure.input(z.object({ placementId: z.number().int().positive(), action: z.enum(["impression", "click"]) })).mutation(async ({ input }) => {
    const db = await getDb();
    if (!db) return { success: false };
    // Aggregated daily counters intentionally avoid visitor, device, and IP fields.
    if (input.action === "impression") {
      await db.execute(sql`INSERT INTO sponsorship_metrics_daily (placement_id, metric_date, impressions, clicks) VALUES (${input.placementId}, CURDATE(), 1, 0) ON DUPLICATE KEY UPDATE impressions = impressions + 1`);
    } else {
      await db.execute(sql`INSERT INTO sponsorship_metrics_daily (placement_id, metric_date, impressions, clicks) VALUES (${input.placementId}, CURDATE(), 0, 1) ON DUPLICATE KEY UPDATE clicks = clicks + 1`);
    }
    return { success: true };
  }),

  myWorkspace: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return { profile: null, campaigns: [] };
    const profile = asRows(await db.execute(sql`SELECT * FROM sponsor_profiles WHERE user_id = ${ctx.user.id} ORDER BY updated_at DESC LIMIT 1`))[0] ?? null;
    const campaigns = asRows(await db.execute(sql`
      SELECT c.*, COUNT(p.id) AS placement_count,
             SUM(CASE WHEN p.status IN ('approved','active') THEN 1 ELSE 0 END) AS active_placements
      FROM sponsorship_campaigns c
      LEFT JOIN sponsorship_placements p ON p.campaign_id = c.id
      WHERE c.user_id = ${ctx.user.id}
      GROUP BY c.id ORDER BY c.updated_at DESC
    `));
    return { profile, campaigns };
  }),

  uploadCreative: protectedProcedure.input(z.object({
    fileName: z.string().min(1).max(160),
    contentType: z.enum(["image/png", "image/jpeg", "image/webp"]),
    dataBase64: z.string().min(16).max(3_000_000),
  })).mutation(async ({ input, ctx }) => {
    const buffer = Buffer.from(input.dataBase64, "base64");
    if (!buffer.length || buffer.length > 2_000_000) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Sponsor images must be a JPG, PNG, or WebP file under 2MB." });
    }
    const safeName = input.fileName.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "creative";
    const { key, url } = await storagePut(`sponsorship/${ctx.user.id}/${Date.now()}-${safeName}`, buffer, input.contentType);
    return { key, url };
  }),

  saveProfile: protectedProcedure.input(profileInput).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const existing = asRows(await db.execute(sql`SELECT id FROM sponsor_profiles WHERE user_id = ${ctx.user.id} LIMIT 1`))[0];
    if (existing) {
      await db.execute(sql`UPDATE sponsor_profiles SET organization_name=${input.organizationName}, contact_name=${input.contactName}, contact_email=${input.contactEmail}, phone=${input.phone || null}, website_url=${input.websiteUrl || null}, country=${input.country}, description=${input.description || null}, logo_url=${input.logoUrl || null}, logo_storage_key=${input.logoStorageKey || null}, terms_accepted_at=NOW(), status=CASE WHEN status='rejected' THEN 'draft' ELSE status END WHERE id=${Number(existing.id)}`);
      return { profileId: Number(existing.id), updated: true };
    }
    const result = await db.execute(sql`INSERT INTO sponsor_profiles (user_id, organization_name, contact_name, contact_email, phone, website_url, country, description, logo_url, logo_storage_key, status, terms_accepted_at) VALUES (${ctx.user.id}, ${input.organizationName}, ${input.contactName}, ${input.contactEmail}, ${input.phone || null}, ${input.websiteUrl || null}, ${input.country}, ${input.description || null}, ${input.logoUrl || null}, ${input.logoStorageKey || null}, 'pending_review', NOW())`);
    const profileId = Number((result as unknown as [{ insertId: number }])[0]?.insertId ?? 0);
    void notifyOwner({ title: "New sponsor profile requires review", content: `${input.organizationName} created a sponsor profile. It remains private until an administrator approves it.` });
    return { profileId, updated: false };
  }),

  createCampaign: protectedProcedure.input(z.object({
    name: z.string().min(3).max(256), inventoryIds: z.array(z.number().int().positive()).min(1).max(12),
    requestedStartAt: z.date().optional(), billingMonths: z.union([z.literal(1), z.literal(3), z.literal(6), z.literal(12)]).default(1), acceptedTerms: z.literal(true),
  })).mutation(async ({ input, ctx }) => {
    const { db, profile } = await requireProfile(ctx.user.id);
    if (String(profile.status) === "suspended") throw new TRPCError({ code: "FORBIDDEN", message: "This sponsor profile is suspended." });
    const uniqueIds = Array.from(new Set(input.inventoryIds));
    const rows = asRows(await db.execute(sql`SELECT id, label, price_cents, currency, duration_days, enabled, sensitive FROM sponsorship_inventory WHERE id IN (${sql.join(uniqueIds.map(id => sql`${id}`), sql`, `)})`));
    if (rows.length !== uniqueIds.length || rows.some(row => !Boolean(row.enabled))) throw new TRPCError({ code: "BAD_REQUEST", message: "One or more selected sponsorship opportunities are unavailable." });
    const monthlyBaseCents = rows.reduce((total, row) => total + Number(row.price_cents), 0);
    const baseQuoteCents = monthlyBaseCents * input.billingMonths;
    const discounts = asRows(await db.execute(sql`SELECT * FROM sponsorship_discounts WHERE active=true AND (starts_at IS NULL OR starts_at <= NOW()) AND (ends_at IS NULL OR ends_at >= NOW())`));
    const applicable = discounts.filter(discount => {
      const minimum = discount.min_placements === null || discount.min_placements === undefined || uniqueIds.length >= Number(discount.min_placements);
      const maximum = discount.max_placements === null || discount.max_placements === undefined || uniqueIds.length <= Number(discount.max_placements);
      const term = discount.term_months === null || discount.term_months === undefined || input.billingMonths === Number(discount.term_months);
      return minimum && maximum && term;
    });
    const discountCents = Math.min(baseQuoteCents - 50, applicable.reduce((total, discount) => total + (String(discount.discount_type) === "percent" ? Math.round(baseQuoteCents * Number(discount.percent_off ?? 0) / 100) : Number(discount.amount_off_cents ?? 0)), 0));
    const quoteCents = Math.max(50, baseQuoteCents - discountCents);
    const discountCode = applicable.map(discount => String(discount.code)).join(",") || null;
    const durationDays = Math.max(...rows.map(row => Number(row.duration_days))) * input.billingMonths;
    const result = await db.execute(sql`INSERT INTO sponsorship_campaigns (sponsor_profile_id, user_id, name, status, requested_start_at, requested_end_at, quote_cents, discount_cents, billing_months, discount_code, currency, terms_accepted_at) VALUES (${Number(profile.id)}, ${ctx.user.id}, ${input.name}, 'draft', ${input.requestedStartAt ?? null}, ${input.requestedStartAt ? new Date(input.requestedStartAt.getTime() + durationDays * 86_400_000) : null}, ${quoteCents}, ${discountCents}, ${input.billingMonths}, ${discountCode}, ${String(rows[0]?.currency ?? 'usd')}, NOW())`);
    const campaignId = Number((result as unknown as [{ insertId: number }])[0]?.insertId ?? 0);
    for (const row of rows) {
      await db.execute(sql`INSERT INTO sponsorship_placements (campaign_id, inventory_id, status) VALUES (${campaignId}, ${Number(row.id)}, 'draft')`);
    }
    return { campaignId, baseQuoteCents, discountCents, quoteCents, currency: String(rows[0]?.currency ?? "usd"), placementCount: rows.length, billingMonths: input.billingMonths };
  }),

  submitForApproval: protectedProcedure.input(z.object({ campaignId: z.number().int().positive() })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const rows = asRows(await db.execute(sql`SELECT c.id, c.name, c.status, sp.organization_name FROM sponsorship_campaigns c JOIN sponsor_profiles sp ON sp.id=c.sponsor_profile_id WHERE c.id=${input.campaignId} AND c.user_id=${ctx.user.id} LIMIT 1`));
    const campaign = rows[0];
    if (!campaign) throw new TRPCError({ code: "NOT_FOUND", message: "Campaign not found" });
    if (!["draft", "purchased"].includes(String(campaign.status))) throw new TRPCError({ code: "BAD_REQUEST", message: "This campaign cannot be submitted in its current state." });
    await db.execute(sql`UPDATE sponsorship_campaigns SET status='pending_approval', submitted_at=NOW() WHERE id=${input.campaignId} AND user_id=${ctx.user.id}`);
    await db.execute(sql`UPDATE sponsorship_placements SET status='pending_approval' WHERE campaign_id=${input.campaignId} AND status='draft'`);
    void notifyOwner({ title: "Sponsorship campaign requires approval", content: `${String(campaign.organization_name)} submitted “${String(campaign.name)}” for review. No sponsorship will display until an administrator approves it.` });
    return { success: true };
  }),

  adminInventory: adminProcedure.query(async () => {
    const db = await getDb(); if (!db) return [];
    return asRows(await db.execute(sql`SELECT i.*, COUNT(p.id) AS active_placements FROM sponsorship_inventory i LEFT JOIN sponsorship_placements p ON p.inventory_id=i.id AND p.status IN ('approved','active') GROUP BY i.id ORDER BY i.updated_at DESC`)).map(inventoryRow);
  }),

  adminSaveInventory: adminProcedure.input(inventoryInput.extend({ id: z.number().int().positive().optional() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const v = input;
    if (v.id) {
      await db.execute(sql`UPDATE sponsorship_inventory SET slug=${v.slug}, label=${v.label}, description=${v.description || null}, tier=${v.tier}, inventory_type=${v.inventoryType}, placement_type=${v.placementType}, target_path=${v.targetPath}, page_type=${v.pageType}, section_key=${v.sectionKey || null}, condition_key=${v.conditionKey || null}, category_key=${v.categoryKey || null}, country=${v.country || null}, subdivision=${v.subdivision || null}, city=${v.city || null}, sensitive=${v.sensitive}, enabled=${v.enabled}, max_sponsors=${v.maxSponsors}, duration_days=${v.durationDays}, price_cents=${v.priceCents}, currency=${v.currency.toLowerCase()}, configuration=${v.configuration || null}, updated_by_user_id=${ctx.user.id} WHERE id=${v.id}`);
      return { id: v.id, updated: true };
    }
    const result = await db.execute(sql`INSERT INTO sponsorship_inventory (slug,label,description,tier,inventory_type,placement_type,target_path,page_type,section_key,condition_key,category_key,country,subdivision,city,sensitive,enabled,max_sponsors,duration_days,price_cents,currency,configuration,created_by_user_id,updated_by_user_id) VALUES (${v.slug},${v.label},${v.description || null},${v.tier},${v.inventoryType},${v.placementType},${v.targetPath},${v.pageType},${v.sectionKey || null},${v.conditionKey || null},${v.categoryKey || null},${v.country || null},${v.subdivision || null},${v.city || null},${v.sensitive},${v.enabled},${v.maxSponsors},${v.durationDays},${v.priceCents},${v.currency.toLowerCase()},${v.configuration || null},${ctx.user.id},${ctx.user.id})`);
    return { id: Number((result as unknown as [{ insertId: number }])[0]?.insertId ?? 0), updated: false };
  }),

  adminCampaigns: adminProcedure.query(async () => {
    const db = await getDb(); if (!db) return [];
    return asRows(await db.execute(sql`
      SELECT c.*, sp.organization_name, sp.contact_email, COUNT(p.id) AS placement_count
      FROM sponsorship_campaigns c JOIN sponsor_profiles sp ON sp.id=c.sponsor_profile_id
      LEFT JOIN sponsorship_placements p ON p.campaign_id=c.id
      GROUP BY c.id ORDER BY FIELD(c.status,'pending_approval','purchased','draft','active','approved','rejected','expired'), c.updated_at DESC
    `));
  }),

  adminOverview: adminProcedure.query(async () => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const rows = asRows(await db.execute(sql`
      SELECT
        SUM(CASE WHEN c.status IN ('purchased','pending_approval') THEN 1 ELSE 0 END) AS pending_approvals,
        SUM(CASE WHEN c.status IN ('approved','active') THEN 1 ELSE 0 END) AS active_campaigns,
        SUM(CASE WHEN c.status IN ('approved','active') THEN c.quote_cents ELSE 0 END) AS monthly_recurring_cents,
        SUM(CASE WHEN c.status IN ('approved','active') THEN c.quote_cents * 12 ELSE 0 END) AS annual_recurring_cents,
        SUM(CASE WHEN c.status IN ('approved','active') AND c.requested_end_at BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 30 DAY) THEN 1 ELSE 0 END) AS expiring_campaigns
      FROM sponsorship_campaigns c
    `));
    const inventory = asRows(await db.execute(sql`SELECT COUNT(*) AS total, SUM(enabled = true) AS available FROM sponsorship_inventory`));
    const metrics = asRows(await db.execute(sql`SELECT COALESCE(SUM(impressions),0) AS impressions, COALESCE(SUM(clicks),0) AS clicks FROM sponsorship_metrics_daily WHERE metric_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)`));
    const v = rows[0] ?? {}; const i = inventory[0] ?? {}; const m = metrics[0] ?? {};
    return { pendingApprovals: Number(v.pending_approvals ?? 0), activeCampaigns: Number(v.active_campaigns ?? 0), monthlyRecurringCents: Number(v.monthly_recurring_cents ?? 0), annualRecurringCents: Number(v.annual_recurring_cents ?? 0), expiringCampaigns: Number(v.expiring_campaigns ?? 0), totalInventory: Number(i.total ?? 0), availableInventory: Number(i.available ?? 0), impressions: Number(m.impressions ?? 0), clicks: Number(m.clicks ?? 0) };
  }),

  adminProfiles: adminProcedure.query(async () => {
    const db = await getDb(); if (!db) return [];
    return asRows(await db.execute(sql`SELECT p.*, COUNT(c.id) AS campaign_count FROM sponsor_profiles p LEFT JOIN sponsorship_campaigns c ON c.sponsor_profile_id=p.id GROUP BY p.id ORDER BY FIELD(p.status,'pending_review','draft','approved','rejected','suspended'), p.updated_at DESC`));
  }),

  adminReviewProfile: adminProcedure.input(z.object({ profileId: z.number().int().positive(), decision: z.enum(["approve", "reject", "suspend"]), adminNotes: z.string().max(3000).optional() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const status = input.decision === "approve" ? "approved" : input.decision === "suspend" ? "suspended" : "rejected";
    await db.execute(sql`UPDATE sponsor_profiles SET status=${status}, approved_by_user_id=${input.decision === 'approve' ? ctx.user.id : null}, approved_at=${input.decision === 'approve' ? new Date() : null}, admin_notes=${input.adminNotes || null} WHERE id=${input.profileId}`);
    return { success: true, status };
  }),

  adminDiscounts: adminProcedure.query(async () => {
    const db = await getDb(); if (!db) return [];
    return asRows(await db.execute(sql`SELECT * FROM sponsorship_discounts ORDER BY active DESC, created_at DESC`));
  }),

  adminSaveDiscount: adminProcedure.input(z.object({ id: z.number().int().positive().optional(), code: z.string().min(3).max(64).regex(/^[A-Z0-9_-]+$/), description: z.string().max(256).optional(), discountType: z.enum(["percent", "fixed"]), percentOff: z.number().int().min(1).max(99).optional(), amountOffCents: z.number().int().min(50).optional(), active: z.boolean(), maxRedemptions: z.number().int().positive().optional(), minPlacements: z.number().int().min(1).max(12).optional(), maxPlacements: z.number().int().min(1).max(12).optional(), termMonths: z.union([z.literal(1), z.literal(3), z.literal(6), z.literal(12)]).optional() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    if (input.discountType === "percent" && !input.percentOff) throw new TRPCError({ code: "BAD_REQUEST", message: "A percentage discount requires a percent-off value." });
    if (input.discountType === "fixed" && !input.amountOffCents) throw new TRPCError({ code: "BAD_REQUEST", message: "A fixed discount requires an amount." });
    if (input.id) {
      await db.execute(sql`UPDATE sponsorship_discounts SET code=${input.code}, description=${input.description || null}, discount_type=${input.discountType}, percent_off=${input.percentOff || null}, amount_off_cents=${input.amountOffCents || null}, active=${input.active}, max_redemptions=${input.maxRedemptions || null}, min_placements=${input.minPlacements || null}, max_placements=${input.maxPlacements || null}, term_months=${input.termMonths || null} WHERE id=${input.id}`);
      return { id: input.id, updated: true };
    }
    const result = await db.execute(sql`INSERT INTO sponsorship_discounts (code,description,discount_type,percent_off,amount_off_cents,active,max_redemptions,min_placements,max_placements,term_months,created_by_user_id) VALUES (${input.code},${input.description || null},${input.discountType},${input.percentOff || null},${input.amountOffCents || null},${input.active},${input.maxRedemptions || null},${input.minPlacements || null},${input.maxPlacements || null},${input.termMonths || null},${ctx.user.id})`);
    return { id: Number((result as unknown as [{ insertId: number }])[0]?.insertId ?? 0), updated: false };
  }),

  adminReviewCampaign: adminProcedure.input(z.object({ campaignId: z.number().int().positive(), decision: z.enum(["approve", "reject", "pause"]), adminNotes: z.string().max(3000).optional() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const status = input.decision === "approve" ? "approved" : input.decision === "pause" ? "paused" : "rejected";
    const placementStatus = input.decision === "approve" ? "approved" : input.decision === "pause" ? "cancelled" : "rejected";
    await db.execute(sql`UPDATE sponsorship_campaigns SET status=${status}, reviewed_by_user_id=${ctx.user.id}, reviewed_at=NOW(), admin_notes=${input.adminNotes || null} WHERE id=${input.campaignId}`);
    await db.execute(sql`UPDATE sponsorship_placements SET status=${placementStatus}, approved_by_user_id=${input.decision === 'approve' ? ctx.user.id : null}, approved_at=${input.decision === 'approve' ? new Date() : null}, admin_notes=${input.adminNotes || null} WHERE campaign_id=${input.campaignId} AND status IN ('pending_approval','draft')`);
    return { success: true, status };
  }),
});
