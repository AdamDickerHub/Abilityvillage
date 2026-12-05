import { useRef, useCallback, useState, useEffect, useId } from "react";
import { MapView } from "@/components/Map";
import { AlertCircle, Loader2, Navigation } from "lucide-react";
import {
  createBrowserMapGeocode,
  createDirectoryMapPopup,
  directoryMapDistanceKm,
  formatDirectoryMapDistance,
  mapLocality,
  resolveDirectoryMapLocation,
  validMapCoordinate,
  type DirectoryMapListing,
  type DirectoryMapPosition,
  type MapCoordinate,
} from "@/lib/directoryMapLocations";

// Region centers frame the viewport only; they are NEVER used as provider positions.
const REGION_CENTERS: Record<string, MapCoordinate & { zoom: number }> = {
  usa: { lat: 39.5, lng: -98.35, zoom: 4 },
  canada: { lat: 56.1, lng: -106.3, zoom: 4 },
  uk: { lat: 54, lng: -2.5, zoom: 6 },
  europe: { lat: 50.8, lng: 10, zoom: 4 },
  all: { lat: 30, lng: -20, zoom: 2 },
};

type ResolvedListing = {
  listing: DirectoryMapListing;
  position: DirectoryMapPosition | null;
  issue?: string;
};
export interface DirectoryMapProps {
  /** The same parsed database rows, query and page as the directory list. */
  listings: DirectoryMapListing[];
  activeRegion: string;
  onUserLocation?: (lat: number, lng: number) => void;
  onUserLocationError?: (message: string) => void;
  onSelectListing?: (listing: DirectoryMapListing) => void;
  radiusKm?: number | null;
  /** Selected origin, including an anonymously entered ZIP/postcode. No automatic geolocation. */
  userLocation?: MapCoordinate | null;
  distanceUnit?: "miles" | "kilometers";
  totalMatchedListings?: number;
  currentPageLabel?: string;
  isLoading?: boolean;
}

