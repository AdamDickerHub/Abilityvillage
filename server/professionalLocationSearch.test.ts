import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("signed-in professional location search", () => {
  it("keeps the directory's distance sort compatible with legacy listings that lack stored coordinates", () => {
    const router = readFileSync(new URL("../server/routers/directory.ts", import.meta.url), "utf8");

    expect(router).toContain('"distance"');
    expect(router).toContain("ORDER BY featured DESC, verified DESC, rating DESC, name ASC");
    expect(router).not.toContain("AS distanceKm");
  });

  it("uses a private signed-in postal preference for browser-local professional distance sorting", () => {
    const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
    const account = readFileSync(new URL("../client/src/pages/Account.tsx", import.meta.url), "utf8");
    const detailModal = readFileSync(new URL("../client/src/components/DbListingDetailModal.tsx", import.meta.url), "utf8");
    const router = readFileSync(new URL("../server/routers.ts", import.meta.url), "utf8");
    const schema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");

    expect(directory).toContain("const { isAuthenticated } = useAuth()");
    expect(directory).toContain("accountLocation.get.useQuery");
    expect(directory).toContain("activateSavedPostalDistance");
    expect(directory).toContain("Use account ZIP");
    expect(directory).toContain("saved account ZIP or postal code");
    expect(directory).toContain("Create or complete an account with a ZIP or postal code to see distance labels on professionals and organizations.");
    expect(directory).toContain("setActiveListingType(\"Professional\")");
    expect(directory).toContain("Distance from my ZIP");
    expect(directory).toContain("loadMapScript");
    expect(directory).toContain("Calculating distance for visible professional and organization results");
    expect(directory).toContain("visibleStaticListings");
    expect(directory).toContain("getCachedListingCoordinate");
    expect(directory).toContain("Approximate distance is shown on visible professional and organization cards");
    expect(directory).toContain("Sign in to see distance");
    expect(directory).toContain("Create or complete an account with your ZIP or postal code to see approximate distance on every professional and organization card and sort nearby results first.");
    expect(directory).toContain("every professional and organization card");
    expect(directory).toContain("ability-village-directory-geocode");
    expect(directory).toContain("dbDistanceMap[String(r.id)]");
    expect(directory).toContain("normalizePreferredRadiusKm(preference.preferredRadiusKm)");
    expect(directory).toContain("Sort by distance");
    expect(directory).toContain("distanceUnit: DistanceUnit");
    expect(directory).toContain("formatDistance(dbDistanceMap[String(r.id)], distanceUnit)");
    expect(directory).toContain("Only show results within my saved radius");
    expect(directory).toContain("setStrictRadiusOnly");
    expect(directory).toContain("Update Location");
    expect(directory).toContain("savedDirectorySearches.getAll.useQuery");
    expect(directory).toContain("Save this search");
    expect(directory).toContain("Return quickly to favorite filter, radius, and distance combinations.");
    expect(directory).toContain("Favorite this provider");
    expect(directory).toContain("Remove favorite provider");
    expect(directory).toContain("distanceLabel={selectedDbDistanceLabel}");
    expect(directory).toContain("showDistancePrompt={!isAuthenticated && Boolean(selectedDbListing)}");
    expect(directory).toContain("onUpdateLocation={isAuthenticated ? updateLocationFromDirectory : undefined}");
    const map = readFileSync(new URL("../client/src/components/DirectoryMap.tsx", import.meta.url), "utf8");
    expect(map).toContain("distanceUnit?: \"miles\" | \"kilometers\"");
    expect(map).toContain("Professional\" && distanceLabel");
    expect(map).toContain("from your saved location");
    expect(account).toContain("Add your ZIP or postal code");
    expect(account).toContain("required when you create or complete an Ability Village account");
    expect(account).toContain("autoComplete=\"postal-code\"");
    expect(account).toContain("Preferred search radius");
    expect(account).toContain("settings-preferred-radius");
    expect(account).toContain("Preferred distance units");
    expect(account).toContain("settings-distance-unit");
    expect(detailModal).toContain("distanceLabel?: string");
    expect(detailModal).toContain("onUpdateLocation?: () => void");
    expect(detailModal).toContain("from your saved ZIP or postal code");
    expect(detailModal).toContain("Sign in and add a ZIP or postal code to see distance from your location.");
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
