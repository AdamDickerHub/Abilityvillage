import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { ADDITIONAL_HUBS } from "../shared/additionalHubIndex";

const root = resolve(import.meta.dirname, "..");
const source = (path: string) => readFileSync(resolve(root, path), "utf8");
const header = source("client/src/components/Header.tsx");
const mainNavigation = source("client/src/components/MainNavigation.tsx");
const footer = source("client/src/components/Footer.tsx");
const resources = source("client/src/pages/Resources.tsx");
const findHelp = source("client/src/pages/FindHelp.tsx");
const magazine = source("client/src/pages/AbilityVillageMagazine.tsx");
const getInvolved = source("client/src/pages/GetInvolved.tsx");
const pageLayout = source("client/src/components/PageLayout.tsx");

describe("sitewide information architecture", () => {
  it("keeps evidence-based inventory and review deliverables in the project", () => {
    [
      "content-inventory.md",
      "published-content-catalog-summary.md",
      "content-to-hub-mapping.md",
      "revised-sitemap.md",
      "merge-redirect-register.md",
      "editorial-gap-register.md",
    ].forEach((file) => expect(existsSync(resolve(root, "audits/sitewide-information-architecture", file))).toBe(true));
    expect(source("audits/sitewide-information-architecture/content-inventory.md")).toContain("source-led implementation inventory");
    expect(source("audits/sitewide-information-architecture/merge-redirect-register.md")).toContain("No redirect should be added");
  });

  it("uses one canonical hub taxonomy in global discovery without changing any hub roots", () => {
    // The site now has 32 hubs; the main menu moved from Header.tsx into MainNavigation.tsx.
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    expect(header).toContain('import MainNavigation from "./MainNavigation";');
    expect(mainNavigation).toContain("getPrioritizedHubGroups");
    expect(mainNavigation).toContain("Explore Our Hubs");
    expect(mainNavigation).toContain('href: "/resources"');
    expect(footer).toContain("Explore all hubs");
    expect(footer).toContain("Resources & Tools");
    // Single-page additional hubs intentionally link their topics to in-page sections; the
    // multi-page hubs must keep sending topic actions to real destinations.
    const singlePageHubIds = new Set(ADDITIONAL_HUBS.map((hub) => hub.id));
    for (const hub of HUB_ARCHITECTURE) {
      expect(hub.topics).toHaveLength(3);
      if (singlePageHubIds.has(hub.id)) continue;
      hub.topics.forEach((topic) => expect(topic.actionHref).not.toContain("#topic-"));
    }
  });

  it("keeps primary hub choices independent and moves optional personal tools below them", () => {
    expect(pageLayout).toContain("HubSupplementalContent");
    expect(pageLayout).toContain("hubRecord && <HubSupplementalContent");
    expect(pageLayout).not.toContain("<HubHeroTableOfContents");
    expect(source("client/src/components/HubTaskPathways.tsx")).toContain("What would help you today?");
    expect(source("client/src/components/HubProgressChecklist.tsx")).not.toContain("Step 1");
    const heroChoices = source("client/src/components/HubHeroTableOfContents.tsx");
    expect(heroChoices).toContain("Explore this hub");
    expect(heroChoices).toContain("Choose the path that feels useful today.");
    expect(heroChoices).not.toContain("padStart(2");
  });

  it("organizes the public library, local-support search, magazine, and participation around current routes", () => {
    expect(resources).toContain("Resources & Tools");
    expect(resources).toContain('aria-live="polite"');
    expect(resources).toContain("No resources match that search.");
    expect(resources).toContain('href="/blog"');
    expect(resources).toContain('href="/podcasts"');
    expect(findHelp).toContain("Find support that fits your location and question.");
    expect(findHelp).not.toContain("39,000+");
    expect(findHelp).toContain("A directory listing is a starting point");
    expect(magazine).toContain("Stories that lead to practical next steps.");
    expect(magazine).not.toContain("Planned for November 2026");
    expect(getInvolved).toContain("Contribute knowledge");
    expect(getInvolved).toContain("Partner with us");
    expect(getInvolved).toContain("Support access");
  });
});
