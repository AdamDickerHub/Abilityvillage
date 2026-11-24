import { and, desc, eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { employmentOpportunities, familyStories, storyRemovalRequests } from "../../drizzle/schema";
import { getDb } from "../db";
import { notifyOwner } from "../_core/notification";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next();
});

const storyInput = z.object({
  title: z.string().min(8).max(256), content: z.string().min(100).max(12000),
  authorRole: z.enum(["parent", "self_advocate", "caregiver", "sibling", "professional", "other"]),
  displayName: z.string().min(1).max(128), identityPreference: z.enum(["first_name", "pseudonym", "anonymous"]),
  contactEmail: z.string().email().max(320), condition: z.string().max(128).optional(), lifeStage: z.string().max(128).optional(), region: z.string().max(128).optional(),
  photoPermission: z.boolean().default(false), publicationConsent: z.literal(true), websiteConfirm: z.string().max(512).optional(),
});

const employmentInput = z.object({
  organizationName: z.string().min(2).max(256), title: z.string().min(3).max(256), description: z.string().min(40).max(8000),
  industry: z.string().max(128).optional(), workArrangement: z.enum(["on_site", "hybrid", "remote", "flexible"]), country: z.string().min(2).max(128),
  stateOrProvince: z.string().max(128).optional(), city: z.string().max(128).optional(), applyUrl: z.string().url().max(1024),
  submitterName: z.string().min(2).max(128), submitterEmail: z.string().email().max(320), expiresAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), websiteConfirm: z.string().max(512).optional(),
});

