import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { caregiverStartingPlans } from "../../drizzle/schema";
import { getDb } from "../db";
import { protectedProcedure, router } from "../_core/trpc";

const planInput = z.object({
  situation: z.string().max(64).nullable().optional(),
  concerns: z.array(z.string().max(120)).max(20),
  supportNeed: z.string().max(64).nullable().optional(),
});

export const caregiverToolkitRouter = router({
  getStartingPlan: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Private plan storage is unavailable." });
    const [plan] = await db.select().from(caregiverStartingPlans).where(eq(caregiverStartingPlans.userId, ctx.user.id)).limit(1);
    if (!plan) return null;
    let concerns: string[] = [];
    try { const parsed = JSON.parse(plan.concernsJson); concerns = Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : []; } catch { concerns = []; }
    return { situation: plan.situation, concerns, supportNeed: plan.supportNeed, updatedAt: plan.updatedAt };
  }),

  saveStartingPlan: protectedProcedure.input(planInput).mutation(async ({ ctx, input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Private plan storage is unavailable." });
    const values = { userId: ctx.user.id, situation: input.situation ?? null, concernsJson: JSON.stringify(input.concerns), supportNeed: input.supportNeed ?? null };
    await db.insert(caregiverStartingPlans).values(values).onDuplicateKeyUpdate({ set: { situation: values.situation, concernsJson: values.concernsJson, supportNeed: values.supportNeed, updatedAt: new Date() } });
    return { success: true };
  }),
});
