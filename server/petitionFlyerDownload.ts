import type { Express } from "express";
import { blobUrlForKey } from "./storage";

const FLYER_STORAGE_KEY = "main_1e63c116.pdf";
const FLYER_FILENAME = "ability-village-dental-access-petition-flyer.pdf";

export function registerPetitionFlyerDownload(app: Express) {
  app.get("/api/downloads/dental-access-petition-flyer", async (_req, res) => {
    try {
      const url = blobUrlForKey(FLYER_STORAGE_KEY);
      if (!url) {
        res.status(500).send("Flyer download is temporarily unavailable.");
        return;
      }

      const flyerResponse = await fetch(url);
      if (!flyerResponse.ok) {
        res.status(502).send("Flyer download is temporarily unavailable.");
        return;
      }

      const flyer = Buffer.from(await flyerResponse.arrayBuffer());
      res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${FLYER_FILENAME}"`,
        "Cache-Control": "public, max-age=3600",
        "Content-Length": String(flyer.length),
      });
      res.send(flyer);
    } catch {
      res.status(502).send("Flyer download is temporarily unavailable.");
    }
  });
}
