import {
  getRecordedProviderWebsite,
  hasSourceBackedStreetAddress,
} from "./directorySourceProvenance";

export type DirectoryMapListing = Record<string, any>;
export type MapCoordinate = { lat: number; lng: number };
export type DirectoryMapPosition = MapCoordinate & {
  precision: "street" | "locality";
};
export type MapGeocodeResult = {
  position: MapCoordinate;
  locationType?: string;
  types?: string[];
  partialMatch?: boolean;
};
export type MapGeocode = (
  address: string,
  signal: AbortSignal
) => Promise<MapGeocodeResult | null>;
export type ResolvedDirectoryLocation = {
  position: DirectoryMapPosition | null;
  issue?: string;
};

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function safeMapUrl(value: unknown): string | null {
  try {
    const url = new URL(text(value));
    return ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function validMapCoordinate(value: unknown): MapCoordinate | null {
  if (!value || typeof value !== "object") return null;
  const { lat, lng } = value as Record<string, unknown>;
  const number = (part: unknown) =>
    typeof part === "number"
      ? part
      : typeof part === "string" && /^-?\d+(\.\d+)?$/.test(part.trim())
        ? Number(part)
        : NaN;
  const latitude = number(lat);
  const longitude = number(lng);
  return Number.isFinite(latitude) &&
    Math.abs(latitude) <= 90 &&
    Number.isFinite(longitude) &&
    Math.abs(longitude) <= 180
    ? { lat: latitude, lng: longitude }
    : null;
}

export function mapLocality(listing: DirectoryMapListing): string {
  return [listing.city, listing.state, listing.country]
    .map(text)
    .filter(Boolean)
    .join(", ");
}

export function sourceBackedMapAddress(
  listing: DirectoryMapListing
): string | null {
  if (!hasSourceBackedStreetAddress(listing) || !safeMapUrl(listing.sourceUrl))
    return null;
  const address = listing.address.trim();
  // A postal code or PO box is not a provider's physical street location.
  if (!/[a-z]/i.test(address) || /\bp\.?\s*o\.?\s*box\b/i.test(address))
    return null;
  if (normalizeAddress(address) === normalizeAddress(mapLocality(listing)))
    return null;
  return address;
}

export function fullMapAddress(listing: DirectoryMapListing): string | null {
  const address = sourceBackedMapAddress(listing);
  if (!address) return null;
  return [address, listing.city, listing.state, listing.country]
    .map(text)
    .filter(Boolean)
    .join(", ");
}

function normalizeAddress(value: string): string {
  return value
    .toLocaleLowerCase()
    .replace(/[.,]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function retainedMapPosition(
  listing: DirectoryMapListing
): DirectoryMapPosition | null {
  const address = sourceBackedMapAddress(listing);
  if (
    !address ||
    listing.coordinateSource !== "published_street_address_geocode"
  )
    return null;
  const provenance = normalizeAddress(text(listing.coordinateAddress));
  if (
    !provenance ||
    ![address, fullMapAddress(listing)!].some(
      candidate => normalizeAddress(candidate) === provenance
    )
  )
    return null;
  const position = validMapCoordinate({ lat: listing.lat, lng: listing.lng });
  return position ? { ...position, precision: "street" } : null;
}

export function isPreciseStreetGeocode(result: MapGeocodeResult): boolean {
  return (
    !result.partialMatch &&
    ["ROOFTOP", "RANGE_INTERPOLATED"].includes(result.locationType ?? "") &&
    (result.types ?? []).some(type =>
      ["street_address", "premise", "subpremise"].includes(type)
    )
  );
}

export function mapAbortError(): Error {
  const error = new Error("Map request cancelled");
  error.name = "AbortError";
  return error;
}

function checkActive(signal: AbortSignal) {
  if (signal.aborted) throw mapAbortError();
}

// Only successful resolutions are cached; failed/quota-limited requests can be retried.
const successfulGeocodes = new Map<string, MapGeocodeResult>();
export function clearDirectoryMapGeocodeCache() {
  successfulGeocodes.clear();
}

export async function resolveDirectoryMapLocation(
  listing: DirectoryMapListing,
  geocode: MapGeocode,
  signal: AbortSignal
): Promise<ResolvedDirectoryLocation> {
  checkActive(signal);
  const retained = retainedMapPosition(listing);
  if (retained) return { position: retained };
  const address = fullMapAddress(listing);
  let issue: string | undefined;
  const lookup = async (query: string, precision: "street" | "locality") => {
    checkActive(signal);
    const key = `${precision}:${normalizeAddress(query)}`;
    const cached = successfulGeocodes.get(key);
    if (cached) return cached;
    const result = await geocode(query, signal);
    checkActive(signal); // Never cache or publish a callback belonging to an old page/filter.
    if (
      result &&
      validMapCoordinate(result.position) &&
      (precision === "locality" || isPreciseStreetGeocode(result))
    ) {
      if (successfulGeocodes.size >= 500)
        successfulGeocodes.delete(successfulGeocodes.keys().next().value!);
      successfulGeocodes.set(key, result);
      return result;
    }
    return null;
  };
  if (address) {
    try {
      const result = await lookup(address, "street");
      if (result)
        return { position: { ...result.position, precision: "street" } };
      issue = "The published street address could not be located precisely.";
    } catch (error) {
      checkActive(signal);
      issue =
        error instanceof Error
          ? error.message
          : "Street-address lookup failed.";
    }
  }
  // Require city or state: a country centroid is not a useful provider locality.
  const locality =
    text(listing.city) || text(listing.state) ? mapLocality(listing) : "";
  if (locality) {
    try {
      const result = await lookup(locality, "locality");
      if (result)
        return {
          position: { ...result.position, precision: "locality" },
          issue,
        };
    } catch (error) {
      checkActive(signal);
      issue =
        error instanceof Error ? error.message : "Locality lookup failed.";
    }
  }
  return {
    position: null,
    issue: issue ?? "No locatable street address or locality is available.",
  };
}

export function straightLineMapDistanceKm(
  origin: MapCoordinate,
  destination: MapCoordinate
): number {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const a =
    Math.sin(radians(destination.lat - origin.lat) / 2) ** 2 +
    Math.cos(radians(origin.lat)) *
      Math.cos(radians(destination.lat)) *
      Math.sin(radians(destination.lng - origin.lng) / 2) ** 2;
  return 6371.0088 * 2 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, a))));
}

