import { z } from "zod";
import { router, publicProcedure, protectedProcedure, adminProcedure } from "../_core/trpc";
import { getDb } from "../db";
import { professionalReviews } from "../../drizzle/schema";
import { eq, desc, and, sql, avg } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { notifyOwner } from "../_core/notification";

export const reviewsRouter = router({
  // Get reviews for a listing
  getReviews: publicProcedure
    .input(z.object({ listingId: z.string(), limit: z.number().min(1).max(20).default(10) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      const reviews = await db
        .select()
        .from(professionalReviews)
        .where(and(eq(professionalReviews.listingId, input.listingId), eq(professionalReviews.status, "approved")))
        .orderBy(desc(professionalReviews.helpfulCount), desc(professionalReviews.createdAt))
        .limit(input.limit);

      const stats = await db
        .select({
          avgRating: avg(professionalReviews.rating),
          count: sql<number>`count(*)`,
        })
        .from(professionalReviews)
        .where(and(eq(professionalReviews.listingId, input.listingId), eq(professionalReviews.status, "approved")));

      return {
        reviews,
        avgRating: parseFloat(stats[0]?.avgRating ?? "0") || 0,
        count: stats[0]?.count ?? 0,
      };
    }),

  // Post a review (anonymous allowed)
  postReview: publicProcedure
    .input(z.object({
      listingId: z.string().min(1).max(256),
      reviewerName: z.string().min(1).max(128).default("Anonymous"),
      reviewerRole: z.string().max(64).optional(),
      rating: z.number().min(1).max(5),
      title: z.string().max(256).optional(),
      body: z.string().min(10).max(2000),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      const userId = ctx.user?.id ?? null;
      const reviewerName = ctx.user?.name ?? input.reviewerName;

      await db.insert(professionalReviews).values({
        listingId: input.listingId,
        userId,
        reviewerName,
        reviewerRole: input.reviewerRole ?? null,
        rating: input.rating,
        title: input.title ?? null,
        body: input.body,
        status: "pending",
      });
      void notifyOwner({
        title: "New professional review awaiting approval",
        content: `A ${input.rating}-star review for listing ${input.listingId} was submitted by ${reviewerName}. It remains private until an administrator approves it.`,
      });

      return { success: true };
    }),

  // Mark a review as helpful
  markHelpful: protectedProcedure
    .input(z.object({ reviewId: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      await db
        .update(professionalReviews)
        .set({ helpfulCount: sql`${professionalReviews.helpfulCount} + 1` })
        .where(eq(professionalReviews.id, input.reviewId));

      return { success: true };
    }),

  listPendingReviews: adminProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(professionalReviews)
        .where(eq(professionalReviews.status, "pending"))
        .orderBy(desc(professionalReviews.createdAt));
    }),

  approveReview: adminProcedure
    .input(z.object({ id: z.number(), approve: z.boolean(), adminNotes: z.string().max(3_000).optional() }).superRefine((value, ctx) => {
      if (!value.approve && !value.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) return;
      await db.update(professionalReviews)
        .set({ status: input.approve ? "approved" : "rejected", adminNotes: input.adminNotes?.trim() || null, reviewedByUserId: ctx.user.id, reviewedAt: new Date(), updatedAt: new Date() })
        .where(eq(professionalReviews.id, input.id));
    }),
});
