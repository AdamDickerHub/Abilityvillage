import { sql } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getDb } from "../db";
import { notifyOwner } from "../_core/notification";
import { storagePut } from "../storage";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
  return next({ ctx });
});

const inventoryTypeSchema = z.enum(["sitewide", "landing_page", "hub", "condition", "guide", "crisis_resource", "directory", "directory_category", "geographic", "resource", "tool"]);
const placementTypeSchema = z.enum(["presented_by", "supporting_partner", "end_of_guide", "sidebar", "featured_resource", "category_sponsor", "hub_sponsor", "site_sponsor"]);

function asRows(result: unknown): Record<string, unknown>[] {
  return (result as [Record<string, unknown>[], unknown])[0] ?? [];
}

function inventoryRow(row: Record<string, unknown>) {
  return {
    id: Number(row.id), slug: String(row.slug), label: String(row.label), description: row.description ? String(row.description) : "",
    tier: String(row.tier), inventoryType: String(row.inventory_type), placementType: String(row.placement_type),
    targetPath: String(row.target_path), pageType: String(row.page_type), conditionKey: row.condition_key ? String(row.condition_key) : null,
    categoryKey: row.category_key ? String(row.category_key) : null, sensitive: Boolean(row.sensitive), enabled: Boolean(row.enabled),
    maxSponsors: Number(row.max_sponsors), durationDays: Number(row.duration_days), priceCents: Number(row.price_cents),
    currency: String(row.currency), activePlacements: Number(row.active_placements ?? 0),
  };
}

async function requireProfile(userId: number) {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
  const profile = asRows(await db.execute(sql`SELECT * FROM sponsor_profiles WHERE user_id=${userId} ORDER BY updated_at DESC LIMIT 1`))[0];
  if (!profile) throw new TRPCError({ code: "BAD_REQUEST", message: "Create a sponsor profile before checking out." });
  if (String(profile.status) === "suspended") throw new TRPCError({ code: "FORBIDDEN", message: "This sponsor profile is suspended." });
  return { db, profile };
}

function enforceSelectionRules(rows: Record<string, unknown>[]) {
  const count = (type: string) => rows.filter(row => String(row.inventory_type) === type).length;
  const conditionCount = count("condition");
  const guideCount = count("guide");
  const legalFinancialCount = rows.filter(row => String(row.inventory_type) === "resource" && ["legal", "financial"].includes(String(row.page_type))).length;
  if (conditionCount > 0 && (conditionCount < 3 || conditionCount > 5)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Choose between three and five individual condition pages per campaign." });
  }
  if (guideCount > 1) throw new TRPCError({ code: "BAD_REQUEST", message: "Choose one guide placement per campaign." });
  if (legalFinancialCount > 1) throw new TRPCError({ code: "BAD_REQUEST", message: "Choose one legal or financial resource page per campaign." });
}

