import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const router = readFileSync(new URL("./routers/directory.ts", import.meta.url), "utf8");
const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
const dentistry = readFileSync(new URL("../client/src/pages/Dentistry.tsx", import.meta.url), "utf8");

describe("directory profession classification", () => {
  it("matches professions only from explicit category or specialty classifications", () => {
    const start = router.indexOf("function professionPredicate");
    const end = router.indexOf("function veteransFacetPredicate", start);
    const predicate = router.slice(start, end);

    expect(predicate).toContain("LOWER(TRIM(COALESCE(category, ''))) REGEXP");
    expect(predicate).toContain("LOWER(COALESCE(specialties, '')) REGEXP");
    expect(predicate).toContain("professionTokenPattern");
    expect(predicate).not.toContain("description LIKE");
    expect(predicate).not.toContain("services LIKE");
    expect(router).toContain("whereParts.push(professionPredicate(normalizedProfession!))");
  });

  it("uses the same exact classification boundary for legacy in-page listings", () => {
    expect(directory).toContain("function matchesPublishedProfession");
    expect(directory).toContain("matchesPublishedProfession([l.category, ...(l.specialties ?? [])], professionFilter)");
    expect(directory).toContain("Professions are classifications");
    expect(directory).not.toContain("matchProfession = !professionFilter || includesPublishedTerm([l.category, ...(l.specialties ?? []), ...(l.services ?? []), l.description]");
  });

  it("labels an exact Dentist route honestly and does not promise a generic-professional result count", () => {
    expect(directory).toContain("const isDentistDirectory");
    expect(directory).toContain("Dentist Directory");
    expect(directory).toContain('conditionFilter}${isDentistDirectory ? " Dentist Directory"');
    expect(directory).toContain("Published dentist classifications matched to");
    expect(directory).toContain("No complete, location-identified dentist records were found for these published filters.");
    expect(directory).toContain("A missing result is not a statement about a practice’s services or insurance.");
    expect(dentistry).toContain("hasNewYorkDentistMatches");
    expect(dentistry).toContain("we do not substitute general medical listings");
    expect(dentistry).toContain("Add the Medicaid filter only when an office has published an insurance detail");
    expect(dentistry).not.toContain("9 New York Dentist + Medicaid");
  });
});
