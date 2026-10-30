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
    const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
    const directoryRouter = readFileSync(new URL("../server/routers/directory.ts", import.meta.url), "utf8");

    expect(dentistry).toContain('id="new-york-special-needs-dentistry"');
	    expect(dentistry).toContain("New York Dentist + Medicaid");
	    expect(dentistry).toContain("Published sedation options");
	    expect(dentistry).toContain("sedation=published");
	    expect(dentistry).toContain("call to ask");
	    expect(dentistry).toContain("NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF");
	    expect(dentistry).toContain('profession=Dentist&insurance=Medicaid');
	    expect(dentistry).toContain("A published insurance detail is a discovery signal");
	    expect(dentistry).toContain("trpc.directory.search.useQuery(NEW_YORK_MEDICAID_DENTIST_QUERY");
	    expect(dentistry).toContain('directoryQuery="" defaultProfession="Dentist" defaultCountry="United States" defaultStateOrProvince="New York" defaultInsurance="Medicaid"');
	    expect(dentistry).not.toContain('directoryQuery="sensory friendly special needs dentist"');
	    expect(directory).toContain("isLegacyDentistryDefault");
	    expect(directory).toContain('state: isLegacyDentistryDefault ? "NY" : urlStateRaw');
	    expect(directory).toContain('const effectiveUrlProfession = isLegacyDentistryDefault ? "Dentist" : urlProfession');
	    expect(directory).toContain('const effectiveUrlInsurance = isLegacyDentistryDefault ? "Medicaid" : urlInsurance');
	    expect(approvals).toContain('normalizedQuery === "ny"');
    expect(approvals).toContain('subdivision === "ny"');
    expect(directory).toContain('params.get("sedation") === "published"');
    expect(directory).toContain("Published sedation option");
    expect(directoryRouter).toContain("sedationOnly: z.boolean()");
    expect(directoryRouter).toContain("services LIKE '%Published sedation option%'");
  });
});
