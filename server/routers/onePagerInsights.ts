import { TRPCError } from "@trpc/server";
import { desc, gte, sql } from "drizzle-orm";
import { z } from "zod";
import { onePagerPathwayEvents } from "../../drizzle/schema";
import { getDb } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const analyticsText = z.string().trim().min(1).max(72).regex(/^[a-z0-9:_-]+$/i);
const audienceInput = z.enum(["families", "veterans", "professionals"]).optional();

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

export const onePagerInsightsRouter = router({
  record: publicProcedure
    .input(z.object({
      target: analyticsText,
      action: analyticsText,
      audience: audienceInput,
      referralSource: analyticsText.max(48),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      await db.insert(onePagerPathwayEvents).values({
        target: input.target.toLowerCase(),
        action: input.action.toLowerCase(),
        audience: input.audience ?? null,
        referralSource: input.referralSource.toLowerCase(),
      });
      return { ok: true } as const;
    }),

  adminSummary: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
    const [totals, byTarget, byReferral, byAudience] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(onePagerPathwayEvents).where(gte(onePagerPathwayEvents.createdAt, since)),
      db.select({ target: onePagerPathwayEvents.target, count: sql<number>`count(*)` }).from(onePagerPathwayEvents).where(gte(onePagerPathwayEvents.createdAt, since)).groupBy(onePagerPathwayEvents.target).orderBy(desc(sql`count(*)`)).limit(12),
      db.select({ source: onePagerPathwayEvents.referralSource, count: sql<number>`count(*)` }).from(onePagerPathwayEvents).where(gte(onePagerPathwayEvents.createdAt, since)).groupBy(onePagerPathwayEvents.referralSource).orderBy(desc(sql`count(*)`)).limit(8),
      db.select({ audience: onePagerPathwayEvents.audience, count: sql<number>`count(*)` }).from(onePagerPathwayEvents).where(gte(onePagerPathwayEvents.createdAt, since)).groupBy(onePagerPathwayEvents.audience).orderBy(desc(sql`count(*)`)),
    ]);
    return {
      periodDays: 90,
      totalInteractions: Number(totals[0]?.count ?? 0),
      byTarget: byTarget.map(row => ({ ...row, count: Number(row.count) })),
      byReferral: byReferral.map(row => ({ ...row, count: Number(row.count) })),
      byAudience: byAudience.map(row => ({ ...row, count: Number(row.count) })),
    };
  }),
});
