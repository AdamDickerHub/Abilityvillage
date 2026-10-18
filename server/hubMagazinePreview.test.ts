import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { HUB_MAGAZINE_VISUALS, MAGAZINE_COLLECTIONS } from "../client/src/data/hubMagazineVisuals";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

const magazine = read("client/src/pages/AbilityVillageMagazine.tsx");
const supportHubs = read("client/src/pages/SupportHubs.tsx");
const header = read("client/src/components/Header.tsx");
const footer = read("client/src/components/Footer.tsx");
const app = read("client/src/App.tsx");

describe("Ability Village Magazine preview and hub-first directory", () => {
  it("preserves every canonical hub and provides a presentation treatment for each", () => {
    expect(Object.keys(HUB_MAGAZINE_VISUALS).sort()).toEqual(HUB_ARCHITECTURE.map((hub) => hub.id).sort());
    expect(HUB_ARCHITECTURE).toHaveLength(16);
    for (const hub of HUB_ARCHITECTURE) {
      expect(HUB_MAGAZINE_VISUALS[hub.id]?.magazineLabel).toBeTruthy();
      expect(magazine).toContain('href={hub.rootPath}');
    }
  });

  it("keeps supplied supporter artwork visibly reviewable and uses it only for existing hubs or proposed editorial collections", () => {
    const supporters = Object.values(HUB_MAGAZINE_VISUALS).filter((visual) => visual.supporterArtwork);
    expect(supporters).toHaveLength(6);
    expect(supporters.every((visual) => visual.status === "supplied-review-required")).toBe(true);
    expect(magazine).toContain("Submitted supporter artwork — review required");
    expect(magazine).toContain("not an official program mark, certification, provider qualification, or endorsement");
    expect(MAGAZINE_COLLECTIONS.map((collection) => collection.id)).toEqual(["emotional-regulation", "nutrition-health"]);
    expect(MAGAZINE_COLLECTIONS.every((collection) => collection.hubIds.length > 0)).toBe(true);
  });

  it("creates a non-commercial November 2026 preview with no invented checkout terms or contributors", () => {
    expect(magazine).toContain("Planned for November 2026");
    expect(magazine).toContain("does not offer checkout, pricing, subscriptions, named contributors");
    expect(magazine).toContain("Receive launch updates—not a sales promise.");
    expect(magazine).not.toMatch(/\$\d|add to cart|buy now|pre-order/i);
  });

  it("registers magazine discovery and replaces the primary navigation labels with the requested hub-first structure", () => {
    expect(app).toContain('<Route path="/magazine" component={AbilityVillageMagazine} />');
    expect(header).toContain('label: "Explore Our Hubs"');
    expect(header).toContain('label: "Magazine"');
    expect(header).toContain('label: "Get Involved"');
    expect(header).toContain('href="/directory"');
    expect(footer).toContain('["Ability Village Magazine Preview", "/magazine"]');
  });

  it("makes the Support Hubs directory searchable, filterable, and clear about the review boundary", () => {
    expect(supportHubs).toContain('placeholder="Search a hub, task, or topic"');
    expect(supportHubs).toContain('aria-label="Search Support Hubs"');
    expect(supportHubs).toContain('Filter by life area');
    expect(supportHubs).toContain('Reset directory filters');
    expect(supportHubs).toContain('Magazine-facing presentation labels and submitted supporter artwork do not create new programs');
  });
});
