import { TRPCError } from "@trpc/server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { directoryListingDraftEvents, directoryListingDrafts, directoryListings } from "../../drizzle/schema";
import { getDb } from "../db";
import { protectedProcedure, router } from "../_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
  return next({ ctx });
});

const sourceKindSchema = z.enum(["canadian_candidate", "global_candidate", "org_suggestion", "practice_submission"]);
const draftInput = z.object({
  name: z.string().min(1).max(512), type: z.string().min(1).max(128), category: z.string().max(256).optional(),
  region: z.string().min(1).max(64), country: z.string().min(1).max(128), stateCode: z.string().max(8).optional(),
  city: z.string().max(256).optional(), address: z.string().max(512).optional(), zipCode: z.string().max(16).optional(),
  phone: z.string().max(64).optional(), email: z.string().email().max(320).optional().or(z.literal("")), website: z.string().url().max(1024).optional().or(z.literal("")),
  description: z.string().max(8000).optional(), services: z.string().max(8000).optional(), conditions: z.string().max(8000).optional(),
});

const bulkStreetAddressRow = z.object({
  draftId: z.number().int().positive(),
  address: z.string().trim().min(5).max(512).refine((value) => /\d/.test(value), "A numbered street address is required"),
  city: z.string().trim().min(1).max(256),
  stateCode: z.string().trim().min(1).max(64),
  zipCode: z.string().trim().min(2).max(16),
  sourceUrl: z.string().trim().url().max(1024).refine((value) => /^https?:\/\//i.test(value), "A public http(s) source URL is required"),
});

async function appendEvent(db: Awaited<ReturnType<typeof getDb>>, draftId: number, action: "created_from_candidate" | "edited" | "ready_for_final_approval" | "published" | "discarded", actorUserId: number, details: string) {
  if (!db) return;
  await db.insert(directoryListingDraftEvents).values({ draftId, action, actorUserId, details });
}

async function getSource(db: NonNullable<Awaited<ReturnType<typeof getDb>>>, sourceKind: z.infer<typeof sourceKindSchema>, sourceId: number) {
  if (sourceKind === "canadian_candidate") {
    const [rows] = await db.execute(sql`SELECT * FROM canadian_discovery_candidates WHERE id = ${sourceId} LIMIT 1`) as unknown as [Record<string, unknown>[], unknown];
    const item = rows[0];
    if (!item) return null;
    return {
      sourceLabel: String(item.source_title ?? "Official Canadian source"), sourceUrl: String(item.source_url ?? item.candidate_url ?? ""),
      name: String(item.candidate_name), type: "Organization", category: "Canadian service navigation", region: "canada", country: "Canada",
      stateCode: String(item.province_code ?? ""), city: "", address: "", zipCode: "", phone: "", email: "", website: String(item.candidate_url ?? ""),
      description: String(item.summary ?? ""), services: "", conditions: "",
    };
  }
  if (sourceKind === "global_candidate") {
    const [rows] = await db.execute(sql`SELECT * FROM global_discovery_candidates WHERE id = ${sourceId} LIMIT 1`) as unknown as [Record<string, unknown>[], unknown];
    const item = rows[0];
    if (!item) return null;
    return {
      sourceLabel: String(item.source_title ?? "Official-source discovery"), sourceUrl: String(item.source_url ?? item.candidate_url ?? ""),
      name: String(item.candidate_name), type: String(item.candidate_type) === "professional" ? "Professional" : "Organization", category: "Official-source discovery",
      region: String(item.region ?? "global"), country: String(item.country ?? ""), stateCode: String(item.subdivision ?? ""), city: "", address: "", zipCode: "", phone: "", email: "", website: String(item.candidate_url ?? ""),
      description: String(item.summary ?? ""), services: "", conditions: "",
    };
  }
  if (sourceKind === "org_suggestion") {
    const [rows] = await db.execute(sql`SELECT * FROM org_suggestions WHERE id = ${sourceId} LIMIT 1`) as unknown as [Record<string, unknown>[], unknown];
    const item = rows[0];
    if (!item) return null;
    return {
      sourceLabel: "U.S. organization suggestion", sourceUrl: String(item.website ?? ""), name: String(item.org_name), type: "Organization", category: String(item.category ?? ""),
      region: String(item.region ?? "usa"), country: String(item.country ?? "United States"), stateCode: String(item.state ?? ""), city: String(item.city ?? ""),
      address: "", zipCode: "", phone: String(item.phone ?? ""), email: "", website: String(item.website ?? ""), description: String(item.description ?? ""),
      services: "", conditions: String(item.conditions ?? ""),
    };
  }
  const [rows] = await db.execute(sql`SELECT * FROM practice_submissions WHERE id = ${sourceId} LIMIT 1`) as unknown as [Record<string, unknown>[], unknown];
  const item = rows[0];
  if (!item) return null;
  return {
    sourceLabel: "U.S. professional/practice submission", sourceUrl: String(item.website ?? ""), name: String(item.organization || `${item.first_name ?? ""} ${item.last_name ?? ""}`.trim()),
    type: "Professional", category: String(item.practice_type ?? ""), region: String(item.country ?? "usa"), country: String(item.country ?? "usa") === "canada" ? "Canada" : "United States",
    stateCode: String(item.state ?? ""), city: String(item.city ?? ""), address: String(item.address ?? ""), zipCode: String(item.postal_code ?? ""),
    phone: String(item.phone ?? ""), email: String(item.email ?? ""), website: String(item.website ?? ""), description: String(item.bio ?? ""),
    services: String(item.specialties ?? ""), conditions: String(item.conditions ?? ""),
  };
}

export const approvalsRouter = router({
  overview: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const [[org], [practice], [canada], [global], [questions], [answers], [reviews], [events], [drafts]] = await Promise.all([
      db.execute(sql`SELECT COUNT(*) AS total FROM org_suggestions WHERE status = 'pending'`),
      db.execute(sql`SELECT COUNT(*) AS total FROM practice_submissions WHERE status = 'pending'`),
      db.execute(sql`SELECT COUNT(*) AS total FROM canadian_discovery_candidates WHERE status = 'pending_review'`),
      db.execute(sql`SELECT COUNT(*) AS total FROM global_discovery_candidates WHERE status = 'pending_review'`),
      db.execute(sql`SELECT COUNT(*) AS total FROM community_questions WHERE status = 'pending'`),
      db.execute(sql`SELECT COUNT(*) AS total FROM community_answers WHERE status = 'pending'`),
      db.execute(sql`SELECT COUNT(*) AS total FROM professional_reviews WHERE status = 'pending'`),
      db.execute(sql`SELECT COUNT(*) AS total FROM events WHERE status = 'pending_review'`),
      db.execute(sql`SELECT COUNT(*) AS total FROM directory_listing_drafts WHERE status IN ('draft','ready_for_final_approval')`),
    ]) as unknown as [[{ total: number | string }[]], [{ total: number | string }[]], [{ total: number | string }[]], [{ total: number | string }[]], [{ total: number | string }[]], [{ total: number | string }[]], [{ total: number | string }[]], [{ total: number | string }[]], [{ total: number | string }[]]];
    const count = (result: { total: number | string }[]) => Number(result[0]?.total ?? 0);
    return { orgSuggestions: count(org), practiceSubmissions: count(practice), canadianCandidates: count(canada), globalCandidates: count(global), communityQuestions: count(questions), communityAnswers: count(answers), reviews: count(reviews), events: count(events), drafts: count(drafts) };
  }),

  globalCoverage: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    const [rows] = await db.execute(sql`
      SELECT country, region,
             SUM(candidate_type = 'professional') AS professionals,
             SUM(candidate_type = 'organization') AS organizations,
             COUNT(*) AS total
      FROM global_discovery_candidates
      WHERE status = 'pending_review'
      GROUP BY country, region
      ORDER BY professionals ASC, organizations ASC, country ASC
      LIMIT 80
    `) as unknown as [Record<string, unknown>[], unknown];
    return rows.map((row) => ({
      country: String(row.country ?? "Unspecified"),
      region: String(row.region ?? "global"),
      professionals: Number(row.professionals ?? 0),
      organizations: Number(row.organizations ?? 0),
      total: Number(row.total ?? 0),
    }));
  }),

  listSources: adminProcedure.input(z.object({ sourceKind: sourceKindSchema })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return [];
    if (input.sourceKind === "canadian_candidate") {
      const [rows] = await db.execute(sql`SELECT c.*, d.id AS draft_id FROM canadian_discovery_candidates c LEFT JOIN directory_listing_drafts d ON d.source_kind = 'canadian_candidate' AND d.source_id = c.id WHERE c.status = 'pending_review' ORDER BY c.created_at DESC LIMIT 300`) as unknown as [Record<string, unknown>[], unknown];
      return rows.map((row) => ({ ...row, sourceKind: input.sourceKind, displayName: row.candidate_name, details: row.summary, existingDraftId: row.draft_id }));
    }
    if (input.sourceKind === "global_candidate") {
      const [rows] = await db.execute(sql`SELECT c.*, d.id AS draft_id FROM global_discovery_candidates c LEFT JOIN directory_listing_drafts d ON d.source_kind = 'global_candidate' AND d.source_id = c.id WHERE c.status = 'pending_review' ORDER BY c.created_at ASC LIMIT 300`) as unknown as [Record<string, unknown>[], unknown];
      return rows.map((row) => ({ ...row, sourceKind: input.sourceKind, displayName: row.candidate_name, details: row.summary, existingDraftId: row.draft_id }));
    }
    if (input.sourceKind === "org_suggestion") {
      const [rows] = await db.execute(sql`SELECT s.*, d.id AS draft_id FROM org_suggestions s LEFT JOIN directory_listing_drafts d ON d.source_kind = 'org_suggestion' AND d.source_id = s.id WHERE s.status = 'pending' ORDER BY s.createdAt DESC LIMIT 300`) as unknown as [Record<string, unknown>[], unknown];
      return rows.map((row) => ({ ...row, sourceKind: input.sourceKind, displayName: row.orgName, details: row.description, existingDraftId: row.draft_id }));
    }
    const [rows] = await db.execute(sql`SELECT s.*, d.id AS draft_id FROM practice_submissions s LEFT JOIN directory_listing_drafts d ON d.source_kind = 'practice_submission' AND d.source_id = s.id WHERE s.status = 'pending' ORDER BY s.createdAt DESC LIMIT 300`) as unknown as [Record<string, unknown>[], unknown];
    return rows.map((row) => ({ ...row, sourceKind: input.sourceKind, displayName: row.organization || `${String(row.firstName ?? "")} ${String(row.lastName ?? "")}`.trim(), details: row.bio, existingDraftId: row.draft_id }));
  }),

  createDraft: adminProcedure.input(z.object({ sourceKind: sourceKindSchema, sourceId: z.number().int().positive() })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const [existing] = await db.execute(sql`SELECT id FROM directory_listing_drafts WHERE source_kind = ${input.sourceKind} AND source_id = ${input.sourceId} LIMIT 1`) as unknown as [{ id: number }[], unknown];
    if (existing[0]) return { draftId: existing[0].id, reused: true, notice: "An existing private draft was opened. No listing was published." };
    const source = await getSource(db, input.sourceKind, input.sourceId);
    if (!source) throw new TRPCError({ code: "NOT_FOUND", message: "Candidate source no longer exists" });
    const result = await db.insert(directoryListingDrafts).values({ ...source, sourceKind: input.sourceKind, sourceId: input.sourceId, createdByUserId: ctx.user.id });
    const draftId = Number(result[0].insertId);
    await appendEvent(db, draftId, "created_from_candidate", ctx.user.id, `Private draft created from ${input.sourceKind} #${input.sourceId}. No contact or publication occurred.`);
    if (input.sourceKind === "canadian_candidate") await db.execute(sql`UPDATE canadian_discovery_candidates SET status = 'reviewed', reviewed_by_user_id = ${ctx.user.id}, reviewed_at = NOW() WHERE id = ${input.sourceId}`);
    if (input.sourceKind === "global_candidate") await db.execute(sql`UPDATE global_discovery_candidates SET status = 'reviewed', reviewed_by_user_id = ${ctx.user.id}, reviewed_at = NOW() WHERE id = ${input.sourceId}`);
    return { draftId, reused: false, notice: "Private editable draft created. It is not public and has not contacted anyone." };
  }),

  dismissSource: adminProcedure.input(z.object({ sourceKind: sourceKindSchema, sourceId: z.number().int().positive(), adminNotes: z.string().min(1).max(3_000) })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const note = input.adminNotes.trim();
    if (input.sourceKind === "canadian_candidate") await db.execute(sql`UPDATE canadian_discovery_candidates SET status='dismissed', admin_notes=${note}, reviewed_by_user_id=${ctx.user.id}, reviewed_at=NOW() WHERE id=${input.sourceId} AND status='pending_review'`);
    if (input.sourceKind === "global_candidate") await db.execute(sql`UPDATE global_discovery_candidates SET status='dismissed', admin_notes=${note}, reviewed_by_user_id=${ctx.user.id}, reviewed_at=NOW() WHERE id=${input.sourceId} AND status='pending_review'`);
    if (input.sourceKind === "org_suggestion") await db.execute(sql`UPDATE org_suggestions SET status='rejected', adminNotes=${note}, reviewedAt=NOW() WHERE id=${input.sourceId} AND status='pending'`);
    if (input.sourceKind === "practice_submission") await db.execute(sql`UPDATE practice_submissions SET status='rejected', adminNotes=${note} WHERE id=${input.sourceId} AND status='pending'`);
    return { success: true };
  }),

  listDrafts: adminProcedure.query(async () => {
    const db = await getDb(); if (!db) return [];
    const [rows] = await db.execute(sql`SELECT * FROM directory_listing_drafts WHERE status IN ('draft','ready_for_final_approval') ORDER BY updated_at DESC LIMIT 300`) as unknown as [Record<string, unknown>[], unknown];
    return rows;
  }),

  updateDraft: adminProcedure.input(z.object({ id: z.number().int().positive(), values: draftInput })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const v = input.values;
    await db.execute(sql`UPDATE directory_listing_drafts SET name=${v.name}, type=${v.type}, category=${v.category ?? null}, region=${v.region}, country=${v.country}, state_code=${v.stateCode ?? null}, city=${v.city ?? null}, address=${v.address ?? null}, zip_code=${v.zipCode ?? null}, phone=${v.phone ?? null}, email=${v.email || null}, website=${v.website || null}, description=${v.description ?? null}, services=${v.services ?? null}, conditions=${v.conditions ?? null} WHERE id=${input.id} AND status='draft'`);
    await appendEvent(db, input.id, "edited", ctx.user.id, "Editable private draft updated.");
    return { success: true };
  }),

  bulkImportStreetAddresses: adminProcedure.input(z.object({ rows: z.array(bulkStreetAddressRow).min(1).max(100) })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const seenDraftIds = new Set<number>();
    const rows = input.rows.filter((row) => {
      if (seenDraftIds.has(row.draftId)) return false;
      seenDraftIds.add(row.draftId);
      return true;
    });
    const imported: number[] = [];
    const skipped: Array<{ draftId: number; reason: string }> = [];

    for (const row of rows) {
      const [draftRows] = await db.execute(sql`SELECT id, status FROM directory_listing_drafts WHERE id=${row.draftId} LIMIT 1`) as unknown as [Array<{ id: number; status: string }>, unknown];
      const draft = draftRows[0];
      if (!draft || draft.status !== "draft") {
        skipped.push({ draftId: row.draftId, reason: "Private draft was not found or is no longer editable." });
        continue;
      }
      await db.execute(sql`UPDATE directory_listing_drafts SET address=${row.address}, city=${row.city}, state_code=${row.stateCode}, zip_code=${row.zipCode}, source_url=${row.sourceUrl}, source_label='Published address source (bulk import)' WHERE id=${row.draftId} AND status='draft'`);
      await appendEvent(db, row.draftId, "edited", ctx.user.id, `Street address imported from published source: ${row.sourceUrl}`);
      imported.push(row.draftId);
    }
    return { imported, skipped, notice: `${imported.length} private draft${imported.length === 1 ? "" : "s"} updated. No listing was published.` };
  }),

  markReady: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    await db.execute(sql`UPDATE directory_listing_drafts SET status='ready_for_final_approval' WHERE id=${input.id} AND status='draft'`);
    await appendEvent(db, input.id, "ready_for_final_approval", ctx.user.id, "Draft marked ready; a distinct final publication approval is still required.");
    return { success: true, notice: "Draft is ready for final approval but remains private." };
  }),

  publishDraft: adminProcedure.input(z.object({ id: z.number().int().positive(), confirmation: z.literal("PUBLISH") })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const [rows] = await db.execute(sql`SELECT * FROM directory_listing_drafts WHERE id=${input.id} AND status='ready_for_final_approval' LIMIT 1`) as unknown as [Record<string, unknown>[], unknown];
    const draft = rows[0];
    if (!draft) throw new TRPCError({ code: "BAD_REQUEST", message: "Draft must be ready for final approval before publishing" });
    const result = await db.insert(directoryListings).values({ sourceId: `draft-${draft.id}`, sourceType: String(draft.type).toLowerCase() === "professional" ? "professional" : "organization", name: String(draft.name), type: String(draft.type), category: draft.category ? String(draft.category) : null, region: String(draft.region), country: String(draft.country), stateCode: draft.state_code ? String(draft.state_code) : null, city: draft.city ? String(draft.city) : null, address: draft.address ? String(draft.address) : null, zipCode: draft.zip_code ? String(draft.zip_code) : null, phone: draft.phone ? String(draft.phone) : null, email: draft.email ? String(draft.email) : null, website: draft.website ? String(draft.website) : null, sourceUrl: draft.source_url ? String(draft.source_url) : null, description: draft.description ? String(draft.description) : null, services: draft.services ? String(draft.services) : null, conditions: draft.conditions ? String(draft.conditions) : null, verified: false, featured: false });
    const listingId = Number(result[0].insertId);
    await db.execute(sql`UPDATE directory_listing_drafts SET status='published', published_listing_id=${listingId}, final_approved_by_user_id=${ctx.user.id}, final_approved_at=NOW() WHERE id=${input.id} AND status='ready_for_final_approval'`);
    await appendEvent(db, input.id, "published", ctx.user.id, `Final approval explicitly published directory listing #${listingId}.`);
    return { listingId, notice: "Final approval completed. The listing is now public and remains unverified until separately verified." };
  }),

  draftEvents: adminProcedure.input(z.object({ draftId: z.number().int().positive() })).query(async ({ input }) => {
    const db = await getDb(); if (!db) return [];
    const [rows] = await db.execute(sql`SELECT * FROM directory_listing_draft_events WHERE draft_id=${input.draftId} ORDER BY created_at DESC`) as unknown as [Record<string, unknown>[], unknown];
    return rows;
  }),
});
