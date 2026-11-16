import { hubWebsiteContent, type HubWebsiteContentKey } from "./hubWebsiteContent";

export type HubWebsite = {
  key: HubWebsiteContentKey;
  rootPath: string;
  title: string;
  siteName: string;
  domain: string;
};

/** User-approved aliases only. DNS and hosting registration are separate steps. */
export const HUB_SUBDOMAIN_PREFIXES = {
  parents: "parents",
  caregivers: "caregivers",
  "self-advocates": "neurodiversity",
  "foster-care": "fostering",
  veterans: "veterans",
  education: "education",
  funding: "benefits",
  advocates: "advocacy",
  dentistry: "dental",
  "womens-health": "womenshealth",
  "mens-health": "menshealth",
  "medical-tourism": "travel",
  housing: "housing",
  technology: "assistivetech",
  volunteers: "volunteer",
  history: "stories",
  "new-roots": "newcomers",
} as const satisfies Partial<Record<HubWebsiteContentKey, string>>;

const hubWebsites: readonly HubWebsite[] = Object.entries(HUB_SUBDOMAIN_PREFIXES).map(
  ([key, prefix]) => {
    const content = hubWebsiteContent[key];
    return {
      key: content.key,
      rootPath: content.rootPath,
      title: content.seoTitle,
      siteName: content.name,
      domain: `${prefix}.abilityvillage.com`,
    };
  }
);

/** Match exact approved hostnames only; never derive arbitrary URLs or navigate. */
export function getHubWebsite(hostname: string): HubWebsite | null {
  const host = hostname.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  return hubWebsites.find(website => website.domain === host) ?? null;
}

/** Use each hub's approved destination; unpublished content falls back to shared crisis support. */
export function getHubWebsiteCrisisHref(key: HubWebsite["key"]): string {
  return hubWebsiteContent[key]?.crisisHref ?? "/crisis-support";
}
