/**
 * GOOGLE MAPS FRONTEND INTEGRATION - ESSENTIAL GUIDE
 *
 * USAGE FROM PARENT COMPONENT:
 * ======
 *
 * const mapRef = useRef<google.maps.Map | null>(null);
 *
 * <MapView
 *   initialCenter={{ lat: 40.7128, lng: -74.0060 }}
 *   initialZoom={15}
 *   onMapReady={(map) => {
 *     mapRef.current = map; // Store to control map from parent anytime, google map itself is in charge of the re-rendering, not react state.
 * </MapView>
 *
 * ======
 * Available Libraries and Core Features:
 * -------------------------------
 * 📍 MARKER (from `marker` library)
 * - Attaches to map using { map, position }
 * new google.maps.marker.AdvancedMarkerElement({
 *   map,
 *   position: { lat: 37.7749, lng: -122.4194 },
 *   title: "San Francisco",
 * });
 *
 * -------------------------------
 * 🏢 PLACES (from `places` library)
 * - Does not attach directly to map; use data with your map manually.
 * const place = new google.maps.places.Place({ id: PLACE_ID });
 * await place.fetchFields({ fields: ["displayName", "location"] });
 * map.setCenter(place.location);
 * new google.maps.marker.AdvancedMarkerElement({ map, position: place.location });
 *
 * -------------------------------
 * 🧭 GEOCODER (from `geocoding` library)
 * - Standalone service; manually apply results to map.
 * const geocoder = new google.maps.Geocoder();
 * geocoder.geocode({ address: "New York" }, (results, status) => {
 *   if (status === "OK" && results[0]) {
 *     map.setCenter(results[0].geometry.location);
 *     new google.maps.marker.AdvancedMarkerElement({
 *       map,
 *       position: results[0].geometry.location,
 *     });
 *   }
 * });
 *
 * -------------------------------
 * 📐 GEOMETRY (from `geometry` library)
 * - Pure utility functions; not attached to map.
 * const dist = google.maps.geometry.spherical.computeDistanceBetween(p1, p2);
 *
 * -------------------------------
 * 🛣️ ROUTES (from `routes` library)
 * - Combines DirectionsService (standalone) + DirectionsRenderer (map-attached)
 * const directionsService = new google.maps.DirectionsService();
 * const directionsRenderer = new google.maps.DirectionsRenderer({ map });
 * directionsService.route(
 *   { origin, destination, travelMode: "DRIVING" },
 *   (res, status) => status === "OK" && directionsRenderer.setDirections(res)
 * );
 *
 * -------------------------------
 * 🌦️ MAP LAYERS (attach directly to map)
 * - new google.maps.TrafficLayer().setMap(map);
 * - new google.maps.TransitLayer().setMap(map);
 * - new google.maps.BicyclingLayer().setMap(map);
 *
 * -------------------------------
 * ✅ SUMMARY
 * - “map-attached” → AdvancedMarkerElement, DirectionsRenderer, Layers.
 * - “standalone” → Geocoder, DirectionsService, DistanceMatrixService, ElevationService.
 * - “data-only” → Place, Geometry utilities.
 */

/// <reference types="@types/google.maps" />

import { useEffect, useRef, useState } from "react";
import { usePersistFn } from "@/hooks/usePersistFn";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    google?: typeof google;
  }
}

const API_KEY = import.meta.env.VITE_FRONTEND_FORGE_API_KEY;
const FORGE_BASE_URL =
  import.meta.env.VITE_FRONTEND_FORGE_API_URL ||
  "https://forge.butterfly-effect.dev";
const MAPS_PROXY_URL = `${FORGE_BASE_URL}/v1/maps/proxy`;

let mapsLoadPromise: Promise<void> | null = null;

