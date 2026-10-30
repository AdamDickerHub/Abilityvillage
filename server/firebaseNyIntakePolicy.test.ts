import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = "/home/ubuntu/abilityhub";
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("Firebase New York dentistry intake policy", () => {
  it("records the private production foundation without claiming provider intake or public publication", () => {
    const record = read("audits/dentistry/firebase-ny-intake-setup.md");

    expect(record).toContain("ability-village-dental-review");
    expect(record).toContain("`nam5` (United States multi-region)");
    expect(record).toContain("Standard edition");
    expect(record).toContain("Google Analytics and Gemini in Firebase were not enabled");
    expect(record).toContain("allow read, write: if false;");
    expect(record).toContain("dentistry_source_registry/ny_intake_policy_v1");
    expect(record).toContain("It contains no provider, practice, facility, patient, evidence, or source-result record.");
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
    expect(record).toContain("No app credential, Firebase client configuration, service account key, source-authorized collection, candidate record, evidence record, or public listing has been created.");
    expect(registry).toContain("NYSED and InsureKidsNow are not bulk-import sources under this registry.");
    expect(tracker).toContain("Approve and record a source-by-source authorization matrix before any Firebase candidate");
    expect(tracker).toContain("Configure a named least-privilege server-side Firebase mediator with no long-lived shared key");
  });

  it("keeps the private admin workspace truthful about configured Firebase and disabled candidate ingestion", () => {
    const adminPage = read("client/src/pages/AdminNewYorkDentalCandidates.tsx");
    const router = read("server/routers/dentistryReview.ts");

    expect(adminPage).toContain("Firebase intake remains private and disabled");
    expect(adminPage).toContain("manual-only source matrix is approved");
    expect(adminPage).toContain("no hosted workload identity is available yet");
    expect(adminPage).toContain("Candidate ingestion is disabled.");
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
});
