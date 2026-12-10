import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { COMMUNITY_HUB_COUNT, COMMUNITY_HUB_REGISTRY } from "../shared/communityHubs";

const root = resolve(import.meta.dirname, "..");

const EXPECTED_HUBS = [
  ["parents", "Parents Resource Hub", "/parents"],
  ["caregivers", "Caregivers Resource Hub", "/caregivers"],
  ["funding", "Funding & Grants Resource Hub", "/funding"],
  ["education", "Education Resource Hub", "/education"],
  ["self-advocates", "Self-Advocates Resource Hub", "/self-advocates"],
  ["housing", "Housing Resource Hub", "/housing"],
  ["foster-care", "Foster Care Resource Hub", "/foster-care"],
  ["dentistry", "Dentistry Resource Hub", "/dentistry"],
  ["advocates", "Advocates & Legal Resource Hub", "/advocates"],
  ["veterans", "Veterans Resource Hub", "/veterans"],
  ["technology", "Assistive Technology Resource Hub", "/technology"],
  ["medical-tourism", "Medical Tourism Resource Hub", "/medical-tourism"],
  ["mens-health", "Men’s Health Resource Hub", "/mens-health"],
  ["womens-health", "Women’s Health Resource Hub", "/womens-health"],
  ["volunteers", "Volunteers Resource Hub", "/volunteers"],
  ["history", "History Resource Hub", "/history"],
] as const;

describe("community Resource Hub naming", () => {
  it("keeps all sixteen canonical labels in the Resource Hub format without changing their routes", () => {
    expect(COMMUNITY_HUB_COUNT).toBe(16);
    expect(COMMUNITY_HUB_REGISTRY).toHaveLength(16);
    expect(COMMUNITY_HUB_REGISTRY.map(({ id, label, href }) => [id, label, href])).toEqual(EXPECTED_HUBS);
    expect(COMMUNITY_HUB_REGISTRY.every(({ label }) => label.endsWith("Resource Hub"))).toBe(true);
  });

  it("exposes representative labels through shared navigation and landing-page metadata", () => {
    const navigation = readFileSync(resolve(root, "client/src/components/MainNavigation.tsx"), "utf8");
    const footerDirectory = readFileSync(resolve(root, "client/src/components/FooterHubDirectory.tsx"), "utf8");
    const footerHubs = readFileSync(resolve(root, "shared/footerHubs.ts"), "utf8");
    const parents = readFileSync(resolve(root, "client/src/pages/Parents.tsx"), "utf8");
    const fosterCare = readFileSync(resolve(root, "client/src/pages/FosterCare.tsx"), "utf8");
    const veterans = readFileSync(resolve(root, "client/src/pages/Veterans.tsx"), "utf8");
    const healthHubs = readFileSync(resolve(root, "client/src/pages/HealthHubs.tsx"), "utf8");

    // Header and footer now render every published hub from the shared generated indexes.
    expect(navigation).toContain("getPrioritizedHubGroups()");
    expect(navigation).toContain("groupedMenuHubs.map");
    expect(footerDirectory).toContain("FOOTER_TOPIC_GROUPS.map");
    for (const key of ["parents", "foster-care", "veterans"]) expect(footerHubs).toContain(`"${key}"`);
    expect(parents).toContain('title="Parents Resource Hub"');
    expect(fosterCare).toContain('title="Foster Care Resource Hub"');
    expect(veterans).toContain('title="Veterans Resource Hub"');
    expect(healthHubs).toContain('title: "Women’s Health Resource Hub"');
    expect(healthHubs).toContain('title: "Men’s Health Resource Hub"');
  });
});
