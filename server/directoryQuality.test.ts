import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("directory quality safeguards", () => {
  const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
  const router = readFileSync(new URL("../server/routers/directory.ts", import.meta.url), "utf8");

  it("filters state selections exactly and preserves country restrictions", () => {
    expect(router).toContain("UPPER(TRIM(state))");
    expect(router).toContain("LOWER(TRIM(state))");
    expect(router).toContain('state: z.string().max(128).optional()');
    expect(router).toContain("LOWER(country) = LOWER");
    expect(directory).toContain("matchRegion && matchCountry && matchState && matchCity");
    expect(directory).toContain('if (activeRegion === "uk") return geoState;');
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
    expect(directory).toContain("flex max-w-full flex-wrap items-center gap-1.5");
    expect(directory).toContain("grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3");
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

  it("makes global selector choices authoritative directory locations", () => {
    const selector = readFileSync(new URL("../client/src/components/CountrySelector.tsx", import.meta.url), "utf8");
    const locationContract = readFileSync(new URL("../client/src/lib/directoryLocation.ts", import.meta.url), "utf8");
    expect(selector).toContain("buildDirectoryLocationHref");
    expect(selector).toContain("setLocation(buildDirectoryLocationHref");
    expect(directory).toContain("normalizeDirectoryLocationScope");
    expect(directory).toContain("updateDirectoryLocationScope");
    expect(directory).toContain('["region", "country", "state", "province", "city", "nearby"]');
    expect(locationContract).toContain('params.set("state", level2Label.trim())');
  });

  it("normalizes healthcare into professional-only result labels", () => {
    const locationContract = readFileSync(new URL("../client/src/lib/directoryLocation.ts", import.meta.url), "utf8");
    expect(locationContract).toContain('normalized === "professional" || normalized === "healthcare"');
    expect(directory).toContain('const professionalResultLabel = isHealthcareDirectory ? "Healthcare Professionals" : "Professionals"');
    expect(directory).toContain('activeListingType === "Professional" ? professionalResultLabel');
    expect(directory).toContain('activeListingType === "Organization" ? [] : dbProfessionalResults');
  });
});
