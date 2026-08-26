import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("New York special-needs dentistry discovery", () => {
  it("keeps Firecrawl dentistry discoveries private and records cautious service evidence", () => {
    const collector = readFileSync(new URL("../scripts/discover_ny_special_needs_dentists.mjs", import.meta.url), "utf8");
    const importer = readFileSync(new URL("../scripts/import_ny_special_needs_dentists.mjs", import.meta.url), "utf8");

    expect(collector).toContain("special needs dentist New York NY sedation");
    expect(collector).toContain("not published — call to ask");
    expect(collector).toContain("private review candidates only");
    expect(importer).toContain("'pending_review'");
    expect(importer).toContain("IF(status = 'pending_review'");
  });

  it("links the Dental Hub to published New York listings while preserving the private review step", () => {
    const dentistry = readFileSync(new URL("../client/src/pages/Dentistry.tsx", import.meta.url), "utf8");
    const approvals = readFileSync(new URL("../client/src/pages/AdminApprovals.tsx", import.meta.url), "utf8");

    expect(dentistry).toContain('id="new-york-special-needs-dentistry"');
    expect(dentistry).toContain("View verified New York listings");
    expect(dentistry).toContain("call to ask");
    expect(approvals).toContain('normalizedQuery === "ny"');
    expect(approvals).toContain('subdivision === "ny"');
  });
});
