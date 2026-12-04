import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { normalizeDirectoryListingType, normalizeDirectorySort } from "../client/src/lib/directoryLocation";

const source = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
const navigation = readFileSync(new URL("../client/src/components/MainNavigation.tsx", import.meta.url), "utf8");

describe("full public directory", () => {
  it("opens all listings by default and honors explicit all even with a condition", () => {
    expect(normalizeDirectoryListingType("", "")).toBe("all");
    expect(normalizeDirectoryListingType("all", "Autism")).toBe("all");
    expect(normalizeDirectoryListingType("ALL", "Spina Bifida")).toBe("all");
    expect(source).not.toContain('return normalized === "all" ? "Professional"');
    expect(source.match(/category\.toLowerCase\(\) !== "all" && category\.toLowerCase\(\)/g)).toHaveLength(2);
    expect(navigation).toContain('href="/directory"');
  });
  it("retains professional-first condition and healthcare routes", () => {
    expect(normalizeDirectoryListingType("", "Autism")).toBe("Professional");
    expect(normalizeDirectoryListingType("healthcare", "Autism")).toBe("Professional");
    expect(normalizeDirectoryListingType("Organization", "Autism")).toBe("Organization");
    expect(source).toContain("useNyDentalWorkbook");
    expect(source).toContain("NY_DENTAL_WORKBOOK_PATH");
  });
  it.each(["relevance", "name_asc", "name_desc", "newest", "distance", "state_asc"])("preserves supported sort %s on reload", value => {
    expect(normalizeDirectorySort(value)).toBe(value);
  });
  it("rejects unknown sorts and writes all non-default sorts into saved URLs", () => {
    expect(normalizeDirectorySort("DROP TABLE")).toBe("relevance");
    expect(normalizeDirectorySort(null)).toBe("relevance");
    expect(source).toContain('if (dbSortBy !== "relevance") next.set("sort", dbSortBy)');
    expect(source).toContain('if (activeListingType !== "all" || conditionFilter) next.set("type", activeListingType)');
  });
  it("puts condition and sort controls outside the advanced provider panel and enables global state choices", () => {
    const top = source.slice(source.indexOf('aria-labelledby="directory-browse-heading"'), source.indexOf('{activeListingType !== "Organization" && (', source.indexOf('aria-labelledby="directory-browse-heading"')));
    expect(top).toContain('value={conditionFilter}');
    expect(top).toContain('value={dbSortBy}');
    expect(top).toContain('value="state_asc"');
    expect(source).toContain('disabled={!stateList && activeRegion !== "all"}');
    expect(source).toContain('value={`usa:${state}`}');
    expect(source).toContain('value={`canada:${state}`}');
  });
  it("uses matching all-type counts, retains server result order, and clears stale URLs", () => {
    expect(source).toContain("type: activeListingType,");
    expect(source).toContain('activeListingType === "all" ? [{ key: "all", label: "All listings", items: readableDbResults }]');
    expect(source).toContain('setLocation(hasHealthcareProfessionalScope ? "/directory?type=healthcare" : "/directory")');
    expect(source).toContain('const resultTypeLabel = activeListingType === "all" ? "Listings"');
  });
});
