/**
 * DirectoryMap — Near Me map view for the Ability Village Directory
 *
 * Geocodes listings by city+country (batched, deduped), places AdvancedMarkerElements,
 * and shows an info window on click with listing details.
 * Uses the built-in MapView component which proxies Google Maps through Manus Forge.
 */
import { useRef, useCallback, useState, useEffect } from "react";
import { MapView } from "@/components/Map";
import { type Listing } from "@/data/listings";
import { MapPin, ExternalLink, X, Loader2, AlertCircle, Navigation } from "lucide-react";

// Region → default map center
const REGION_CENTERS: Record<string, { lat: number; lng: number; zoom: number }> = {
  usa:    { lat: 39.5, lng: -98.35, zoom: 4 },
  canada: { lat: 56.1, lng: -106.3, zoom: 4 },
  uk:     { lat: 54.0, lng: -2.5,   zoom: 6 },
  europe: { lat: 50.8, lng: 10.0,   zoom: 4 },
  all:    { lat: 30.0, lng: -20.0,  zoom: 2 },
};

interface DirectoryMapProps {
  listings: Listing[];
  activeRegion: string;
  /** Called when the user's geolocation is resolved, with lat/lng in decimal degrees */
  onUserLocation?: (lat: number, lng: number) => void;
  /** Current radius filter in km — when set, map fits to this circle */
  radiusKm?: number | null;
  /** User's resolved position — used to draw the radius circle */
  userLocation?: { lat: number; lng: number } | null;
  /** Preferred unit for visible distance labels */
  distanceUnit?: "miles" | "kilometers";
}

