// A small Google Maps JS API stand-in built on Leaflet + OpenStreetMap tiles.
// Ability Village used Google Maps through the Manus proxy; this implements
// only the subset the site calls (Map, InfoWindow, marker.AdvancedMarkerElement,
// Circle, LatLngBounds, Geocoder, event.clearInstanceListeners) so existing
// components keep working without a Google key. Geocoding goes to /api/geocode.
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type LatLngLiteral = { lat: number; lng: number };
type LatLngLike = LatLngLiteral | LatLng;

class LatLng {
  constructor(private readonly _lat: number, private readonly _lng: number) {}
  lat() { return this._lat; }
  lng() { return this._lng; }
  toJSON(): LatLngLiteral { return { lat: this._lat, lng: this._lng }; }
}

const toLiteral = (value: LatLngLike): LatLngLiteral =>
  value instanceof LatLng ? value.toJSON() : { lat: Number(value.lat), lng: Number(value.lng) };

class LatLngBounds {
  private points: LatLngLiteral[] = [];
  constructor(sw?: LatLngLike, ne?: LatLngLike) {
    if (sw) this.points.push(toLiteral(sw));
    if (ne) this.points.push(toLiteral(ne));
  }
  extend(point: LatLngLike) { this.points.push(toLiteral(point)); return this; }
  isEmpty() { return this.points.length === 0; }
  getCenter() {
    if (!this.points.length) return new LatLng(0, 0);
    const c = this.toLeaflet().getCenter();
    return new LatLng(c.lat, c.lng);
  }
  toLeaflet() { return L.latLngBounds(this.points.map(p => [p.lat, p.lng] as [number, number])); }
}

type Listener = { event: string; handler: (...args: unknown[]) => void };
const listeners = new WeakMap<object, Listener[]>();

class ShimMap {
  readonly leaflet: L.Map;
  constructor(container: HTMLElement, options: { center?: LatLngLike; zoom?: number } = {}) {
    const center = options.center ? toLiteral(options.center) : { lat: 39.5, lng: -98.35 };
    this.leaflet = L.map(container, { zoomControl: true, attributionControl: true }).setView([center.lat, center.lng], options.zoom ?? 4);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.leaflet);
  }
  setCenter(center: LatLngLike) { const c = toLiteral(center); this.leaflet.setView([c.lat, c.lng], this.leaflet.getZoom()); }
  getCenter() { const c = this.leaflet.getCenter(); return new LatLng(c.lat, c.lng); }
  setZoom(zoom: number) { this.leaflet.setZoom(zoom); }
  getZoom() { return this.leaflet.getZoom(); }
  panTo(center: LatLngLike) { const c = toLiteral(center); this.leaflet.panTo([c.lat, c.lng]); }
  fitBounds(bounds: LatLngBounds, padding?: number) {
    if (bounds.isEmpty()) return;
    this.leaflet.fitBounds(bounds.toLeaflet(), { padding: [padding ?? 20, padding ?? 20] });
  }
  getBounds() {
    const b = this.leaflet.getBounds();
    return new LatLngBounds({ lat: b.getSouth(), lng: b.getWest() }, { lat: b.getNorth(), lng: b.getEast() });
  }
  setOptions() { /* not needed */ }
  addListener(event: string, handler: (...args: unknown[]) => void) {
    const mapped = event === "idle" ? "moveend" : event;
    this.leaflet.on(mapped, handler as L.LeafletEventHandlerFn);
    const list = listeners.get(this) ?? [];
    list.push({ event: mapped, handler });
    listeners.set(this, list);
    return { remove: () => this.leaflet.off(mapped, handler as L.LeafletEventHandlerFn) };
  }
}

class AdvancedMarkerElement {
  private marker: L.Marker;
  private _map: ShimMap | null = null;
  readonly content: HTMLElement;
  constructor(options: { map?: ShimMap | null; position: LatLngLike; title?: string; content?: HTMLElement; zIndex?: number }) {
    const p = toLiteral(options.position);
    this.content = options.content ?? (() => {
      const pin = document.createElement("div");
      pin.style.cssText = "width:18px;height:18px;border-radius:50%;background:#0f766e;border:3px solid white;box-shadow:0 1px 4px #0006";
      return pin;
    })();
    // Leaflet rewrites the marker element's transform on every move, so the
    // offset lives on an inner wrapper: content sits centred above the point.
    const wrapper = document.createElement("div");
    wrapper.style.cssText = "position:absolute;left:0;top:0;transform:translate(-50%,-100%);width:max-content";
    wrapper.appendChild(this.content);
    const icon = L.divIcon({ html: wrapper, className: "av-map-marker", iconSize: [0, 0], iconAnchor: [0, 0] });
    this.marker = L.marker([p.lat, p.lng], { icon, title: options.title, zIndexOffset: options.zIndex ?? 0, keyboard: false });
    if (options.map) this.map = options.map;
  }
  get map() { return this._map; }
  set map(value: ShimMap | null) {
    if (this._map) this.marker.remove();
    this._map = value;
    if (value) this.marker.addTo(value.leaflet);
  }
  get position() { const p = this.marker.getLatLng(); return { lat: p.lat, lng: p.lng }; }
  set position(value: LatLngLike) { const p = toLiteral(value); this.marker.setLatLng([p.lat, p.lng]); }
  get leafletMarker() { return this.marker; }
  addListener(event: string, handler: (...args: unknown[]) => void) {
    const mapped = event === "gmp-click" ? "click" : event;
    this.content.addEventListener(mapped, handler as EventListener);
    const list = listeners.get(this) ?? [];
    list.push({ event: mapped, handler });
    listeners.set(this, list);
    return { remove: () => this.content.removeEventListener(mapped, handler as EventListener) };
  }
}

