/** Indexing policy only: this never grants access or changes a route's permissions. */
export function getIndexingPath(requestUrl: string): string {
  try {
    return new URL(requestUrl || "/", "https://abilityvillage.com").pathname.replace(/\/{2,}/g, "/").replace(/\/$/, "") || "/";
  } catch {
    return "/404";
  }
}

export function getRobotsPolicy(requestUrl: string): string | null {
  const pathname = getIndexingPath(requestUrl);
  if (/^\/(?:admin|editors|cms-preview|account|my-listing|claim-listing)(?:\/|$)/.test(pathname)
    || pathname === "/share-your-story/withdraw"
    || pathname === "/brand"
    || /^\/caregivers\/plan\/shared(?:\/|$)/.test(pathname)
    || /^\/tools\/speech-progress-tracker\/(?:dashboard|person|invite|share)(?:\/|$)/.test(pathname)) {
    return "noindex, nofollow";
  }
  if (/^\/(?:login|signup|forgot|reset)$/.test(pathname)) return "noindex, follow";
  if (pathname === "/veterans/directory/submit" || pathname === "/embed/dental-access-petition" || pathname === "/404" || /^\/brand\/verify(?:\/|$)/.test(pathname)) {
    return "noindex, follow";
  }
  return null;
}
