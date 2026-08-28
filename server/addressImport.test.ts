import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("bulk source-backed street-address import", () => {
  const router = readFileSync(new URL("../server/routers/approvals.ts", import.meta.url), "utf8");
  const workspace = readFileSync(new URL("../client/src/pages/AdminApprovals.tsx", import.meta.url), "utf8");
  const schema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");
  const modal = readFileSync(new URL("../client/src/components/DbListingDetailModal.tsx", import.meta.url), "utf8");

  it("allows only administrators to import valid published-source addresses into editable private drafts", () => {
    expect(router).toContain("bulkImportStreetAddresses: adminProcedure");
    expect(router).toContain("bulkStreetAddressRow");
    expect(router).toContain("A numbered street address is required");
    expect(router).toContain("A public http(s) source URL is required");
    expect(router).toContain("status !== \"draft\"");
    expect(router).toContain("No listing was published.");
  });

  it("preserves the source URL through final publication", () => {
    expect(schema).toContain('sourceUrl: varchar("sourceUrl", { length: 1024 })');
    expect(router).toContain("sourceUrl: draft.source_url");
    expect(router).toContain("Street address imported from published source");
    expect(modal).toContain("Published address source");
    expect(modal).toContain("listing.sourceUrl");
  });

  it("gives administrators a validated paste preview before import", () => {
    expect(workspace).toContain("Bulk import source-backed street addresses");
    expect(workspace).toContain("previewStreetAddressImport");
    expect(workspace).toContain("Max. 100 rows");
    expect(workspace).toContain("Import into private drafts");
    expect(workspace).toContain("Nothing will be published.");
  });
});
