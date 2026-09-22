import { z } from "zod";
import { desc, eq } from "drizzle-orm";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { veteransDirectorySubmissions } from "../../drizzle/schema";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { notifyOwner, sendApplicantDecisionEmail } from "../_core/notification";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";
import { VETERANS_SUBMISSION_STATUSES } from "../../shared/veteransDirectory";

const listOf = (max: number) => z.array(z.string().min(1).max(160)).max(max).default([]);

const submissionSchema = z.object({
  organizationName: z.string().min(2).max(256),
  website: z.string().url().max(1024).optional().or(z.literal("")),
  contactName: z.string().min(2).max(256),
  contactEmail: z.string().email().max(320),
  phone: z.string().max(64).optional(),
  socialLinks: listOf(6),
  organizationType: z.string().min(2).max(128),
  militaryConnections: listOf(8),
  militaryConnectionDetails: z.string().max(500).optional(),
  publicMilitaryConnection: z.boolean().default(false),
  audiences: listOf(24),
  services: listOf(32),
  serviceAreas: listOf(8),
  deliveryModes: listOf(6),
  areasServed: z.string().max(1_000).optional(),
  costOptions: listOf(12),
  eligibilityOptions: listOf(16),
  eligibilityDetails: z.string().max(1_000).optional(),
  referralMethods: listOf(12),
  applicationUrl: z.string().url().max(1024).optional().or(z.literal("")),
  supportGroupModes: listOf(6),
  supportGroupAudience: z.string().max(500).optional(),
  supportGroupFrequency: z.string().max(256).optional(),
  supportGroupRegistration: z.string().max(256).optional(),
  supportGroupCost: z.string().max(256).optional(),
  supportGroupUrl: z.string().url().max(1024).optional().or(z.literal("")),
  emergencySupports: listOf(12),
  accessibilityFeatures: listOf(12),
  accessibilityDetails: z.string().max(1_000).optional(),
  description: z.string().min(40).max(4_000),
  problemSolved: z.string().min(10).max(2_000),
  bestReferral: z.string().min(10).max(2_000),
  reachOutStage: z.string().min(10).max(2_000),
  accuracyConfirmed: z.literal(true),
  listingPermission: z.literal(true),
  noEndorsementAcknowledged: z.literal(true),
  updateAgreement: z.literal(true),
  websiteConfirm: z.string().max(512).optional(),
});

function encode(values: string[]) {
  return JSON.stringify(values.map(value => value.trim()).filter(Boolean));
}

