import { TRPCError } from "@trpc/server";
import { desc, gte, sql } from "drizzle-orm";
import { z } from "zod";
import { hubTaskPathwayEvents } from "../../drizzle/schema";
import { HUB_ARCHITECTURE_BY_ID } from "../../shared/hubArchitecture";
import { getDb } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const hubIdInput = z.string().trim().min(1).max(64).regex(/^[a-z0-9-]+$/);
const taskPositionInput = z.number().int().min(1).max(3);
const PERIOD_DAYS = 90;

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

function getValidatedTask(hubId: string, taskPosition: number) {
  const hub = HUB_ARCHITECTURE_BY_ID.get(hubId);
  const topic = hub?.topics[taskPosition - 1];
  if (!hub || !topic) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Unknown hub task" });
  }
  return { hub, topic };
}

export const hubTaskInsightsRouter = router({
  record: publicProcedure
    .input(z.object({ hubId: hubIdInput, taskPosition: taskPositionInput }))
    .mutation(async ({ input }) => {
      getValidatedTask(input.hubId, input.taskPosition);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Insights are temporarily unavailable" });
      await db.insert(hubTaskPathwayEvents).values({
        hubId: input.hubId,
        taskPosition: input.taskPosition,
        action: "task_card_click",
      });
      return { ok: true } as const;
    }),

  adminSummary: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Insights are temporarily unavailable" });
    const since = new Date(Date.now() - PERIOD_DAYS * 24 * 60 * 60 * 1000);
    const [totals, hubRows, taskRows] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(hubTaskPathwayEvents).where(gte(hubTaskPathwayEvents.createdAt, since)),
      db.select({ hubId: hubTaskPathwayEvents.hubId, count: sql<number>`count(*)` })
        .from(hubTaskPathwayEvents)
        .where(gte(hubTaskPathwayEvents.createdAt, since))
        .groupBy(hubTaskPathwayEvents.hubId)
        .orderBy(desc(sql`count(*)`))
        .limit(16),
      db.select({ hubId: hubTaskPathwayEvents.hubId, taskPosition: hubTaskPathwayEvents.taskPosition, count: sql<number>`count(*)` })
        .from(hubTaskPathwayEvents)
        .where(gte(hubTaskPathwayEvents.createdAt, since))
        .groupBy(hubTaskPathwayEvents.hubId, hubTaskPathwayEvents.taskPosition)
        .orderBy(desc(sql`count(*)`))
        .limit(24),
    ]);

    const byHub = hubRows.flatMap((row) => {
      const hub = HUB_ARCHITECTURE_BY_ID.get(row.hubId);
      return hub ? [{ hubId: hub.id, hubTitle: hub.title, count: Number(row.count) }] : [];
    });
    const byTask = taskRows.flatMap((row) => {
      const task = getValidatedTask(row.hubId, Number(row.taskPosition));
      return [{
        hubId: task.hub.id,
        hubTitle: task.hub.title,
        taskPosition: Number(row.taskPosition),
        taskLabel: task.topic.label,
        count: Number(row.count),
      }];
    });

    return {
      periodDays: PERIOD_DAYS,
      totalInteractions: Number(totals[0]?.count ?? 0),
      activeHubs: byHub.length,
      activeTasks: byTask.length,
      byHub,
      byTask,
    };
  }),
});
