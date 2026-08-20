import { z } from "zod";
import { router, publicProcedure, protectedProcedure, adminProcedure } from "../_core/trpc";
import { getDb } from "../db";
import { communityQuestions, communityAnswers, communityUpvotes } from "../../drizzle/schema";
import { eq, desc, and, sql, ne } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { notifyOwner } from "../_core/notification";

export const communityRouter = router({
  // List questions with optional filters
  listQuestions: publicProcedure
    .input(z.object({
      conditionTag: z.string().optional(),
      region: z.string().optional(),
      roleTag: z.string().optional(),
      limit: z.number().min(1).max(50).default(20),
      offset: z.number().min(0).default(0),
    }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const conditions = [eq(communityQuestions.status, "active")];
      if (input.conditionTag) conditions.push(eq(communityQuestions.conditionTag, input.conditionTag));
      if (input.region) conditions.push(eq(communityQuestions.region, input.region));
      if (input.roleTag) conditions.push(eq(communityQuestions.roleTag, input.roleTag));

      const questions = await db
        .select()
        .from(communityQuestions)
        .where(and(...conditions))
        .orderBy(desc(communityQuestions.pinned), desc(communityQuestions.createdAt))
        .limit(input.limit)
        .offset(input.offset);

      const total = await db
        .select({ count: sql<number>`count(*)` })
        .from(communityQuestions)
        .where(and(...conditions));

      return { questions, total: total[0]?.count ?? 0 };
    }),

  // Get single question with answers
  getQuestion: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [question] = await db
        .select()
        .from(communityQuestions)
        .where(and(eq(communityQuestions.id, input.id), eq(communityQuestions.status, "active")));

      if (!question) throw new TRPCError({ code: "NOT_FOUND", message: "Question not found" });

      const answers = await db
        .select()
        .from(communityAnswers)
        .where(and(eq(communityAnswers.questionId, input.id), eq(communityAnswers.status, "approved")))
        .orderBy(desc(communityAnswers.isAccepted), desc(communityAnswers.upvotes), desc(communityAnswers.createdAt));

      return { question, answers };
    }),

  // Post a question (auth optional — anonymous allowed)
  postQuestion: publicProcedure
    .input(z.object({
      title: z.string().min(10).max(500),
      body: z.string().min(20).max(5000),
      authorName: z.string().min(1).max(128).default("Anonymous"),
      conditionTag: z.string().max(128).optional(),
      region: z.string().max(64).optional(),
      roleTag: z.string().max(64).optional(),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { id: 0, blocked: true };
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const userId = ctx.user?.id ?? null;
      const authorName = ctx.user?.name ?? input.authorName;

      const [result] = await db.insert(communityQuestions).values({
        userId,
        authorName,
        title: input.title,
        body: input.body,
        conditionTag: input.conditionTag ?? null,
        region: input.region ?? null,
        roleTag: input.roleTag ?? null,
      });

      void notifyOwner({
        title: "New community question awaiting approval",
        content: `“${input.title}” was submitted by ${authorName} and remains private until an administrator approves it.`,
      });

      return { id: result.insertId };
    }),

  // Post an answer
  postAnswer: publicProcedure
    .input(z.object({
      questionId: z.number(),
      body: z.string().min(10).max(5000),
      authorName: z.string().min(1).max(128).default("Anonymous"),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const userId = ctx.user?.id ?? null;
      const authorName = ctx.user?.name ?? input.authorName;

      // Verify question exists
      const [question] = await db
        .select({ id: communityQuestions.id })
        .from(communityQuestions)
        .where(and(eq(communityQuestions.id, input.questionId), eq(communityQuestions.status, "active")));
      if (!question) throw new TRPCError({ code: "NOT_FOUND", message: "Question not found" });

      await db.insert(communityAnswers).values({
        questionId: input.questionId,
        userId,
        authorName,
        body: input.body,
      });
      void notifyOwner({
        title: "New community answer awaiting approval",
        content: `An answer from ${authorName} was submitted for community question #${input.questionId}. It remains private until an administrator approves it.`,
      });

      return { success: true };
    }),

  // Upvote a question or answer (requires auth)
  upvote: protectedProcedure
    .input(z.object({
      targetType: z.enum(["question", "answer"]),
      targetId: z.number(),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      // Check for existing upvote
      const [existing] = await db
        .select()
        .from(communityUpvotes)
        .where(and(
          eq(communityUpvotes.userId, ctx.user.id),
          eq(communityUpvotes.targetType, input.targetType),
          eq(communityUpvotes.targetId, input.targetId),
        ));

      if (existing) {
        // Remove upvote (toggle)
        await db.delete(communityUpvotes).where(eq(communityUpvotes.id, existing.id));
        if (input.targetType === "question") {
          await db.update(communityQuestions).set({ upvotes: sql`GREATEST(0, ${communityQuestions.upvotes} - 1)` }).where(eq(communityQuestions.id, input.targetId));
        } else {
          await db.update(communityAnswers).set({ upvotes: sql`GREATEST(0, ${communityAnswers.upvotes} - 1)` }).where(eq(communityAnswers.id, input.targetId));
        }
        return { voted: false };
      }

      // Add upvote
      await db.insert(communityUpvotes).values({ userId: ctx.user.id, targetType: input.targetType, targetId: input.targetId });
      if (input.targetType === "question") {
        await db.update(communityQuestions).set({ upvotes: sql`${communityQuestions.upvotes} + 1` }).where(eq(communityQuestions.id, input.targetId));
      } else {
        await db.update(communityAnswers).set({ upvotes: sql`${communityAnswers.upvotes} + 1` }).where(eq(communityAnswers.id, input.targetId));
      }
      return { voted: true };
    }),

  // Get user's upvoted IDs (for UI state)
  myUpvotes: protectedProcedure
    .input(z.object({ targetType: z.enum(["question", "answer"]) }))
    .query(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const votes = await db
        .select({ targetId: communityUpvotes.targetId })
        .from(communityUpvotes)
        .where(and(eq(communityUpvotes.userId, ctx.user.id), eq(communityUpvotes.targetType, input.targetType)));
      return votes.map(v => v.targetId);
    }),

  // ─── Admin procedures ─────────────────────────────────────────────────────

  listPendingQuestions: adminProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(communityQuestions)
        .where(eq(communityQuestions.status, "pending"))
        .orderBy(desc(communityQuestions.createdAt));
    }),

  approveQuestion: adminProcedure
    .input(z.object({ id: z.number(), approve: z.boolean(), adminNotes: z.string().max(3_000).optional() }).superRefine((value, ctx) => {
      if (!value.approve && !value.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) return;
      await db.update(communityQuestions)
        .set({ status: input.approve ? "active" : "rejected", adminNotes: input.adminNotes?.trim() || null, reviewedByUserId: ctx.user.id, reviewedAt: new Date(), updatedAt: new Date() })
        .where(eq(communityQuestions.id, input.id));
    }),

  listPendingAnswers: adminProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(communityAnswers)
        .where(eq(communityAnswers.status, "pending"))
        .orderBy(desc(communityAnswers.createdAt));
    }),

  approveAnswer: adminProcedure
    .input(z.object({ id: z.number(), approve: z.boolean(), adminNotes: z.string().max(3_000).optional() }).superRefine((value, ctx) => {
      if (!value.approve && !value.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) return;
      const [answer] = await db.select().from(communityAnswers).where(eq(communityAnswers.id, input.id)).limit(1);
      if (!answer) throw new TRPCError({ code: "NOT_FOUND", message: "Answer not found" });
      await db.update(communityAnswers)
        .set({ status: input.approve ? "approved" : "rejected", adminNotes: input.adminNotes?.trim() || null, reviewedByUserId: ctx.user.id, reviewedAt: new Date(), updatedAt: new Date() })
        .where(eq(communityAnswers.id, input.id));
      if (input.approve && answer.status === "pending") {
        await db
          .update(communityQuestions)
          .set({ answerCount: sql`${communityQuestions.answerCount} + 1` })
          .where(eq(communityQuestions.id, answer.questionId));
      }
    }),

  // Report content (public — no auth required)
  reportContent: publicProcedure
    .input(z.object({
      contentType: z.enum(["question", "answer", "review"]),
      contentId: z.number().int().positive(),
      reason: z.enum(["spam", "offensive", "misinformation", "harassment", "other"]),
      details: z.string().max(500).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("DB unavailable");
      const { contentReports } = await import("../../drizzle/schema");
      const ip = (ctx as any).req?.ip || (ctx as any).req?.headers?.["x-forwarded-for"] || "unknown";
      await db.insert(contentReports).values({
        contentType: input.contentType,
        contentId: input.contentId,
        reason: input.reason,
        details: input.details,
        reporterIp: String(ip).slice(0, 64),
        status: "pending",
        createdAt: new Date(),
      });
      void notifyOwner({
        title: "New community content report",
        content: `A ${input.reason} report was submitted for ${input.contentType} #${input.contentId}. It requires administrator review.`,
      });
      return { success: true };
    }),
});
