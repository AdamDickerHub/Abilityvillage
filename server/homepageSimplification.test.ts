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
  it("uses one clear hero and three primary next-step routes", () => {
    expect(home).toContain("One community. Many needs. A clearer path forward.");
    expect(home).toContain("Practical resources for every stage of life.");
    expect(home).toContain('href: "/start-with-your-situation"');
    expect(home).toContain('href: "/find-help"');
    expect(home).toContain('href: "/hubs"');
    expect(home).toContain("Three ways to begin");
  });

  it("keeps hub discovery, practical tools, current guidance, and contribution routes explicit", () => {
    expect(home).toContain("FEATURED_HUB_IDS");
    expect(home).toContain("View all {HUB_ARCHITECTURE.length} hubs");
    [
      "/tools/funding-pathway-finder",
      "/tools/housing-comparison-planner",
      "/tools/education-planning-template",
      "/tools/assistive-technology-needs-guide",
      "/blog",
      "/volunteers#volunteer-application",
      "/sponsors",
      "/contact?type=media",
    ].forEach((href) => expect(home).toContain(href));
    expect(home).toContain("trpc.blog.getPosts.useQuery");
    expect(home).toContain('sort: "newest"');
  });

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
