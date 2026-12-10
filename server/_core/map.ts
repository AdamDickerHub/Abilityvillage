/**
 * Geocoding for Ability Village (replaces the Manus Forge Google Maps proxy).
 *
 * makeRequest keeps the Google Geocoding API response shape so existing
 * callers and tests are unchanged:
 *  - `components: "postal_code:NNNNN|country:US"` resolves offline from the
 *    bundled US ZIP centroid table (`zipcodes` package, no network call).
 *  - `address: "..."` resolves through OpenStreetMap Nominatim.
 * Other Google Maps endpoints are not available and throw.
 */
import zipcodes from "zipcodes";

const NOMINATIM = "https://nominatim.openstreetmap.org/search";
const USER_AGENT = "AbilityVillage/1.0 (+https://abilityvillage.com/contact)";

type Component = { long_name: string; short_name: string; types: string[] };

function viewport(lat: number, lng: number, delta = 0.05) {
  return { northeast: { lat: lat + delta, lng: lng + delta }, southwest: { lat: lat - delta, lng: lng - delta } };
}

function zipResult(postalCode: string): GeocodingResult {
  const hit = zipcodes.lookup(postalCode);
  if (!hit || !Number.isFinite(hit.latitude) || !Number.isFinite(hit.longitude) || hit.country !== "US") {
    return { results: [], status: "ZERO_RESULTS" };
  }
  const components: Component[] = [
    { long_name: hit.zip, short_name: hit.zip, types: ["postal_code"] },
    { long_name: hit.city, short_name: hit.city, types: ["locality", "political"] },
    { long_name: hit.state, short_name: hit.state, types: ["administrative_area_level_1", "political"] },
    { long_name: "United States", short_name: "US", types: ["country", "political"] },
  ];
  return {
    status: "OK",
    results: [{
      address_components: components,
      formatted_address: `${hit.city}, ${hit.state} ${hit.zip}, USA`,
      geometry: { location: { lat: hit.latitude, lng: hit.longitude }, location_type: "APPROXIMATE", viewport: viewport(hit.latitude, hit.longitude) },
      place_id: `zip:${hit.zip}`,
      types: ["postal_code"],
    }],
  };
}

type NominatimHit = {
  lat: string; lon: string; display_name: string; place_id: number; type?: string;
  address?: Record<string, string>;
};