export function directoryMapDistanceKm(
  listing: DirectoryMapListing,
  position: DirectoryMapPosition | null,
  origin?: MapCoordinate | null
): number | null {
  if (
    !validMapCoordinate(origin) ||
    position?.precision !== "street" ||
    !validMapCoordinate(position) ||
    !sourceBackedMapAddress(listing)
  )
    return null;
  if (
    typeof listing.distanceKm === "number" &&
    Number.isFinite(listing.distanceKm) &&
    listing.distanceKm >= 0
  )
    return listing.distanceKm;
  return straightLineMapDistanceKm(origin!, position);
}

export function formatDirectoryMapDistance(
  km: number,
  unit: "miles" | "kilometers"
): string {
  const value = unit === "miles" ? km / 1.609344 : km;
  return `${value.toLocaleString(undefined, { maximumFractionDigits: value < 10 ? 1 : 0 })} ${unit === "miles" ? "mi" : "km"}`;
}

function recordedStrings(value: unknown): string[] {
  return Array.isArray(value)
    ? value
        .filter(
          (item): item is string => typeof item === "string" && !!item.trim()
        )
        .map(item => item.trim())
    : text(value)
      ? [text(value)]
      : [];
}

/** All untrusted values enter the popup through textContent, never HTML. */
export function createDirectoryMapPopup(
  listing: DirectoryMapListing,
  position: DirectoryMapPosition | null,
  options: {
    document: Document;
    origin?: MapCoordinate | null;
    distanceUnit?: "miles" | "kilometers";
    onSelectListing?: (listing: DirectoryMapListing) => void;
  }
): HTMLElement {
  const doc = options.document;
  const root = doc.createElement("section");
  root.style.cssText =
    "font:13px/1.5 system-ui,sans-serif;max-width:300px;color:#1e293b;overflow-wrap:anywhere;padding:4px";
  root.dataset.listingId = String(listing.id ?? "");
  const paragraph = (value: string, tag = "p") => {
    const node = doc.createElement(tag);
    node.textContent = value;
    node.style.margin = "0 0 8px";
    root.appendChild(node);
    return node;
  };
  const link = (label: string, url: string) => {
    const node = doc.createElement("a");
    node.href = url;
    node.textContent = label;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
    node.style.cssText =
      "display:inline-block;margin:4px 12px 4px 0;color:#0f766e;text-decoration:underline";
    root.appendChild(node);
  };
  paragraph(text(listing.name) || "Directory listing", "h3");
  paragraph(
    `Specialty: ${recordedStrings(listing.specialties).join(", ") || text(listing.category) || "Not recorded"}`
  );
  const insurance = recordedStrings(listing.insurance);
  paragraph(
    `Recorded insurance: ${insurance.length ? insurance.join(", ") + ". Confirm current coverage directly." : "Not recorded; confirm directly."}`
  );
  const address = fullMapAddress(listing);
  if (address) paragraph(`Published address: ${address}`);
  else paragraph(`Locality: ${mapLocality(listing) || "Not recorded"}`);
  if (position?.precision === "locality")
    paragraph(
      "Approximate locality only — not a provider street location. Provider distance is unavailable."
    );
  else if (!position) paragraph("Map location is unavailable for this record.");
  else
    paragraph(
      "Street-address location; confirm the service address before visiting."
    );
  const distance = directoryMapDistanceKm(listing, position, options.origin);
  if (distance !== null)
    paragraph(
      `${formatDirectoryMapDistance(distance, options.distanceUnit ?? "miles")} straight-line from the selected origin (not driving distance).`
    );
  const source = safeMapUrl(listing.sourceUrl);
  if (source) link("Recorded source", source);
  const website = getRecordedProviderWebsite(listing);
  if (website) {
    link("Recorded website", website);
    paragraph("Website is a recorded link, not a verification or endorsement.");
  }
  if (options.onSelectListing) {
    const button = doc.createElement("button");
    button.type = "button";
    button.textContent = "View listing details";
    button.style.cssText =
      "display:block;padding:8px 12px;margin-top:8px;border:1px solid #0f766e;border-radius:8px;color:#0f766e;cursor:pointer;background:white";
    button.addEventListener("click", () => options.onSelectListing?.(listing));
    root.appendChild(button);
  }
  return root;
}

