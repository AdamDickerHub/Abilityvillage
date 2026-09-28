import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = "/home/ubuntu/abilityhub";
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("Veterans Resource Directory intake and review safeguards", () => {
  it("persists detailed, private review records with no automatic publication state", () => {
    const schema = read("drizzle/schema.ts");
    const migration = read("drizzle/0053_naive_jubilee.sql");
    expect(schema).toContain("veteransDirectorySubmissions");
    expect(schema).toContain('mysqlEnum("status", ["pending_review", "under_review", "approved", "rejected"])');
    expect(schema).toContain("noEndorsementAcknowledged");
    expect(schema).toContain("badgeIssuedAt");
    expect(migration).toContain("CREATE TABLE `veterans_directory_submissions`");
    expect(migration).not.toMatch(/published\s+(boolean|tinyint)/i);
  });

  it("requires consent, uses honeypot protection, and routes all decisions through administrators", () => {
    const router = read("server/routers/veteransDirectory.ts");
    expect(router).toContain("isHoneypotTriggered");
    expect(router).toContain("accuracyConfirmed: z.literal(true)");
    expect(router).toContain("listingPermission: z.literal(true)");
    expect(router).toContain("noEndorsementAcknowledged: z.literal(true)");
    expect(router).toContain("adminList: adminProcedure");
    expect(router).toContain("adminReview: adminProcedure");
    expect(router).toContain("A rejection note is required.");
    expect(router).toContain("sendApplicantDecisionEmail");
    expect(router).toContain("notifyOwner");
    expect(router).toContain("adminConvertApprovedToListing: adminProcedure");
    expect(router).toContain("Only approved Veterans submissions can become live directory listings.");
    expect(router).toContain("listingPermission");
  });

  it("keeps badge access after administrator approval while preserving non-endorsement language", () => {
    const router = read("server/routers/veteransDirectory.ts");
    const admin = read("client/src/pages/AdminVeteransDirectory.tsx");
    const shared = read("shared/veteransDirectory.ts");
    expect(router).toContain('badgeIssuedAt: input.status === "approved" ? new Date()');
    expect(admin).toContain("does not state that Ability Village endorses, certifies, or guarantees any service");
    expect(shared).toContain("veterans-partner-supporter-badge_695956d4.png");
    expect(admin).toContain("Copy website embed code");
  });

  it("provides full form sections, device-only draft recovery, field errors, and an explicit urgent-support alternative", () => {
    const form = read("client/src/pages/VeteransDirectorySubmission.tsx");
    expect(form).toContain("abilityvillage_veterans_directory_draft_v1");
    expect(form).toContain("localStorage.setItem");
    expect(form).toContain("What problem do you solve particularly well?");
    expect(form).toContain("At what point should someone reach out?");
    expect(form).toContain("Veterans Crisis Line");
    expect(form).toContain("This form is not monitored for emergencies");
    expect(form).toContain("Please correct the marked fields before submitting.");
  });
});

describe("Directory clarity and source coverage", () => {
  it("uses an aggregate coverage endpoint and keeps source-linked labeling distinct from verification", () => {
    const router = read("server/routers/directory.ts");
    const directory = read("client/src/pages/Directory.tsx");
    expect(router).toContain("getCoverageReport: publicProcedure");
    expect(router).toContain("sourceLinked");
    expect(router).toContain("sourceRecord");
    expect(router).toContain("addressPresent");
    expect(directory).toContain("DirectoryCoverageReport");
    expect(directory).toContain("public source URL");
    expect(directory).toContain("Only specialties with matching professionals are listed.");
  });

  it("removes zero-count condition and specialty choices without hiding an active selection", () => {
    const directory = read("client/src/pages/Directory.tsx");
    expect(directory).toContain("filterCounts.condition.values[option] > 0 || option === conditionFilter");
    expect(directory).toContain("filterCounts.profession.values[option] > 0 || option === professionFilter");
    expect(directory).toContain("visibleProfessionFilterOptions.map");
  });
});
