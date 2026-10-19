import { TRPCError } from "@trpc/server";
import { desc, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { magazineEditorialConsents, magazineEditorialIntake } from "../../drizzle/schema";
import { getDb } from "../db";
import { protectedProcedure, router } from "../_core/trpc";

const editorProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin" && ctx.user.role !== "editor") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Magazine editor access required" });
  }
  return next();
});

export const MAGAZINE_INTAKE_STATUSES = [
  "received",
  "consent_review",
  "opsec_review",
  "safety_review",
  "editorial_review",
  "fact_quote_check",
  "final_approval",
  "scheduled",
  "published",
  "declined_removed",
] as const;

export const MAGAZINE_CONSENT_TYPES = [
  "guardian_editorial_review",
  "guardian_publication",
  "contributor_publication",
  "featured_subject_publication",
  "media_release",
  "withdrawal_request",
] as const;

const createInput = z.object({
  issueKey: z.literal("season-of-belonging-2026"),
  section: z.enum(["santas_corner", "across_the_miles", "veteran_voices", "heroes_among_us", "we_remember", "prevention_resource"]),
  submissionKind: z.enum(["internal_pitch", "guardian_submission", "veteran_submission", "military_family_submission", "nomination", "remembrance", "holiday_greeting"]),
  contributorName: z.string().trim().min(2).max(256),
  contributorEmail: z.string().trim().email().max(320),
  contributorRelationship: z.string().trim().max(256).optional(),
  proposedDisplayName: z.string().trim().max(128).optional(),
  contentSummary: z.string().trim().min(20).max(12_000),
  sourceMaterialReference: z.string().trim().url().max(1024).optional(),
  mediaReference: z.string().trim().url().max(1024).optional(),
  containsChildMaterial: z.boolean().default(false),
  containsActiveDutyInformation: z.boolean().default(false),
  containsRemembranceMaterial: z.boolean().default(false),
}).superRefine((value, context) => {
  if (value.section === "santas_corner" && !value.containsChildMaterial && value.submissionKind !== "internal_pitch") {
    context.addIssue({ code: "custom", path: ["containsChildMaterial"], message: "Santa’s Corner content must be recorded as child material unless it is an internal pitch." });
  }
  if (value.section === "we_remember" && !value.containsRemembranceMaterial) {
    context.addIssue({ code: "custom", path: ["containsRemembranceMaterial"], message: "We Remember content must receive remembrance safety review." });
  }
  if (value.section === "prevention_resource" && value.submissionKind !== "internal_pitch") {
    context.addIssue({ code: "custom", path: ["submissionKind"], message: "Prevention resources are staff-entered references, not public story submissions." });
  }
});

const reviewInput = z.object({
  id: z.number().int().positive(),
  status: z.enum(MAGAZINE_INTAKE_STATUSES),
  privateEditorNotes: z.string().trim().max(8_000).optional(),
  confirmConsentReview: z.boolean().optional(),
  confirmOpsecReview: z.boolean().optional(),
  confirmSafetyReview: z.boolean().optional(),
}).superRefine((value, context) => {
  if (["final_approval", "scheduled", "published", "declined_removed"].includes(value.status) && !value.privateEditorNotes) {
    context.addIssue({ code: "custom", path: ["privateEditorNotes"], message: "A private editorial note is required for this decision." });
  }
});

const consentInput = z.object({
  intakeId: z.number().int().positive(),
  consentType: z.enum(MAGAZINE_CONSENT_TYPES),
  privateSourceNote: z.string().trim().min(10).max(4_000),
});

function isBeyondInitialReview(status: (typeof MAGAZINE_INTAKE_STATUSES)[number]) {
  return ["editorial_review", "fact_quote_check", "final_approval", "scheduled", "published"].includes(status);
}

function assertRequiredReviewGates(
  record: {
    requiresConsentReview: boolean;
    requiresOpsecReview: boolean;
    requiresSafetyReview: boolean;
    consentReviewCompletedAt: Date | null;
    opsecReviewCompletedAt: Date | null;
    safetyReviewCompletedAt: Date | null;
  },
  input: z.infer<typeof reviewInput>,
) {
  if (!isBeyondInitialReview(input.status)) return;
  const consentDone = Boolean(record.consentReviewCompletedAt || input.confirmConsentReview);
  const opsecDone = Boolean(record.opsecReviewCompletedAt || input.confirmOpsecReview);
  const safetyDone = Boolean(record.safetyReviewCompletedAt || input.confirmSafetyReview);

  if (record.requiresConsentReview && !consentDone) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Complete the required consent review before moving this record into editorial review." });
  }
  if (record.requiresOpsecReview && !opsecDone) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Complete the required OPSEC review before moving this record into editorial review." });
  }
  if (record.requiresSafetyReview && !safetyDone) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Complete the required safety review before moving this record into editorial review." });
  }
}

function isPublicationStage(status: (typeof MAGAZINE_INTAKE_STATUSES)[number]) {
  return ["final_approval", "scheduled", "published"].includes(status);
}

