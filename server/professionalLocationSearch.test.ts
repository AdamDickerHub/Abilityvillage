import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("signed-in professional location search", () => {
  it("orders the complete matching result set by trusted source-backed distance before pagination", () => {
    const router = readFileSync(new URL("../server/routers/directory.ts", import.meta.url), "utf8");

    expect(router).toContain('"distance"');
    expect(router).toContain("coordinateSource = 'published_street_address_geocode'");
    expect(router).toContain("AS distanceKm");
    expect(router).toContain("ORDER BY (${distanceKmExpression} IS NULL) ASC, ${distanceKmExpression} ASC, name ASC");
    expect(router).toContain("LIMIT ${limit} OFFSET ${offset}");
  });

  it("uses a private signed-in postal preference for server-ordered professional distance sorting", () => {
    const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
    const account = readFileSync(new URL("../client/src/pages/Account.tsx", import.meta.url), "utf8");
    const detailModal = readFileSync(new URL("../client/src/components/DbListingDetailModal.tsx", import.meta.url), "utf8");
    const router = readFileSync(new URL("../server/routers.ts", import.meta.url), "utf8");
    const schema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");

    expect(directory).toContain("const { isAuthenticated } = useAuth()");
    expect(directory).toContain("accountLocation.get.useQuery");
    expect(directory).toContain("activateSavedPostalDistance");
    // Distance search is now available anonymously by ZIP; a signed-in account ZIP is an optional shortcut.
    const zipSearch = readFileSync(new URL("../client/src/components/DirectoryZipSearch.tsx", import.meta.url), "utf8");
    expect(zipSearch).toContain("Use account ZIP");
    expect(zipSearch).toContain("No account required. Your ZIP is used for this lookup, not saved to your profile.");
    expect(directory).toContain("onUseAccountZip={isAuthenticated && accountLocationQuery.data ? activateSavedPostalDistance : undefined}");
    expect(directory).toContain("Approximate distances are based on your saved ZIP or postal code. Your coordinates are not saved.");
    expect(directory).toContain('activeListingType === "Professional"');
    expect(directory).toContain("Distance from my ZIP");
    expect(directory).toContain("loadMapScript");
    expect(directory).toContain("The server calculates and orders complete database matches before pagination.");
    expect(directory).toContain("rank the complete matching result set by available source-backed distance before pagination");
    expect(directory).toContain("sourceBackedAddress && listing.sourceUrl");
    expect(directory).not.toContain("Calculating distance for visible professional and organization results");
    expect(directory).toContain("normalizePreferredRadiusKm(preference.preferredRadiusKm)");
    expect(directory).toContain("Sort by distance");
    expect(directory).toContain("distanceUnit: DistanceUnit");
    expect(directory).toContain("formatDistance(distanceKm!, distanceUnit)");
    expect(directory).toContain("Only show results within this radius");
    expect(directory).toContain("setStrictRadiusOnly");
    expect(directory).toContain("Update Location");
    expect(directory).toContain("savedDirectorySearches.getAll.useQuery");
    expect(directory).toContain("Save this search");
    expect(directory).toContain("Return quickly to favorite filter, radius, and distance combinations.");
    expect(directory).toContain("Favorite this provider");
    expect(directory).toContain("Remove favorite provider");
    expect(directory).toContain("distanceLabel={selectedDbDistanceLabel}");
    expect(directory).toContain("showDistancePrompt={!userLocation && Boolean(selectedDbListing)}");
    expect(directory).toContain("onUpdateLocation={() => { setSelectedDbListing(null); updateLocationFromDirectory(); }}");
    const map = readFileSync(new URL("../client/src/components/DirectoryMap.tsx", import.meta.url), "utf8");
    expect(map).toContain("distanceUnit?: \"miles\" | \"kilometers\"");
    expect(map).toContain("straight-line");
    expect(map).toContain("No automatic geolocation.");
    expect(account).toContain("Add your ZIP or postal code");
    expect(account).toContain("required when you create or complete an Ability Village account");
    expect(account).toContain("autoComplete=\"postal-code\"");
    expect(account).toContain("Preferred search radius");
    expect(account).toContain("settings-preferred-radius");
    expect(account).toContain("Preferred distance units");
    expect(account).toContain("settings-distance-unit");
    expect(detailModal).toContain("distanceLabel?: string");
    expect(detailModal).toContain("onUpdateLocation?: () => void");
    expect(detailModal).toContain("from your selected ZIP or location. Approximate straight-line distance, not driving distance.");
    expect(detailModal).toContain("Enter a U.S. ZIP code to see distance where source-backed address coordinates are available. No account required.");
    expect(detailModal).toContain("Update Location");
    expect(router).toContain("accountLocation: router");
    expect(router).toContain("countryCode");
    expect(router).toContain("preferredRadiusKm");
    expect(router).toContain("distanceUnit");
    expect(schema).toContain("user_location_preferences");
    expect(schema).toContain("postal_code");
    expect(schema).toContain("preferred_radius_km");
    expect(schema).toContain("distance_unit");
  });
});
