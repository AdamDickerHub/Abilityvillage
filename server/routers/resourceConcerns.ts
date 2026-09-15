import { TRPCError } from "@trpc/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { resourceConcerns } from "../../drizzle/schema";
import { getDb } from "../db";
import { notifyOwner } from "../_core/notification";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const editorProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin" && ctx.user.role !== "editor") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Editor access required" });
  }
  return next();
});

const concernInput = z.object({
  resourceName: z.string().trim().min(2).max(256),
  resourceReference: z.string().trim().url().max(1024).optional(),
  concernType: z.enum(["accuracy", "accessibility", "representation", "safety_respect", "sponsorship_disclosure", "other"]),
  message: z.string().trim().min(20).max(8_000),
  submitterName: z.string().trim().max(256).optional(),
  submitterEmail: z.string().trim().email().max(320).optional(),
});

const reviewInput = z.object({
  id: z.number().int().positive(),
  status: z.enum(["reviewing", "resolved", "not_actionable"]),
  editorNotes: z.string().trim().max(4_000).optional(),
}).superRefine((value, context) => {
  if (["resolved", "not_actionable"].includes(value.status) && !value.editorNotes) {
    context.addIssue({ code: "custom", path: ["editorNotes"], message: "A private editor note is required when closing a concern." });
  }
});

export const resourceConcernsRouter = router({
  submit: publicProcedure.input(concernInput).mutation(async ({ input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Resource concern intake is temporarily unavailable." });
    const result = await db.insert(resourceConcerns).values({
      resourceName: input.resourceName,
      resourceReference: input.resourceReference || null,
      concernType: input.concernType,
      message: input.message,
      submitterName: input.submitterName || null,
      submitterEmail: input.submitterEmail || null,
      status: "new",
    });
    const concernId = Number(result[0].insertId);
    void notifyOwner({
      title: "New resource concern requires review",
      content: `Concern #${concernId}: ${input.concernType.replaceAll("_", " ")} report about “${input.resourceName}”.`,
      review: { queueLabel: "Resource Concern Queue", itemLabel: `Resource concern #${concernId} — ${input.resourceName}`, reviewUrl: `https://abilityvillage.com/editors/resource-concerns` },
    });
    return { success: true, concernId };
  }),

  editorList: editorProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(resourceConcerns).orderBy(desc(resourceConcerns.createdAt)).limit(300);
  }),

  review: editorProcedure.input(reviewInput).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Resource concern review is temporarily unavailable." });
    const [concern] = await db.select({ id: resourceConcerns.id }).from(resourceConcerns).where(eq(resourceConcerns.id, input.id)).limit(1);
    if (!concern) throw new TRPCError({ code: "NOT_FOUND", message: "Resource concern not found." });
    const now = new Date();
    await db.update(resourceConcerns).set({
      status: input.status,
      editorNotes: input.editorNotes?.trim() || null,
      reviewedByUserId: ctx.user.id,
      reviewedAt: now,
      resolvedAt: input.status === "resolved" || input.status === "not_actionable" ? now : null,
    }).where(eq(resourceConcerns.id, input.id));
    return { success: true, status: input.status };
  }),
});
