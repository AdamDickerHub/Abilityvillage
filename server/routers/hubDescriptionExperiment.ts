import { and, eq, gte, lte, sql } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { hubDescriptionExperimentMetrics } from "../../drizzle/schema";
import { getDb } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const EXPERIMENT_KEY = "homepage_hub_description_v1";
const HUB_IDS = [
  "parents", "caregivers", "funding", "education", "self-advocates", "housing", "foster-care", "dentistry", "advocates",
  "veterans", "technology", "medical-tourism", "mens-health", "womens-health", "volunteers",
] as const;
const variantSchema = z.enum(["concise", "detailed"]);
const dateKey = () => new Date().toISOString().slice(0, 10);
const dateKeySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD dates");

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

export const hubDescriptionExperimentRouter = router({
  /**
   * This endpoint only increments daily aggregate counters. It intentionally
   * receives no user, account, device, browser, or location identifier.
   */
  record: publicProcedure
    .input(z.object({
      variant: variantSchema,
      hubId: z.string().refine((value): value is typeof HUB_IDS[number] => HUB_IDS.includes(value as typeof HUB_IDS[number]), "Unknown hub"),
      metric: z.enum(["impression", "open"]),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) return { recorded: false };

      const impressionIncrement = input.metric === "impression" ? 1 : 0;
      const openIncrement = input.metric === "open" ? 1 : 0;
      await db.insert(hubDescriptionExperimentMetrics).values({
        experimentKey: EXPERIMENT_KEY,
        variant: input.variant,
        hubId: input.hubId,
        metricDate: dateKey(),
        impressions: impressionIncrement,
        opens: openIncrement,
      }).onDuplicateKeyUpdate({
        set: {
          impressions: sql`${hubDescriptionExperimentMetrics.impressions} + ${impressionIncrement}`,
          opens: sql`${hubDescriptionExperimentMetrics.opens} + ${openIncrement}`,
        },
      });
      return { recorded: true };
    }),

  summary: adminProcedure.input(z.object({
    startDate: dateKeySchema.optional(),
    endDate: dateKeySchema.optional(),
  }).optional()).query(async ({ input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
    const endKey = input?.endDate ?? dateKey();
    const defaultStart = new Date(`${endKey}T00:00:00Z`);
    defaultStart.setUTCDate(defaultStart.getUTCDate() - 29);
    const startKey = input?.startDate ?? defaultStart.toISOString().slice(0, 10);
    const startTime = Date.parse(`${startKey}T00:00:00Z`);
    const endTime = Date.parse(`${endKey}T00:00:00Z`);
    if (Number.isNaN(startTime) || Number.isNaN(endTime) || startTime > endTime || endTime - startTime > 365 * 24 * 60 * 60 * 1000) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Choose a valid date range of 366 days or fewer" });
    }
    const rows = await db.select().from(hubDescriptionExperimentMetrics)
      .where(and(
        eq(hubDescriptionExperimentMetrics.experimentKey, EXPERIMENT_KEY),
        gte(hubDescriptionExperimentMetrics.metricDate, startKey),
        lte(hubDescriptionExperimentMetrics.metricDate, endKey),
      ));
    return { periodStart: startKey, periodEnd: endKey, rows };
  }),
});
