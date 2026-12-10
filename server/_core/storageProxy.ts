import type { Express } from "express";
import { blobUrlForKey } from "../storage";

// Historical Manus file links (/manus-storage/<key>) now redirect to the same
// key in Vercel Blob. Every old URL in pages, emails and the database keeps working.
export function registerStorageProxy(app: Express) {
  app.get("/manus-storage/*", (req, res) => {
    const key = (req.params as Record<string, string>)[0];
    if (!key || key.includes("..")) {
      res.status(400).send("Missing storage key");
      return;
    }
    const url = blobUrlForKey(key);
    if (!url) {
      res.status(500).send("Storage proxy not configured");
      return;
    }
    res.set("Cache-Control", "public, max-age=3600");
    res.redirect(307, url);
  });

  // Same files served directly (no redirect), for partners whose fetchers can't
  // reach the Blob host. Images only; cached at the edge for a day.
  app.get("/media/*", async (req, res) => {
    const key = (req.params as Record<string, string>)[0];
    if (!key || key.includes("..") || !/\.(webp|png|jpe?g|gif|svg|avif)$/i.test(key)) {
      res.status(404).send("Not found");
      return;
    }
    const url = blobUrlForKey(key);
    if (!url) {
      res.status(500).send("Storage proxy not configured");
      return;
    }
    try {
      const upstream = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      const type = upstream.headers.get("content-type") ?? "";
      if (!upstream.ok || !type.startsWith("image/")) {
        res.status(upstream.status === 404 ? 404 : 502).send("Not available");
        return;
      }
      res.set({ "Content-Type": type, "Cache-Control": "public, max-age=86400, s-maxage=604800", "X-Content-Type-Options": "nosniff" });
      res.send(Buffer.from(await upstream.arrayBuffer()));
    } catch {
      res.status(502).send("Not available");
    }
  });
}
