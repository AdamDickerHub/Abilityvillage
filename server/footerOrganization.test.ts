import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { FOOTER_HUBS, FOOTER_TOPIC_GROUPS } from "../shared/footerHubs";
import { getPrioritizedHubGroups, LEADING_HUB_KEY } from "../shared/hubNavigation";
import { getGroupedPublishedHubs } from "../shared/hubArchitecture";

const source = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

describe("Organized footer and requested hub priority", () => {
  it("preserves every published hub exactly once in six clear footer topics", () => {
    const hubs = FOOTER_TOPIC_GROUPS.flatMap(group => group.hubs);
    expect(hubs).toHaveLength(32);
    expect(new Set(hubs.map(hub => hub.key)).size).toBe(32);
    expect(hubs.map(hub => hub.key).sort()).toEqual(FOOTER_HUBS.map(hub => hub.key).sort());
    expect(FOOTER_TOPIC_GROUPS.map(group => group.title)).toEqual([
      "Learning & Neurodiversity", "Families & Care", "Health & Wellbeing",
      "Rights & Independence", "Community & Belonging", "Technology & Travel",
    ]);
    expect(FOOTER_TOPIC_GROUPS[0].hubs[0].key).toBe("self-advocates");
    for (const group of FOOTER_TOPIC_GROUPS) expect(group.hubs.length).toBeGreaterThan(0);
  });
  it("keeps footer taxonomy separate from canonical metadata and main architecture", () => {
    for (const hub of FOOTER_TOPIC_GROUPS.flatMap(group => group.hubs)) {
      expect(hub.href).toBe(`https://abilityvillage.com${hub.rootPath}`);
      expect(FOOTER_HUBS).toContain(hub);
    }
    const footer = source("client/src/components/FooterHubDirectory.tsx");
    expect(footer).toContain("getHubWebsiteHomeHref(websiteKey)");
    expect(footer).toContain("aria-labelledby=");
    expect(footer).not.toContain("<details");
    expect(footer).not.toMatch(/truncate|line-clamp|text-xs/);
  });
  it("leads with the existing exact Neurodiversity alias hub without removing any other hub", () => {
    const groups = getPrioritizedHubGroups();
    expect(LEADING_HUB_KEY).toBe("self-advocates");
    expect(groups[0].hubs[0].id).toBe(LEADING_HUB_KEY);
    const actual = groups.flatMap(group => group.hubs);
    const original = getGroupedPublishedHubs().flatMap(group => group.hubs);
    expect(actual).toHaveLength(32);
    expect(actual.map(hub => hub.id).sort()).toEqual(original.map(hub => hub.id).sort());
    // Navigation entries come from the small generated nav index, so compare their shared fields.
    for (const hub of actual)
      expect(original).toContainEqual(expect.objectContaining({ id: hub.id, rootPath: hub.rootPath, title: hub.title, groupId: hub.groupId }));
  });
  it("lists New Roots normally and reserves only Neurodiversity for the leading entry", () => {
    const header = source("client/src/components/MainNavigation.tsx");
    expect(header).toContain('data-testid="header-neurodiversity-feature"');
    expect(header).toContain('data-testid="mobile-neurodiversity-feature"');
    expect(header).toContain("hub.id !== LEADING_HUB_KEY");
    expect(header).not.toMatch(/new-roots-feature|Explore New Roots|hub.id !== "new-roots"/);
    expect(header).toContain('<Accessibility aria-hidden="true" className="h-6 w-6" />');
    const directory = source("client/src/pages/SupportHubs.tsx");
    expect(directory).toContain("getPrioritizedHubGroups()");
    expect(directory).toContain('data-testid="hub-directory-neurodiversity-entry"');
    expect(directory).not.toContain('href="/new-roots"');
    expect(getPrioritizedHubGroups().flatMap(group => group.hubs).filter(hub => hub.id === "new-roots")).toHaveLength(1);
  });
});