export const magazineEditorialIntakeRouter = router({
  list: editorProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Magazine editorial intake is temporarily unavailable." });
    const records = await db.select().from(magazineEditorialIntake).orderBy(desc(magazineEditorialIntake.createdAt)).limit(250);
    if (records.length === 0) return [];
    const consents = await db.select().from(magazineEditorialConsents).where(inArray(magazineEditorialConsents.intakeId, records.map(record => record.id)));
    return records.map(record => ({ ...record, consents: consents.filter(consent => consent.intakeId === record.id) }));
  }),

  createInternal: editorProcedure.input(createInput).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Magazine editorial intake is temporarily unavailable." });

    const requiresConsentReview = input.containsChildMaterial || input.section === "heroes_among_us" || input.submissionKind === "nomination";
    const requiresOpsecReview = input.containsActiveDutyInformation;
    const requiresSafetyReview = input.containsRemembranceMaterial;
    const result = await db.insert(magazineEditorialIntake).values({
      ...input,
      contributorRelationship: input.contributorRelationship || null,
      proposedDisplayName: input.proposedDisplayName || null,
      sourceMaterialReference: input.sourceMaterialReference || null,
      mediaReference: input.mediaReference || null,
      requiresConsentReview,
      requiresOpsecReview,
      requiresSafetyReview,
      status: "received",
      createdByUserId: ctx.user.id,
    });
    return { success: true, intakeId: Number(result[0].insertId) };
  }),

  recordConsent: editorProcedure.input(consentInput).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Magazine editorial intake is temporarily unavailable." });
    const [record] = await db.select({ id: magazineEditorialIntake.id }).from(magazineEditorialIntake).where(eq(magazineEditorialIntake.id, input.intakeId)).limit(1);
    if (!record) throw new TRPCError({ code: "NOT_FOUND", message: "Magazine intake record not found." });

    const now = new Date();
    const existingRows = await db.select().from(magazineEditorialConsents).where(eq(magazineEditorialConsents.intakeId, input.intakeId));
    const matched = existingRows.find(consent => consent.consentType === input.consentType);
    if (matched) {
      await db.update(magazineEditorialConsents).set({
        affirmed: input.consentType !== "withdrawal_request",
        privateSourceNote: input.privateSourceNote,
        recordedByUserId: ctx.user.id,
        recordedAt: now,
        withdrawnAt: input.consentType === "withdrawal_request" ? now : null,
      }).where(eq(magazineEditorialConsents.id, matched.id));
    } else {
      await db.insert(magazineEditorialConsents).values({
        intakeId: input.intakeId,
        consentType: input.consentType,
        affirmed: input.consentType !== "withdrawal_request",
        privateSourceNote: input.privateSourceNote,
        recordedByUserId: ctx.user.id,
        recordedAt: now,
        withdrawnAt: input.consentType === "withdrawal_request" ? now : null,
      });
    }

    if (input.consentType === "withdrawal_request") {
      await db.update(magazineEditorialIntake).set({ status: "declined_removed", reviewedByUserId: ctx.user.id, reviewedAt: now }).where(eq(magazineEditorialIntake.id, input.intakeId));
    }
    return { success: true };
  }),

  review: editorProcedure.input(reviewInput).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Magazine editorial intake is temporarily unavailable." });
    const [record] = await db.select().from(magazineEditorialIntake).where(eq(magazineEditorialIntake.id, input.id)).limit(1);
    if (!record) throw new TRPCError({ code: "NOT_FOUND", message: "Magazine intake record not found." });

    assertRequiredReviewGates(record, input);
    if (isPublicationStage(input.status) && record.requiresConsentReview) {
      const consentRows = await db.select().from(magazineEditorialConsents).where(eq(magazineEditorialConsents.intakeId, record.id));
      const activeConsents = new Set(consentRows.filter(consent => consent.affirmed && !consent.withdrawnAt).map(consent => consent.consentType));
      const requiredConsents = record.containsChildMaterial
        ? ["guardian_editorial_review", "guardian_publication"]
        : record.section === "heroes_among_us" || record.submissionKind === "nomination"
          ? ["featured_subject_publication"]
          : ["contributor_publication"];
      const missingConsent = requiredConsents.some(consentType => !activeConsents.has(consentType as typeof MAGAZINE_CONSENT_TYPES[number]));
      if (missingConsent) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Record the required publication consent before moving this material into a final, scheduled, or published stage." });
      }
    }
    const now = new Date();
    await db.update(magazineEditorialIntake).set({
      status: input.status,
      privateEditorNotes: input.privateEditorNotes?.trim() || record.privateEditorNotes,
      consentReviewCompletedAt: input.confirmConsentReview ? now : record.consentReviewCompletedAt,
      opsecReviewCompletedAt: input.confirmOpsecReview ? now : record.opsecReviewCompletedAt,
      safetyReviewCompletedAt: input.confirmSafetyReview ? now : record.safetyReviewCompletedAt,
      reviewedByUserId: ctx.user.id,
      reviewedAt: now,
    }).where(eq(magazineEditorialIntake.id, input.id));
    return { success: true, status: input.status };
  }),
});