async function addressResult(address: string): Promise<GeocodingResult> {
  const url = new URL(NOMINATIM);
  url.searchParams.set("q", address);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("addressdetails", "1");
  url.searchParams.set("limit", "1");
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT, "Accept-Language": "en" }, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Geocoding failed (${response.status})`);
  const hits = (await response.json()) as NominatimHit[];
  if (!hits.length) return { results: [], status: "ZERO_RESULTS" };
  const hit = hits[0];
  const lat = Number(hit.lat);
  const lng = Number(hit.lon);
  const a = hit.address ?? {};
  const components: Component[] = [];
  const push = (value: string | undefined, short: string | undefined, types: string[]) => { if (value) components.push({ long_name: value, short_name: short ?? value, types }); };
  push(a.house_number, undefined, ["street_number"]);
  push(a.road, undefined, ["route"]);
  push(a.city ?? a.town ?? a.village ?? a.hamlet, undefined, ["locality", "political"]);
  const iso = a["ISO3166-2-lvl4"]?.split("-")[1];
  push(a.state, iso, ["administrative_area_level_1", "political"]);
  push(a.postcode, undefined, ["postal_code"]);
  push(a.country, a.country_code?.toUpperCase(), ["country", "political"]);
  return {
    status: "OK",
    results: [{
      address_components: components,
      formatted_address: hit.display_name,
      geometry: { location: { lat, lng }, location_type: a.house_number ? "ROOFTOP" : "APPROXIMATE", viewport: viewport(lat, lng, 0.01) },
      place_id: `osm:${hit.place_id}`,
      types: [hit.type ?? "geocode"],
    }],
  };
}

export async function makeRequest<T = unknown>(
  endpoint: string,
  params: Record<string, unknown> = {},
  _options: { method?: "GET" | "POST"; body?: Record<string, unknown> } = {}
): Promise<T> {
  if (endpoint !== "/maps/api/geocode/json") {
    throw new Error(`Maps endpoint ${endpoint} is not available`);
  }
  const components = typeof params.components === "string" ? params.components : "";
  const zip = /postal_code:(\d{5})/.exec(components)?.[1];
  if (zip && /country:US/i.test(components)) return zipResult(zip) as T;
  if (typeof params.address === "string" && params.address.trim()) return (await addressResult(params.address.trim())) as T;
  return { results: [], status: "INVALID_REQUEST" } as T;
}

/** Address geocoding used by the browser (/api/geocode), Google-shaped. */
export async function geocodeForBrowser(address: string): Promise<GeocodingResult> {
  const zip = /^\s*(\d{5})(?:-\d{4})?\s*(?:,\s*(?:US|USA|United States)\s*)?$/i.exec(address)?.[1];
  return zip ? zipResult(zip) : addressResult(address);
}

export type TravelMode = "driving" | "walking" | "bicycling" | "transit";
export type MapType = "roadmap" | "satellite" | "terrain" | "hybrid";
export type SpeedUnit = "KPH" | "MPH";

export type LatLng = {
  lat: number;
  lng: number;
};

export type DirectionsResult = {
  routes: Array<{
    legs: Array<{
      distance: { text: string; value: number };
      duration: { text: string; value: number };
      start_address: string;
      end_address: string;
      start_location: LatLng;
      end_location: LatLng;
      steps: Array<{
        distance: { text: string; value: number };
        duration: { text: string; value: number };
        html_instructions: string;
        travel_mode: string;
        start_location: LatLng;
        end_location: LatLng;
      }>;
    }>;
    overview_polyline: { points: string };
    summary: string;
    warnings: string[];
    waypoint_order: number[];
  }>;
  status: string;
};

export type DistanceMatrixResult = {
  rows: Array<{
    elements: Array<{
      distance: { text: string; value: number };
      duration: { text: string; value: number };
      status: string;
    }>;
  }>;
  origin_addresses: string[];
  destination_addresses: string[];
  status: string;
};

export type GeocodingResult = {
  results: Array<{
    address_components: Array<{
      long_name: string;
      short_name: string;
      types: string[];
    }>;
    formatted_address: string;
    geometry: {
      location: LatLng;
      location_type: string;
      viewport: {
        northeast: LatLng;
        southwest: LatLng;
      };
    };
    place_id: string;
    types: string[];
  }>;
  status: string;
};

export type PlacesSearchResult = {
  results: Array<{
    place_id: string;
    name: string;
    formatted_address: string;
    geometry: {
      location: LatLng;
    };
    rating?: number;
    user_ratings_total?: number;
    business_status?: string;
    types: string[];
  }>;
  status: string;
};

export type PlaceDetailsResult = {
  result: {
    place_id: string;
    name: string;
    formatted_address: string;
    formatted_phone_number?: string;
    international_phone_number?: string;
    website?: string;
    rating?: number;
    user_ratings_total?: number;
    reviews?: Array<{
      author_name: string;
      rating: number;
      text: string;
      time: number;
    }>;
    opening_hours?: {
      open_now: boolean;
      weekday_text: string[];
    };
    geometry: {
      location: LatLng;
    };
  };
  status: string;
};

export type ElevationResult = {
  results: Array<{
    elevation: number;
    location: LatLng;
    resolution: number;
  }>;
  status: string;
};

export type TimeZoneResult = {
  dstOffset: number;
  rawOffset: number;
  status: string;
  timeZoneId: string;
  timeZoneName: string;
};

export type RoadsResult = {
  snappedPoints: Array<{
    location: LatLng;
    originalIndex?: number;
    placeId: string;
  }>;
};
