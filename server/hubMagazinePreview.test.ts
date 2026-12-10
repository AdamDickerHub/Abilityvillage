import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { HUB_MAGAZINE_VISUALS } from "../client/src/data/hubMagazineVisuals";
import { HUB_BADGES } from "../shared/hubBadges";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

const magazine = read("client/src/pages/AbilityVillageMagazine.tsx");
const supportHubs = read("client/src/pages/SupportHubs.tsx");
const header = read("client/src/components/MainNavigation.tsx");
const footer = read("client/src/components/Footer.tsx");
const app = read("client/src/App.tsx");
const supplementalContent = read("client/src/components/HubSupplementalContent.tsx");
const supporterBadges = read("client/src/components/HubSupporterBadges.tsx");
// Every hub, including the later Faith and Finance hubs, has its own magazine visual.
const LATER_HUBS = new Set<string>();
const MAGAZINE_HUBS = HUB_ARCHITECTURE;

describe("Ability Village Magazine preview and hub-first directory", () => {
  it("preserves every canonical hub while Magazine sends readers into live content paths", () => {
    expect(Object.keys(HUB_MAGAZINE_VISUALS).sort()).toEqual(MAGAZINE_HUBS.map((hub) => hub.id).sort());
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    expect(MAGAZINE_HUBS).toHaveLength(32);
    for (const hub of MAGAZINE_HUBS) {
      expect(HUB_MAGAZINE_VISUALS[hub.id]?.magazineLabel).toBeTruthy();
    }
    expect(magazine).toContain('href="/blog"');
    expect(magazine).toContain('href: "/podcasts"');
    expect(magazine).toContain('href: "/resources"');
    expect(magazine).not.toContain('HUB_ARCHITECTURE.map');
  });

  it("maps all thirty-one supplied badges only to their matching canonical hub pages", () => {
    const badgeEntries = Object.values(HUB_MAGAZINE_VISUALS).flatMap((visual) => visual.supporterArtworks ?? []);
    expect(badgeEntries).toHaveLength(31);
    for (const [id, badge] of Object.entries(HUB_BADGES).filter(([id]) => !LATER_HUBS.has(id))) expect(HUB_MAGAZINE_VISUALS[id].supporterArtworks).toEqual([{ src: badge.src, alt: badge.alt }]);
    expect(HUB_MAGAZINE_VISUALS["self-advocates"].supporterArtworks).toHaveLength(1);
    expect(HUB_MAGAZINE_VISUALS.veterans.supporterArtworks).toHaveLength(1);
    expect(HUB_MAGAZINE_VISUALS.education.supporterArtworks).toHaveLength(1);
    expect(HUB_MAGAZINE_VISUALS["emotional-sensory-support"].supporterArtworks).toHaveLength(1);
    expect(HUB_MAGAZINE_VISUALS["health-nutrition"].supporterArtworks).toHaveLength(1);
    expect(HUB_MAGAZINE_VISUALS.history.supporterArtworks).toBeUndefined();
    expect(HUB_MAGAZINE_VISUALS.dentistry.supporterArtworks).toHaveLength(1);
    expect(HUB_MAGAZINE_VISUALS["womens-health"].supporterArtworks).toHaveLength(1);
    expect(HUB_MAGAZINE_VISUALS["mens-health"].supporterArtworks).toHaveLength(1);
    expect(HUB_MAGAZINE_VISUALS.housing.supporterArtworks).toHaveLength(1);
    expect(supplementalContent).toContain('<HubSupporterBadges hubId={hub.id} />');
    expect(supporterBadges).toContain('data-testid={`hub-supporter-badges-${hubId}`}');
  });

  it("uses the supplied magazine cover in the Magazine hero and removes the badge gallery and review-only copy", () => {
    expect(magazine).toContain('data-testid="magazine-cover-artwork"');
    expect(magazine).toContain('src={MAGAZINE_COVER}');
    expect(magazine).toContain('from "@shared/magazinePreview"');
    expect(read("shared/magazinePreview.ts")).toContain('"/manus-storage/founding-issue-nov-dec-2026-preview_b297bd6b.webp"');
    expect(magazine).toContain("aspect-[3/4]");
    expect(magazine).toContain("object-contain");
    expect(magazine).not.toContain("magazine-concept-reference");
    expect(magazine).not.toContain("Submitted supporter artwork — review required");
    expect(magazine).not.toContain("This concept is held as campaign artwork for review.");
    expect(magazine).not.toContain("ReviewArtworkCard");
    expect(magazine).not.toContain("MAGAZINE_COLLECTIONS");
  });

  it("shows the public founding-issue roadmap while keeping collection and private workflow controls off the Magazine page", () => {
    expect(magazine).toContain("A Season of Belonging");
    expect(magazine).toContain("Santa’s Corner");
    expect(magazine).toContain("Across the Miles");
    expect(magazine).toContain("Still Here: Veteran Voices");
    expect(magazine).toContain("Heroes Among Us");
    expect(magazine).toContain("We Remember");
    expect(magazine).toContain("Hope & Help");
    expect(magazine).toContain("We are not accepting public Magazine submissions yet.");
    expect(magazine).toContain("Published with care.");
    expect(magazine).toContain('href="/crisis-support"');
    expect(magazine).not.toContain("Record internal intake");
    expect(magazine).not.toContain("/editors/magazine-intake");
    expect(magazine).not.toContain("magazineEditorialIntake");
  });

  it("registers magazine discovery and replaces the primary navigation labels with the requested hub-first structure", () => {
    expect(app).toContain('<Route path="/magazine" component={AbilityVillageMagazine} />');
    expect(header).toContain('aria-label="Explore Our Hubs"');
    expect(header).toContain('label: "Magazine"');
    expect(header).toContain('label: "Get Involved"');
    expect(header).toContain('href="/directory"');
    expect(footer).toContain('["Ability Village Magazine", "/magazine"]');
  });

  it("makes the Support Hubs directory searchable and filterable without repeating hub implementation details", () => {
    expect(supportHubs).toContain('placeholder="Search hubs by a life area or need"');
    expect(supportHubs).toContain('aria-label="Search hubs"');
    expect(supportHubs).toContain('SlidersHorizontal className="h-3.5 w-3.5" /> Show');
    expect(supportHubs).toContain('Reset directory filters');
    expect(supportHubs).toContain('data-testid={`hub-route-map-${group.id}`}');
    expect(supportHubs).toContain("One village. Many ways in.");
    expect(supportHubs).not.toContain("function HubCard");
    expect(supportHubs).not.toContain("rounded-3xl border border-slate-200 bg-white p-5");
    expect(supportHubs).not.toContain('Related Hubs');
    expect(supportHubs).not.toContain('Some requested expansion topics remain under editorial review.');
  });

  it("uses the same /hubs destination for the desktop Explore Our Hubs panel and mobile entry", () => {
    // Desktop "Hubs" opens the Explore Our Hubs panel, which links to /hubs; mobile links straight there.
    expect(header.match(/href="\/hubs"/g)?.length).toBeGreaterThanOrEqual(3);
    expect(header).toContain("Browse all {totalHubCount} hubs");
    expect(header).toContain("Browse hubs by life area");
  });
});