function listingLocationKey(listing: Pick<Listing, "city" | "state" | "country">): string {
  return [listing.city, listing.state, listing.country].filter(Boolean).join(", ");
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatMapDistance(km: number, unit: "miles" | "kilometers" = "miles"): string {
  if (unit === "miles") {
    const miles = km * 0.621371;
    return miles < 10 ? `${Math.round(miles * 10) / 10} mi` : `${Math.round(miles)} mi`;
  }
  return km < 10 ? `${Math.round(km * 10) / 10} km` : `${Math.round(km)} km`;
}

interface GeoCache {
  [cityCountry: string]: { lat: number; lng: number } | null;
}

// Module-level cache so geocoding persists across re-renders
// Also exposed on window.__abilityHubGeoCache so the parent Directory page
// can sort listings by distance without a prop-drilling or context dependency.
const geoCache: GeoCache = {};
(window as any).__abilityHubGeoCache = geoCache;

export default function DirectoryMap({ listings, activeRegion, onUserLocation, radiusKm, userLocation, distanceUnit = "miles" }: DirectoryMapProps) {
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const geocoderRef = useRef<google.maps.Geocoder | null>(null);

  const [geocodingProgress, setGeocodingProgress] = useState(0);
  const [geocodingTotal, setGeocodingTotal] = useState(0);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [geocodingError, setGeocodingError] = useState(false);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  // "Use My Location" state
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [locationDenied, setLocationDenied] = useState(false);
  const [addressQuery, setAddressQuery] = useState("");
  const [isGeocodingAddress, setIsGeocodingAddress] = useState(false);
  const userMarkerRef = useRef<google.maps.marker.AdvancedMarkerElement | null>(null);
  const radiusCircleRef = useRef<google.maps.Circle | null>(null);
  const addressInputRef = useRef<HTMLInputElement | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  // Clear all markers
  const clearMarkers = useCallback(() => {
    markersRef.current.forEach(m => { m.map = null; });
    markersRef.current = [];
    if (infoWindowRef.current) {
      infoWindowRef.current.close();
    }
    setSelectedListing(null);
  }, []);

  // Build an HTML info window content for a listing
  const buildInfoWindowContent = (listing: Listing, distanceLabel?: string): string => {
    const verifiedBadge = listing.verified
      ? `<span style="display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 7px;border-radius:999px;color:#0d7377;background:#e0f7f7;border:1px solid #b2e8e8;">✓ Verified</span>`
      : "";
    const featuredBadge = listing.featured
      ? `<span style="font-size:11px;font-weight:600;padding:2px 7px;border-radius:999px;color:#c05621;background:#fff3e0;border:1px solid #fcd9a0;">★ Featured</span>`
      : "";
    const conditions = (listing.conditions ?? []).slice(0, 3).map(c =>
      `<span style="font-size:11px;padding:2px 7px;border-radius:999px;background:#e0f7f7;color:#0d7377;border:1px solid #b2e8e8;">${c}</span>`
    ).join(" ");

    return `
      <div style="font-family:'DM Sans',sans-serif;max-width:280px;padding:4px 0;">
        <div style="display:flex;gap:4px;margin-bottom:6px;flex-wrap:wrap;">
          ${verifiedBadge}${featuredBadge}
        </div>
        <h3 style="margin:0 0 4px;font-size:15px;font-weight:700;color:#1a2340;font-family:'Playfair Display',serif;line-height:1.3;">${listing.name}</h3>
        <p style="margin:0 0 4px;font-size:12px;color:#6b7280;">${listing.category} · ${listing.city}, ${listing.country}</p>
        ${distanceLabel ? `<p style="display:inline-flex;align-items:center;gap:4px;margin:0 0 8px;font-size:12px;font-weight:700;color:#3730a3;background:#eef2ff;border:1px solid #c7d2fe;border-radius:999px;padding:3px 8px;">⌖ ${distanceLabel} from your saved location</p>` : ""}
        <p style="margin:0 0 8px;font-size:12px;color:#374151;line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${listing.description}</p>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px;">${conditions}</div>
        <a href="${listing.website}" target="_blank" rel="noopener noreferrer"
          style="display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:6px 14px;border-radius:8px;background:oklch(0.48 0.12 192);color:white;text-decoration:none;">
          Visit Website ↗
        </a>
      </div>
    `;
  };

  // Geocode a batch of unique city+country keys with rate limiting
  const geocodeBatch = useCallback(async (
    keys: string[],
    map: google.maps.Map
  ) => {
    const uncached = keys.filter(k => !(k in geoCache));
    if (uncached.length === 0) return;

    setGeocodingTotal(uncached.length);
    setGeocodingProgress(0);
    setIsGeocoding(true);
    setGeocodingError(false);

    const geocoder = geocoderRef.current ?? new window.google.maps.Geocoder();
    geocoderRef.current = geocoder;

    let done = 0;
    for (const key of uncached) {
      try {
        await new Promise<void>((resolve) => {
          geocoder.geocode({ address: key }, (results, status) => {
            if (status === "OK" && results && results[0]) {
              const loc = results[0].geometry.location;
              geoCache[key] = { lat: loc.lat(), lng: loc.lng() };
            } else {
              geoCache[key] = null; // Mark as failed so we don't retry
            }
            resolve();
          });
        });
      } catch {
        geoCache[key] = null;
      }
      done++;
      setGeocodingProgress(done);
      // Rate-limit: ~10 req/s to stay within Google's geocoding quota
      await new Promise(r => setTimeout(r, 110));
    }

    setIsGeocoding(false);
  }, []);

  // Place markers for all listings that have geocoded positions
  const placeMarkers = useCallback((
    map: google.maps.Map,
    listingsToShow: Listing[]
  ) => {
    clearMarkers();

    if (!infoWindowRef.current) {
      infoWindowRef.current = new window.google.maps.InfoWindow();
    }
    const infoWindow = infoWindowRef.current;

    listingsToShow.forEach(listing => {
      const key = listingLocationKey(listing);
      const legacyKey = `${listing.city}, ${listing.country}`;
      const pos = geoCache[key] ?? geoCache[legacyKey];
      if (!pos) return;

      const distanceKm = userLocation ? haversineKm(userLocation.lat, userLocation.lng, pos.lat, pos.lng) : null;
      const distanceLabel = distanceKm !== null && Number.isFinite(distanceKm) ? formatMapDistance(distanceKm, distanceUnit) : undefined;

      // Add slight jitter to prevent stacking on exact same city
      const jitter = () => (Math.random() - 0.5) * 0.04;
      const position = { lat: pos.lat + jitter(), lng: pos.lng + jitter() };

      // Custom marker pin element, with optional distance label for professionals.
      const pin = document.createElement("div");
      pin.style.cssText = "position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;";
      const pinHead = document.createElement("div");
      pinHead.style.cssText = `
        width: 32px; height: 32px; border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg); cursor: pointer;
        background: ${listing.featured ? "oklch(0.72 0.15 55)" : "oklch(0.48 0.12 192)"};
        border: 2px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        transition: transform 0.15s ease;
      `;
      pin.appendChild(pinHead);
      if (listing.type === "Professional" && distanceLabel) {
        const label = document.createElement("div");
        label.textContent = distanceLabel;
        label.style.cssText = `
          margin-top: -2px;
          padding: 3px 7px;
          border-radius: 999px;
          background: white;
          color: #3730a3;
          border: 1px solid #c7d2fe;
          box-shadow: 0 2px 8px rgba(15,23,42,0.16);
          font: 700 11px 'DM Sans', sans-serif;
          white-space: nowrap;
        `;
        pin.appendChild(label);
      }
      pin.addEventListener("mouseenter", () => {
        pinHead.style.transform = "rotate(-45deg) scale(1.2)";
      });
      pin.addEventListener("mouseleave", () => {
        pinHead.style.transform = "rotate(-45deg) scale(1)";
      });
      /* Legacy pin styles retained below are intentionally replaced by pinHead. */
      /*
      pin.style.cssText = `
        width: 32px; height: 32px; border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg); cursor: pointer;
        background: ${listing.featured ? "oklch(0.72 0.15 55)" : "oklch(0.48 0.12 192)"};
        border: 2px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        transition: transform 0.15s ease;
      `;
      pin.addEventListener("mouseenter", () => {
        pin.style.transform = "rotate(-45deg) scale(1.2)";
      });
      pin.addEventListener("mouseleave", () => {
        pin.style.transform = "rotate(-45deg) scale(1)";
      });
      */

      const marker = new window.google.maps.marker.AdvancedMarkerElement({
        map,
        position,
        title: listing.name,
        content: pin,
      });

      marker.addListener("click", () => {
        infoWindow.setContent(buildInfoWindowContent(listing, distanceLabel));
        infoWindow.open({ map, anchor: marker });
        setSelectedListing(listing);
      });

      markersRef.current.push(marker);
    });
  }, [clearMarkers, distanceUnit, userLocation]);

  // Main effect: geocode + place markers whenever listings or map changes
  const handleMapReady = useCallback(async (map: google.maps.Map) => {
    mapRef.current = map;

    // Collect unique city+country keys
    const keys = Array.from(new Set(listings.map(l => listingLocationKey(l))));

    // Geocode any uncached keys
    await geocodeBatch(keys, map);

    // Place markers for all listings with resolved positions
    placeMarkers(map, listings);

    // Fit bounds to visible markers
    const bounds = new window.google.maps.LatLngBounds();
    let hasPoints = false;
    listings.forEach(l => {
      const pos = geoCache[listingLocationKey(l)] ?? geoCache[`${l.city}, ${l.country}`];
      if (pos) { bounds.extend(pos); hasPoints = true; }
    });
    if (hasPoints) {
      map.fitBounds(bounds, { top: 60, right: 40, bottom: 40, left: 40 });
    }
  }, [listings, geocodeBatch, placeMarkers]);

  // When listings change (filter applied), re-place markers without re-geocoding
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    // Check if all precise city/state/country keys are already cached
    const allCached = listings.every(l => listingLocationKey(l) in geoCache || `${l.city}, ${l.country}` in geoCache);
    if (!allCached) return; // handleMapReady will handle it

    placeMarkers(map, listings);

    // If a radius filter is active and we have a user position, fit to the circle
    if (radiusKm != null && userLocation) {
      // Draw / update the radius circle
      if (radiusCircleRef.current) {
        radiusCircleRef.current.setMap(null);
      }
      radiusCircleRef.current = new window.google.maps.Circle({
        map,
        center: userLocation,
        radius: radiusKm * 1000, // metres
        strokeColor: "oklch(0.48 0.12 192)",
        strokeOpacity: 0.6,
        strokeWeight: 2,
        fillColor: "oklch(0.48 0.12 192)",
        fillOpacity: 0.07,
      });
      // Fit the map to the circle bounds
      map.fitBounds(radiusCircleRef.current.getBounds()!, { top: 60, right: 40, bottom: 40, left: 40 });
      return;
    }

    // No radius — remove any existing circle and fit to visible markers
    if (radiusCircleRef.current) {
      radiusCircleRef.current.setMap(null);
      radiusCircleRef.current = null;
    }
    const bounds = new window.google.maps.LatLngBounds();
    let hasPoints = false;
    listings.forEach(l => {
      const pos = geoCache[listingLocationKey(l)] ?? geoCache[`${l.city}, ${l.country}`];
      if (pos) { bounds.extend(pos); hasPoints = true; }
    });
    if (hasPoints) {
      map.fitBounds(bounds, { top: 60, right: 40, bottom: 40, left: 40 });
    }
  }, [listings, placeMarkers, radiusKm, userLocation]);

  // Handle "Use My Location" button
  const handleUseMyLocation = useCallback(() => {
    if (!mapRef.current) return;
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser.");
      return;
    }
    setIsLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const { latitude, longitude } = position.coords;
        const map = mapRef.current!;

        // Pan and zoom to user position
        map.panTo({ lat: latitude, lng: longitude });
        map.setZoom(11);

        // Remove previous user marker
        if (userMarkerRef.current) {
          userMarkerRef.current.map = null;
        }

        // Create a pulsing "You are here" marker
        const pin = document.createElement("div");
        pin.innerHTML = `
          <div style="
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: oklch(0.72 0.15 55);
            border: 3px solid white;
            box-shadow: 0 0 0 4px oklch(0.72 0.15 55 / 0.35), 0 2px 8px rgba(0,0,0,0.3);
            animation: pulse-ring 1.8s ease-out infinite;
          "></div>
        `;

        // Inject keyframes once
        if (!document.getElementById("user-location-pulse")) {
          const style = document.createElement("style");
          style.id = "user-location-pulse";
          style.textContent = `
            @keyframes pulse-ring {
              0%   { box-shadow: 0 0 0 0px oklch(0.72 0.15 55 / 0.5), 0 2px 8px rgba(0,0,0,0.3); }
              70%  { box-shadow: 0 0 0 12px oklch(0.72 0.15 55 / 0), 0 2px 8px rgba(0,0,0,0.3); }
              100% { box-shadow: 0 0 0 0px oklch(0.72 0.15 55 / 0), 0 2px 8px rgba(0,0,0,0.3); }
            }
          `;
          document.head.appendChild(style);
        }

        const userMarker = new window.google.maps.marker.AdvancedMarkerElement({
          map,
          position: { lat: latitude, lng: longitude },
          content: pin,
          title: "Your location",
          zIndex: 9999,
        });
        userMarkerRef.current = userMarker;

        // Notify parent so the list view can sort by distance
        onUserLocation?.(latitude, longitude);
      },
      (err) => {
        setIsLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocationDenied(true);
          setLocationError("Location access was denied. Enter an address below to search near a specific location.");
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setLocationError("Your location could not be determined. Try entering an address instead.");
        } else {
          setLocationError("Location request timed out. Try entering an address instead.");
        }
      },
      { timeout: 10_000, maximumAge: 60_000 },
    );
  }, []);

  // Wire up Google Places Autocomplete on the address input once the map (and google SDK) is ready
  const initAutocomplete = useCallback((inputEl: HTMLInputElement) => {
    if (!window.google?.maps?.places?.Autocomplete) return;
    if (autocompleteRef.current) return; // already initialized
    const ac = new window.google.maps.places.Autocomplete(inputEl, {
      types: ["geocode"],
      fields: ["geometry", "formatted_address"],
    });
    autocompleteRef.current = ac;
    ac.addListener("place_changed", () => {
      const place = ac.getPlace();
      if (!place.geometry?.location || !mapRef.current) return;
      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      mapRef.current.panTo({ lat, lng });
      mapRef.current.setZoom(11);

      // Remove previous user marker
      if (userMarkerRef.current) userMarkerRef.current.map = null;
      const pin = document.createElement("div");
      pin.innerHTML = `<div style="width:20px;height:20px;border-radius:50%;background:oklch(0.72 0.15 55);border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`;
      userMarkerRef.current = new window.google.maps.marker.AdvancedMarkerElement({
        map: mapRef.current,
        position: { lat, lng },
        content: pin,
        title: place.formatted_address ?? "Searched location",
        zIndex: 9999,
      });

      onUserLocation?.(lat, lng);
      setAddressQuery(place.formatted_address ?? "");
      setLocationError(null);
      setLocationDenied(false);
    });
  }, [onUserLocation]);

  // Geocode a manually entered address and pan the map to it
  const handleAddressSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!addressQuery.trim() || !geocoderRef.current || !mapRef.current) return;
    setIsGeocodingAddress(true);
    geocoderRef.current.geocode({ address: addressQuery }, (results, status) => {
      setIsGeocodingAddress(false);
      if (status !== "OK" || !results || results.length === 0) {
        setLocationError(`Could not find "${addressQuery}". Try a city name, postcode, or full address.`);
        return;
      }
      const { lat, lng } = results[0].geometry.location;
      const latitude = typeof lat === "function" ? lat() : lat;
      const longitude = typeof lng === "function" ? lng() : lng;
      mapRef.current!.panTo({ lat: latitude, lng: longitude });
      mapRef.current!.setZoom(11);

      // Remove previous user marker
      if (userMarkerRef.current) userMarkerRef.current.map = null;

      // Place a marker at the searched address
      const pin = document.createElement("div");
      pin.innerHTML = `<div style="width:20px;height:20px;border-radius:50%;background:oklch(0.72 0.15 55);border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`;
      userMarkerRef.current = new window.google.maps.marker.AdvancedMarkerElement({
        map: mapRef.current!,
        position: { lat: latitude, lng: longitude },
        content: pin,
        title: addressQuery,
        zIndex: 9999,
      });

      // Notify parent for distance sorting
      onUserLocation?.(latitude, longitude);
      setLocationError(null);
      setLocationDenied(false);
      setAddressQuery("");
    });
  }, [addressQuery, onUserLocation]);

  const center = REGION_CENTERS[activeRegion] ?? REGION_CENTERS.all;

  return (
    <div className="relative">
      {/* Geocoding progress overlay */}
      {isGeocoding && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-gray-200 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
          <span className="text-gray-700">
            Locating listings… {geocodingProgress}/{geocodingTotal}
          </span>
        </div>
      )}

      {/* Error notice */}
      {geocodingError && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-red-50 border border-red-200 px-4 py-2 rounded-full shadow text-sm text-red-700">
          <AlertCircle className="w-4 h-4" />
          Some locations could not be found
        </div>
      )}

      {/* Selected listing sidebar (mobile-friendly) */}
      {selectedListing && (
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-20 bg-white rounded-2xl shadow-xl border border-gray-200 p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex gap-1.5 flex-wrap">
              {selectedListing.verified && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-teal-700 bg-teal-50 border border-teal-100">
                  ✓ Verified
                </span>
              )}
              {selectedListing.featured && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-orange-700 bg-orange-50 border border-orange-100">
                  ★ Featured
                </span>
              )}
            </div>
            <button
              onClick={() => { setSelectedListing(null); infoWindowRef.current?.close(); }}
              className="text-gray-400 hover:text-gray-600 flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <h3 className="font-bold text-gray-900 text-base mb-1 leading-snug"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            {selectedListing.name}
          </h3>
          <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {selectedListing.city}, {selectedListing.country}
          </p>
          <p className="text-xs text-gray-600 leading-relaxed mb-3 line-clamp-3">
            {selectedListing.description}
          </p>
          <div className="flex flex-wrap gap-1 mb-3">
            {(selectedListing.conditions ?? []).slice(0, 3).map(c => (
              <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                {c}
              </span>
            ))}
          </div>
          <a
            href={selectedListing.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg text-white w-full justify-center"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            <ExternalLink className="w-3.5 h-3.5" /> Visit Website
          </a>
        </div>
      )}

      <MapView
        className="w-full h-[520px] rounded-2xl overflow-hidden shadow-md"
        initialCenter={{ lat: center.lat, lng: center.lng }}
        initialZoom={center.zoom}
        onMapReady={handleMapReady}
      />

      {/* Use My Location button */}
      <button
        onClick={handleUseMyLocation}
        disabled={isLocating}
        className="absolute top-3 right-3 z-20 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-white hover:border-[oklch(0.48_0.12_192)] hover:text-[oklch(0.48_0.12_192)] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        title="Center map on your current location"
      >
        {isLocating
          ? <Loader2 className="w-4 h-4 animate-spin" />
          : <Navigation className="w-4 h-4" />}
        {isLocating ? "Locating…" : "Use My Location"}
      </button>

      {/* Location error toast — with manual address search fallback when denied */}
      {locationError && (
        <div className="absolute top-14 right-3 z-20 bg-white border border-red-200 rounded-2xl shadow-xl px-4 py-4 max-w-xs text-sm">
          <div className="flex items-start gap-2 mb-3">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-500" />
            <p className="text-red-700 leading-snug">{locationError}</p>
          </div>

          {/* Manual address search — shown when location is denied or unavailable */}
          {(locationDenied || locationError.includes("address")) && (
            <form onSubmit={handleAddressSearch} className="mt-1">
              <p className="text-xs font-semibold text-gray-600 mb-1.5">Search by address instead</p>
              <div className="flex gap-1.5">
                <div className="relative flex-1">
                  <input
                    ref={el => {
                      addressInputRef.current = el;
                      // Wire autocomplete as soon as the input mounts and Google Maps is ready
                      if (el && window.google?.maps?.places?.Autocomplete) {
                        initAutocomplete(el);
                      }
                    }}
                    type="text"
                    value={addressQuery}
                    onChange={e => setAddressQuery(e.target.value)}
                    placeholder="City, postcode, or address"
                    className="w-full text-xs px-2.5 py-1.5 pr-7 rounded-lg border border-gray-300 focus:outline-none focus:border-teal-400 text-gray-800 placeholder-gray-400"
                    autoFocus
                  />
                  {addressQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setAddressQuery("");
                        addressInputRef.current?.focus();
                      }}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                      title="Clear search"
                      aria-label="Clear address search"
                    >
                      <X className="w-2.5 h-2.5 text-gray-600" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isGeocodingAddress || !addressQuery.trim()}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white disabled:opacity-50 transition-opacity"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  {isGeocodingAddress ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Go"}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-1.5">Suggestions will appear as you type</p>
            </form>
          )}

          <button
            onClick={() => { setLocationError(null); setLocationDenied(false); }}
            className="mt-2 text-xs text-gray-400 hover:text-gray-600"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 px-1">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
          <span>Standard listing</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
          <span>Featured listing</span>
        </div>
        <span className="ml-auto">{listings.length} listings shown</span>
      </div>
    </div>
  );
}
