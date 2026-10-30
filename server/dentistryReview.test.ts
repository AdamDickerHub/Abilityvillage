import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = "/home/ubuntu/abilityhub";
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("New York dentistry source-review workflow", () => {
  it("keeps candidates, claim evidence, and audit events private and separated from public listings", () => {
    const schema = read("drizzle/schema.ts");
    const migration = read("drizzle/0064_parched_jean_grey.sql");
    expect(schema).toContain("dentistryReviewCandidates");
    expect(schema).toContain("dentistryReviewEvidence");
    expect(schema).toContain("dentistryReviewEvents");
    expect(schema).toContain('mysqlEnum("intake_source", ["firebase", "manual"])');
    expect(schema).toContain('mysqlEnum("record_type", ["provider_facility", "practice_facility"])');
    expect(schema).toContain('subjectZipUnique: uniqueIndex("dentistry_review_subject_zip_unique").on(table.recordType, table.normalizedSubjectName, table.facilityZip)');
    expect(schema).toContain('mysqlEnum("record_status", ["intake_only", "needs_follow_up", "substantiated_for_draft", "not_substantiated", "do_not_publish", "ready_for_final_approval", "published", "unpublished"])');
    expect(schema).toContain('mysqlEnum("evidence_status", ["intake_only", "needs_follow_up", "substantiated_for_draft", "not_substantiated", "do_not_publish"])');
    expect(schema).toContain('"evidence_captured", "candidate_reviewed"');
    expect(migration).toContain("CREATE TABLE `dentistry_review_candidates`");
    expect(migration).toContain("CREATE TABLE `dentistry_review_evidence`");
    expect(migration).toContain("CREATE TABLE `dentistry_review_events`");
    expect(migration).not.toContain("directory_listings");
    expect(migration).not.toContain("directory_source_evidence");
  });

  it("uses admin-only procedures, has no direct Firebase client, and requires claim-level review before publication", () => {
    const router = read("server/routers/dentistryReview.ts");
    expect(router).toContain("adminFirebaseMediatorReadiness: adminProcedure");
    expect(router).toContain("adminSummary: adminProcedure");
    expect(router).toContain("adminListCandidates: adminProcedure");
    expect(router).toContain("adminReviewCandidate: adminProcedure");
    expect(router).toContain("adminReviewEvidence: adminProcedure");
    expect(router).toContain("adminCaptureEvidence: adminProcedure");
    expect(router).toContain("adminApplySubstantiatedSourceStatus: adminProcedure");
    expect(router).toContain("evidence_captured");
    expect(router).toContain("New source evidence was saved privately as intake only.");
    expect(router).toContain("Only a matching, substantiated private evidence item may set a source-reported status.");
    expect(router).toContain("adminReadyForFinalApproval: adminProcedure");
    expect(router).toContain("adminPublishApprovedCandidate: adminProcedure");
    expect(router).toContain('confirmation: z.literal("PUBLISH")');
    expect(router).toContain("field_key = 'facility_address'");
    expect(router).toContain("evidence_status = 'substantiated_for_draft'");
    expect(router).toContain("public_label IS NOT NULL");
    expect(router).toContain("directorySourceEvidence");
    expect(router).toContain('const listingType = "Professional"');
    expect(router).toContain('const category = "Dentist"');
    expect(router).toContain("adminRepairPublishedClassification: adminProcedure");
    expect(router).toContain('confirmation: z.literal("REPAIR CLASSIFICATION")');
    expect(router).toContain("No contact, draft, or public listing was created.");
    expect(router).not.toMatch(/firebase\.googleapis|firestore|initializeApp|FIREBASE_/i);
  });

  it("preserves explicit uncertainty labels and never turns a missing field into an unsupported negative statement", () => {
    const schema = read("drizzle/schema.ts");
    const router = read("server/routers/dentistryReview.ts");
    const page = read("client/src/pages/AdminNewYorkDentalCandidates.tsx");
    expect(schema).toContain('"not_mentioned", "not_verified", "requires_confirmation"');
    expect(router).toContain('"Not mentioned on reviewed source"');
    expect(router).toContain('"Not verified"');
    expect(router).toContain('"Requires confirmation"');
    expect(page).toContain("They must never turn silence into an unsupported negative public claim.");
    expect(page).toContain("Firebase intake remains private; application intake is disabled");
    expect(page).toContain("A small manual administrator-console intake set is stored privately in Firebase.");
    expect(page).toContain("this workspace does not read or write Firestore.");
    expect(page).toContain("Capture another reviewed source fact");
    expect(page).toContain("Apply substantiated source status");
    expect(page).toContain("It cannot set a negative status or an insurance-network claim.");
    expect(page).toContain('<section className="mt-7 grid gap-7">');
    expect(page).toContain('id="candidate-evidence"');
    expect(page).toContain('id={`evidence-${evidence.id}`}');
    expect(page).toContain("document.getElementById(anchor)?.scrollIntoView");
    expect(page).toContain('isFocusedCandidate ? "hidden"');
  });

  it("keeps the workspace private, noindexed, reachable only from admin navigation, and outside public directory links", () => {
    const app = read("client/src/App.tsx");
    const admin = read("client/src/pages/AdminNewYorkDentalCandidates.tsx");
    const dashboard = read("client/src/pages/AdminDashboard.tsx");
    expect(app).toContain('path="/admin/dental-candidates/new-york" component={AdminNewYorkDentalCandidates}');
    expect(admin).toContain("const isAdmin = user?.role === \"admin\"");
    expect(admin).toContain("noindex");
    expect(admin).toContain("Administrator access required");
    expect(admin).toContain("Repair public profession classification");
    expect(admin).toContain("REPAIR CLASSIFICATION");
    expect(admin).toContain("const requestedCandidateId = Number(new URLSearchParams(search).get(\"candidate\"))");
    expect(dashboard).toContain("New York dental candidates");
    expect(read("client/src/pages/Dentistry.tsx")).not.toContain("/admin/dental-candidates/new-york");
    expect(read("client/src/pages/Directory.tsx")).not.toContain("/admin/dental-candidates/new-york");
  });
});
