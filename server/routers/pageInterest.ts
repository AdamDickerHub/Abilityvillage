import { TRPCError } from "@trpc/server";
import { and, desc, eq, gte, sql } from "drizzle-orm";
import { z } from "zod";
import { publicPageInterestDaily } from "../../drizzle/schema";
import { HUB_ARCHITECTURE_BY_ID } from "../../shared/hubArchitecture";
import { getDb } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const PERIOD_DAYS = 90;
const surfaceInput = z.enum(["home", "support_hubs", "hub_root"]);
const hubIdInput = z.string().trim().min(1).max(64).regex(/^[a-z0-9-]+$/);

const recordInput = z.object({
  surface: surfaceInput,
  hubId: hubIdInput.optional(),
}).strict().superRefine((value, ctx) => {
  if (value.surface === "hub_root") {
    if (!value.hubId || !HUB_ARCHITECTURE_BY_ID.has(value.hubId)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["hubId"], message: "A canonical hub is required" });
    }
    return;
  }
  if (value.hubId !== undefined) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["hubId"], message: "Hub IDs are only accepted for hub roots" });
  }
});

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

function utcMetricDate(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function sinceMetricDate() {
  return utcMetricDate(new Date(Date.now() - (PERIOD_DAYS - 1) * 24 * 60 * 60 * 1000));
}

export const pageInterestRouter = router({
  record: publicProcedure
    .input(recordInput)
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Page-interest reporting is temporarily unavailable" });

      const metricDate = utcMetricDate();
      const hubId = input.surface === "hub_root" ? input.hubId! : "";
      await db.insert(publicPageInterestDaily).values({
        metricDate,
        surface: input.surface,
        hubId,
        viewCount: 1,
      }).onDuplicateKeyUpdate({
        set: { viewCount: sql`${publicPageInterestDaily.viewCount} + 1` },
      });
      return { ok: true } as const;
    }),

  adminSummary: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Page-interest reporting is temporarily unavailable" });

    const since = sinceMetricDate();
    const [totalRows, surfaceRows, hubRows, dailyRows] = await Promise.all([
      db.select({ count: sql<number>`coalesce(sum(${publicPageInterestDaily.viewCount}), 0)` })
        .from(publicPageInterestDaily)
        .where(gte(publicPageInterestDaily.metricDate, since)),
      db.select({ surface: publicPageInterestDaily.surface, count: sql<number>`coalesce(sum(${publicPageInterestDaily.viewCount}), 0)` })
        .from(publicPageInterestDaily)
        .where(gte(publicPageInterestDaily.metricDate, since))
        .groupBy(publicPageInterestDaily.surface),
      db.select({ hubId: publicPageInterestDaily.hubId, count: sql<number>`coalesce(sum(${publicPageInterestDaily.viewCount}), 0)` })
        .from(publicPageInterestDaily)
        .where(and(eq(publicPageInterestDaily.surface, "hub_root"), gte(publicPageInterestDaily.metricDate, since)))
        .groupBy(publicPageInterestDaily.hubId)
        .orderBy(desc(sql`coalesce(sum(${publicPageInterestDaily.viewCount}), 0)`))
        .limit(16),
      db.select({ metricDate: publicPageInterestDaily.metricDate, count: sql<number>`coalesce(sum(${publicPageInterestDaily.viewCount}), 0)` })
        .from(publicPageInterestDaily)
        .where(gte(publicPageInterestDaily.metricDate, since))
        .groupBy(publicPageInterestDaily.metricDate)
        .orderBy(publicPageInterestDaily.metricDate),
    ]);

    const bySurface = ["home", "support_hubs", "hub_root"].map((surface) => ({
      surface,
      count: Number(surfaceRows.find((row) => row.surface === surface)?.count ?? 0),
    }));
    const byHub = hubRows.flatMap((row) => {
      const hub = HUB_ARCHITECTURE_BY_ID.get(row.hubId);
      return hub ? [{ hubId: hub.id, hubTitle: hub.title, count: Number(row.count) }] : [];
    });

    return {
      periodDays: PERIOD_DAYS,
      totalEntries: Number(totalRows[0]?.count ?? 0),
      bySurface,
      byHub,
      daily: dailyRows.map((row) => ({ metricDate: row.metricDate, count: Number(row.count) })),
    };
  }),
});

export { recordInput, utcMetricDate };