class InfoWindow {
  private popup = L.popup({ maxWidth: 360, autoPanPadding: [24, 24] });
  constructor(options: { content?: string | HTMLElement } = {}) {
    if (options.content) this.popup.setContent(options.content);
  }
  setContent(content: string | HTMLElement) { this.popup.setContent(content); }
  open(arg: { map?: ShimMap; anchor?: AdvancedMarkerElement } | ShimMap, anchorArg?: AdvancedMarkerElement) {
    const map = arg instanceof ShimMap ? arg : arg.map ?? arg.anchor?.map ?? null;
    const anchor = arg instanceof ShimMap ? anchorArg : arg.anchor;
    if (!map) return;
    const at: LatLngLiteral = anchor ? toLiteral(anchor.position as LatLngLiteral) : map.getCenter().toJSON();
    this.popup.setLatLng([at.lat, at.lng]).openOn(map.leaflet);
  }
  close() { this.popup.close(); }
}

class Circle {
  private circle: L.Circle;
  constructor(options: { map?: ShimMap | null; center: LatLngLike; radius: number; strokeColor?: string; strokeOpacity?: number; strokeWeight?: number; fillColor?: string; fillOpacity?: number }) {
    const c = toLiteral(options.center);
    this.circle = L.circle([c.lat, c.lng], {
      radius: options.radius,
      color: options.strokeColor ?? "#0f766e",
      opacity: options.strokeOpacity ?? 0.6,
      weight: options.strokeWeight ?? 2,
      fillColor: options.fillColor ?? "#0f766e",
      fillOpacity: options.fillOpacity ?? 0.07,
    });
    if (options.map) this.circle.addTo(options.map.leaflet);
  }
  setMap(map: ShimMap | null) { if (map) this.circle.addTo(map.leaflet); else this.circle.remove(); }
  getBounds() {
    // Works without a map: compute from centre + radius.
    const c = this.circle.getLatLng();
    const r = this.circle.getRadius();
    const dLat = (r / 6378137) * (180 / Math.PI);
    const dLng = dLat / Math.cos((c.lat * Math.PI) / 180);
    return new LatLngBounds({ lat: c.lat - dLat, lng: c.lng - dLng }, { lat: c.lat + dLat, lng: c.lng + dLng });
  }
}

type GeocodeResult = {
  address_components: Array<{ long_name: string; short_name: string; types: string[] }>;
  formatted_address: string;
  geometry: { location: LatLng; location_type: string; viewport: unknown };
  place_id: string;
  types: string[];
};

class Geocoder {
  geocode(request: { address?: string }, callback?: (results: GeocodeResult[] | null, status: string) => void) {
    const run = async (): Promise<{ results: GeocodeResult[]; status: string }> => {
      const q = (request.address ?? "").trim();
      if (!q) return { results: [], status: "INVALID_REQUEST" };
      try {
        const response = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`, { credentials: "same-origin" });
        if (!response.ok) return { results: [], status: response.status === 400 ? "INVALID_REQUEST" : "UNKNOWN_ERROR" };
        const data = (await response.json()) as { status: string; results: Array<Omit<GeocodeResult, "geometry"> & { geometry: { location: LatLngLiteral; location_type: string; viewport: unknown } }> };
        const results = (data.results ?? []).map(result => ({
          ...result,
          geometry: { ...result.geometry, location: new LatLng(result.geometry.location.lat, result.geometry.location.lng) },
        }));
        return { results, status: data.status ?? (results.length ? "OK" : "ZERO_RESULTS") };
      } catch {
        return { results: [], status: "UNKNOWN_ERROR" };
      }
    };
    const promise = run();
    if (callback) void promise.then(({ results, status }) => callback(results.length ? results : null, status));
    return promise.then(({ results, status }) => {
      if (status !== "OK" && status !== "ZERO_RESULTS") throw new Error(`Geocoding failed: ${status}`);
      return { results };
    });
  }
}

const event = {
  clearInstanceListeners(instance: object) {
    const list = listeners.get(instance) ?? [];
    for (const { event: name, handler } of list) {
      if (instance instanceof ShimMap) instance.leaflet.off(name, handler as L.LeafletEventHandlerFn);
      else if (instance instanceof AdvancedMarkerElement) instance.content.removeEventListener(name, handler as EventListener);
    }
    listeners.delete(instance);
  },
};

export function installGoogleMapsShim() {
  const w = window as unknown as { google?: { maps?: unknown } };
  if (w.google?.maps) return;
  w.google = {
    maps: {
      Map: ShimMap,
      LatLng,
      LatLngBounds,
      InfoWindow,
      Circle,
      Geocoder,
      event,
      marker: { AdvancedMarkerElement },
    },
  };
}
