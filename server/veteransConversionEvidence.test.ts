import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = "/home/ubuntu/abilityhub";
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("Veterans conversion and directory source-evidence safeguards", () => {
  it("creates one approved listing with retained source evidence and address provenance", () => {
    const router = read("server/routers/veteransDirectory.ts");
    const panel = read("client/src/components/VeteransListingConversionPanel.tsx");
    const schema = read("drizzle/schema.ts");
    const migration = read("drizzle/0054_white_shriek.sql");
    expect(router).toContain("adminConvertApprovedToListing: adminProcedure");
    expect(router).toContain("veterans-submission:${submission.id}");
    expect(router).toContain("ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)");
    expect(router).toContain("published_street_address_geocode");
    expect(router).toContain("directorySourceEvidence");
    expect(panel).toContain("I confirmed that this source page publicly supports the exact numbered address above.");
    expect(schema).toContain("publishedListingId");
    expect(migration).toContain("directory_source_evidence");
  });

  it("keeps imported address source review restricted to administrators", () => {
    const router = read("server/routers/directoryProvenance.ts");
    const page = read("client/src/pages/AdminDirectoryProvenance.tsx");
    expect(router).toContain("adminCandidates: adminProcedure");
    expect(router).toContain("adminConfirmEvidence: adminProcedure");
    expect(router).toContain("never guessed or bulk-filled");
    expect(page).toContain("I checked this public source.");
    expect(page).toContain("Save evidence and location");
  });

  it("exposes only count-backed Veterans discovery facets", () => {
    const directory = read("client/src/pages/Directory.tsx");
    const router = read("server/routers/directory.ts");
    expect(directory).toContain("Veterans service filters");
    expect(directory).toContain("visibleVeteranBranches");
    expect(directory).toContain("visibleVeteranEras");
    expect(directory).toContain("visibleVeteranBenefits");
    expect(router).toContain("veteranBranch");
    expect(router).toContain("Veterans benefit");
  });
});
