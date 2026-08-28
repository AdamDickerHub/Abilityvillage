import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COMMUNITY_HUBS } from "../client/src/data/communityHubs";
import { COMMUNITY_HUB_COUNT, COMMUNITY_HUB_REGISTRY } from "../shared/communityHubs";

const homePage = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
const factSheet = readFileSync(new URL("../client/src/pages/FactSheet.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("./sitemap.ts", import.meta.url), "utf8");

describe("COMMUNITY_HUBS", () => {
  it("contains every public hub once in the required Community menu priority order", () => {
    expect(COMMUNITY_HUBS.map((hub) => hub.id)).toEqual([
      "parents", "caregivers", "funding", "education", "self-advocates", "housing", "foster-care", "dentistry", "advocates",
      "veterans", "technology", "medical-tourism", "mens-health", "womens-health", "volunteers", "history",
    ]);
    expect(new Set(COMMUNITY_HUBS.map((hub) => hub.href)).size).toBe(COMMUNITY_HUBS.length);
  });

  it("uses the same sixteen-hub registry for presentation, fact-sheet metadata, and sitemap coverage", () => {
    expect(COMMUNITY_HUB_COUNT).toBe(16);
    expect(COMMUNITY_HUB_REGISTRY.map((hub) => hub.href)).toEqual(COMMUNITY_HUBS.map((hub) => hub.href));
    expect(factSheet).toContain('COMMUNITY_HUB_COUNT');
    expect(factSheet).not.toContain('11 community hubs');
    expect(sitemap).toContain('COMMUNITY_HUB_REGISTRY');
  });

  it("provides a direct route, description, and support links for every homepage hub choice", () => {
    for (const hub of COMMUNITY_HUBS) {
      expect(hub.href).toMatch(/^\//);
      expect(hub.shortDescription.length).toBeGreaterThan(12);
      expect(hub.shortDescription.length).toBeLessThan(56);
      expect(hub.description.length).toBeGreaterThan(24);
      expect(hub.links.length).toBeGreaterThan(1);
    }
  });

  it("renders each homepage hub choice as a direct link instead of requiring a second open action", () => {
    expect(homePage).toContain('href={hub.href}');
    expect(homePage).toContain('aria-label={`Open ${hub.label} hub`}');
    expect(homePage).not.toContain("setSelectedHubId");
    expect(homePage).not.toContain("recentlyAdded.hubs.map");
    expect(homePage).not.toContain("COMMUNITY SPOTLIGHT");
  });

  it("keeps returning-visitor recall local and visibly signals clickable hub cards", () => {
    expect(homePage).toContain("abilityvillage.recentHubIds.v1");
    expect(homePage).toContain("Saved only on this device");
    expect(homePage).toContain("motion-safe:hover:-translate-y-0.5");
    expect(homePage).toContain("motion-reduce:transform-none");
  });
});
