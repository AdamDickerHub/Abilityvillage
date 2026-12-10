import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getRecordedProviderWebsite, hasSourceBackedStreetAddress } from "../client/src/lib/directorySourceProvenance";

const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
const zipForm = readFileSync(new URL("../client/src/components/DirectoryZipSearch.tsx", import.meta.url), "utf8");
const detail = readFileSync(new URL("../client/src/components/DbListingDetailModal.tsx", import.meta.url), "utf8");

describe("restored directory discovery", () => {
  it("exposes the fuller filter panel by default and keeps the direct directory route", () => {
    expect(directory).toContain("const [showFilters, setShowFilters] = useState(true)");
    for (const label of ["What do you need?", "Profession / occupation", "Recorded category / specialty", "Specific service or support", "Insurance", "Language", "Age group", "Visit type", "Availability", "ADA accessible"]) expect(directory).toContain(label);
    expect(directory).toContain("Object.keys(filterCounts?.category.values ?? {})");
    expect(directory).toContain("Object.keys(filterCounts?.language.values ?? {})");
  });
  it("preserves restored filters and explicit multi-condition match semantics in search and saved URLs", () => {
    expect(directory.match(/additionalConditions,\n\s+conditionMatch,/g)?.length).toBeGreaterThanOrEqual(3);
    expect(directory).toContain('next.set("conditions", JSON.stringify(additionalConditions))');
    expect(directory).toContain('next.set("resourceTopic", resourceTopicFilter)');
    expect(directory).toContain("Any selected condition (OR)");
    expect(directory).toContain("All selected conditions (AND)");
    expect(directory).toContain('changeDirectoryFilters({ q: val.trim() || null })');
    expect(directory).toContain("<DirectoryFinancialHelp condition={conditionFilter} region={activeRegion}");
  });
  it("uses the actual database result page on maps and keeps a declared finite page scope", () => {
    expect(directory).toContain("listings={readableDbResults}");
    expect(directory).not.toContain("listings={filtered}");
    expect(directory).toContain("totalMatchedListings={dbTotal}");
    expect(directory).toContain("currentPageLabel=");
    expect(directory).toContain("isLoading={dbFetching}");
    expect(directory).toContain("onSelectListing={setSelectedDbListing}");
  });
  it("loads facet counts independently, preserves credentials, and offers a visible retry", () => {
    const main = readFileSync(new URL("../client/src/main.tsx", import.meta.url), "utf8");
    expect(main).toContain('condition: operation => operation.path === "directory.getFilterCounts"');
    expect(main).toContain("true: httpLink(httpOptions)");
    expect(main).toContain("false: httpBatchLink(httpOptions)");
    expect(main).toContain('credentials: "include"');
    expect(main).toContain("Authorization: `Bearer ${token}`");
    expect(directory).toContain("Retry filter choices");
    expect(directory).toContain('if (isLoading) return `${label} (updating…)`');
  });
  it("lets visitors explicitly resolve a ZIP without OAuth, persistence, or page-level location permission", () => {
    expect(zipForm).toContain('trpc.directory.resolveUsZip.useMutation()');
    expect(zipForm).toContain('resolveZip.mutateAsync({ zip: zip.trim() })');
    expect(zipForm).not.toContain("startLogin");
    expect(zipForm).not.toContain("localStorage");
    expect(zipForm).not.toContain("sessionStorage");
    expect(zipForm).not.toContain("geolocation");
    expect(zipForm).toContain("No account required");
    expect(zipForm).toContain("manus-no-record");
    expect(directory).toContain("originLat: userLocation ? userLocation.lat : undefined");
    expect(directory).not.toContain("originLat: isAuthenticated && userLocation");
  });
  it("keeps record details keyboard operable above site navigation", () => {
    expect(directory).toContain("aria-label={`View details for ${listing.name}`}");
    expect(detail).toContain('role="dialog"');
    expect(detail).toContain('aria-modal="true"');
    expect(detail).toContain('aria-label="Close listing details"');
    expect(detail).toContain("z-[240]");
    expect(detail).toContain('event.key === "Escape"');
    expect(detail).toContain('event.key !== "Tab"');
  });
});

describe("recorded website links are distinct from address evidence", () => {
  it.each(["https://example.org/clinic", "http://example.org/"])("exposes a recorded HTTP(S) URL without pretending it has address provenance: %s", website => {
    expect(getRecordedProviderWebsite({ website })).toBe(website);
    expect(hasSourceBackedStreetAddress({ website })).toBe(false);
  });
  it.each(["javascript:alert(1)", "data:text/html,hello", "//example.org/", "https://user:password@example.org/", "https://", "", undefined])("rejects an unsafe or unusable recorded URL: %s", website => {
    expect(getRecordedProviderWebsite({ website })).toBeNull();
  });
  it("does not weaken numeric distance or street-address provenance", () => {
    expect(hasSourceBackedStreetAddress({ address: "120 Main Street", sourceUrl: "https://example.org/contact" })).toBe(true);
    expect(hasSourceBackedStreetAddress({ address: "120 Main Street", website: "https://example.org" })).toBe(false);
    expect(directory).toContain('hasSourceBackedStreetAddress(listing) && typeof distanceKm === "number"');
    expect(directory).toContain("Recorded website");
    // Missing insurance is explained once in the filters, not repeated on every card.
    expect(directory).toContain("Unknown information does not mean a service or insurance is unavailable.");
  });
});
