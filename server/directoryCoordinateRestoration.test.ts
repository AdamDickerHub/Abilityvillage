import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { validateDirectoryStreetGeocode } from "./directoryCoordinateEvidence";
import type { GeocodingResult } from "./_core/map";
const listing = { address: "1118 Charles St Elmira , NY 14904", city: "", state: "NY", country: "United States", sourceUrl: "https://example.org/contact" };
function result(city = "Elmira", street = "Charles Street", postal = "14904") {
  return { status: "OK", results: [{ types: ["street_address"], address_components: [
    { long_name: "1118", short_name: "1118", types: ["street_number"] },
    { long_name: street, short_name: street, types: ["route"] },
    { long_name: city, short_name: city, types: ["locality"] },
    { long_name: "New York", short_name: "NY", types: ["administrative_area_level_1"] },
    { long_name: postal, short_name: postal, types: ["postal_code"] },
    { long_name: "United States", short_name: "US", types: ["country"] },
  ], geometry: { location: { lat: 42.08, lng: -76.8 }, location_type: "ROOFTOP" } }] } as GeocodingResult;
}
describe("bounded existing-record coordinate restoration", () => {
  it("accepts a missing structured city only when the full recorded street, city, state and postal code all match literally", () => {
    expect(validateDirectoryStreetGeocode(listing, result())).toEqual({ lat: "42.08", lng: "-76.8", coordinateSource: "published_street_address_geocode", coordinateAddress: listing.address });
  });
  it.each([result("Albany"), result("Elmira", "North Charles Street"), result("Elmira", "Charles Street", "14901")])("rejects a different city, directional street or postal code", geocode => {
    expect(validateDirectoryStreetGeocode(listing, geocode)).toBeNull();
  });
  it("does not infer a missing city from a bare street address or an approximate lookup", () => {
    expect(validateDirectoryStreetGeocode({ ...listing, address: "1118 Charles St" }, result())).toBeNull();
    const approximate = result(); approximate.results[0].geometry.location_type = "APPROXIMATE";
    expect(validateDirectoryStreetGeocode(listing, approximate)).toBeNull();
  });
  it("updates only existing coordinate fields while matching the reviewed source/address snapshots and preserving the finite bound", () => {
    const script = readFileSync(new URL("../scripts/restore-directory-coordinates.ts", import.meta.url), "utf8");
    expect(script).toContain("candidates.length > 146");
    expect(script).toContain("validateDirectoryStreetGeocode(listing, result)");
    expect(script).toContain("WHERE id = ${listing.id} AND address = ${listing.address} AND sourceUrl = ${listing.sourceUrl}");
    expect(script).not.toContain("INSERT INTO");
    expect(script).not.toContain("SET insurance");
    expect(script).toContain("coordinateSource = ${coordinate.coordinateSource}");
  });
});
