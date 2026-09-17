import { TRPCError } from "@trpc/server";
import { count, desc, eq, like, or } from "drizzle-orm";
import { createHash } from "node:crypto";
import { z } from "zod";
import {
  dentalAccessProfessionalFeedback,
  dentalAccessStories,
  dentalPetitionSignatures,
  dentalPetitionShareActivity,
} from "../../drizzle/schema";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";
import { notifyOwner } from "../_core/notification";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { getDb } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const supporterTypes = [
  "individual",
  "family_or_caregiver",
  "dental_professional",
  "educator",
  "healthcare_professional",
  "advocate",
  "community_member",
  "other",
] as const;

const storySupporterTypes = [
  "individual",
  "parent_or_caregiver",
  "guardian",
  "foster_family",
  "dental_professional",
  "dental_hygienist",
  "healthcare_worker",
  "advocate",
  "other",
] as const;

const professionalRoles = [
  "dentist",
  "dental_hygienist",
  "clinic",
  "hospital_program",
  "university_clinic",
  "community_health_center",
  "other",
] as const;

const shareActivityTypes = [
  "email", "facebook", "x", "linkedin", "copy_link", "caption_copy", "flyer_download",
] as const;

const editorProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin" && ctx.user.role !== "editor") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Editor access required" });
  }
  return next();
});

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
  }
  return next();
});

const trimOptional = (value: string | undefined) => value?.trim() || undefined;
const emailHash = (email: string) => createHash("sha256").update(email.trim().toLowerCase()).digest("hex");

async function signatureCount() {
  const db = await getDb();
  if (!db) return 0;
  const [result] = await db.select({ total: count() }).from(dentalPetitionSignatures);
  return Number(result?.total ?? 0);
}

async function shareActivitySummary() {
  const db = await getDb();
  if (!db) return { shareActions: 0, flyerDownloads: 0, totalInteractions: 0 };
  const rows = await db
    .select({ actionType: dentalPetitionShareActivity.actionType, total: count() })
    .from(dentalPetitionShareActivity)
    .groupBy(dentalPetitionShareActivity.actionType);
  const totals = Object.fromEntries(rows.map(row => [row.actionType, Number(row.total ?? 0)]));
  const flyerDownloads = Number(totals.flyer_download ?? 0);
  const shareActions = shareActivityTypes
    .filter(action => action !== "flyer_download")
    .reduce((sum, action) => sum + Number(totals[action] ?? 0), 0);
  return { shareActions, flyerDownloads, totalInteractions: shareActions + flyerDownloads };
}

