import type { RequestHandler } from "express";
import { getHubSubdomainRedirect } from "../shared/hubSubdomainRedirects";

/** Root entry redirects only. Do not trust client-supplied forwarding headers. */
export const hubSubdomainRedirectMiddleware: RequestHandler = (req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const destination = getHubSubdomainRedirect(req.headers.host ?? "", req.path);
  if (!destination) return next();
  // Temporary and uncached until both DNS and certificate provisioning are verified.
  // Query strings are intentionally excluded from the fixed canonical destination.
  res.setHeader("Cache-Control", "no-store");
  res.redirect(302, destination);
};