export function loadMapScript(): Promise<void> {
  if (
    window.google?.maps?.Map &&
    window.google.maps.marker?.AdvancedMarkerElement &&
    window.google.maps.Geocoder
  )
    return Promise.resolve();
  if (mapsLoadPromise) return mapsLoadPromise;

  mapsLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    let settled = false;
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      script.onload = null;
      script.onerror = null;
      script.remove();
      if (error) reject(error);
      else resolve();
    };
    const timeout = setTimeout(
      () =>
        finish(
          new Error(
            "The map service timed out. Retry or use the directory list."
          )
        ),
      20_000
    );
    const authWindow = window as Window & { gm_authFailure?: () => void };
    const previousAuthFailure = authWindow.gm_authFailure;
    authWindow.gm_authFailure = () => {
      const error = new Error(
        "The map service could not authenticate. You can still use the directory list."
      );
      finish(error);
      window.dispatchEvent(
        new CustomEvent("abilityhub:map-error", { detail: error })
      );
      previousAuthFailure?.();
    };
    script.src = `${MAPS_PROXY_URL}/maps/api/js?key=${API_KEY}&v=weekly&libraries=marker,places,geocoding,geometry`;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.onload = () => {
      if (
        !window.google?.maps?.Map ||
        !window.google.maps.marker?.AdvancedMarkerElement ||
        !window.google.maps.Geocoder
      ) {
        finish(
          new Error(
            "The map service did not initialize. Retry or use the directory list."
          )
        );
        return;
      }
      finish();
    };
    script.onerror = () => {
      finish(
        new Error(
          "The map service could not be loaded. Check your connection and retry, or use the directory list."
        )
      );
    };
    document.head.appendChild(script);
  });
  void mapsLoadPromise.catch(() => {
    mapsLoadPromise = null;
  });
  return mapsLoadPromise;
}

interface MapViewProps {
  className?: string;
  initialCenter?: google.maps.LatLngLiteral;
  initialZoom?: number;
  onMapReady?: (map: google.maps.Map) => void;
  /** Optional observer; MapView always renders its own accessible retry/fallback UI. */
  onError?: (error: Error) => void;
}

export function MapView({
  className,
  initialCenter = { lat: 37.7749, lng: -122.4194 },
  initialZoom = 12,
  onMapReady,
  onError,
}: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const ready = usePersistFn((instance: google.maps.Map) =>
    onMapReady?.(instance)
  );
  const reportError = usePersistFn((failure: Error) => onError?.(failure));
  const optionsRef = useRef({ initialCenter, initialZoom });
  optionsRef.current = { initialCenter, initialZoom };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    const fail = (failure: Error) => {
      if (cancelled) return;
      setLoading(false);
      setError(failure.message);
      reportError(failure);
    };
    const onServiceError = (event: Event) =>
      fail((event as CustomEvent<Error>).detail);
    window.addEventListener("abilityhub:map-error", onServiceError);
    const init = async () => {
      try {
        await loadMapScript();
        if (cancelled || !mapContainer.current) return;
        map.current = new window.google!.maps.Map(mapContainer.current, {
          zoom: optionsRef.current.initialZoom,
          center: optionsRef.current.initialCenter,
          mapTypeControl: true,
          fullscreenControl: true,
          zoomControl: true,
          streetViewControl: true,
          mapId: "DEMO_MAP_ID",
        });
        ready(map.current);
        setLoading(false);
      } catch (failure) {
        fail(
          failure instanceof Error
            ? failure
            : new Error("The map could not be initialized.")
        );
      }
    };
    void init();
    return () => {
      cancelled = true;
      window.removeEventListener("abilityhub:map-error", onServiceError);
      if (map.current)
        window.google?.maps.event.clearInstanceListeners(map.current);
      map.current = null;
    };
  }, [attempt, ready, reportError]);

  return (
    <div className={cn("relative w-full h-[500px]", className)}>
      <div
        ref={mapContainer}
        className="absolute inset-0"
        aria-label="Interactive map"
      />
      {loading && (
        <div
          role="status"
          className="absolute inset-0 flex items-center justify-center bg-slate-50 p-6 text-sm text-slate-700"
        >
          Loading map…
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-50 p-6 text-center text-sm text-slate-800"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setAttempt(value => value + 1)}
            className="rounded-lg border border-teal-700 bg-white px-4 py-2 font-semibold text-teal-800"
          >
            Retry map
          </button>
        </div>
      )}
    </div>
  );
}
