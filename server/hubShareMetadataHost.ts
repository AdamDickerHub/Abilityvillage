import type { Request } from "express";
import { getHubWebsite } from "../shared/hubWebsite";

/**
 * HTML share metadata only — never routing, authentication, redirects or user identity.
 *
 * The Manus gateway replaces Host with the internal origin host and supplies both
 * X-Original-Host and X-Forwarded-Host. Live controls on 2026-11-05 confirmed that
 * it overwrites caller-supplied copies on both central and alias URLs. Require two
 * single, agreeing exact-allowlist values; never pick from comma-separated chains.
 * Do not set Express trust proxy or modify req.hostname / headers.host.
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
