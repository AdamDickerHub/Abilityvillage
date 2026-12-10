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
}
