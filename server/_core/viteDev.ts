import type { Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { getHubShareMetadataHostname } from "../hubShareMetadataHost";
import { getPublicPageResponse } from "../publicPageResponse";
import { injectRouteCanonical } from "./vite";

// Development only: never imported by the production/Vercel bundle.
export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: serverOptions,
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const response = await getPublicPageResponse(url);
      const page = await vite.transformIndexHtml(url, injectRouteCanonical(template, url, getHubShareMetadataHostname(req), response));
      res.status(response.status).set({ "Content-Type": "text/html", "Cache-Control": "no-cache" });
      if (response.status === 503) res.set({ "Retry-After": "300", "Cache-Control": "no-store" });
      if (response.robots) res.set("X-Robots-Tag", response.robots);
      res.end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

