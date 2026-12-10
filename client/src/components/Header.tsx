import { Suspense, useEffect } from "react";
import { lazyWithPreload } from "@/lib/lazyWithPreload";
import { useLocation } from "wouter";
import { getHubWebsite } from "@shared/hubWebsite";
import {
  getHubWebsiteSummaryForPath as getHubWebsiteContentForPath,
  HUB_WEBSITE_INDEX as hubWebsiteContent,
} from "@shared/hubWebsiteIndex";
import type { HubWebsiteKey } from "./HubWebsiteHeader";
// Hub-website header (with its hub content) loads only on hub pages.
export const HubWebsiteHeader = lazyWithPreload(() => import("./HubWebsiteHeader"));
import MainNavigation from "./MainNavigation";

export default function Header({
  hubWebsiteKey,
}: { hubWebsiteKey?: HubWebsiteKey } = {}) {
  const [location] = useLocation();
  const websiteKey =
    hubWebsiteKey ??
    (typeof window === "undefined"
      ? undefined
      : getHubWebsite(window.location.hostname)?.key) ??
    getHubWebsiteContentForPath(location)?.key;
  const stacked = !!(websiteKey && hubWebsiteContent[websiteKey]);
  useEffect(() => {
    if (stacked) document.documentElement.dataset.hubMenus = "stacked";
    else delete document.documentElement.dataset.hubMenus;
    return () => {
      delete document.documentElement.dataset.hubMenus;
    };
  }, [stacked]);
  return stacked ? (
    <div data-testid="hub-navigation-stack">
      <MainNavigation hubMode />
      <Suspense fallback={null}><HubWebsiteHeader websiteKey={websiteKey!} stacked /></Suspense>
    </div>
  ) : (
    <MainNavigation />
  );
}
