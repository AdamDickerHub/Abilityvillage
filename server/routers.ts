import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import {
  createPracticeSubmission,
  getPracticeSubmissions,
  updateSubmissionStatus,
  getApprovedListings,
  getPublishedBlogPosts,
  getBlogPostBySlug,
  getAllBlogPosts,
  createBlogPost,
  updateBlogPostCoverImage,
} from "./db";
import { notifyOwner } from "./_core/notification";
import { storagePut } from "./storage";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  practice: router({
    submit: publicProcedure
      .input(z.object({
        firstName: z.string().min(1).max(128),
        lastName: z.string().min(1).max(128),
        email: z.string().email().max(320),
        phone: z.string().max(32).optional(),
        organization: z.string().max(256).optional(),
        title: z.string().max(128).optional(),
        practiceType: z.enum(["therapist","psychologist","physician","dentist","social_worker","educator","advocate","organization","foster_agency","other"]),
        specialties: z.string().max(1000).optional(),
        conditions: z.string().max(2000).optional(),
        address: z.string().max(512).optional(),
        city: z.string().max(128).optional(),
        state: z.string().max(64).optional(),
        country: z.enum(["usa","canada","uk","europe"]),
        postalCode: z.string().max(20).optional(),
        lat: z.string().max(32).optional(),
        lng: z.string().max(32).optional(),
        website: z.string().max(512).optional(),
        bio: z.string().max(3000).optional(),
        imageUrl: z.string().max(512).optional(),
        imageKey: z.string().max(512).optional(),
      }))
      .mutation(async ({ input }) => {
        await createPracticeSubmission({ ...input, status: "pending" });
        await notifyOwner({
          title: "New Practice Submission",
          content: `${input.firstName} ${input.lastName} (${input.email}) submitted a ${input.practiceType} listing from ${input.city ?? "unknown"}, ${input.country.toUpperCase()}.`,
        });
        return { success: true };
      }),

    // Upload a logo/photo for a practice submission — returns the storage URL
    uploadImage: publicProcedure
      .input(z.object({
        filename: z.string().max(256),
        mimeType: z.string().max(64),
        base64Data: z.string().max(5_000_000), // ~3.75 MB raw file
      }))
      .mutation(async ({ input }) => {
        const buffer = Buffer.from(input.base64Data, "base64");
        const ext = input.filename.split(".").pop() ?? "jpg";
        const { key, url } = await storagePut(
          `practice-logos/${Date.now()}.${ext}`,
          buffer,
          input.mimeType,
        );
        return { key, url };
      }),

    getApproved: publicProcedure.query(async () => getApprovedListings()),

    getAll: adminProcedure
      .input(z.object({ status: z.enum(["pending","approved","rejected","all"]).optional() }))
      .query(async ({ input }) => {
        const status = input.status === "all" || !input.status ? undefined : input.status;
        return getPracticeSubmissions(status);
      }),

    updateStatus: adminProcedure
      .input(z.object({ id: z.number(), status: z.enum(["approved","rejected"]), adminNotes: z.string().optional() }))
      .mutation(async ({ input }) => {
        await updateSubmissionStatus(input.id, input.status, input.adminNotes);
        return { success: true };
      }),
  }),

  blog: router({
    getPosts: publicProcedure
      .input(z.object({ category: z.string().optional() }))
      .query(async ({ input }) => getPublishedBlogPosts(input.category)),

    getPost: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const post = await getBlogPostBySlug(input.slug);
        if (!post) throw new TRPCError({ code: "NOT_FOUND" });
        return post;
      }),

    getAll: adminProcedure.query(async () => getAllBlogPosts()),

    create: adminProcedure
      .input(z.object({
        slug: z.string().min(1).max(256),
        title: z.string().min(1).max(512),
        excerpt: z.string().max(1000).optional(),
        content: z.string().min(1),
        category: z.enum(["advocacy","legislation","research","technology","caregiving","education","health","community","veterans","foster_care"]),
        tags: z.string().max(500).optional(),
        author: z.string().max(128).optional(),
        coverImage: z.string().max(512).optional(),
        published: z.boolean().optional(),
        readingTime: z.number().optional(),
        country: z.enum(["all","usa","canada","uk","europe"]).optional(),
      }))
      .mutation(async ({ input }) => {
        await createBlogPost({ ...input, published: input.published ?? false, publishedAt: input.published ? new Date() : null });
        return { success: true };
      }),

    updateCoverImage: adminProcedure
      .input(z.object({
        slug: z.string().min(1).max(256),
        coverImage: z.string().min(1).max(512),
      }))
      .mutation(async ({ input }) => {
        await updateBlogPostCoverImage(input.slug, input.coverImage);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