export const dentalAccessRouter = router({
  publicSummary: publicProcedure.query(async () => ({ signatureCount: await signatureCount() })),

  publicActivitySummary: publicProcedure.query(shareActivitySummary),

  recordShareActivity: publicProcedure
    .input(z.object({ actionType: z.enum(shareActivityTypes) }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Campaign activity is temporarily unavailable." });
      await db.insert(dentalPetitionShareActivity).values({ actionType: input.actionType });
      return shareActivitySummary();
    }),

  signPetition: publicProcedure
    .input(z.object({
      fullName: z.string().trim().min(2).max(256),
      email: z.string().trim().email().max(320),
      supporterType: z.enum(supporterTypes),
      country: z.string().trim().max(128).optional(),
      stateProvince: z.string().trim().max(128).optional(),
      petitionConsent: z.literal(true),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) {
        return { success: true, blocked: true, alreadySigned: false, signatureCount: await signatureCount() };
      }
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Petition signing is temporarily unavailable." });
      const hash = emailHash(input.email);
      const [existing] = await db.select({ id: dentalPetitionSignatures.id }).from(dentalPetitionSignatures).where(eq(dentalPetitionSignatures.emailHash, hash)).limit(1);
      if (existing) return { success: true, blocked: false, alreadySigned: true, signatureCount: await signatureCount() };

      const result = await db.insert(dentalPetitionSignatures).values({
        fullName: input.fullName.trim(),
        email: input.email.trim().toLowerCase(),
        emailHash: hash,
        supporterType: input.supporterType,
        country: trimOptional(input.country) ?? null,
        stateProvince: trimOptional(input.stateProvince) ?? null,
      });
      const signatureId = Number(result[0].insertId);
      void notifyOwner({
        title: "New Dental Access petition signature",
        content: `Private petition signature #${signatureId} was received from ${input.fullName.trim()}.`,
        review: { queueLabel: "Dental Access campaign", itemLabel: `Petition signature #${signatureId}`, reviewUrl: "https://abilityvillage.com/editors/dental-access" },
      });
      void sendEmail({
        to: input.email.trim(),
        subject: "Thank you for supporting Dental Access for Every Ability",
        text: `Thank you, ${input.fullName.trim()}. We received your petition signature. Ability Village shows only an aggregate supporter count; your name and email are not displayed publicly.`,
        html: confirmationEmailShell("Thank you for adding your name", `<p>Thank you, ${escapeEmailHtml(input.fullName.trim())}. We received your petition signature.</p><p>Ability Village shows only an aggregate supporter count. Your name and email are not displayed publicly.</p>`),
      });
      return { success: true, blocked: false, alreadySigned: false, signatureCount: await signatureCount() };
    }),

  submitStory: publicProcedure
    .input(z.object({
      firstName: z.string().trim().max(128).optional(),
      email: z.string().trim().email().max(320),
      supporterType: z.enum(storySupporterTypes),
      country: z.string().trim().max(128).optional(),
      stateProvince: z.string().trim().max(128).optional(),
      story: z.string().trim().min(30).max(12_000),
      visibilityPreference: z.enum(["private", "anonymous", "first_name_only", "public"]),
      contactPermission: z.boolean().default(false),
      storyConsent: z.literal(true),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Story submission is temporarily unavailable." });
      const result = await db.insert(dentalAccessStories).values({
        firstName: trimOptional(input.firstName) ?? null,
        email: input.email.trim().toLowerCase(),
        supporterType: input.supporterType,
        country: trimOptional(input.country) ?? null,
        stateProvince: trimOptional(input.stateProvince) ?? null,
        story: input.story.trim(),
        visibilityPreference: input.visibilityPreference,
        contactPermission: input.contactPermission,
      });
      const storyId = Number(result[0].insertId);
      void notifyOwner({
        title: "New private dental access story",
        content: `Story #${storyId} is awaiting review. Visibility preference: ${input.visibilityPreference.replaceAll("_", " ")}.`,
        review: { queueLabel: "Dental Access campaign", itemLabel: `Private story #${storyId}`, reviewUrl: "https://abilityvillage.com/editors/dental-access" },
      });
      void sendEmail({
        to: input.email.trim(),
        subject: "We received your private dental access story",
        text: "Thank you for sharing. Your story is private and will not be published automatically. Ability Village will honor the visibility preference you selected and will contact you only if you gave permission.",
        html: confirmationEmailShell("Your dental access story is private", "<p>Thank you for sharing your experience.</p><p>Your story is private and will not be published automatically. Ability Village will honor the visibility preference you selected and will contact you only if you gave permission.</p>"),
      });
      return { success: true, blocked: false, storyId };
    }),

  submitProfessionalFeedback: publicProcedure
    .input(z.object({
      name: z.string().trim().min(2).max(256),
      email: z.string().trim().email().max(320),
      organization: z.string().trim().max(256).optional(),
      professionalRole: z.enum(professionalRoles),
      country: z.string().trim().max(128).optional(),
      stateProvince: z.string().trim().max(128).optional(),
      barriers: z.string().trim().min(20).max(8_000),
      supportNeeded: z.string().trim().max(8_000).optional(),
      listingInterest: z.boolean().default(false),
      professionalConsent: z.literal(true),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Professional feedback is temporarily unavailable." });
      const result = await db.insert(dentalAccessProfessionalFeedback).values({
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        organization: trimOptional(input.organization) ?? null,
        professionalRole: input.professionalRole,
        country: trimOptional(input.country) ?? null,
        stateProvince: trimOptional(input.stateProvince) ?? null,
        barriers: input.barriers.trim(),
        supportNeeded: trimOptional(input.supportNeeded) ?? null,
        listingInterest: input.listingInterest,
      });
      const feedbackId = Number(result[0].insertId);
      void notifyOwner({
        title: "New Dental Access professional feedback",
        content: `Professional feedback #${feedbackId} is awaiting review.`,
        review: { queueLabel: "Dental Access campaign", itemLabel: `Professional feedback #${feedbackId}`, reviewUrl: "https://abilityvillage.com/editors/dental-access" },
      });
      void sendEmail({
        to: input.email.trim(),
        subject: "We received your Dental Access professional feedback",
        text: "Thank you for sharing what would help your practice serve more people with disabilities and special healthcare needs. Your response is private and does not create a public listing. If you asked to be listed, you can complete the separate listing application.",
        html: confirmationEmailShell("Thank you for adding your professional perspective", "<p>Thank you for sharing what would help your practice serve more people with disabilities and special healthcare needs.</p><p>Your response is private and does not create a public listing. If you asked to be listed, you can complete the separate listing application.</p>"),
      });
      return { success: true, blocked: false, feedbackId };
    }),

  editorSummary: editorProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { signatureCount: 0, pendingStories: 0, pendingProfessionalFeedback: 0 };
    const [signatures] = await db.select({ total: count() }).from(dentalPetitionSignatures);
    const [stories] = await db.select({ total: count() }).from(dentalAccessStories).where(eq(dentalAccessStories.status, "pending_review"));
    const [professionals] = await db.select({ total: count() }).from(dentalAccessProfessionalFeedback).where(eq(dentalAccessProfessionalFeedback.status, "pending_review"));
    return { signatureCount: Number(signatures?.total ?? 0), pendingStories: Number(stories?.total ?? 0), pendingProfessionalFeedback: Number(professionals?.total ?? 0) };
  }),

  /**
   * The admin dashboard is the single purpose-built place for a complete signer
   * list. It intentionally omits the email hash and is never available on a
   * public or editor-only route.
   */
  adminListSignatures: adminProcedure.input(z.object({
    page: z.number().int().min(0).default(0),
    pageSize: z.number().int().min(10).max(100).default(25),
    search: z.string().trim().max(160).optional(),
  })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return { items: [], total: 0, page: input.page, pageSize: input.pageSize };
    const query = input.search?.trim();
    const where = query
      ? or(
        like(dentalPetitionSignatures.fullName, `%${query}%`),
        like(dentalPetitionSignatures.email, `%${query}%`),
        like(dentalPetitionSignatures.country, `%${query}%`),
        like(dentalPetitionSignatures.stateProvince, `%${query}%`),
      )
      : undefined;
    const [totalRow] = await db.select({ total: count() }).from(dentalPetitionSignatures).where(where);
    const items = await db.select({
      id: dentalPetitionSignatures.id,
      fullName: dentalPetitionSignatures.fullName,
      email: dentalPetitionSignatures.email,
      supporterType: dentalPetitionSignatures.supporterType,
      country: dentalPetitionSignatures.country,
      stateProvince: dentalPetitionSignatures.stateProvince,
      consentedAt: dentalPetitionSignatures.consentedAt,
      createdAt: dentalPetitionSignatures.createdAt,
    }).from(dentalPetitionSignatures).where(where).orderBy(desc(dentalPetitionSignatures.createdAt)).limit(input.pageSize).offset(input.page * input.pageSize);
    return { items, total: Number(totalRow?.total ?? 0), page: input.page, pageSize: input.pageSize };
  }),

  editorListStories: editorProcedure.input(z.object({ status: z.enum(["pending_review", "reviewing", "approved", "not_approved", "all"]).default("pending_review") })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(dentalAccessStories).where(input.status === "all" ? undefined : eq(dentalAccessStories.status, input.status)).orderBy(desc(dentalAccessStories.createdAt)).limit(250);
  }),

  editorListProfessionalFeedback: editorProcedure.input(z.object({ status: z.enum(["pending_review", "reviewing", "reviewed", "all"]).default("pending_review") })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(dentalAccessProfessionalFeedback).where(input.status === "all" ? undefined : eq(dentalAccessProfessionalFeedback.status, input.status)).orderBy(desc(dentalAccessProfessionalFeedback.createdAt)).limit(250);
  }),

  reviewStory: editorProcedure.input(z.object({
    id: z.number().int().positive(),
    status: z.enum(["reviewing", "approved", "not_approved"]),
    editorNotes: z.string().trim().max(4_000).optional(),
  }).superRefine((value, ctx) => {
    if (value.status === "not_approved" && !value.editorNotes) ctx.addIssue({ code: "custom", path: ["editorNotes"], message: "A private editor note is required when closing a story." });
  })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Story review is temporarily unavailable." });
    const [story] = await db.select({ id: dentalAccessStories.id }).from(dentalAccessStories).where(eq(dentalAccessStories.id, input.id)).limit(1);
    if (!story) throw new TRPCError({ code: "NOT_FOUND", message: "Dental access story not found." });
    await db.update(dentalAccessStories).set({ status: input.status, editorNotes: trimOptional(input.editorNotes) ?? null, reviewedByUserId: ctx.user.id, reviewedAt: new Date() }).where(eq(dentalAccessStories.id, input.id));
    return { success: true, status: input.status };
  }),

  reviewProfessionalFeedback: editorProcedure.input(z.object({
    id: z.number().int().positive(),
    status: z.enum(["reviewing", "reviewed"]),
    editorNotes: z.string().trim().max(4_000).optional(),
  })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Professional feedback review is temporarily unavailable." });
    const [feedback] = await db.select({ id: dentalAccessProfessionalFeedback.id }).from(dentalAccessProfessionalFeedback).where(eq(dentalAccessProfessionalFeedback.id, input.id)).limit(1);
    if (!feedback) throw new TRPCError({ code: "NOT_FOUND", message: "Dental professional feedback not found." });
    await db.update(dentalAccessProfessionalFeedback).set({ status: input.status, editorNotes: trimOptional(input.editorNotes) ?? null, reviewedByUserId: ctx.user.id, reviewedAt: new Date() }).where(eq(dentalAccessProfessionalFeedback.id, input.id));
    return { success: true, status: input.status };
  }),
});
