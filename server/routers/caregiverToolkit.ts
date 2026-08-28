import { TRPCError } from "@trpc/server";
import { and, desc, eq, gt, isNull, sql } from "drizzle-orm";
import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
import { caregiverMedicationChanges, caregiverPlanShareLinks, caregiverStartingPlans } from "../../drizzle/schema";
import { getDb } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const planInput = z.object({
  situation: z.string().max(64).nullable().optional(),
  concerns: z.array(z.string().max(120)).max(20),
  supportNeed: z.string().max(64).nullable().optional(),
});

const medicationInput = z.object({
  medicationName: z.string().trim().min(1).max(180),
  changeType: z.enum(["started", "stopped", "dose_changed", "schedule_changed", "other"]),
  previousDetails: z.string().trim().max(240).optional().nullable(),
  newDetails: z.string().trim().max(240).optional().nullable(),
  changeDate: z.coerce.date(),
  notes: z.string().trim().max(2_000).optional().nullable(),
});

const shareInput = z.object({
  recipientLabel: z.string().trim().min(1).max(120).optional().nullable(),
  expiresInDays: z.number().int().min(1).max(30).default(30),
});

const hashShareToken = (token: string) => createHash("sha256").update(token).digest("hex");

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

  listMedicationChanges: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Private medication storage is unavailable." });
    return db.select().from(caregiverMedicationChanges).where(eq(caregiverMedicationChanges.userId, ctx.user.id)).orderBy(desc(caregiverMedicationChanges.changeDate), desc(caregiverMedicationChanges.createdAt));
  }),

  saveMedicationChange: protectedProcedure.input(medicationInput).mutation(async ({ ctx, input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Private medication storage is unavailable." });
    const [result] = await db.insert(caregiverMedicationChanges).values({
      userId: ctx.user.id,
      medicationName: input.medicationName,
      changeType: input.changeType,
      previousDetails: input.previousDetails || null,
      newDetails: input.newDetails || null,
      changeDate: input.changeDate,
      notes: input.notes || null,
    });
    return { success: true, id: Number(result.insertId) };
  }),

  deleteMedicationChange: protectedProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Private medication storage is unavailable." });
    await db.delete(caregiverMedicationChanges).where(and(eq(caregiverMedicationChanges.id, input.id), eq(caregiverMedicationChanges.userId, ctx.user.id)));
    return { success: true };
  }),

  listPlanShareLinks: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Private sharing is unavailable." });
    return db.select({ id: caregiverPlanShareLinks.id, recipientLabel: caregiverPlanShareLinks.recipientLabel, expiresAt: caregiverPlanShareLinks.expiresAt, revokedAt: caregiverPlanShareLinks.revokedAt, lastAccessedAt: caregiverPlanShareLinks.lastAccessedAt, accessCount: caregiverPlanShareLinks.accessCount, createdAt: caregiverPlanShareLinks.createdAt }).from(caregiverPlanShareLinks).where(eq(caregiverPlanShareLinks.userId, ctx.user.id)).orderBy(desc(caregiverPlanShareLinks.createdAt));
  }),

  createPlanShareLink: protectedProcedure.input(shareInput).mutation(async ({ ctx, input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Private sharing is unavailable." });
    const [plan] = await db.select().from(caregiverStartingPlans).where(eq(caregiverStartingPlans.userId, ctx.user.id)).limit(1);
    if (!plan) throw new TRPCError({ code: "BAD_REQUEST", message: "Save a private caregiver starting plan before sharing it." });
    const token = randomBytes(32).toString("base64url");
    const expiresAt = new Date(Date.now() + input.expiresInDays * 24 * 60 * 60 * 1000);
    await db.insert(caregiverPlanShareLinks).values({ userId: ctx.user.id, planId: plan.id, tokenHash: hashShareToken(token), recipientLabel: input.recipientLabel || null, expiresAt });
    return { token, expiresAt };
  }),

  revokePlanShareLink: protectedProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Private sharing is unavailable." });
    await db.update(caregiverPlanShareLinks).set({ revokedAt: new Date() }).where(and(eq(caregiverPlanShareLinks.id, input.id), eq(caregiverPlanShareLinks.userId, ctx.user.id), isNull(caregiverPlanShareLinks.revokedAt)));
    return { success: true };
  }),

  getSharedStartingPlan: publicProcedure.input(z.object({ token: z.string().min(32).max(128) })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Shared plan access is unavailable." });
    const [share] = await db.select({ id: caregiverPlanShareLinks.id, recipientLabel: caregiverPlanShareLinks.recipientLabel, situation: caregiverStartingPlans.situation, concernsJson: caregiverStartingPlans.concernsJson, supportNeed: caregiverStartingPlans.supportNeed, expiresAt: caregiverPlanShareLinks.expiresAt }).from(caregiverPlanShareLinks).innerJoin(caregiverStartingPlans, eq(caregiverPlanShareLinks.planId, caregiverStartingPlans.id)).where(and(eq(caregiverPlanShareLinks.tokenHash, hashShareToken(input.token)), isNull(caregiverPlanShareLinks.revokedAt), gt(caregiverPlanShareLinks.expiresAt, new Date()))).limit(1);
    if (!share) throw new TRPCError({ code: "NOT_FOUND", message: "This shared plan link is unavailable or has expired." });
    await db.update(caregiverPlanShareLinks).set({ lastAccessedAt: new Date(), accessCount: sql`${caregiverPlanShareLinks.accessCount} + 1` }).where(eq(caregiverPlanShareLinks.id, share.id));
    let concerns: string[] = [];
    try { const parsed = JSON.parse(share.concernsJson); concerns = Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : []; } catch { concerns = []; }
    return { recipientLabel: share.recipientLabel, situation: share.situation, concerns, supportNeed: share.supportNeed, expiresAt: share.expiresAt };
  }),
});