export const migrationCommunityRouter = router({
  stories: router({
    list: publicProcedure.input(z.object({ role: z.string().optional(), condition: z.string().optional(), lifeStage: z.string().optional(), region: z.string().optional() }).optional()).query(async ({ input }) => {
      const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      // Public projection: approval of a story never exposes its private contact
      // email, administrative notes, follow-up dates or reviewer metadata.
      const rows = await db.select({ id: familyStories.id, title: familyStories.title, content: familyStories.content,
        authorRole: familyStories.authorRole, displayName: familyStories.displayName, identityPreference: familyStories.identityPreference,
        condition: familyStories.condition, lifeStage: familyStories.lifeStage, region: familyStories.region,
      }).from(familyStories).where(and(eq(familyStories.status, "approved"), eq(familyStories.publicationConsent, true))).orderBy(desc(familyStories.createdAt)).limit(100);
      return rows.filter(row => (!input?.role || row.authorRole === input.role) && (!input?.condition || row.condition === input.condition) && (!input?.lifeStage || row.lifeStage === input.lifeStage) && (!input?.region || row.region === input.region))
        .map(row => ({ ...row, displayName: row.identityPreference === "anonymous" ? "Anonymous" : row.displayName }));
    }),
    submit: publicProcedure.input(storyInput).mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const { websiteConfirm: _websiteConfirm, ...values } = input;
      await db.insert(familyStories).values(values);
      void notifyOwner({ title: "New Family Story Submission", content: `A ${input.authorRole} submitted “${input.title}” for review.` });
      void sendEmail({ to: input.contactEmail, subject: "We received your Ability Village story submission", text: `Thank you. Your story “${input.title}” is private and under review. It will not be published unless an administrator approves it.`, html: confirmationEmailShell("Your story is under review", `<p>Thank you for sharing <strong>${escapeEmailHtml(input.title)}</strong>.</p><p>Your story is private and under review. It will not be published unless an administrator approves it.</p>`) });
      return { success: true };
    }),
    requestRemoval: publicProcedure.input(z.object({ storyId: z.number().int().positive(), requesterEmail: z.string().email().max(320), reason: z.string().min(10).max(2000), websiteConfirm: z.string().max(512).optional() })).mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.insert(storyRemovalRequests).values({ storyId: input.storyId, requesterEmail: input.requesterEmail, reason: input.reason });
      void notifyOwner({ title: "Family Story Removal Request", content: `Story #${input.storyId} has a removal request from ${input.requesterEmail}.` });
      return { success: true };
    }),
    adminList: adminProcedure.query(async () => { const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" }); return db.select().from(familyStories).orderBy(desc(familyStories.createdAt)).limit(250); }),
    updateStatus: adminProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["needs_follow_up", "approved", "rejected", "removed"]), adminNotes: z.string().max(2000).optional(), followUpAt: z.coerce.date().nullable().optional() }).superRefine((input, ctx) => { if (input.status === "needs_follow_up" && !input.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A private follow-up note is required." }); if (input.status === "rejected" && !input.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." }); if (input.status === "needs_follow_up" && !input.followUpAt) ctx.addIssue({ code: "custom", path: ["followUpAt"], message: "A private follow-up date is required." }); })).mutation(async ({ input, ctx }) => { const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" }); await db.update(familyStories).set({ status: input.status, adminNotes: input.adminNotes ?? null, followUpAt: input.status === "needs_follow_up" ? input.followUpAt ?? null : null, reviewedByUserId: ctx.user.id, reviewedAt: new Date() }).where(eq(familyStories.id, input.id)); return { success: true }; }),
    adminRemovalRequests: adminProcedure.query(async () => { const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" }); return db.select().from(storyRemovalRequests).orderBy(desc(storyRemovalRequests.createdAt)).limit(250); }),
    updateRemoval: adminProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["needs_follow_up", "completed", "rejected"]), followUpAt: z.coerce.date().nullable().optional() }).superRefine((input, ctx) => { if (input.status === "needs_follow_up" && !input.followUpAt) ctx.addIssue({ code: "custom", path: ["followUpAt"], message: "A private follow-up date is required." }); })).mutation(async ({ input, ctx }) => { const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" }); await db.update(storyRemovalRequests).set({ status: input.status, followUpAt: input.status === "needs_follow_up" ? input.followUpAt ?? null : null, reviewedByUserId: ctx.user.id, reviewedAt: new Date() }).where(eq(storyRemovalRequests.id, input.id)); return { success: true }; }),
  }),
  employment: router({
    list: publicProcedure.input(z.object({ country: z.string().optional(), workArrangement: z.enum(["on_site", "hybrid", "remote", "flexible"]).optional(), industry: z.string().optional() }).optional()).query(async ({ input }) => {
      const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const rows = await db.select().from(employmentOpportunities).where(eq(employmentOpportunities.status, "approved")).orderBy(desc(employmentOpportunities.createdAt)).limit(200);
      const today = new Date().toISOString().slice(0, 10);
      return rows.filter(row => row.expiresAt >= today && (!input?.country || row.country === input.country) && (!input?.workArrangement || row.workArrangement === input.workArrangement) && (!input?.industry || row.industry === input.industry));
    }),
    submit: publicProcedure.input(employmentInput).mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      if (input.expiresAt < new Date().toISOString().slice(0, 10)) throw new TRPCError({ code: "BAD_REQUEST", message: "The opportunity expiration date must be in the future." });
      const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const { websiteConfirm: _websiteConfirm, ...values } = input; await db.insert(employmentOpportunities).values(values);
      void notifyOwner({ title: "New Employment Opportunity Submission", content: `${input.organizationName} submitted “${input.title}” for review.` });
      void sendEmail({ to: input.submitterEmail, subject: "We received your Ability Village employment opportunity", text: `Thank you. “${input.title}” is under review and will not be public unless an administrator approves it.`, html: confirmationEmailShell("Your opportunity is under review", `<p>Thank you for submitting <strong>${escapeEmailHtml(input.title)}</strong>.</p><p>It will not be public unless an administrator approves it.</p>`) });
      return { success: true };
    }),
    adminList: adminProcedure.query(async () => { const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" }); return db.select().from(employmentOpportunities).orderBy(desc(employmentOpportunities.createdAt)).limit(250); }),
    updateStatus: adminProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["needs_follow_up", "approved", "rejected", "expired"]), adminNotes: z.string().max(2000).optional(), followUpAt: z.coerce.date().nullable().optional() }).superRefine((input, ctx) => { if (input.status === "needs_follow_up" && !input.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A private follow-up note is required." }); if (input.status === "rejected" && !input.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." }); if (input.status === "needs_follow_up" && !input.followUpAt) ctx.addIssue({ code: "custom", path: ["followUpAt"], message: "A private follow-up date is required." }); })).mutation(async ({ input, ctx }) => { const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" }); await db.update(employmentOpportunities).set({ status: input.status, adminNotes: input.adminNotes ?? null, followUpAt: input.status === "needs_follow_up" ? input.followUpAt ?? null : null, reviewedByUserId: ctx.user.id, reviewedAt: new Date() }).where(eq(employmentOpportunities.id, input.id)); return { success: true }; }),
  }),
});