export default function DirectoryMap({
  listings,
  activeRegion,
  onUserLocation,
  onUserLocationError,
  onSelectListing,
  radiusKm,
  userLocation,
  distanceUnit = "miles",
  totalMatchedListings,
  currentPageLabel = "Current page",
  isLoading = false,
}: DirectoryMapProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [resolved, setResolved] = useState<ResolvedListing[]>([]);
  const [progress, setProgress] = useState({
    done: 0,
    total: 0,
    loading: false,
  });
  const [attempt, setAttempt] = useState(0);
  const [mapError, setMapError] = useState<string | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [localOrigin, setLocalOrigin] = useState<MapCoordinate | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [addressQuery, setAddressQuery] = useState("");
  const [isAddressSearching, setIsAddressSearching] = useState(false);
  const addressId = useId();
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const markersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const locationRequestRef = useRef(0);
  const addressRequestRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(false);
  const callbacksRef = useRef({ onUserLocation, onUserLocationError });
  callbacksRef.current = { onUserLocation, onUserLocationError };
  const origin = validMapCoordinate(
    userLocation === undefined ? localOrigin : userLocation
  );
  const originLat = origin?.lat;
  const originLng = origin?.lng;
  const center = REGION_CENTERS[activeRegion] ?? REGION_CENTERS.all;

  const clearMarkers = useCallback(() => {
    for (const marker of markersRef.current) {
      window.google?.maps.event.clearInstanceListeners(marker);
      marker.map = null;
    }
    markersRef.current = [];
    infoWindowRef.current?.close();
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      locationRequestRef.current++;
      addressRequestRef.current?.abort();
      clearMarkers();
    };
  }, [clearMarkers]);

  const handleMapReady = useCallback((instance: google.maps.Map) => {
    setMapError(null);
    setMap(instance);
  }, []);
  const handleMapError = useCallback((error: Error) => {
    setMapError(error.message);
    setMap(null);
  }, []);

  // A new page/filter aborts old callbacks immediately. No stale marker batch may publish.
  useEffect(() => {
    clearMarkers();
    setResolved([]);
    setRenderError(null);
    if (!map || isLoading) {
      setProgress({ done: 0, total: listings.length, loading: false });
      return;
    }
    const controller = new AbortController();
    setProgress({
      done: 0,
      total: listings.length,
      loading: listings.length > 0,
    });
    const locate = async () => {
      const geocode = createBrowserMapGeocode(
        new window.google!.maps.Geocoder()
      );
      const next: ResolvedListing[] = [];
      for (const listing of listings) {
        const result = await resolveDirectoryMapLocation(
          listing,
          geocode,
          controller.signal
        );
        if (controller.signal.aborted) return;
        next.push({ listing, ...result });
        setProgress({
          done: next.length,
          total: listings.length,
          loading: next.length < listings.length,
        });
        // Bound Google request throughput; the abort check after this wait prevents stale work.
        if (next.length < listings.length)
          await new Promise(resolve => setTimeout(resolve, 100));
        if (controller.signal.aborted) return;
      }
      if (!controller.signal.aborted) setResolved(next);
    };
    void locate().catch(error => {
      if (controller.signal.aborted) return;
      setProgress(value => ({ ...value, loading: false }));
      setRenderError(
        error instanceof Error
          ? error.message
          : "Listing locations could not be loaded."
      );
    });
    return () => {
      controller.abort();
      clearMarkers();
    };
  }, [map, listings, attempt, clearMarkers, isLoading]);

  // Marker presentation is independent of resolution, so origin/unit changes never restart geocoding.
  useEffect(() => {
    clearMarkers();
    if (!map || isLoading) return;
    try {
      const infoWindow = new window.google!.maps.InfoWindow();
      infoWindowRef.current = infoWindow;
      const groups = new Map<string, ResolvedListing[]>();
      for (const entry of resolved) {
        if (!entry.position) continue;
        const key = `${entry.position.lat},${entry.position.lng},${entry.position.precision}`;
        groups.set(key, [...(groups.get(key) ?? []), entry]);
      }
      for (const entries of Array.from(groups.values())) {
        const position = entries[0].position!;
        const approximate = position.precision === "locality";
        const label =
          entries.length > 1
            ? `${entries.length} listings`
            : String(entries[0].listing.name ?? "Directory listing");
        const pin = document.createElement("button");
        pin.type = "button";
        pin.setAttribute(
          "aria-label",
          `${label} — ${approximate ? "approximate locality, not a street location" : "street-address location"}`
        );
        pin.style.cssText = `display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 10px;background:white;color:#134e4a;border:2px ${approximate ? "dashed #64748b" : "solid #0f766e"};border-radius:16px;box-shadow:0 2px 7px #0003;font:600 12px system-ui;cursor:pointer`;
        const title = document.createElement("span");
        title.textContent =
          entries.length > 1
            ? `${entries.length} listings here`
            : approximate
              ? "Approx. locality"
              : "Street address";
        pin.appendChild(title);
        const distance =
          entries.length === 1
            ? directoryMapDistanceKm(entries[0].listing, position, origin)
            : null;
        if (distance !== null) {
          const distanceNode = document.createElement("span");
          distanceNode.textContent = `${formatDirectoryMapDistance(distance, distanceUnit)} straight-line`;
          pin.appendChild(distanceNode);
        }
        const marker = new window.google!.maps.marker.AdvancedMarkerElement({
          map,
          position: { lat: position.lat, lng: position.lng },
          title: pin.getAttribute("aria-label")!,
          content: pin,
        });
        const open = () => {
          const content = document.createElement("div");
          for (const entry of entries)
            content.appendChild(
              createDirectoryMapPopup(entry.listing, entry.position, {
                document,
                origin,
                distanceUnit,
                onSelectListing,
              })
            );
          infoWindow.setContent(content);
          infoWindow.open({ map, anchor: marker });
        };
        pin.addEventListener("click", open);
        markersRef.current.push(marker);
      }
      setRenderError(null);
    } catch (error) {
      clearMarkers();
      setRenderError(
        error instanceof Error
          ? error.message
          : "Map pins could not be displayed."
      );
    }
    return clearMarkers;
  }, [
    map,
    resolved,
    originLat,
    originLng,
    distanceUnit,
    onSelectListing,
    isLoading,
    clearMarkers,
  ]);

  // The selected origin and radius survive provider-page/filter changes.
  useEffect(() => {
    if (!map || originLat === undefined || originLng === undefined) return;
    const position = { lat: originLat, lng: originLng };
    const dot = document.createElement("div");
    dot.style.cssText =
      "width:20px;height:20px;border-radius:50%;background:#c2410c;border:3px solid white;box-shadow:0 0 0 4px #fed7aa";
    const marker = new window.google!.maps.marker.AdvancedMarkerElement({
      map,
      position,
      content: dot,
      title:
        "Selected search origin (may be an approximate ZIP/postcode location)",
      zIndex: 9999,
    });
    const circle =
      typeof radiusKm === "number" && Number.isFinite(radiusKm) && radiusKm > 0
        ? new window.google!.maps.Circle({
            map,
            center: position,
            radius: radiusKm * 1000,
            strokeColor: "#0f766e",
            strokeOpacity: 0.6,
            strokeWeight: 2,
            fillColor: "#0f766e",
            fillOpacity: 0.07,
          })
        : null;
    return () => {
      marker.map = null;
      circle?.setMap(null);
    };
  }, [map, originLat, originLng, radiusKm]);

  useEffect(() => {
    if (!map) return;
    if (
      originLat !== undefined &&
      originLng !== undefined &&
      typeof radiusKm === "number" &&
      Number.isFinite(radiusKm) &&
      radiusKm > 0
    ) {
      const circle = new window.google!.maps.Circle({
        center: { lat: originLat, lng: originLng },
        radius: radiusKm * 1000,
      });
      const bounds = circle.getBounds();
      if (bounds) map.fitBounds(bounds, 40);
      return;
    }
    const bounds = new window.google!.maps.LatLngBounds();
    let count = 0;
    for (const entry of resolved)
      if (entry.position) {
        bounds.extend(entry.position);
        count++;
      }
    if (originLat !== undefined && originLng !== undefined) {
      bounds.extend({ lat: originLat, lng: originLng });
      count++;
    }
    if (count > 1) map.fitBounds(bounds, 45);
    else if (count === 1) {
      map.setCenter(bounds.getCenter());
      map.setZoom(
        resolved.some(entry => entry.position?.precision === "street") ? 14 : 10
      );
    } else {
      map.setCenter({ lat: center.lat, lng: center.lng });
      map.setZoom(center.zoom);
    }
  }, [
    map,
    resolved,
    originLat,
    originLng,
    radiusKm,
    center.lat,
    center.lng,
    center.zoom,
  ]);

  const reportLocationError = (message: string) => {
    setLocationError(message);
    callbacksRef.current.onUserLocationError?.(message);
  };
  const chooseOrigin = (position: MapCoordinate) => {
    setLocalOrigin(position);
    setLocationError(null);
    callbacksRef.current.onUserLocation?.(position.lat, position.lng);
  };
  const handleUseMyLocation = () => {
    addressRequestRef.current?.abort();
    setIsAddressSearching(false);
    const request = ++locationRequestRef.current;
    if (!navigator.geolocation) {
      reportLocationError(
        "Your browser does not support location access. Enter a ZIP/postcode or address instead."
      );
      return;
    }
    setIsLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      position => {
        if (!mountedRef.current || request !== locationRequestRef.current)
          return;
        setIsLocating(false);
        const coordinate = validMapCoordinate({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        if (coordinate) chooseOrigin(coordinate);
        else
          reportLocationError(
            "Your browser returned an invalid location. Enter a ZIP/postcode instead."
          );
      },
      error => {
        if (!mountedRef.current || request !== locationRequestRef.current)
          return;
        setIsLocating(false);
        reportLocationError(
          error.code === 1
            ? "Location access was denied. You can enter a ZIP/postcode or address without signing in."
            : error.code === 3
              ? "Location request timed out. Try again or enter a ZIP/postcode."
              : "Your location is unavailable. Enter a ZIP/postcode or address instead."
        );
      },
      { timeout: 10_000, maximumAge: 60_000 }
    );
  };
  const searchAddress = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!addressQuery.trim() || !map) return;
    locationRequestRef.current++;
    setIsLocating(false);
    addressRequestRef.current?.abort();
    const controller = new AbortController();
    addressRequestRef.current = controller;
    setIsAddressSearching(true);
    setLocationError(null);
    try {
      const result = await createBrowserMapGeocode(
        new window.google!.maps.Geocoder()
      )(addressQuery.trim(), controller.signal);
      if (controller.signal.aborted) return;
      if (!result) {
        reportLocationError(
          "No location was found. Try a fuller address, city, or ZIP/postcode."
        );
        return;
      }
      chooseOrigin(result.position);
    } catch (error) {
      if (!controller.signal.aborted)
        reportLocationError(
          error instanceof Error
            ? error.message
            : "Location search failed. Please retry."
        );
    } finally {
      if (!controller.signal.aborted && mountedRef.current)
        setIsAddressSearching(false);
    }
  };

  const precise = resolved.filter(
    entry => entry.position?.precision === "street"
  ).length;
  const approximate = resolved.filter(
    entry => entry.position?.precision === "locality"
  ).length;
  const unavailable = resolved.filter(entry => !entry.position).length;
  const issues = resolved.filter(entry => entry.issue);
  const isResolving = progress.loading || isLoading;

  return (
    <section
      aria-label="Directory map"
      className="space-y-3"
      data-testid="directory-map"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 text-slate-800">
        <p className="text-sm" data-testid="directory-map-page-label">
          <strong>{currentPageLabel}</strong>: {listings.length} records
          {typeof totalMatchedListings === "number"
            ? ` of ${totalMatchedListings.toLocaleString()} matched`
            : ""}
          . Map uses the same results as the list.
        </p>
        <button
          type="button"
          onClick={handleUseMyLocation}
          disabled={isLocating}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-60"
        >
          {isLocating ? (
            <Loader2
              aria-hidden="true"
              className="h-4 w-4 animate-spin motion-reduce:animate-none"
            />
          ) : (
            <Navigation aria-hidden="true" className="h-4 w-4" />
          )}
          {isLocating ? "Locating…" : "Use My Location"}
        </button>
      </div>
      <form onSubmit={searchAddress} className="manus-no-record flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1">
          <label
            htmlFor={addressId}
            className="mb-1 block text-xs font-semibold text-slate-700"
          >
            Search origin: ZIP/postcode, city, or address (no sign-in required)
          </label>
          <input
            id={addressId}
            value={addressQuery}
            onChange={event => setAddressQuery(event.target.value)}
            placeholder="ZIP/postcode, city, or address"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
        </div>
        <button
          type="submit"
          disabled={!map || !addressQuery.trim() || isAddressSearching}
          className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          {isAddressSearching ? "Searching…" : "Set origin"}
        </button>
      </form>
      {locationError && (
        <p
          role="alert"
          className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
        >
          {locationError}
        </p>
      )}
      <MapView
        className="h-[520px] w-full overflow-hidden rounded-2xl border border-slate-200"
        initialCenter={{ lat: center.lat, lng: center.lng }}
        initialZoom={center.zoom}
        onMapReady={handleMapReady}
        onError={handleMapError}
      />
      <div
        role="status"
        aria-live="polite"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-700"
      >
        {isResolving ? (
          <>
            <Loader2
              aria-hidden="true"
              className="h-4 w-4 animate-spin motion-reduce:animate-none"
            />
            {isLoading
              ? "Loading current-page results…"
              : `Locating current-page records… ${progress.done}/${progress.total}`}
          </>
        ) : (
          <span>
            {precise} street-address locations · {approximate} approximate
            localities · {unavailable} unmapped records
          </span>
        )}
      </div>
      <p className="text-xs leading-relaxed text-slate-600">
        Solid pins: source-backed street locations. Dashed pins: approximate
        locality only, not the provider address. Listings at the same location
        share a pin; open it to see every record. Distances are straight-line
        from the selected origin, never driving distances. A ZIP/postcode origin
        is approximate.
      </p>
      {(renderError || issues.length > 0) && (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
        >
          <p className="flex items-center gap-2">
            <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
            {renderError ??
              `${issues.length} records could not be located precisely. Approximate or unmapped records remain available in the list.`}
          </p>
          <button
            type="button"
            onClick={() => setAttempt(value => value + 1)}
            disabled={!map || isResolving}
            className="mt-2 font-semibold underline disabled:opacity-60"
          >
            Retry listing locations
          </button>
          <details className="mt-2">
            <summary className="cursor-pointer">
              Location lookup details
            </summary>
            <ul className="mt-2 space-y-1">
              {issues.map((entry, index) => (
                <li key={`${entry.listing.id}-${index}`}>
                  {String(entry.listing.name ?? "Listing")}: {entry.issue}
                </li>
              ))}
            </ul>
          </details>
        </div>
      )}
      {mapError && (
        <p className="text-sm text-slate-700">
          The interactive map is unavailable. The directory list and
          current-page records below remain usable. No location permission is
          required.
        </p>
      )}
      {!isResolving && listings.length === 0 && (
        <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
          No records on this page match the selected filters.
        </p>
      )}
      <details className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800">
        <summary className="cursor-pointer font-semibold">
          Current-page listing locations ({listings.length})
        </summary>
        <ul className="mt-3 space-y-3">
          {listings.map((listing, index) => {
            const entry = resolved.find(item => item.listing === listing);
            return (
              <li
                key={`${listing.id}-${index}`}
                className="border-t border-slate-100 pt-2"
              >
                <strong>{String(listing.name ?? "Directory listing")}</strong>
                <p className="text-xs text-slate-600">
                  {mapLocality(listing)} ·{" "}
                  {entry?.position?.precision === "street"
                    ? "Street-address location"
                    : entry?.position?.precision === "locality"
                      ? "Approximate locality only; no provider distance"
                      : isResolving
                        ? "Locating…"
                        : "Not mapped"}
                </p>
                {onSelectListing && (
                  <button
                    type="button"
                    onClick={() => onSelectListing(listing)}
                    className="mt-1 text-xs font-semibold text-teal-700 underline"
                  >
                    View details for {String(listing.name ?? "this listing")}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </details>
    </section>
  );
}
