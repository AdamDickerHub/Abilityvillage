import express, { type Express } from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerPasswordAuthRoutes } from "./passwordAuth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { rememberVercelOidcToken } from "./llm";
import { serveStatic } from "./vite";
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
import { registerCronRoutes } from "./cron";
import { registerGeocodeRoute } from "./geocode";
import { registerLlmsRoutes } from "../llms";
import { registerMigrationCron, registerMigrationRoutes, registerMigrationRunner } from "./migrate";

/**
 * Builds the full Express app without listening. Used by the Vercel Function
 * (api entry) and by the local `pnpm dev` / `pnpm start` server.
 */
export function createApp(options: { serveClient?: boolean } = {}): Express {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", true);
  // Vercel passes a short-lived OIDC token per request; AI Gateway uses it.
  app.use((req, _res, next) => {
    rememberVercelOidcToken(req.headers["x-vercel-oidc-token"] as string | undefined);
    next();
  });
  // Stripe signature verification requires the raw request body and therefore
  // must be registered before the global JSON parser.
  registerSponsorshipStripeWebhook(app);
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  registerStorageProxy(app);
  registerCmsRedirects(app);
  registerPasswordAuthRoutes(app);
  registerSitemapRoute(app);
  registerLlmsRoutes(app);
  registerOutrankWebhook(app);
  registerFundraisingProviderWebhook(app);
  registerPetitionFlyerDownload(app);
  registerBrandAuthorizationRoutes(app);
  registerGeocodeRoute(app);
  registerMigrationRoutes(app);
  registerMigrationRunner(app);
  registerMigrationCron(app);
  // Scheduled endpoints: POST (manual/legacy) and GET (Vercel Cron), both
  // registered BEFORE tRPC to avoid fallthrough.
  app.post("/api/scheduled/publish-blog-post", publishBlogPostHandler);
  app.post("/api/scheduled/automated-blog-writer", automatedBlogWriterHandler);
  app.post("/api/scheduled/foster-care-source-review", fosterCareSourceReviewHandler);
  registerCronRoutes(app, {
    "/api/scheduled/publish-blog-post": publishBlogPostHandler,
    "/api/scheduled/automated-blog-writer": automatedBlogWriterHandler,
    "/api/scheduled/foster-care-source-review": fosterCareSourceReviewHandler,
  });

  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  if (options.serveClient !== false) serveStatic(app);
  return app;
}
