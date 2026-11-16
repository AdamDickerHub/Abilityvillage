import {
  HUB_ARCHITECTURE_BY_ROOT,
  HUB_GROUPS,
  type HubGroupId,
} from "./hubArchitecture";
import {
  PUBLIC_HUB_WEBSITE_KEYS,
  hubWebsiteContent,
  type HubWebsiteContentKey,
} from "./hubWebsiteContent";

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
