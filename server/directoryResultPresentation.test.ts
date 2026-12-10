import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getPrimarySpecialty, readPublishedSpecialties } from "../client/src/lib/directoryPresentation";

describe("directory result presentation", () => {
  const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
  const detailModal = readFileSync(new URL("../client/src/components/DbListingDetailModal.tsx", import.meta.url), "utf8");
  const router = readFileSync(new URL("../server/routers/directory.ts", import.meta.url), "utf8");

  it("uses the first source-published specialty instead of a generic professional type", () => {
    expect(readPublishedSpecialties('["Dentist", "Pediatric Dentistry"]')).toEqual(["Dentist", "Pediatric Dentistry"]);
    expect(getPrimarySpecialty({ type: "Professional", category: "Dentist", specialties: ["Dentist", "Pediatric Dentistry"] })).toBe("Dentist");
    expect(getPrimarySpecialty({ type: "Professional", category: "Therapist", specialties: [] })).toBe("Therapist");
    expect(getPrimarySpecialty({ type: "Professional", specialties: [] })).toBe("Healthcare provider");
    expect(directory).toContain("`Primary specialty: ${primarySpecialty}`");
    expect(detailModal).toContain("`Primary specialty: ${primarySpecialty}`");
    expect(directory).not.toContain('>{listing.type}</p>');
    expect(detailModal).not.toContain('>{listing.type}</p>');
  });

  it("renders source-backed distance as a numeric miles-away label when an explicitly selected visitor location is available", () => {
    expect(directory).toContain('return `${rounded} ${rounded === 1 ? "mile" : "miles"} away`;');
    expect(router).toContain("coordinateSource = 'published_street_address_geocode'");
    // The ZIP prompt lives in the filters panel (DirectoryZipSearch), not on every card.
    expect(directory).toContain("<DirectoryZipSearch");
    expect(directory).toContain("distanceLabel={selectedDbDistanceLabel}");
  });

  it("restores distance sort from saved directory URLs and offers a New York closest-first control", () => {
    expect(directory).toContain('const urlSortBy = normalizeDirectorySort(params.get("sort"));');
    expect(directory).toContain('setDbSortBy(urlSortBy);');
    expect(directory).toContain('const isNewYorkScope = activeRegion === "usa" && geoState === "New York";');
    expect(directory).toContain('aria-label="New York distance sorting"');
    expect(directory).toContain("Only New York results are included.");
    expect(directory).toContain("Enter ZIP for closest first");
    expect(directory).toContain("Closest first");
  });

  it("does not render condition choices with zero matching professionals", () => {
    expect(directory).toContain("const visibleConditionFilterOptions");
    expect(directory).toContain("filterCounts.condition.values[option] > 0 || option === conditionFilter");
    expect(directory).toContain("Only conditions with matching professionals are listed.");
    expect(directory).toContain("Loading matching conditions…");
    expect(directory).toContain("No matching conditions");
  });
});
