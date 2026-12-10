import type { Express, Request, Response } from "express";
import { geocodeForBrowser, type GeocodingResult } from "./map";

// Browser address/ZIP geocoding (replaces google.maps.Geocoder via the Manus
// maps proxy). Small in-memory cache and per-instance throttle to respect the
// OpenStreetMap Nominatim usage policy (max ~1 request/second).
const cache = new Map<string, { at: number; value: GeocodingResult }>();
let lastCall = 0;

export function registerGeocodeRoute(app: Express) {
  app.get("/api/geocode", async (req: Request, res: Response) => {
    const q = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 300) : "";
    if (q.length < 3) return res.status(400).json({ error: "Enter an address or ZIP code." });
    const key = q.toLowerCase();
    const hit = cache.get(key);
    if (hit && Date.now() - hit.at < 24 * 60 * 60 * 1000) {
      return res.json(hit.value);
    }
    const isZip = /^\s*\d{5}(?:-\d{4})?\s*(?:,\s*(?:US|USA|United States)\s*)?$/i.test(q);
    if (!isZip) {
      const wait = 1100 - (Date.now() - lastCall);
      if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
      lastCall = Date.now();
    }
    try {
      const value = await geocodeForBrowser(q);
      cache.set(key, { at: Date.now(), value });
      if (cache.size > 2000) cache.delete(cache.keys().next().value as string);
      res.set("Cache-Control", "public, max-age=86400");
      return res.json(value);
    } catch {
      return res.status(503).json({ error: "Location lookup is temporarily unavailable." });
    }
  });
}
