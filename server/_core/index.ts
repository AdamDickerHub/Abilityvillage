import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { updateBlogPostCoverImage } from "../db";
import { registerSitemapRoute } from "../sitemap";
import { publishBlogPostHandler } from "../scheduledBlogPublish";
import { automatedBlogWriterHandler } from "../automatedBlogWriter";
import { fosterCareSourceReviewHandler } from "../scheduledFosterCareSourceReview";
import { registerCmsRedirects } from "../cmsRedirects";
import { registerOutrankWebhook } from "../outrankWebhook";
import { registerFundraisingProviderWebhook } from "../fundraisingProvider";
import { registerSponsorshipStripeWebhook } from "../sponsorshipStripe";
import { registerPetitionFlyerDownload } from "../petitionFlyerDownload";
import { registerBrandAuthorizationRoutes } from "../brandAuthorizationHttp";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Stripe signature verification requires the raw request body and therefore
  // must be registered before the global JSON parser.
  registerSponsorshipStripeWebhook(app);
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  // Coming Soon gate — must be registered before all other routes
  registerStorageProxy(app);
  registerCmsRedirects(app);
  registerOAuthRoutes(app);
  registerSitemapRoute(app);
  registerOutrankWebhook(app);
  registerFundraisingProviderWebhook(app);
  registerPetitionFlyerDownload(app);
  registerBrandAuthorizationRoutes(app);
  // Scheduled endpoints — must be registered BEFORE tRPC to avoid fallthrough
  app.post("/api/scheduled/publish-blog-post", publishBlogPostHandler);
  app.post("/api/scheduled/automated-blog-writer", automatedBlogWriterHandler);
  app.post("/api/scheduled/foster-care-source-review", fosterCareSourceReviewHandler);

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });

  // One-time data fix: ensure the veterans article has a valid cover image
  updateBlogPostCoverImage(
    "disability-benefits-veterans-guide",
    "/manus-storage/blog-veterans-cover_d2448157.jpg"
  ).catch(() => { /* silently skip if DB unavailable */ });

  // Ping Google and Bing to re-index the sitemap on every production deployment
  if (process.env.NODE_ENV === "production") {
    const SITEMAP_URL = "https://abilityvillage.com/sitemap.xml";
    const pingUrls = [
      `https://www.google.com/ping?sitemap=${encodeURIComponent(SITEMAP_URL)}`,
      `https://www.bing.com/ping?sitemap=${encodeURIComponent(SITEMAP_URL)}`,
    ];
    setTimeout(() => {
      Promise.allSettled(
        pingUrls.map(url =>
          fetch(url, { method: "GET", signal: AbortSignal.timeout(8000) })
            .then(r => console.log(`[sitemap-ping] ${url.includes("google") ? "Google" : "Bing"}: HTTP ${r.status}`))
            .catch(err => console.warn(`[sitemap-ping] Failed to ping: ${err.message}`))
        )
      );
    }, 5000); // 5s delay so the server is fully ready before pinging
  }
}

startServer().catch(console.error);
