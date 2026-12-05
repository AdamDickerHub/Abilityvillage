import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearDirectoryMapGeocodeCache,
  createBrowserMapGeocode,
  directoryMapDistanceKm,
  fullMapAddress,
  isPreciseStreetGeocode,
  resolveDirectoryMapLocation,
  retainedMapPosition,
  safeMapUrl,
  sourceBackedMapAddress,
  validMapCoordinate,
} from "../client/src/lib/directoryMapLocations";

const listing = {
  id: 1,
  name: "Source clinic",
  address: "120 Main Street",
  city: "Springfield",
  state: "IL",
  country: "USA",
  sourceUrl: "https://clinic.example/contact",
};
const street = {
  position: { lat: 39.8, lng: -89.6 },
  locationType: "ROOFTOP",
  types: ["street_address"],
};
beforeEach(clearDirectoryMapGeocodeCache);

describe("directory map location provenance", () => {
  it("only accepts finite, bounded coordinates, including genuine zero coordinates", () => {
    expect(validMapCoordinate({ lat: "0", lng: "-0.5" })).toEqual({
      lat: 0,
      lng: -0.5,
    });
    for (const position of [
      { lat: null, lng: 10 },
      { lat: "", lng: 10 },
      { lat: 91, lng: 10 },
      { lat: 1, lng: Infinity },
      { lat: 1, lng: -181 },
    ])
      expect(validMapCoordinate(position)).toBeNull();
  });
  it("never accepts bare or unrelated retained coordinates as provider positions", () => {
    const coordinates = { ...listing, lat: "39.8", lng: "-89.6" };
    expect(retainedMapPosition(coordinates)).toBeNull();
    expect(
      retainedMapPosition({
        ...coordinates,
        coordinateSource: "city_geocode",
        coordinateAddress: listing.address,
      })
    ).toBeNull();
    expect(
      retainedMapPosition({
        ...coordinates,
        coordinateSource: "published_street_address_geocode",
        coordinateAddress: "999 Other Street",
      })
    ).toBeNull();
    expect(
      retainedMapPosition({
        ...coordinates,
        coordinateSource: "published_street_address_geocode",
        coordinateAddress: "120 Main Street",
      })
    ).toEqual({ lat: 39.8, lng: -89.6, precision: "street" });
    expect(
      retainedMapPosition({
        ...coordinates,
        sourceUrl: null,
        coordinateSource: "published_street_address_geocode",
        coordinateAddress: listing.address,
      })
    ).toBeNull();
  });
  it("requires retained source provenance and excludes ZIP-only / PO box addresses", () => {
    expect(fullMapAddress(listing)).toBe(
      "120 Main Street, Springfield, IL, USA"
    );
    expect(fullMapAddress({ ...listing, sourceUrl: null })).toBeNull();
    expect(sourceBackedMapAddress({ ...listing, address: "62704" })).toBeNull();
    expect(
      sourceBackedMapAddress({ ...listing, address: "PO Box 100" })
    ).toBeNull();
    expect(
      sourceBackedMapAddress({ ...listing, sourceUrl: "javascript:alert(1)" })
    ).toBeNull();
  });
  it("only geocodes the locality when a street address has no source", async () => {
    const geocode = vi.fn().mockResolvedValue(street);
    const result = await resolveDirectoryMapLocation(
      { ...listing, sourceUrl: null },
      geocode,
      new AbortController().signal
    );
    expect(geocode.mock.calls.map(call => call[0])).toEqual([
      "Springfield, IL, USA",
    ]);
    expect(result.position?.precision).toBe("locality");
  });
  it("geocodes a full source-backed address and accepts accurate street results", async () => {
    const geocode = vi.fn().mockResolvedValue(street);
    const result = await resolveDirectoryMapLocation(
      listing,
      geocode,
      new AbortController().signal
    );
    expect(geocode).toHaveBeenCalledWith(
      fullMapAddress(listing),
      expect.any(AbortSignal)
    );
    expect(result.position).toEqual({
      ...street.position,
      precision: "street",
    });
  });
  it("never upgrades city results or partial matches to precise provider pins", async () => {
    expect(isPreciseStreetGeocode({ ...street, partialMatch: true })).toBe(
      false
    );
    expect(isPreciseStreetGeocode({ ...street, types: ["locality"] })).toBe(
      false
    );
    const geocode = vi.fn().mockResolvedValue({
      ...street,
      locationType: "APPROXIMATE",
      types: ["locality"],
    });
    const result = await resolveDirectoryMapLocation(
      listing,
      geocode,
      new AbortController().signal
    );
    expect(result.position?.precision).toBe("locality");
    expect(result.issue).toContain("could not be located precisely");
    expect(geocode).toHaveBeenCalledTimes(2);
  });
  it("reports actual lookup errors, falls back honestly, and does not cache failures", async () => {
    const geocode = vi.fn().mockRejectedValue(new Error("REQUEST_DENIED"));
    const result = await resolveDirectoryMapLocation(
      listing,
      geocode,
      new AbortController().signal
    );
    expect(result.position).toBeNull();
    expect(result.issue).toBe("REQUEST_DENIED");
    geocode.mockResolvedValue(street);
    expect(
      (
        await resolveDirectoryMapLocation(
          listing,
          geocode,
          new AbortController().signal
        )
      ).position?.precision
    ).toBe("street");
  });
  it("ignores late page/filter callbacks and never caches their coordinates", async () => {
    const controller = new AbortController();
    let complete!: (value: typeof street) => void;
    const geocode = vi.fn(
      () =>
        new Promise<typeof street>(resolve => {
          complete = resolve;
        })
    );
    const pending = resolveDirectoryMapLocation(
      listing,
      geocode,
      controller.signal
    );
    controller.abort();
    complete(street);
    await expect(pending).rejects.toMatchObject({ name: "AbortError" });
    const retry = vi.fn().mockResolvedValue(street);
    await resolveDirectoryMapLocation(
      listing,
      retry,
      new AbortController().signal
    );
    expect(retry).toHaveBeenCalledTimes(1);
  });
});

