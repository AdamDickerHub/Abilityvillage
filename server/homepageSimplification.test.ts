import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = (path: string) => readFileSync(resolve(root, path), "utf8");
const home = source("client/src/pages/Home.tsx");
const header = source("client/src/components/MainNavigation.tsx");
const footer = source("client/src/components/Footer.tsx");
const supportHubs = source("client/src/pages/SupportHubs.tsx");
const contentMap = source("homepage-simplification-map.md");

describe("homepage simplification", () => {
  it("does not reintroduce the former long homepage modules", () => {
    ["ProfessionalsNearMeWidget", "WorldMap", "FeaturedEpisodesSection", "HomepageHubFinder", "StartWithSituation compact"].forEach((legacyModule) => {
      expect(home).not.toContain(legacyModule);
    });
  });

  it("keeps account access inside menus and makes subscriptions compact", () => {
    expect(header).not.toContain("UserAvatarMenu");
    expect(header).toContain("Join Ability Village");
    expect(header).toContain("Sign in to saved resources");
    expect(header).toContain('aria-label="Main menu"');
    expect(footer).toContain('<NewsletterSignup variant="sidebar" />');
    expect(footer).not.toContain('<NewsletterSignup variant="inline" />');
  });

  it("announces the selected hub-life-area filter state", () => {
    expect(supportHubs).toContain('aria-pressed={activeGroup === "all"}');
    expect(supportHubs).toContain("aria-pressed={activeGroup === group.id}");
  });

  it("documents where removed homepage promotions remain available", () => {
    expect(contentMap).toContain("/start-with-your-situation");
    expect(contentMap).toContain("/find-help");
    expect(contentMap).toContain("/hubs");
    expect(contentMap).toContain("/podcasts");
    expect(contentMap).toContain("No public route, guide, account, directory, hub, or tool was removed");
  });
});
