import { TRPCError } from "@trpc/server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { directorySourceEvidence, dentistryReviewEvidence, dentistryReviewEvents } from "../../drizzle/schema";
import { getDb } from "../db";
import { adminProcedure, router } from "../_core/trpc";
import { getFirebaseDentalMediatorReadiness } from "../firebaseDentalMediator";

const candidateStatuses = [
  "intake_only",
  "needs_follow_up",
  "substantiated_for_draft",
  "not_substantiated",
  "do_not_publish",
  "ready_for_final_approval",
  "published",
  "unpublished",
] as const;
const reviewableCandidateStatuses = ["needs_follow_up", "substantiated_for_draft", "not_substantiated", "do_not_publish"] as const;
const evidenceStatuses = ["intake_only", "needs_follow_up", "substantiated_for_draft", "not_substantiated", "do_not_publish"] as const;
const reviewableEvidenceStatuses = ["needs_follow_up", "substantiated_for_draft", "not_substantiated", "do_not_publish"] as const;
const capturedEvidenceFieldKeys = [
  "special_needs",
  "insurance",
  "new_patients",
  "waitlist",
  "hygienist",
  "accessibility",
  "sedation",
  "hospital_privileges",
  "condition",
  "facility_address",
] as const;
const candidateSourceStatusFields = [
  "special_needs",
  "insurance",
  "new_patients",
  "waitlist",
  "hygienist",
  "accessibility",
  "sedation",
  "hospital_privileges",
] as const;

type CandidateStatus = (typeof candidateStatuses)[number];
type EvidenceStatus = (typeof evidenceStatuses)[number];
type CapturedEvidenceFieldKey = (typeof capturedEvidenceFieldKeys)[number];

function rowsOf(result: unknown): Record<string, any>[] {
  return Array.isArray((result as any)?.[0])
    ? (result as any)[0]
    : Array.isArray(result) ? result as Record<string, any>[] : [];
}

function statusLabel(value: string) {
  const labels: Record<string, string> = {
    reported_yes: "Source reported yes",
    reported_no: "Source reported no",
    not_mentioned: "Not mentioned on reviewed source",
    not_verified: "Not verified",
    requires_confirmation: "Requires confirmation",
  };
  return labels[value] ?? "Not verified";
}

function decodeStringList(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  if (typeof value !== "string" || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string" && item.trim().length > 0) : [];
  } catch {
    return [];
  }
}

function normalizedPublicConditions(value: unknown) {
  return JSON.stringify(decodeStringList(value).slice(0, 30));
}

function normalizedPublicInsurance(value: unknown) {
  return JSON.stringify(decodeStringList(value).slice(0, 30));
}

function sourceReviewedServices(candidate: Record<string, any>) {
  return JSON.stringify([
    "Source-reviewed New York dentistry listing",
    "Confirm current availability, accommodations, plan participation, and care fit directly with the office and plan.",
    `Special-needs status: ${statusLabel(String(candidate.special_needs_status ?? "not_verified"))}`,
    `New-patient status: ${statusLabel(String(candidate.new_patient_status ?? "not_verified"))}`,
    `Waitlist status: ${statusLabel(String(candidate.waitlist_status ?? "not_verified"))}`,
    `Accessibility: ${statusLabel(String(candidate.accessibility_status ?? "not_verified"))}`,
    `Sedation capability: ${statusLabel(String(candidate.sedation_status ?? "not_verified"))}`,
    `Hospital privileges: ${statusLabel(String(candidate.hospital_privileges_status ?? "not_verified"))}`,
  ]);
}

async function appendEvent(
  db: NonNullable<Awaited<ReturnType<typeof getDb>>>,
  candidateId: number,
  actorUserId: number,
  action: "intake_created" | "evidence_captured" | "candidate_reviewed" | "evidence_reviewed" | "ready_for_final_approval" | "published" | "unpublished",
  details: string,
  evidenceId?: number,
) {
  await db.insert(dentistryReviewEvents).values({
    candidateId,
    evidenceId: evidenceId ?? null,
    action,
    actorUserId,
    details,
  });
}

const idInput = z.object({ id: z.number().int().positive() });

