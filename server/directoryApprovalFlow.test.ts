import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("directory discovery approval safeguards", () => {
  const approvals = readFileSync(new URL("../server/routers/approvals.ts", import.meta.url), "utf8");

  it("keeps global source discoveries in the private review queue before final publication", () => {
    expect(approvals).toContain('sourceKindSchema = z.enum(["canadian_candidate", "global_candidate", "org_suggestion", "practice_submission"])');
    expect(approvals).toContain("WHERE c.status = 'pending_review'");
    expect(approvals).toContain("Private editable draft created. It is not public and has not contacted anyone.");
    expect(approvals).toContain("ready_for_final_approval");
    expect(approvals).toContain("source_url=${row.sourceUrl}");
    expect(approvals).toContain("Published address source (bulk import)");
  });
});
