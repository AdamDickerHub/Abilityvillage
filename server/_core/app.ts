import { registerOpsRoutes } from "./ops";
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

/**
 * Builds the full Express app without listening. Used by the Vercel Function
 * (api entry) and by the local `pnpm dev` / `pnpm start` server.
 */
const EDGE_CACHEABLE_PROCEDURES = new Set([
  "directory.search", "directory.getFilterCounts", "directory.getCoverageReport",
  "blog.getPosts", "blog.getPost", "events.list", "events.getById",
  "directory.browsePage", "directory.getListingPage", "podcasts.bySlug", "podcasts.list", "podcastEpisodes.byPath",
]);

export function createApp(options: { serveClient?: boolean } = {}): Express {
  const app = express();
  app.disable("x-powered-by");
  // Behind exactly one proxy (Vercel's edge, which sets X-Forwarded-For/-Host itself):
  // trust that single hop so req.ip (login rate limits) and req.hostname are the real
  // visitor and host, without trusting any longer caller-supplied chain.
  app.set("trust proxy", 1);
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
  // Scheduled endpoints: POST (manual/legacy) and GET (Vercel Cron), both
  // registered BEFORE tRPC to avoid fallthrough.
  app.post("/api/scheduled/publish-blog-post", publishBlogPostHandler);
  app.post("/api/scheduled/automated-blog-writer", automatedBlogWriterHandler);
  app.post("/api/scheduled/foster-care-source-review", fosterCareSourceReviewHandler);
  registerOpsRoutes(app);
  registerCronRoutes(app, {
    "/api/scheduled/publish-blog-post": publishBlogPostHandler,
    "/api/scheduled/automated-blog-writer": automatedBlogWriterHandler,
    "/api/scheduled/foster-care-source-review": fosterCareSourceReviewHandler,
  });

  // Shared public data is the same for every visitor: let the edge cache it, so a
  // cold function never makes a visitor wait on the full facet aggregation. Calls
  // carrying free text or a visitor's location are never cached.
  app.use("/api/trpc", (req, res, next) => {
    if (req.method !== "GET") return next();
    const paths = decodeURIComponent(req.path.replace(/^\//, "")).split(",");
    if (!paths.length || !paths.every(path => EDGE_CACHEABLE_PROCEDURES.has(path))) return next();
    const input = typeof req.query.input === "string" ? req.query.input : "";
    if (/"query"\s*:\s*"[^"]|"origin(?:Lat|Lng)"\s*:\s*-?\d/.test(input)) return next();
    const writeHead = res.writeHead.bind(res) as (...args: unknown[]) => typeof res;
    (res as unknown as { writeHead: (...args: unknown[]) => typeof res }).writeHead = (...args: unknown[]) => {
      const status = typeof args[0] === "number" ? args[0] : res.statusCode;
      if (status === 200 && !res.getHeader("set-cookie")) res.setHeader("Cache-Control", "public, max-age=0, s-maxage=900, stale-while-revalidate=86400");
      return writeHead(...args);
    };
    next();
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
