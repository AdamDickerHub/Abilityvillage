import type { GeocodingResult } from "./_core/map";
import { USA } from "../client/src/data/locationHierarchy";

export type DirectoryCoordinateCandidate = {
  address: string;
  city: string;
  state: string;
  country: string;
  sourceUrl: string;
};

function normalize(value: string): string {
  const aliases: Record<string, string> = {
    street: "st", avenue: "ave", road: "rd", boulevard: "blvd", drive: "dr",
    lane: "ln", court: "ct", place: "pl", parkway: "pkwy", highway: "hwy",
    north: "n", south: "s", east: "e", west: "w",
  };
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).map(token => aliases[token] ?? token).join(" ");
}

/** Pure validation only: no network, database, writes, or inferred locality pins.
 * A caller may persist the returned fields ONLY after separately authorizing a
 * finite review of existing public directory records. A rejection stays null.
 */
export function validateDirectoryStreetGeocode(
  listing: DirectoryCoordinateCandidate,
  result: GeocodingResult,
): { lat: string; lng: string; coordinateSource: "published_street_address_geocode"; coordinateAddress: string } | null {
  const address = listing.address.trim();
  if (!/^https?:\/\//i.test(listing.sourceUrl.trim()) || address.length < 6 || !/^\d+[a-z]?(?:-\d+)?\s/i.test(address)) return null;
  if (!["us", "usa", "united states", "united states of america", "u.s.", "u.s.a."].includes(listing.country.trim().toLowerCase())) return null;
  if (!listing.state.trim() || result.status !== "OK" || !Array.isArray(result.results)) return null;
  const state = USA.level2.find(state => [state.value.toLowerCase(), state.label.toLowerCase()].includes(listing.state.trim().toLowerCase()))?.value;
  if (!state) return null;
  for (const candidate of result.results) {
    if ((candidate as typeof candidate & { partial_match?: boolean }).partial_match) continue;
    if (!candidate.types?.some(type => ["street_address", "premise", "subpremise"].includes(type))) continue;
    if (!["ROOFTOP", "RANGE_INTERPOLATED"].includes(candidate.geometry?.location_type)) continue;
    const parts = candidate.address_components;
    if (!Array.isArray(parts)) continue;
    const part = (type: string) => parts.find(part => part.types.includes(type));
    const streetNumber = part("street_number")?.long_name;
    const route = part("route");
    if (part("country")?.short_name !== "US" || part("administrative_area_level_1")?.short_name !== state || !streetNumber || !route) continue;
    const sourceStreet = normalize(address.split(",")[0]);
    // Some legacy rows retain the entire street + city + state + ZIP only in
    // address. Accept those ONLY when every component is literally present in
    // the recorded address, not by filling a missing city from a centroid.
    const sourcePostalCode = part("postal_code")?.long_name;
    const fullRecordedAddressMatch = !listing.city.trim() && !!sourcePostalCode &&
      [route.long_name, route.short_name].some(routeName =>
        ["locality", "postal_town", "sublocality", "sublocality_level_1"].some(type => {
          const locality = part(type);
          return locality && [locality.long_name, locality.short_name].some(city =>
            [state, part("administrative_area_level_1")!.long_name].some(recordedState =>
              normalize(address) === normalize(`${streetNumber} ${routeName} ${city} ${recordedState} ${sourcePostalCode}`)
            )
          );
        })
      );
    const routeMatches = [route.long_name, route.short_name].some(routeName => {
      const expected = normalize(`${streetNumber} ${routeName}`);
      if (sourceStreet === expected) return true;
      const suffix = sourceStreet.startsWith(`${expected} `) ? sourceStreet.slice(expected.length + 1) : "";
      return /^(?:apt|apartment|suite|ste|unit|floor|fl)\s+[a-z0-9]+(?:\s|$)/.test(suffix);
    });
    if (!routeMatches && !fullRecordedAddressMatch) continue;
    const localityMatches = ["locality", "postal_town", "sublocality", "sublocality_level_1"].some(type => {
      const locality = part(type);
      return locality && [locality.long_name, locality.short_name].some(value => normalize(value) === normalize(listing.city));
    });
    if (!localityMatches && !fullRecordedAddressMatch) continue;
    const { lat, lng } = candidate.geometry.location;
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) continue;
    return { lat: String(lat), lng: String(lng), coordinateSource: "published_street_address_geocode", coordinateAddress: address };
  }
  return null;
}
