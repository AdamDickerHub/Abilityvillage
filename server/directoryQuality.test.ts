import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { hasSourceBackedProviderWebsite, hasSourceBackedStreetAddress } from "../client/src/lib/directorySourceProvenance";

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
    expect(router).toContain("id REGEXP '^[0-9]+$'");
    expect(router).toContain("TRIM(COALESCE(name, '')) <> ''");
    expect(router).toContain("const seen = new Set<string>();");
    expect(directory).toContain("const completeAndUnique = base.filter");
    expect(directory).toContain("const readableDbResults = useMemo");
  });

  it("uses database record identity for counted cards without merging shared-website locations", () => {
    const databaseCards = directory.split("const readableDbResults = useMemo")[1].split("const dbProfessionalResults")[0];
    expect(router).toContain("const dedupeKey = String(row.id);");
    expect(databaseCards).toContain('const key = String(result.id ?? "");');
    expect(databaseCards).not.toContain("result.website");
    expect(router).toContain("ORDER BY name ASC, id ASC");
    expect(router).toContain("ORDER BY name DESC, id ASC");
  });

  it("excludes legacy Autism Speaks imports from all public directory pathways", () => {
    expect(router).toContain("const publicAutismSpeaksExclusion");
    expect(router).toContain("LOWER(name) NOT LIKE '%autism speaks%'");
    expect(router).toContain("LOWER(COALESCE(website, '')) NOT LIKE '%autismspeaks.org%'");
    expect(router).toContain("whereParts.push(publicAutismSpeaksExclusion);");
    expect(router).toContain("WHERE id = \${input.id} AND \${publicAutismSpeaksExclusion} LIMIT 1");
    expect(router).toContain("WHERE \${publicAutismSpeaksExclusion} GROUP BY region");
  });

  it("keeps clinic cards readable and only derives distance from a source-backed street address", () => {
    expect(directory).toContain("function DbDirectoryCard");
    expect(directory).toContain("break-words text-base font-bold leading-snug");
    expect(directory).toContain("hasSourceBackedStreetAddress");
    expect(directory).toContain("getRecordedProviderWebsite");
    // Explained once beside the ZIP search instead of on every card.
    expect(readFileSync(new URL("../client/src/components/DirectoryZipSearch.tsx", import.meta.url), "utf8")).toContain("source-backed address coordinates");
    expect(directory).toContain("Published address:");
    expect(directory).toContain("Specialty:");
    expect(directory).toContain("Practice affiliation:");
    expect(directory).toContain("{recordedWebsite && <a href={recordedWebsite}");
    expect(directory).toContain(">Recorded website</a>");
    expect(directory).toContain("flex max-w-full flex-wrap items-center gap-1.5");
    expect(directory).toContain("grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3");
  });

  it("requires the retained public source page for street addresses while safe recorded websites are separately labeled", () => {
    const completeRecord = {
      address: "120 Main Street",
      sourceUrl: "https://provider.example.org/contact",
      website: "https://provider.example.org",
    };
    expect(hasSourceBackedStreetAddress(completeRecord)).toBe(true);
    expect(hasSourceBackedProviderWebsite(completeRecord)).toBe(true);
    expect(hasSourceBackedStreetAddress({ address: "120 Main Street" })).toBe(false);
    expect(hasSourceBackedProviderWebsite({ address: "120 Main Street", sourceUrl: "https://provider.example.org/contact" })).toBe(false);
    expect(hasSourceBackedStreetAddress({ address: "Main Street", sourceUrl: "https://provider.example.org/contact" })).toBe(false);
    expect(directory).toContain("{sourceBackedAddress && (listing as any).sourceUrl && (");
    expect(directory).toContain("{recordedWebsite && <a href={recordedWebsite}");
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
    expect(directory).toContain('changeDirectoryFilters({ region: scope.region === "all" ? null : scope.region');
    expect(directory).toContain('country: scope.country ?? null, state: scope.state ?? null, city: scope.city ?? null');
    expect(directory).toContain('province: null, nearby: null');
    expect(locationContract).toContain('params.set("state", level2Label.trim())');
  });

  it("normalizes healthcare into professional-only result labels", () => {
    const locationContract = readFileSync(new URL("../client/src/lib/directoryLocation.ts", import.meta.url), "utf8");
    expect(locationContract).toContain('normalized === "professional" || normalized === "healthcare"');
    expect(directory).toContain('const professionalResultLabel = isDentistDirectory ? "Dentists" : isHealthcareDirectory ? "Healthcare Professionals" : "Professionals"');
    expect(directory).toContain('activeListingType === "Professional" ? professionalResultLabel');
    expect(directory).toContain('activeListingType === "Organization" ? [] : dbProfessionalResults');
  });

  it("searches professional content rather than streets or location labels", () => {
    expect(router).toContain("name LIKE ${likeQ} OR description LIKE ${likeQ} OR services LIKE ${likeQ} OR specialties LIKE ${likeQ} OR conditions LIKE ${likeQ} OR category LIKE ${likeQ}");
    expect(router).not.toContain("address LIKE ${likeQ}");
    expect(router).not.toContain("city LIKE ${likeQ}");
    expect(directory).toContain("l.category.toLowerCase().includes(q)");
    expect(directory).toContain("(l.specialties ?? []).some(s => s.toLowerCase().includes(q))");
    expect(directory).not.toContain("l.address.toLowerCase().includes(q)");
    expect(router).toContain("queryRejectedAsLocation: true");
    expect(directory).toContain("That looks like a location rather than a provider detail.");
    expect(directory).toContain("searchLooksLikeLocation");
  });

  it("supports source-published professional dropdown filters in Directory and the Dental launcher", () => {
    const localDiscovery = readFileSync(new URL("../client/src/components/HubLocalDiscovery.tsx", import.meta.url), "utf8");
    const dentistry = readFileSync(new URL("../client/src/pages/Dentistry.tsx", import.meta.url), "utf8");
    expect(router).toContain('profession: z.string().max(128).optional()');
    expect(router).toContain('insurance: z.string().max(128).optional()');
    expect(router).toContain('ageGroup: z.enum(["children", "teens", "adolescents", "adults", "seniors", "all_ages"]).optional()');
    expect(router).toContain('telehealth: z.enum(["yes", "no"]).optional()');
    expect(router).toContain('adaAccessible: z.enum(["yes", "no"]).optional()');
    expect(directory).toContain("Profession");
    expect(directory).toContain("Ages served");
    expect(directory).toContain("ADA accessible");
    expect(localDiscovery).toContain("professionalOnly?: boolean");
    expect(localDiscovery).toContain('params.set("type", "Professional")');
    expect(dentistry).toContain("professionalOnly nyDentalWorkbookOnly />");
  });

  it("orders complete database matches by trusted distance before applying the requested page", () => {
    expect(router).toContain("originLat: z.number().min(-90).max(90).optional()");
    expect(router).toContain("coordinateSource = 'published_street_address_geocode'");
    expect(router).toContain("ORDER BY (${distanceKmExpression} IS NULL) ASC, ${distanceKmExpression} ASC, name ASC");
    expect(router).toContain("LIMIT ${limit} OFFSET ${offset}");
    expect(directory).toContain("The server calculates and orders complete database matches before pagination.");
    expect(directory).toContain("originLat: userLocation ? userLocation.lat : undefined");
    expect(directory).not.toContain("Calculating distance for visible professional and organization results");
  });
});
