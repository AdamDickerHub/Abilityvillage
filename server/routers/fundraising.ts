import { TRPCError } from "@trpc/server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
  }
  return next({ ctx });
});

const campaignInput = z.object({
  id: z.number().int().positive().optional(),
  slug: z.string().min(2).max(128).regex(/^[a-z0-9-]+$/),
  name: z.string().min(2).max(256),
  description: z.string().min(2).max(5000),
  goalCents: z.number().int().min(0).nullable().optional(),
  campaignKind: z.enum(["general", "monthly", "peer_to_peer", "tribute", "corporate"]),
  active: z.boolean(),
  showPublicProgress: z.boolean(),
  sortOrder: z.number().int().min(0).max(999),
  providerCampaignId: z.string().max(255).nullable().optional(),
  providerCampaignUrl: z.string().url().max(1024).nullable().optional(),
  donationEmbedUrl: z.string().url().max(1024).nullable().optional(),
});

const ctaInput = z.object({
  pagePath: z.string().min(1).max(512).startsWith("/"),
  headline: z.string().min(2).max(256),
  body: z.string().min(2).max(2000),
  suggestedAmountCents: z.number().int().min(1).max(500000),
  designationId: z.number().int().positive().nullable().optional(),
  campaignId: z.number().int().positive().nullable().optional(),
  placement: z.enum(["after_content", "sidebar", "footer"]),
  active: z.boolean(),
});

const toBoolean = (value: unknown) => Boolean(Number(value));