export const veteransDirectoryRouter = router({
  submit: publicProcedure
    .input(submissionSchema)
    .mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true, emailDelivered: false };
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      const { websiteConfirm: _websiteConfirm, ...submission } = input;
      await db.insert(veteransDirectorySubmissions).values({
        organizationName: submission.organizationName.trim(),
        website: submission.website?.trim() || null,
        contactName: submission.contactName.trim(),
        contactEmail: submission.contactEmail.trim().toLowerCase(),
        phone: submission.phone?.trim() || null,
        socialLinks: encode(submission.socialLinks),
        organizationType: submission.organizationType.trim(),
        militaryConnections: encode(submission.militaryConnections),
        militaryConnectionDetails: submission.militaryConnectionDetails?.trim() || null,
        publicMilitaryConnection: submission.publicMilitaryConnection,
        audiences: encode(submission.audiences),
        services: encode(submission.services),
        serviceAreas: encode(submission.serviceAreas),
        deliveryModes: encode(submission.deliveryModes),
        areasServed: submission.areasServed?.trim() || null,
        costOptions: encode(submission.costOptions),
        eligibilityOptions: encode(submission.eligibilityOptions),
        eligibilityDetails: submission.eligibilityDetails?.trim() || null,
        referralMethods: encode(submission.referralMethods),
        applicationUrl: submission.applicationUrl?.trim() || null,
        supportGroupModes: encode(submission.supportGroupModes),
        supportGroupAudience: submission.supportGroupAudience?.trim() || null,
        supportGroupFrequency: submission.supportGroupFrequency?.trim() || null,
        supportGroupRegistration: submission.supportGroupRegistration?.trim() || null,
        supportGroupCost: submission.supportGroupCost?.trim() || null,
        supportGroupUrl: submission.supportGroupUrl?.trim() || null,
        emergencySupports: encode(submission.emergencySupports),
        accessibilityFeatures: encode(submission.accessibilityFeatures),
        accessibilityDetails: submission.accessibilityDetails?.trim() || null,
        description: submission.description.trim(),
        problemSolved: submission.problemSolved.trim(),
        bestReferral: submission.bestReferral.trim(),
        reachOutStage: submission.reachOutStage.trim(),
        accuracyConfirmed: true,
        listingPermission: true,
        noEndorsementAcknowledged: true,
        updateAgreement: true,
        status: "pending_review",
      });

      const [emailDelivered] = await Promise.all([
        sendEmail({
          to: submission.contactEmail,
          subject: "We received your Veterans Resource Directory submission",
          text: `Thank you, ${submission.contactName}. We received ${submission.organizationName} for Ability Village's Veterans Resource Directory. A team member will review the information before any public listing or supporter badge is made available. Inclusion is not automatic and does not imply endorsement.`,
          html: confirmationEmailShell(
            "Your Veterans Directory submission is under review",
            `<p>Thank you, ${escapeEmailHtml(submission.contactName)}. We received <strong>${escapeEmailHtml(submission.organizationName)}</strong> for Ability Village’s Veterans Resource Directory.</p><p>Our team will review the listing details before any public listing or supporter badge is made available. Inclusion is not automatic and does not imply Ability Village endorsement.</p><p>We may contact you if clarification is needed.</p>`,
          ),
        }),
        notifyOwner({
          title: "New Veterans directory submission",
          content: `${submission.organizationName} submitted a Veterans Resource Directory listing for review.`,
          review: {
            queueLabel: "Veterans directory submissions",
            itemLabel: submission.organizationName,
            reviewUrl: "https://abilityvillage.com/admin/veterans-directory",
          },
        }).catch(() => false),
      ]);
      return { success: true, emailDelivered };
    }),

  adminList: adminProcedure
    .input(z.object({ status: z.enum([...VETERANS_SUBMISSION_STATUSES, "all"]).default("pending_review") }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(veteransDirectorySubmissions)
        .where(input.status === "all" ? undefined : eq(veteransDirectorySubmissions.status, input.status))
        .orderBy(desc(veteransDirectorySubmissions.createdAt))
        .limit(300);
    }),

  adminSummary: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { pending: 0, underReview: 0, approved: 0, rejected: 0, total: 0 };
    const rows = await db.select().from(veteransDirectorySubmissions);
    return {
      pending: rows.filter(row => row.status === "pending_review").length,
      underReview: rows.filter(row => row.status === "under_review").length,
      approved: rows.filter(row => row.status === "approved").length,
      rejected: rows.filter(row => row.status === "rejected").length,
      total: rows.length,
    };
  }),

  adminReview: adminProcedure
    .input(z.object({
      id: z.number().int().positive(),
      status: z.enum(["under_review", "approved", "rejected"]),
      adminNotes: z.string().max(3_000).optional(),
    }).superRefine((input, ctx) => {
      if (input.status === "rejected" && !input.adminNotes?.trim()) {
        ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
      }
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      const [submission] = await db.select().from(veteransDirectorySubmissions)
        .where(eq(veteransDirectorySubmissions.id, input.id)).limit(1);
      if (!submission) throw new Error("Veterans directory submission not found");
      const decided = input.status === "approved" || input.status === "rejected";
      const decision = input.status === "approved" || input.status === "rejected" ? input.status : null;
      await db.update(veteransDirectorySubmissions).set({
        status: input.status,
        adminNotes: input.adminNotes?.trim() || null,
        reviewedByUserId: ctx.user.id,
        reviewedAt: new Date(),
        badgeIssuedAt: input.status === "approved" ? new Date() : submission.badgeIssuedAt,
      }).where(eq(veteransDirectorySubmissions.id, input.id));

      const shouldEmail = decided && ["pending_review", "under_review"].includes(submission.status);
      const emailDelivered = shouldEmail && decision
        ? await sendApplicantDecisionEmail({
            to: submission.contactEmail,
            recipientName: submission.contactName,
            submissionLabel: `Veterans Resource Directory submission for ${submission.organizationName}`,
            decision,
            decisionNote: input.adminNotes,
            nextSteps: decision === "approved"
              ? "Your organization has been approved for Ability Village’s Veterans Resource Directory process. You may use the Proud Supporter badge as a directory-network indicator; it does not represent a guarantee or endorsement of services."
              : "You may reply with corrections or additional documentation for a future review.",
          })
        : false;
      return { success: true, emailDelivered, badgeEligible: input.status === "approved" };
    }),
});
