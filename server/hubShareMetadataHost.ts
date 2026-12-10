import type { Request } from "express";
import { getHubWebsite } from "../shared/hubWebsite";

/**
 * HTML share metadata only — never routing, authentication, redirects or user identity.
 *
 * On Vercel the app trusts exactly one proxy hop (server/_core/app.ts), so
 * req.hostname is the host Vercel's edge received. The X-Original-Host /
 * X-Forwarded-Host fallback below (from the former Manus gateway) still requires two
 * single, agreeing exact-allowlist values; never pick from comma-separated chains.
 * Never modify req.hostname / headers.host here.
 */
export function getHubShareMetadataHostname(
  request: Pick<Request, "hostname" | "headers">
): string | undefined {
  const direct = getHubWebsite(request.hostname);
  if (direct) return direct.domain;

  // A direct central Host is authoritative in local/direct-origin requests.
  const hostname = request.hostname.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  if (hostname === "abilityvillage.com" || hostname === "www.abilityvillage.com") return undefined;

  const original = request.headers["x-original-host"];
  const forwarded = request.headers["x-forwarded-host"];
  if (typeof original !== "string" || typeof forwarded !== "string") return undefined;
  const originalHub = getHubWebsite(original);
  const forwardedHub = getHubWebsite(forwarded);
  return originalHub && forwardedHub && originalHub.domain === forwardedHub.domain
    ? originalHub.domain
    : undefined;
}
