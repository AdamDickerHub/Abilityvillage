import { getHubWebsite } from "./hubWebsite";

export const CANONICAL_SITE_ORIGIN = "https://abilityvillage.com";

function parsePageUrl(value: string): URL {
  // Leading duplicate slashes are pathname normalization, not a new authority.
  let input = /^https?:\/\//i.test(value)
    ? value
    : value.replace(/^\/{2,}/, "/");
  if (/^[a-z][a-z\d+.-]*:/i.test(input) && !/^https?:\/\//i.test(input)) input = `/${input}`;
  return new URL(input, CANONICAL_SITE_ORIGIN);
}

/**
 * Resolve metadata only; never navigate or mutate the visitor's filters/URL.
 * `url` is an optional page metadata URL. `requestUrl` is the actual visitor URL
 * (absolute to identify an approved alias), used when `url` is omitted and to
 * resolve an alias homepage. All queries/fragments are intentionally excluded.
 * Route validity and robots/privacy policy remain separate responsibilities.
 */
export function getCanonicalUrl(url?: string, requestUrl?: string): string {
  let request: URL;
  try {
    request = parsePageUrl(requestUrl || "/");
  } catch {
    request = new URL("/", CANONICAL_SITE_ORIGIN);
  }

  let page: URL;
  try {
    page = url ? parsePageUrl(url) : request;
  } catch {
    page = request;
  }

  let pathname = page.pathname.replace(/\/{2,}/g, "/").replace(/\/+$/, "") || "/";
  const alias = getHubWebsite(requestUrl ? request.hostname : page.hostname);
  if (pathname === "/" && alias) pathname = alias.rootPath;
  if (pathname === "/support-hubs") pathname = "/hubs";

  return `${CANONICAL_SITE_ORIGIN}${pathname}`;
}
