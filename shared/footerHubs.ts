import type { HubGroupId } from "./hubArchitecture";
import type { HubWebsiteContentKey } from "./hubWebsiteContent";
// Small generated indexes: the footer is on every page.
import { HUB_NAV_BY_ROOT as HUB_ARCHITECTURE_BY_ROOT, HUB_NAV_GROUPS as HUB_GROUPS } from "./hubNavIndex";
import { HUB_WEBSITE_INDEX as hubWebsiteContent, PUBLIC_HUB_WEBSITE_KEYS } from "./hubWebsiteIndex";

export type FooterHub = {
  key: HubWebsiteContentKey;
  name: string;
  rootPath: string;
  href: string;
  groupId: HubGroupId;
};

/** Published names and canonical main-site routes; never derive subdomain aliases. */
export const FOOTER_HUBS: readonly FooterHub[] = PUBLIC_HUB_WEBSITE_KEYS.map(
  key => {
    const website = hubWebsiteContent[key];
    const groupId = HUB_ARCHITECTURE_BY_ROOT.get(website.rootPath)?.groupId;
    if (!groupId)
      throw new Error(`Missing footer group for published hub: ${key}`);

    return {
      key,
      name: website.name,
      rootPath: website.rootPath,
      href: `https://abilityvillage.com${website.rootPath}`,
      groupId,
    };
  }
);

export const FOOTER_HUB_GROUPS = HUB_GROUPS.map(group => ({
  ...group,
  hubs: FOOTER_HUBS.filter(hub => hub.groupId === group.id),
}));

/** Footer browsing topics only: global hub navigation and canonical routes stay unchanged. */
const FOOTER_TOPIC_DEFINITIONS = [
  { id: "learning-neurodiversity", title: "Learning & Neurodiversity", keys: ["self-advocates", "autism-neurodiversity", "education", "childrens-education", "emotional-sensory-support", "brain-health"] },
  { id: "families-care", title: "Families & Care", keys: ["parents", "caregivers", "foster-care", "kinship-care"] },
  { id: "health-wellbeing", title: "Health & Wellbeing", keys: ["dentistry", "womens-health", "mens-health", "mental-health-trauma", "health-nutrition", "fitness-movement"] },
  { id: "rights-independence", title: "Rights & Independence", keys: ["advocates", "funding", "finance", "housing", "veterans", "wandering-safety"] },
  { id: "community-belonging", title: "Community & Belonging", keys: ["new-roots", "gardening", "volunteers", "history", "santa-kindness", "faith"] },
  { id: "technology-travel", title: "Technology & Travel", keys: ["technology", "communication-accessibility", "medical-tourism", "travel-recreation"] },
] as const satisfies readonly { id: string; title: string; keys: readonly HubWebsiteContentKey[] }[];

export const FOOTER_TOPIC_GROUPS = FOOTER_TOPIC_DEFINITIONS.map(group => ({
  id: group.id,
  title: group.title,
  hubs: group.keys.map(key => {
    const hub = FOOTER_HUBS.find(item => item.key === key);
    if (!hub) throw new Error(`Missing published footer hub: ${key}`);
    return hub;
  }),
}));
