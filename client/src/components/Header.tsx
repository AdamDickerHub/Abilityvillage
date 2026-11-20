import { useEffect } from "react";
import { useLocation } from "wouter";
import { getHubWebsite } from "@shared/hubWebsite";
import {
  getHubWebsiteContentForPath,
  hubWebsiteContent,
} from "@shared/hubWebsiteContent";
import HubWebsiteHeader, { type HubWebsiteKey } from "./HubWebsiteHeader";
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
      <HubWebsiteHeader websiteKey={websiteKey!} stacked />
    </div>
  ) : (
    <MainNavigation />
  );
}