/** Google callback requests cannot be aborted upstream; ignore late callbacks locally. */
export function createBrowserMapGeocode(
  geocoder: google.maps.Geocoder,
  timeoutMs = 12_000
): MapGeocode {
  return (address, signal) =>
    new Promise((resolve, reject) => {
      if (signal.aborted) {
        reject(mapAbortError());
        return;
      }
      let settled = false;
      const finish = (result: MapGeocodeResult | null, error?: Error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        signal.removeEventListener("abort", onAbort);
        if (error) reject(error);
        else resolve(result);
      };
      const onAbort = () => finish(null, mapAbortError());
      const timeout = setTimeout(
        () =>
          finish(null, new Error("Location lookup timed out. Please retry.")),
        timeoutMs
      );
      signal.addEventListener("abort", onAbort, { once: true });
      try {
        geocoder.geocode({ address }, (results, status) => {
          if (status === "ZERO_RESULTS") {
            finish(null);
            return;
          }
          if (status !== "OK" || !results?.[0]) {
            finish(
              null,
              new Error(`Location lookup failed (${status}). Please retry.`)
            );
            return;
          }
          const result = results[0];
          const position = validMapCoordinate({
            lat: result.geometry.location.lat(),
            lng: result.geometry.location.lng(),
          });
          if (!position) {
            finish(
              null,
              new Error("Location lookup returned invalid coordinates.")
            );
            return;
          }
          finish({
            position,
            locationType: result.geometry.location_type,
            types: result.types,
            partialMatch: result.partial_match,
          });
        });
      } catch (error) {
        finish(
          null,
          error instanceof Error ? error : new Error("Location lookup failed.")
        );
      }
    });
}
