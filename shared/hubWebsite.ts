import { hubWebsiteContent, type HubWebsiteContentKey } from "./hubWebsiteContent";

export type HubWebsite = {
  key: HubWebsiteContentKey;
  rootPath: "/veterans" | "/caregivers";
  title: string;
  siteName: string;
  domain: string;
};

const hubWebsites: readonly HubWebsite[] = [
  {
    key: "veterans",
    rootPath: "/veterans",
    title: "Veterans Resource Hub — Ability Village",
    siteName: "Veterans Resource Hub",
    domain: "veterans.abilityvillage.com",
  },
  {
    key: "caregivers",
    rootPath: "/caregivers",
    title: "Caregivers Resource Hub — Ability Village",
    siteName: "Caregivers Resource Hub",
    domain: "caregivers.abilityvillage.com",
  },
];

/** Classify only the two owned hostnames; this never navigates or derives a URL. */
export function getHubWebsite(hostname: string): HubWebsite | null {
  const host = hostname.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  return hubWebsites.find(website => website.domain === host) ?? null;
}

/** Use each hub's approved destination; unpublished content falls back to shared crisis support. */
export function getHubWebsiteCrisisHref(key: HubWebsite["key"]): string {
  return hubWebsiteContent[key]?.crisisHref ?? "/crisis-support";
}