function candidateSourceStatusColumn(fieldKey: (typeof candidateSourceStatusFields)[number]) {
  const columns = {
    special_needs: "special_needs_status",
    insurance: "insurance_status",
    new_patients: "new_patient_status",
    waitlist: "waitlist_status",
    hygienist: "hygienist_status",
    accessibility: "accessibility_status",
    sedation: "sedation_status",
    hospital_privileges: "hospital_privileges_status",
  } as const;
  return columns[fieldKey];
}

/**
 * Private New York dentistry candidate and source-evidence workflow.
 * Firebase can later be an authorized intake source, but this router never reads
 * Firebase directly and never auto-publishes an intake record.
 */
export const dentistryReviewRouter = router({
  adminFirebaseMediatorReadiness: adminProcedure.query(() => getFirebaseDentalMediatorReadiness()),

  adminSummary: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { total: 0, intakeOnly: 0, followUp: 0, substantiated: 0, notSubstantiated: 0, doNotPublish: 0, ready: 0, published: 0, evidenceNeedingReview: 0 };
    const candidateResult = await db.execute(sql`
      SELECT
        COUNT(*) AS total,
        SUM(record_status = 'intake_only') AS intakeOnly,
        SUM(record_status = 'needs_follow_up') AS followUp,
        SUM(record_status = 'substantiated_for_draft') AS substantiated,
        SUM(record_status = 'not_substantiated') AS notSubstantiated,
        SUM(record_status = 'do_not_publish') AS doNotPublish,
        SUM(record_status = 'ready_for_final_approval') AS ready,
        SUM(record_status = 'published') AS published
      FROM dentistry_review_candidates
      WHERE facility_state = 'NY'
    `);
    const evidenceResult = await db.execute(sql`
      SELECT COUNT(*) AS total
      FROM dentistry_review_evidence
      WHERE evidence_status IN ('intake_only', 'needs_follow_up')
    `);
    const candidate = rowsOf(candidateResult)[0] ?? {};
    const evidence = rowsOf(evidenceResult)[0] ?? {};
    return {
      total: Number(candidate.total ?? 0),
      intakeOnly: Number(candidate.intakeOnly ?? 0),
      followUp: Number(candidate.followUp ?? 0),
      substantiated: Number(candidate.substantiated ?? 0),
      notSubstantiated: Number(candidate.notSubstantiated ?? 0),
      doNotPublish: Number(candidate.doNotPublish ?? 0),
      ready: Number(candidate.ready ?? 0),
      published: Number(candidate.published ?? 0),
      evidenceNeedingReview: Number(evidence.total ?? 0),
    };
  }),

  adminListCandidates: adminProcedure
    .input(z.object({
      status: z.enum([...candidateStatuses, "all"]).default("intake_only"),
      query: z.string().max(160).optional(),
      offset: z.number().int().min(0).default(0),
      limit: z.number().int().min(1).max(50).default(20),
    }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return { records: [], total: 0 };
      const statusPredicate = input.status === "all" ? sql`` : sql`AND candidate.record_status = ${input.status}`;
      const query = input.query?.trim() ?? "";
      const queryPredicate = query
        ? sql`AND (candidate.subject_name LIKE ${`%${query}%`} OR candidate.provider_name LIKE ${`%${query}%`} OR candidate.practice_name LIKE ${`%${query}%`} OR candidate.facility_city LIKE ${`%${query}%`} OR candidate.facility_zip LIKE ${`%${query}%`})`
        : sql``;
      const countResult = await db.execute(sql`
        SELECT COUNT(*) AS total
        FROM dentistry_review_candidates candidate
        WHERE candidate.facility_state = 'NY' ${statusPredicate} ${queryPredicate}
      `);
      const result = await db.execute(sql`
        SELECT candidate.*, COUNT(evidence.id) AS evidence_count,
          SUM(evidence.evidence_status = 'substantiated_for_draft') AS substantiated_evidence_count,
          MAX(evidence.source_checked_at) AS latest_evidence_checked_at
        FROM dentistry_review_candidates candidate
        LEFT JOIN dentistry_review_evidence evidence ON evidence.candidate_id = candidate.id
        WHERE candidate.facility_state = 'NY' ${statusPredicate} ${queryPredicate}
        GROUP BY candidate.id
        ORDER BY candidate.updated_at DESC, candidate.id DESC
        LIMIT ${input.limit} OFFSET ${input.offset}
      `);
      return {
        records: rowsOf(result),
        total: Number(rowsOf(countResult)[0]?.total ?? 0),
      };
    }),

  adminGetCandidate: adminProcedure
    .input(idInput)
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;
      const candidateResult = await db.execute(sql`
        SELECT * FROM dentistry_review_candidates
        WHERE id = ${input.id} AND facility_state = 'NY'
        LIMIT 1
      `);
      const candidate = rowsOf(candidateResult)[0];
      if (!candidate) return null;
      const evidenceResult = await db.execute(sql`
        SELECT * FROM dentistry_review_evidence
        WHERE candidate_id = ${input.id}
        ORDER BY source_checked_at DESC, id DESC
      `);
      const eventsResult = await db.execute(sql`
        SELECT * FROM dentistry_review_events
        WHERE candidate_id = ${input.id}
        ORDER BY created_at DESC, id DESC
        LIMIT 100
      `);
      return { candidate, evidence: rowsOf(evidenceResult), events: rowsOf(eventsResult) };
    }),

  adminCaptureEvidence: adminProcedure
    .input(z.object({
      candidateId: z.number().int().positive(),
      fieldKey: z.enum(capturedEvidenceFieldKeys),
      claimValue: z.string().trim().min(1).max(3_000),
      claimScope: z.string().trim().min(8).max(1_024),
      sourceOrganization: z.string().trim().min(1).max(512),
      sourceTitle: z.string().trim().min(1).max(512),
      sourceUrl: z.string().url().max(1_024),
      selectionContext: z.string().trim().min(8).max(2_000),
      verbatimSourceText: z.string().trim().min(1).max(8_000),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const candidateResult = await db.execute(sql`
        SELECT id, record_status
        FROM dentistry_review_candidates
        WHERE id = ${input.candidateId} AND facility_state = 'NY'
        LIMIT 1
      `);
      const candidate = rowsOf(candidateResult)[0];
      if (!candidate) throw new TRPCError({ code: "NOT_FOUND", message: "Private New York dental candidate not found." });
      if (["published", "unpublished"].includes(String(candidate.record_status))) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Capture new source facts before publication; published candidates require a separate recheck workflow." });
      }
      const now = new Date();
      const inserted = await db.insert(dentistryReviewEvidence).values({
        candidateId: input.candidateId,
        fieldKey: input.fieldKey,
        claimValue: input.claimValue,
        claimScope: input.claimScope,
        sourceRole: "candidate primary source",
        sourceOrganization: input.sourceOrganization,
        sourceTitle: input.sourceTitle,
        sourceUrl: input.sourceUrl,
        selectionContext: input.selectionContext,
        verbatimSourceText: input.verbatimSourceText,
        evidenceStatus: "intake_only",
        sourceCheckedAt: now,
      });
      const evidenceId = Number((inserted as any)?.[0]?.insertId ?? 0);
      await appendEvent(db, input.candidateId, ctx.user.id, "evidence_captured", `Captured private ${input.fieldKey} source evidence from ${input.sourceOrganization}.`, evidenceId || undefined);
      return { success: true, evidenceId, notice: "New source evidence was saved privately as intake only. It cannot change a candidate or public listing until a reviewer separately substantiates it." };
    }),

  adminApplySubstantiatedSourceStatus: adminProcedure
    .input(z.object({
      candidateId: z.number().int().positive(),
      evidenceId: z.number().int().positive(),
      fieldKey: z.enum(["special_needs", "new_patients", "waitlist", "hygienist", "accessibility", "sedation", "hospital_privileges"]),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const evidenceResult = await db.execute(sql`
        SELECT evidence.id
        FROM dentistry_review_evidence evidence
        INNER JOIN dentistry_review_candidates candidate ON candidate.id = evidence.candidate_id
        WHERE evidence.id = ${input.evidenceId}
          AND evidence.candidate_id = ${input.candidateId}
          AND evidence.field_key = ${input.fieldKey}
          AND evidence.evidence_status = 'substantiated_for_draft'
          AND candidate.facility_state = 'NY'
          AND candidate.record_status NOT IN ('published', 'unpublished')
        LIMIT 1
      `);
      if (!rowsOf(evidenceResult)[0]) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Only a matching, substantiated private evidence item may set a source-reported status." });
      }
      const column = candidateSourceStatusColumn(input.fieldKey);
      await db.execute(sql`
        UPDATE dentistry_review_candidates
        SET ${sql.raw(column)} = 'reported_yes', reviewed_by_user_id = ${ctx.user.id}, reviewed_at = ${new Date()}
        WHERE id = ${input.candidateId} AND facility_state = 'NY'
      `);
      await appendEvent(db, input.candidateId, ctx.user.id, "candidate_reviewed", `Applied source-reported yes for ${input.fieldKey} from substantiated evidence #${input.evidenceId}.`, input.evidenceId);
      return { success: true, notice: "The private candidate now records a source-reported yes for this substantiated field. No public listing was created." };
    }),

  adminReviewCandidate: adminProcedure
    .input(z.object({
      id: z.number().int().positive(),
      status: z.enum(reviewableCandidateStatuses),
      reviewNotes: z.string().max(3_000).optional(),
    }).superRefine((input, ctx) => {
      if (["not_substantiated", "do_not_publish"].includes(input.status) && !input.reviewNotes?.trim()) {
        ctx.addIssue({ code: "custom", path: ["reviewNotes"], message: "A reviewer note is required for this decision." });
      }
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const candidateResult = await db.execute(sql`SELECT id, record_status FROM dentistry_review_candidates WHERE id = ${input.id} AND facility_state = 'NY' LIMIT 1`);
      if (!rowsOf(candidateResult)[0]) throw new TRPCError({ code: "NOT_FOUND", message: "Private New York dental candidate not found." });
      if (["published", "unpublished"].includes(String(rowsOf(candidateResult)[0]?.record_status))) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "A published candidate cannot be revised through the intake review action." });
      }
      const now = new Date();
      await db.execute(sql`
        UPDATE dentistry_review_candidates
        SET record_status = ${input.status}, review_notes = ${input.reviewNotes?.trim() || null}, reviewed_by_user_id = ${ctx.user.id}, reviewed_at = ${now}
        WHERE id = ${input.id} AND facility_state = 'NY'
      `);
      await appendEvent(db, input.id, ctx.user.id, "candidate_reviewed", `Candidate marked ${input.status}. ${input.reviewNotes?.trim() || ""}`.trim());
      return { success: true, notice: "Private review decision saved. No contact, draft, or public listing was created." };
    }),

  adminReviewEvidence: adminProcedure
    .input(z.object({
      id: z.number().int().positive(),
      status: z.enum(reviewableEvidenceStatuses),
      reviewerNotes: z.string().max(3_000).optional(),
      publicLabel: z.string().max(1024).optional(),
      nextReviewDue: z.date().optional(),
    }).superRefine((input, ctx) => {
      if (["not_substantiated", "do_not_publish"].includes(input.status) && !input.reviewerNotes?.trim()) {
        ctx.addIssue({ code: "custom", path: ["reviewerNotes"], message: "A reviewer note is required for this evidence decision." });
      }
      if (input.status === "substantiated_for_draft" && !input.publicLabel?.trim()) {
        ctx.addIssue({ code: "custom", path: ["publicLabel"], message: "Use a dated, source-scoped public label before this evidence can support a draft." });
      }
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const evidenceResult = await db.execute(sql`
        SELECT evidence.id, evidence.candidate_id
        FROM dentistry_review_evidence evidence
        INNER JOIN dentistry_review_candidates candidate ON candidate.id = evidence.candidate_id
        WHERE evidence.id = ${input.id} AND candidate.facility_state = 'NY'
        LIMIT 1
      `);
      const evidence = rowsOf(evidenceResult)[0];
      if (!evidence) throw new TRPCError({ code: "NOT_FOUND", message: "Private dental evidence record not found." });
      const now = new Date();
      await db.execute(sql`
        UPDATE dentistry_review_evidence
        SET evidence_status = ${input.status}, reviewer_notes = ${input.reviewerNotes?.trim() || null}, public_label = ${input.publicLabel?.trim() || null}, next_review_due = ${input.nextReviewDue ?? null}, reviewed_by_user_id = ${ctx.user.id}, reviewed_at = ${now}
        WHERE id = ${input.id}
      `);
      await appendEvent(db, Number(evidence.candidate_id), ctx.user.id, "evidence_reviewed", `Evidence #${input.id} marked ${input.status}.`, input.id);
      return { success: true, notice: "Evidence decision saved privately. It does not change any public listing." };
    }),

  adminReadyForFinalApproval: adminProcedure
    .input(idInput)
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const candidateResult = await db.execute(sql`
        SELECT * FROM dentistry_review_candidates
        WHERE id = ${input.id} AND facility_state = 'NY'
        LIMIT 1
      `);
      const candidate = rowsOf(candidateResult)[0];
      if (!candidate) throw new TRPCError({ code: "NOT_FOUND", message: "Private New York dental candidate not found." });
      if (candidate.record_status !== "substantiated_for_draft") {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Mark the candidate substantiated for draft before requesting final approval." });
      }
      if (!candidate.facility_address || !/\d/.test(String(candidate.facility_address)) || !candidate.website || !/^https?:\/\//i.test(String(candidate.website))) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "A numbered facility address and public website are required before final approval can be requested." });
      }
      const evidenceResult = await db.execute(sql`
        SELECT id, source_url, source_title, public_label
        FROM dentistry_review_evidence
        WHERE candidate_id = ${input.id}
          AND field_key = 'facility_address'
          AND evidence_status = 'substantiated_for_draft'
          AND source_url REGEXP '^https?://'
          AND public_label IS NOT NULL
          AND TRIM(public_label) <> ''
        ORDER BY source_checked_at DESC, id DESC
        LIMIT 1
      `);
      const addressEvidence = rowsOf(evidenceResult)[0];
      if (!addressEvidence) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "A substantiated, dated facility-address evidence item with a public label is required before final approval." });
      }
      const now = new Date();
      await db.execute(sql`
        UPDATE dentistry_review_candidates
        SET record_status = 'ready_for_final_approval', final_approved_by_user_id = ${ctx.user.id}, final_approved_at = ${now}
        WHERE id = ${input.id} AND record_status = 'substantiated_for_draft'
      `);
      await appendEvent(db, input.id, ctx.user.id, "ready_for_final_approval", `Candidate is ready for a separate explicit publication decision using address evidence #${addressEvidence.id}.`);
      return { success: true, notice: "Candidate is ready for final approval. It remains private until a separate explicit publication action." };
    }),

  adminPublishApprovedCandidate: adminProcedure
    .input(z.object({ id: z.number().int().positive(), confirmation: z.literal("PUBLISH") }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const candidateResult = await db.execute(sql`
        SELECT * FROM dentistry_review_candidates
        WHERE id = ${input.id} AND facility_state = 'NY'
        LIMIT 1
      `);
      const candidate = rowsOf(candidateResult)[0];
      if (!candidate) throw new TRPCError({ code: "NOT_FOUND", message: "Private New York dental candidate not found." });
      if (candidate.record_status !== "ready_for_final_approval") {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Candidate must be ready for final approval before it can be published." });
      }
      const evidenceResult = await db.execute(sql`
        SELECT * FROM dentistry_review_evidence
        WHERE candidate_id = ${input.id}
          AND field_key = 'facility_address'
          AND evidence_status = 'substantiated_for_draft'
          AND source_url REGEXP '^https?://'
          AND public_label IS NOT NULL
          AND TRIM(public_label) <> ''
        ORDER BY source_checked_at DESC, id DESC
        LIMIT 1
      `);
      const addressEvidence = rowsOf(evidenceResult)[0];
      if (!addressEvidence) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "The required address evidence is missing or no longer eligible for publication." });
      }
      const sourceId = `dentistry-review:${candidate.id}`;
      // Both an individual dentist and a reviewed dental practice belong in the
      // public professional search. A practice cannot be surfaced through the
      // Dentist filter if it is stored as an Organization or “Dental practice”.
      const listingType = "Professional";
      const category = "Dentist";
      const now = new Date();
      await db.execute(sql`
        INSERT INTO directory_listings
          (sourceId, name, type, category, region, country, state, city, phone, website, description, address, services, specialties, insurance, languages, conditions, verified, featured, sourceUrl)
        VALUES
          (${sourceId}, ${candidate.subject_name}, ${listingType}, ${category}, 'usa', 'United States', 'NY', ${candidate.facility_city || null}, ${candidate.phone || null}, ${candidate.website || null}, ${"Source-reviewed New York dentistry listing. Directory information is source-dated and may change. Confirm current availability, insurance, accommodations, sedation capability, hospital privileges, and care fit directly with the office and plan."}, ${candidate.facility_address}, ${sourceReviewedServices(candidate)}, ${JSON.stringify([candidate.profession || category])}, ${normalizedPublicInsurance(candidate.insurance)}, '[]', ${normalizedPublicConditions(candidate.conditions)}, false, false, ${addressEvidence.source_url})
        ON DUPLICATE KEY UPDATE
          id = LAST_INSERT_ID(id),
          name = VALUES(name), type = VALUES(type), category = VALUES(category), city = VALUES(city), phone = VALUES(phone), website = VALUES(website), description = VALUES(description), address = VALUES(address), services = VALUES(services), specialties = VALUES(specialties), insurance = VALUES(insurance), conditions = VALUES(conditions), sourceUrl = VALUES(sourceUrl)
      `);
      const listingResult = await db.execute(sql`SELECT id FROM directory_listings WHERE sourceId = ${sourceId} LIMIT 1`);
      const listingId = Number(rowsOf(listingResult)[0]?.id ?? 0);
      if (!listingId) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "The public directory listing could not be created." });
      await db.insert(directorySourceEvidence).values({
        listingId,
        sourceUrl: String(addressEvidence.source_url),
        sourceTitle: addressEvidence.source_title ? String(addressEvidence.source_title) : null,
        addressSnapshot: String(candidate.facility_address),
        reviewerNotes: `Dentistry review candidate #${candidate.id}; evidence #${addressEvidence.id}; ${String(addressEvidence.public_label)}`,
        verifiedByUserId: ctx.user.id,
        verifiedAt: now,
      }).onDuplicateKeyUpdate({
        set: {
          sourceUrl: String(addressEvidence.source_url),
          sourceTitle: addressEvidence.source_title ? String(addressEvidence.source_title) : null,
          addressSnapshot: String(candidate.facility_address),
          reviewerNotes: `Dentistry review candidate #${candidate.id}; evidence #${addressEvidence.id}; ${String(addressEvidence.public_label)}`,
          verifiedByUserId: ctx.user.id,
          verifiedAt: now,
          updatedAt: now,
        },
      });
      await db.execute(sql`
        UPDATE dentistry_review_candidates
        SET record_status = 'published', published_listing_id = ${listingId}, final_approved_by_user_id = ${ctx.user.id}, final_approved_at = ${now}
        WHERE id = ${input.id} AND record_status = 'ready_for_final_approval'
      `);
      await appendEvent(db, input.id, ctx.user.id, "published", `Explicit PUBLISH confirmation created or updated public listing #${listingId} from reviewed address evidence #${addressEvidence.id}.`, Number(addressEvidence.id));
      return { success: true, listingId, notice: "A reviewed source-dated directory listing was created. It does not certify care fit or current availability." };
    }),

  adminRepairPublishedClassification: adminProcedure
    .input(z.object({ id: z.number().int().positive(), confirmation: z.literal("REPAIR CLASSIFICATION") }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const candidateResult = await db.execute(sql`
        SELECT id, record_status, published_listing_id
        FROM dentistry_review_candidates
        WHERE id = ${input.id} AND facility_state = 'NY'
        LIMIT 1
      `);
      const candidate = rowsOf(candidateResult)[0];
      const listingId = Number(candidate?.published_listing_id ?? 0);
      if (!candidate || candidate.record_status !== "published" || !listingId) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Only an existing reviewed public listing can receive this classification repair." });
      }
      const result = await db.execute(sql`
        UPDATE directory_listings
        SET type = 'Professional', category = 'Dentist', specialties = ${JSON.stringify(["Dentist"])}
        WHERE id = ${listingId} AND sourceId = ${`dentistry-review:${candidate.id}`}
      `);
      const affectedRows = Number((result as any)?.[0]?.affectedRows ?? 0);
      if (affectedRows < 1) throw new TRPCError({ code: "NOT_FOUND", message: "The reviewed public listing was not found for this candidate." });
      await appendEvent(db, input.id, ctx.user.id, "published", `Corrected public listing #${listingId} to the exact Professional / Dentist classification without changing any source claim.`);
      return { success: true, listingId, notice: "The reviewed public listing now uses the exact Professional / Dentist classification. No clinical, insurance, availability, or accessibility claim changed." };
    }),
});

export type DentistryCandidateStatus = CandidateStatus;
export type DentistryEvidenceStatus = EvidenceStatus;
