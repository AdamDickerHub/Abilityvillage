import type { Express } from "express";
import { ENV } from "./_core/env";

const FLYER_STORAGE_KEY = "main_1e63c116.pdf";
const FLYER_FILENAME = "ability-village-dental-access-petition-flyer.pdf";

export function registerPetitionFlyerDownload(app: Express) {
  app.get("/api/downloads/dental-access-petition-flyer", async (_req, res) => {
    if (!ENV.forgeApiUrl || !ENV.forgeApiKey) {
      res.status(500).send("Flyer download is temporarily unavailable.");
      return;
    }

    try {
      const forgeUrl = new URL("v1/storage/presign/get", `${ENV.forgeApiUrl.replace(/\/+$/, "")}/`);
      forgeUrl.searchParams.set("path", FLYER_STORAGE_KEY);
      const signedUrlResponse = await fetch(forgeUrl, { headers: { Authorization: `Bearer ${ENV.forgeApiKey}` } });
      if (!signedUrlResponse.ok) {
        res.status(502).send("Flyer download is temporarily unavailable.");
        return;
      }

      const { url } = await signedUrlResponse.json() as { url?: string };
      if (!url) {
        res.status(502).send("Flyer download is temporarily unavailable.");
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
