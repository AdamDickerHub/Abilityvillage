import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = "/home/ubuntu/abilityhub";
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("Firebase New York dentistry intake policy", () => {
  it("records the private production foundation, narrow manual intake, and no-publication boundary", () => {
    const record = read("audits/dentistry/firebase-ny-intake-setup.md");

    expect(record).toContain("ability-village-dental-review");
    expect(record).toContain("`nam5` (United States multi-region)");
    expect(record).toContain("Standard edition");
    expect(record).toContain("Google Analytics and Gemini in Firebase were not enabled");
    expect(record).toContain("allow read, write: if false;");
    expect(record).toContain("dentistry_source_registry/ny_intake_policy_v1");
    expect(record).toContain("five manually entered, `intake_only` candidate bundles");
    expect(record).toContain("NYU Dentistry Oral Health Center for People with Disabilities (10010)");
    expect(record).toContain("Columbia University Pediatric Dentistry Clinic (10032)");
    expect(record).toContain("Staten Island University Hospital — Dental Medicine (10305)");
    expect(record).toContain("Northwell Health Dental Clinic (11040)");
    expect(record).toContain("Ron Kosinski, DMD provider-to-facility candidate at NYU (10010)");
    expect(record).toContain("No Firebase path may be treated as a public directory");
  });

  it("limits future intake to New York-only private paths with explicit retention and no source-free capture", () => {
    const record = read("audits/dentistry/firebase-ny-intake-setup.md");
    const registry = read("audits/dentistry/ny-dental-source-registry.md");
    const tracker = read("todo.md");

    expect(record).toContain("Ability Village Directory Administrator");
    expect(record).toContain("24 months");
    expect(record).toContain("90 days");
    expect(record).toContain("`dentistry_review_intake`");
    expect(record).toContain("`dentistry_review_evidence`");
    expect(record).toContain("`dentistry_publication_events`");
    expect(record).toContain("No app credential, Firebase client configuration, service account key, application-mediated Firebase connection, or public listing has been created.");
    expect(record).toContain("A narrow manual administrator-console intake exception is active");
    expect(record).toContain("No Firestore document may create or update `directory_listings`");
    expect(registry).toContain("NYSED and InsureKidsNow are not bulk-import sources under this registry.");
    expect(tracker).toContain("Approve and record a source-by-source authorization matrix before any Firebase candidate");
    expect(tracker).toContain("Keep the named no-key/no-role Firebase mediator disabled and direct-client denial active");
  });

  it("keeps the private admin workspace truthful about manual Firebase intake and disabled application ingestion", () => {
    const adminPage = read("client/src/pages/AdminNewYorkDentalCandidates.tsx");
    const router = read("server/routers/dentistryReview.ts");

    expect(adminPage).toContain("Firebase intake remains private; application intake is disabled");
    expect(adminPage).toContain("A small manual administrator-console intake set is stored privately in Firebase.");
    expect(adminPage).toContain("this application has no hosted workload identity");
    expect(adminPage).toContain("This application queue has no records.");
    expect(router).not.toMatch(/firebase\.googleapis|firestore|initializeApp|FIREBASE_/i);
  });

  it("keeps the approved source matrix manual, claim-scoped, and outside restricted provider enumeration", () => {
    const matrix = read("audits/dentistry/ny-dental-source-authorization-matrix.md");

    expect(matrix).toContain("Approved by the Ability Village Directory Administrator on 30 October 2026");
    expect(matrix).toContain("Approve only for manual, case-specific regulatory verification");
    expect(matrix).toContain("Do not approve for candidate capture or provider enumeration");
    expect(matrix).toContain("Not approved in this phase");
    expect(matrix).toContain("one provider per distinct facility ZIP");
    expect(matrix).toContain("workload identity federation");
    expect(matrix).toContain("downloadable long-lived service-account key");
  });

  it("records a field-level private review for all five candidates without assigning public condition support or publication status", () => {
    const review = read("audits/dentistry/ny-special-needs-field-review-2026-10-30.md");

    expect(review).toContain("NYU Dentistry Oral Health Center for People with Disabilities — New York, NY 10010");
    expect(review).toContain("Ron Kosinski, DMD — NYU Dentistry Oral Health Center");
    expect(review).toContain("Columbia University Pediatric Dentistry Clinic — New York, NY 10032");
    expect(review).toContain("Staten Island University Hospital — Dental Medicine, Staten Island, NY 10305");
    expect(review).toContain("Northwell Health Dental Clinic — New Hyde Park, NY 11040");
    expect(review).toContain("No provider or facility received a public condition index");
    expect(review).toContain("All five candidates remain `intake_only`");
    expect(review).toContain("Silence remains “Not mentioned on reviewed source” or “Not verified”; it is never presented as “No.”");
  });

  it("caps the Firebase proof-of-concept at five manual private records with no billing or additional intake authorization", () => {
    const record = read("audits/dentistry/firebase-ny-intake-setup.md");

    expect(record).toContain("Cost and intake freeze — 30 October 2026");
    expect(record).toContain("no billing account, paid Firebase feature, server mediator, bulk import, scraper, scheduled collection, or additional candidate intake is authorized");
    expect(record).toContain("capped at five records");
    expect(record).toContain("Future Firebase writes require a new explicit Directory Administrator authorization");
  });
});