export const sponsorshipRouter = router({
  listInventory: publicProcedure.input(z.object({ query: z.string().max(120).optional(), inventoryType: inventoryTypeSchema.optional() }).optional()).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return [];
    const rows = asRows(await db.execute(sql`
      SELECT i.*, COUNT(p.id) AS active_placements
      FROM sponsorship_inventory i
      LEFT JOIN sponsorship_placements p ON p.inventory_id=i.id AND p.status IN ('approved','active')
      WHERE i.enabled=true AND i.inventory_type <> 'sitewide' AND NOT (i.inventory_type='directory' AND i.target_path='/directory')
      GROUP BY i.id
      ORDER BY FIELD(i.inventory_type,'landing_page','hub','condition','guide','resource','directory_category'), i.price_cents DESC, i.label ASC
    `));
    const query = input?.query?.trim().toLowerCase();
    return rows.map(inventoryRow).filter(item => {
      if (input?.inventoryType && item.inventoryType !== input.inventoryType) return false;
      return !query || [item.label, item.description, item.targetPath, item.conditionKey, item.categoryKey].filter(Boolean).join(" ").toLowerCase().includes(query);
    });
  }),

  publicPlacements: publicProcedure.input(z.object({ targetPath: z.string().startsWith("/").max(512), placementType: placementTypeSchema.optional() })).query(async ({ input }) => {
    const db = await getDb(); if (!db) return [];
    const rows = asRows(await db.execute(sql`
      SELECT p.id, p.headline, p.short_description, p.cta_label, p.destination_url, p.creative_url, i.placement_type, sp.organization_name, sp.logo_url
      FROM sponsorship_placements p
      JOIN sponsorship_campaigns c ON c.id=p.campaign_id AND c.status IN ('approved','active')
      JOIN sponsor_profiles sp ON sp.id=c.sponsor_profile_id AND sp.status='approved'
      JOIN sponsorship_inventory i ON i.id=p.inventory_id AND i.enabled=true
      WHERE i.target_path=${input.targetPath} AND p.status IN ('approved','active')
        AND (p.start_at IS NULL OR p.start_at <= NOW()) AND (p.end_at IS NULL OR p.end_at >= NOW())
    `));
    // Each sellable record resolves to an exact page or filtered-directory path.
    // Presentation variants are visual only; they must not prevent an approved
    // individual hub, guide, or specialty placement from rendering on its path.
    return rows;
  }),

  recordMetric: publicProcedure.input(z.object({ placementId: z.number().int().positive(), action: z.enum(["impression", "click"]) })).mutation(async ({ input }) => {
    const db = await getDb(); if (!db) return { success: false };
    await db.execute(sql`INSERT INTO sponsorship_metrics_daily (placement_id,metric_date,impressions,clicks) VALUES (${input.placementId},CURDATE(),${input.action === "impression" ? 1 : 0},${input.action === "click" ? 1 : 0}) ON DUPLICATE KEY UPDATE impressions=impressions+${input.action === "impression" ? 1 : 0}, clicks=clicks+${input.action === "click" ? 1 : 0}`);
    return { success: true };
  }),

  myWorkspace: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb(); if (!db) return { profile: null, campaigns: [] };
    const profile = asRows(await db.execute(sql`SELECT * FROM sponsor_profiles WHERE user_id=${ctx.user.id} ORDER BY updated_at DESC LIMIT 1`))[0] ?? null;
    const campaigns = asRows(await db.execute(sql`SELECT c.*, COUNT(p.id) AS placement_count FROM sponsorship_campaigns c LEFT JOIN sponsorship_placements p ON p.campaign_id=c.id WHERE c.user_id=${ctx.user.id} GROUP BY c.id ORDER BY c.updated_at DESC`));
    return { profile, campaigns };
  }),

  uploadCreative: protectedProcedure.input(z.object({ fileName: z.string().min(1).max(160), contentType: z.enum(["image/png", "image/jpeg", "image/webp"]), dataBase64: z.string().min(16).max(3_000_000) })).mutation(async ({ input, ctx }) => {
    const data = Buffer.from(input.dataBase64, "base64");
    if (!data.length || data.length > 2_000_000) throw new TRPCError({ code: "BAD_REQUEST", message: "Sponsor images must be JPG, PNG, or WebP under 2MB." });
    const safeName = input.fileName.toLowerCase().replace(/[^a-z0-9._-]+/g, "-") || "creative";
    return storagePut(`sponsorship/${ctx.user.id}/${Date.now()}-${safeName}`, data, input.contentType);
  }),

  saveProfile: protectedProcedure.input(z.object({ organizationName: z.string().min(2).max(256), contactName: z.string().min(2).max(256), contactEmail: z.string().email().max(320), country: z.string().min(2).max(128), phone: z.string().max(64).optional(), websiteUrl: z.string().url().max(1024).optional().or(z.literal("")), description: z.string().max(3000).optional(), logoUrl: z.string().url().max(1024).optional().or(z.literal("")), logoStorageKey: z.string().max(512).optional(), acceptedTerms: z.literal(true) })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const existing = asRows(await db.execute(sql`SELECT id FROM sponsor_profiles WHERE user_id=${ctx.user.id} LIMIT 1`))[0];
    if (existing) {
      await db.execute(sql`UPDATE sponsor_profiles SET organization_name=${input.organizationName},contact_name=${input.contactName},contact_email=${input.contactEmail},country=${input.country},phone=${input.phone || null},website_url=${input.websiteUrl || null},description=${input.description || null},logo_url=${input.logoUrl || null},logo_storage_key=${input.logoStorageKey || null},terms_accepted_at=NOW(),status=CASE WHEN status='rejected' THEN 'draft' ELSE status END WHERE id=${Number(existing.id)}`);
      return { profileId: Number(existing.id), updated: true };
    }
    const result = await db.execute(sql`INSERT INTO sponsor_profiles (user_id,organization_name,contact_name,contact_email,country,phone,website_url,description,logo_url,logo_storage_key,status,terms_accepted_at) VALUES (${ctx.user.id},${input.organizationName},${input.contactName},${input.contactEmail},${input.country},${input.phone || null},${input.websiteUrl || null},${input.description || null},${input.logoUrl || null},${input.logoStorageKey || null},'pending_review',NOW())`);
    const profileId = Number((result as unknown as [{ insertId: number }])[0]?.insertId ?? 0);
    void notifyOwner({ title: "New sponsor profile requires review", content: `${input.organizationName} created a private sponsor profile.` });
    return { profileId, updated: false };
  }),

  createCampaign: protectedProcedure.input(z.object({ name: z.string().min(3).max(256), inventoryIds: z.array(z.number().int().positive()).min(1).max(15), billingMonths: z.union([z.literal(1), z.literal(3), z.literal(6), z.literal(12)]).default(1), acceptedTerms: z.literal(true) })).mutation(async ({ input, ctx }) => {
    const { db, profile } = await requireProfile(ctx.user.id);
    const ids = Array.from(new Set(input.inventoryIds));
    const rows = asRows(await db.execute(sql`SELECT id,label,price_cents,currency,duration_days,enabled,inventory_type,page_type,target_path FROM sponsorship_inventory WHERE id IN (${sql.join(ids.map(id => sql`${id}`), sql`, `)}) AND enabled=true AND inventory_type <> 'sitewide' AND NOT (inventory_type='directory' AND target_path='/directory')`));
    if (rows.length !== ids.length) throw new TRPCError({ code: "BAD_REQUEST", message: "One or more selected sponsorship opportunities are unavailable." });
    enforceSelectionRules(rows);
    const baseQuoteCents = rows.reduce((total, row) => total + Number(row.price_cents), 0) * input.billingMonths;
    const discounts = asRows(await db.execute(sql`SELECT * FROM sponsorship_discounts WHERE active=true AND (starts_at IS NULL OR starts_at<=NOW()) AND (ends_at IS NULL OR ends_at>=NOW())`));
    const applicable = discounts.filter(discount => (discount.min_placements == null || ids.length >= Number(discount.min_placements)) && (discount.max_placements == null || ids.length <= Number(discount.max_placements)) && (discount.term_months == null || input.billingMonths === Number(discount.term_months)));
    const discountCents = Math.min(Math.max(0, baseQuoteCents - 50), applicable.reduce((total, discount) => total + (String(discount.discount_type) === "percent" ? Math.round(baseQuoteCents * Number(discount.percent_off ?? 0) / 100) : Number(discount.amount_off_cents ?? 0)), 0));
    const quoteCents = Math.max(50, baseQuoteCents - discountCents);
    const durationDays = Math.max(...rows.map(row => Number(row.duration_days))) * input.billingMonths;
    const result = await db.execute(sql`INSERT INTO sponsorship_campaigns (sponsor_profile_id,user_id,name,status,quote_cents,discount_cents,billing_months,discount_code,currency,terms_accepted_at,requested_end_at) VALUES (${Number(profile.id)},${ctx.user.id},${input.name},'draft',${quoteCents},${discountCents},${input.billingMonths},${applicable.map(item => String(item.code)).join(",") || null},${String(rows[0]?.currency || "usd")},NOW(),DATE_ADD(NOW(), INTERVAL ${durationDays} DAY))`);
    const campaignId = Number((result as unknown as [{ insertId: number }])[0]?.insertId ?? 0);
    for (const row of rows) await db.execute(sql`INSERT INTO sponsorship_placements (campaign_id,inventory_id,status) VALUES (${campaignId},${Number(row.id)},'draft')`);
    return { campaignId, baseQuoteCents, discountCents, quoteCents, currency: String(rows[0]?.currency || "usd"), placementCount: rows.length };
  }),

  adminCampaigns: adminProcedure.query(async () => {
    const db = await getDb(); if (!db) return [];
    return asRows(await db.execute(sql`SELECT c.*,sp.organization_name,sp.contact_name,sp.contact_email,(SELECT GROUP_CONCAT(i2.label SEPARATOR ', ') FROM sponsorship_placements p2 LEFT JOIN sponsorship_inventory i2 ON i2.id=p2.inventory_id WHERE p2.campaign_id=c.id) AS placements FROM sponsorship_campaigns c JOIN sponsor_profiles sp ON sp.id=c.sponsor_profile_id ORDER BY FIELD(c.status,'pending_approval','purchased','pending_payment','draft','approved','rejected'),c.updated_at DESC`));
  }),
  adminCampaignDetails: adminProcedure.input(z.object({ campaignId: z.number().int().positive() })).query(async ({ input }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const campaign = asRows(await db.execute(sql`SELECT c.*,sp.organization_name,sp.contact_name,sp.contact_email,sp.country,sp.phone,sp.website_url,sp.description,sp.logo_url FROM sponsorship_campaigns c JOIN sponsor_profiles sp ON sp.id=c.sponsor_profile_id WHERE c.id=${input.campaignId} LIMIT 1`))[0];
    if (!campaign) throw new TRPCError({ code: "NOT_FOUND", message: "Sponsorship campaign not found." });
    const placements = asRows(await db.execute(sql`SELECT p.*,i.label AS inventory_label,i.description AS inventory_description,i.target_path,i.inventory_type,i.placement_type,i.page_type FROM sponsorship_placements p JOIN sponsorship_inventory i ON i.id=p.inventory_id WHERE p.campaign_id=${input.campaignId} ORDER BY p.id ASC`));
    return { campaign, placements };
  }),
  adminReviewCampaign: adminProcedure.input(z.object({ campaignId: z.number().int().positive(), decision: z.enum(["approve", "reject", "pause"]), adminNotes: z.string().max(3000).optional() }).superRefine((value, ctx) => {
    if (value.decision === "reject" && !value.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
  })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const campaignStatus = input.decision === "approve" ? "approved" : input.decision === "pause" ? "paused" : "rejected";
    const placementStatus = input.decision === "approve" ? "approved" : input.decision === "pause" ? "cancelled" : "rejected";
    await db.execute(sql`UPDATE sponsorship_campaigns SET status=${campaignStatus},reviewed_by_user_id=${ctx.user.id},reviewed_at=NOW(),admin_notes=${input.adminNotes || null} WHERE id=${input.campaignId}`);
    await db.execute(sql`UPDATE sponsorship_placements SET status=${placementStatus},approved_by_user_id=${input.decision === "approve" ? ctx.user.id : null},approved_at=${input.decision === "approve" ? new Date() : null},admin_notes=${input.adminNotes || null} WHERE campaign_id=${input.campaignId} AND status IN ('draft','pending_approval')`);
    return { success: true, status: campaignStatus };
  }),
  adminBulkReviewCampaigns: adminProcedure.input(z.object({ campaignIds: z.array(z.number().int().positive()).min(1).max(100), decision: z.enum(["approve", "reject"]), adminNotes: z.string().max(3000).optional() }).superRefine((value, ctx) => {
    if (value.decision === "reject" && !value.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
  })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const campaignIds = Array.from(new Set(input.campaignIds));
    const idList = sql.join(campaignIds.map(campaignId => sql`${campaignId}`), sql`, `);
    const eligible = asRows(await db.execute(sql`SELECT id FROM sponsorship_campaigns WHERE id IN (${idList}) AND status IN ('purchased','pending_approval')`));
    if (eligible.length !== campaignIds.length) throw new TRPCError({ code: "BAD_REQUEST", message: "Bulk decisions can only include campaigns awaiting approval." });
    const campaignStatus = input.decision === "approve" ? "approved" : "rejected";
    const placementStatus = input.decision === "approve" ? "approved" : "rejected";
    await db.execute(sql`UPDATE sponsorship_campaigns SET status=${campaignStatus},reviewed_by_user_id=${ctx.user.id},reviewed_at=NOW(),admin_notes=${input.adminNotes || null} WHERE id IN (${idList}) AND status IN ('purchased','pending_approval')`);
    await db.execute(sql`UPDATE sponsorship_placements SET status=${placementStatus},approved_by_user_id=${input.decision === "approve" ? ctx.user.id : null},approved_at=${input.decision === "approve" ? new Date() : null},admin_notes=${input.adminNotes || null} WHERE campaign_id IN (${idList}) AND status IN ('draft','pending_approval')`);
    return { success: true, count: campaignIds.length, status: campaignStatus };
  }),
});
