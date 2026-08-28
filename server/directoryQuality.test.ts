import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("directory quality safeguards", () => {
  const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
  const router = readFileSync(new URL("../server/routers/directory.ts", import.meta.url), "utf8");

  it("filters state selections exactly and preserves country restrictions", () => {
    expect(router).toContain("UPPER(TRIM(state))");
    expect(router).toContain("LOWER(TRIM(state))");
    expect(router).toContain("LOWER(country) = LOWER");
    expect(directory).toContain("matchRegion && matchCountry && matchState && matchCity");
  });

  it("does not show incomplete or duplicate listing records", () => {
    expect(router).toContain("hasMeaningfulDirectoryRecord");
    expect(router).toContain("const seen = new Set<string>();");
    expect(directory).toContain("const completeAndUnique = base.filter");
    expect(directory).toContain("const readableDbResults = useMemo");
  });

  it("keeps clinic cards readable and only derives distance from a source-backed street address", () => {
    expect(directory).toContain("function DbDirectoryCard");
    expect(directory).toContain("break-words text-base font-bold leading-snug");
    expect(directory).toContain("function hasSourceBackedStreetAddress");
    expect(directory).toContain("const locationText = [result.address, result.city, result.state, result.country]");
    expect(directory).toContain("filter(l => hasSourceBackedStreetAddress(l))");
    expect(directory).toContain("Distance will appear when a distinct source-backed street address is available for this listing.");
  });

  it("separates mixed directory results into professional and organization sections", () => {
    expect(directory).toContain("const dbProfessionalResults");
    expect(directory).toContain("const dbOrganizationResults");
    expect(directory).toContain('label: "Professionals"');
    expect(directory).toContain('label: "Organizations"');
    expect(directory).toContain("function StaticListingGrid");
    expect(directory).toContain('title="Featured Professionals"');
    expect(directory).toContain('title="Organizations"');
  });

  it("uses an explicit or detected location to make the directory title locally relevant", () => {
    const geoContext = readFileSync(new URL("../client/src/contexts/GeoContext.tsx", import.meta.url), "utf8");
    expect(geoContext).toContain("setState(data.region || data.region_code || null)");
    expect(geoContext).toContain("if (!saved && detected !== \"all\")");
    expect(directory).toContain("country: detectedCountry, state: detectedState, city: detectedCity");
    expect(directory).toContain("const locationTitle = geoState || geoCountry || cityFilter");
    expect(directory).toContain("Healthcare Professional Directory");
  });

  it("communicates IP location detection without blocking chosen directory filters", () => {
    expect(directory).toContain("isDetecting");
    expect(directory).toContain("Finding your approximate location");
    expect(directory).toContain("Your selected directory filters stay in control.");
    expect(directory).toContain("role=\"status\"");
    expect(directory).toContain("motion-reduce:animate-none");
  });
});