export const fundraisingRouter = router({
  publicOverview: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const [[campaigns], [designations], [levels], [settings], [wall]] = await Promise.all([
      db.execute(sql`SELECT id, slug, name, description, goalCents, campaignKind, providerCampaignUrl, donationEmbedUrl, showPublicProgress, sortOrder FROM fundraising_campaigns WHERE active = 1 ORDER BY sortOrder ASC, id ASC`),
      db.execute(sql`SELECT id, slug, name, description, sortOrder FROM fundraising_designations WHERE active = 1 ORDER BY sortOrder ASC, id ASC`),
      db.execute(sql`SELECT id, name, monthlyAmountCents, description, sortOrder FROM fundraising_monthly_levels WHERE active = 1 ORDER BY sortOrder ASC, id ASC`),
      db.execute(sql`SELECT provider, legalDisclosure FROM fundraising_provider_settings ORDER BY id ASC LIMIT 1`),
      db.execute(sql`SELECT id, donorDisplayName, organizationOrFamilyName, donorLevel, tributeType, honoreeName, publicMessage, featured, anonymous FROM village_wall_entries WHERE status = 'approved' AND displayPermission = 1 ORDER BY featured DESC, approvedAt DESC LIMIT 48`),
    ]) as unknown as [[Record<string, unknown>[]], [Record<string, unknown>[]], [Record<string, unknown>[]], [Record<string, unknown>[]], [Record<string, unknown>[]]];
    return {
      provider: String(settings[0]?.provider ?? "pending"),
      legalDisclosure: String(settings[0]?.legalDisclosure ?? "Fundraising and donation processing are not active yet."),
      campaigns: campaigns.map((item) => ({ ...item, showPublicProgress: toBoolean(item.showPublicProgress) })),
      designations,
      monthlyLevels: levels,
      villageWall: wall.map((entry) => ({
        id: entry.id,
        displayName: toBoolean(entry.anonymous) ? "Anonymous" : String(entry.organizationOrFamilyName || entry.donorDisplayName || "Village Supporter"),
        donorLevel: entry.donorLevel ? String(entry.donorLevel) : null,
        tribute: entry.tributeType && entry.honoreeName ? `${String(entry.tributeType)} ${String(entry.honoreeName)}` : null,
        message: entry.publicMessage ? String(entry.publicMessage) : null,
        featured: toBoolean(entry.featured),
      })),
    };
  }),

  resourceCta: publicProcedure.input(z.object({ pagePath: z.string().min(1).max(512) })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return null;
    const [rows] = await db.execute(sql`
      SELECT c.*, d.name AS designationName, f.slug AS campaignSlug
      FROM fundraising_resource_ctas c
      LEFT JOIN fundraising_designations d ON d.id = c.designationId
      LEFT JOIN fundraising_campaigns f ON f.id = c.campaignId
      WHERE c.pagePath = ${input.pagePath} AND c.active = 1
      LIMIT 1
    `) as unknown as [Record<string, unknown>[], unknown];
    const row = rows[0];
    if (!row) return null;
    return {
      active: toBoolean(row.active),
      headline: String(row.headline ?? "Did AbilityVillage Help You Today?"),
      body: String(row.body ?? "Help us make sure the next family can find the answers they need too."),
      campaignSlug: row.campaignSlug ? String(row.campaignSlug) : "build-the-village",
      suggestedAmountCents: Number(row.suggestedAmountCents ?? 2500),
      placement: String(row.placement ?? "after_content"),
    };
  }),

  destination: publicProcedure.input(z.object({ campaignSlug: z.string().min(2).max(128) })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return { ready: false as const, url: null as string | null };
    const [rows] = await db.execute(sql`
      SELECT s.provider, c.providerCampaignUrl, c.donationEmbedUrl
      FROM fundraising_campaigns c CROSS JOIN fundraising_provider_settings s
      WHERE c.slug = ${input.campaignSlug} AND c.active = 1
      ORDER BY s.id ASC LIMIT 1
    `) as unknown as [Record<string, unknown>[], unknown];
    const row = rows[0];
    const ready = row?.provider === "gofundme_pro" && Boolean(row.providerCampaignUrl || row.donationEmbedUrl);
    return { ready, url: ready ? String(row.providerCampaignUrl || row.donationEmbedUrl) : null };
  }),

  adminDashboard: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const [[campaigns], [designations], [levels], [settings], [ctas], [pendingWall], [wall], [webhooks]] = await Promise.all([
      db.execute(sql`SELECT * FROM fundraising_campaigns ORDER BY sortOrder ASC, id ASC`),
      db.execute(sql`SELECT * FROM fundraising_designations ORDER BY sortOrder ASC, id ASC`),
      db.execute(sql`SELECT * FROM fundraising_monthly_levels ORDER BY sortOrder ASC, id ASC`),
      db.execute(sql`SELECT * FROM fundraising_provider_settings ORDER BY id ASC LIMIT 1`),
      db.execute(sql`SELECT c.*, d.name AS designationName, f.name AS campaignName FROM fundraising_resource_ctas c LEFT JOIN fundraising_designations d ON d.id = c.designationId LEFT JOIN fundraising_campaigns f ON f.id = c.campaignId ORDER BY c.updatedAt DESC`),
      db.execute(sql`SELECT COUNT(*) AS total FROM village_wall_entries WHERE status = 'pending' AND displayPermission = 1`),
      db.execute(sql`SELECT * FROM village_wall_entries ORDER BY createdAt DESC LIMIT 200`),
      db.execute(sql`SELECT COUNT(*) AS total FROM fundraising_webhook_events WHERE status = 'failed'`),
    ]) as unknown as [[Record<string, unknown>[]], [Record<string, unknown>[]], [Record<string, unknown>[]], [Record<string, unknown>[]], [Record<string, unknown>[]], [{ total: number | string }[]], [Record<string, unknown>[]], [{ total: number | string }[]]];
    return {
      campaigns, designations, monthlyLevels: levels, settings: settings[0] ?? null, ctas, villageWall: wall,
      pendingWallCount: Number(pendingWall[0]?.total ?? 0), webhookFailureCount: Number(webhooks[0]?.total ?? 0),
    };
  }),

  upsertCampaign: adminProcedure.input(campaignInput).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    if (input.id) {
      await db.execute(sql`UPDATE fundraising_campaigns SET slug=${input.slug}, name=${input.name}, description=${input.description}, goalCents=${input.goalCents ?? null}, campaignKind=${input.campaignKind}, active=${input.active}, showPublicProgress=${input.showPublicProgress}, sortOrder=${input.sortOrder}, providerCampaignId=${input.providerCampaignId ?? null}, providerCampaignUrl=${input.providerCampaignUrl ?? null}, donationEmbedUrl=${input.donationEmbedUrl ?? null}, updatedByUserId=${ctx.user.id} WHERE id=${input.id}`);
      return { id: input.id };
    }
    const result = await db.insert((await import("../../drizzle/schema")).fundraisingCampaigns).values({ ...input, goalCents: input.goalCents ?? null, providerCampaignId: input.providerCampaignId ?? null, providerCampaignUrl: input.providerCampaignUrl ?? null, donationEmbedUrl: input.donationEmbedUrl ?? null, updatedByUserId: ctx.user.id });
    return { id: Number(result[0].insertId) };
  }),

  upsertResourceCta: adminProcedure.input(ctaInput).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    await db.execute(sql`INSERT INTO fundraising_resource_ctas (pagePath,headline,body,suggestedAmountCents,designationId,campaignId,placement,active,updatedByUserId) VALUES (${input.pagePath},${input.headline},${input.body},${input.suggestedAmountCents},${input.designationId ?? null},${input.campaignId ?? null},${input.placement},${input.active},${ctx.user.id}) ON DUPLICATE KEY UPDATE headline=VALUES(headline),body=VALUES(body),suggestedAmountCents=VALUES(suggestedAmountCents),designationId=VALUES(designationId),campaignId=VALUES(campaignId),placement=VALUES(placement),active=VALUES(active),updatedByUserId=VALUES(updatedByUserId)`);
    return { success: true };
  }),

  updateProviderSettings: adminProcedure.input(z.object({ provider: z.enum(["pending", "gofundme_pro"]), defaultCampaignId: z.number().int().positive().nullable(), monthlyCampaignId: z.number().int().positive().nullable(), peerToPeerCampaignId: z.number().int().positive().nullable(), tributeCampaignId: z.number().int().positive().nullable(), corporateCampaignId: z.number().int().positive().nullable(), legalDisclosure: z.string().max(5000).nullable(), autoApproveVillageWall: z.boolean() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    await db.execute(sql`UPDATE fundraising_provider_settings SET provider=${input.provider}, defaultCampaignId=${input.defaultCampaignId}, monthlyCampaignId=${input.monthlyCampaignId}, peerToPeerCampaignId=${input.peerToPeerCampaignId}, tributeCampaignId=${input.tributeCampaignId}, corporateCampaignId=${input.corporateCampaignId}, legalDisclosure=${input.legalDisclosure}, autoApproveVillageWall=${input.autoApproveVillageWall}, updatedByUserId=${ctx.user.id} ORDER BY id ASC LIMIT 1`);
    return { success: true };
  }),

  decideVillageWall: adminProcedure.input(z.object({ id: z.number().int().positive(), decision: z.enum(["approved", "rejected", "hidden"]), publicDisplayName: z.string().max(256).nullable(), publicMessage: z.string().max(4000).nullable(), anonymous: z.boolean(), featured: z.boolean(), decisionNote: z.string().max(4000).nullable() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    await db.execute(sql`UPDATE village_wall_entries SET status=${input.decision}, donorDisplayName=${input.publicDisplayName}, publicMessage=${input.publicMessage}, anonymous=${input.anonymous}, featured=${input.featured}, decisionNote=${input.decisionNote}, approvedByUserId=${ctx.user.id}, approvedAt=NOW() WHERE id=${input.id}`);
    return { success: true };
  }),
});