describe("directory map distances and public links", () => {
  const origin = { lat: 40, lng: -89 };
  it("prefers a finite server distance only for source-backed precise provider positions", () => {
    const precise = { ...street.position, precision: "street" as const };
    expect(
      directoryMapDistanceKm({ ...listing, distanceKm: 9.8 }, precise, origin)
    ).toBe(9.8);
    expect(
      directoryMapDistanceKm(
        { ...listing, distanceKm: 9.8 },
        { ...precise, precision: "locality" },
        origin
      )
    ).toBeNull();
    expect(
      directoryMapDistanceKm(
        { ...listing, distanceKm: 9.8, sourceUrl: null },
        precise,
        origin
      )
    ).toBeNull();
    expect(directoryMapDistanceKm(listing, precise, null)).toBeNull();
    expect(
      directoryMapDistanceKm(
        { ...listing, distanceKm: Infinity },
        precise,
        origin
      )
    ).toBeCloseTo(55.803, 1);
  });
  it("rejects executable links and credentials, while retaining public source links", () => {
    for (const value of [
      "javascript:alert(1)",
      "data:text/html,x",
      "//evil.example",
      "https://user:pass@example.org",
      "https://",
    ])
      expect(safeMapUrl(value)).toBeNull();
    expect(safeMapUrl("https://clinic.example/contact")).toBe(
      "https://clinic.example/contact"
    );
  });
});

describe("Google callback cancellation", () => {
  it("unsubscribes aborted requests and ignores their later callbacks", async () => {
    let callback!: (...args: any[]) => void;
    const geocoder = {
      geocode: vi.fn((_request, cb) => {
        callback = cb;
      }),
    } as unknown as google.maps.Geocoder;
    const controller = new AbortController();
    const request = createBrowserMapGeocode(geocoder)(
      "120 Main Street",
      controller.signal
    );
    controller.abort();
    await expect(request).rejects.toMatchObject({ name: "AbortError" });
    expect(() => callback([], "ZERO_RESULTS")).not.toThrow();
  });
  it("surfaces callback statuses instead of silently marking service errors as missing addresses", async () => {
    const geocoder = {
      geocode: vi.fn((_request, cb) => cb(null, "OVER_QUERY_LIMIT")),
    } as unknown as google.maps.Geocoder;
    await expect(
      createBrowserMapGeocode(geocoder)(
        "120 Main Street",
        new AbortController().signal
      )
    ).rejects.toThrow("OVER_QUERY_LIMIT");
  });
});
