import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("hub resource shelves", () => {
  it("defines a covered resource shelf for all 15 canonical hubs", () => {
    const registry = read("shared/communityHubs.ts");
    const shelves = read("shared/hubResources.ts");
    const hubs = [...registry.matchAll(/href: "(\/[^"]+)"/g)].map((match) => match[1]);
    expect(hubs).toHaveLength(15);
    for (const hub of hubs) expect(shelves).toContain(`"${hub}":`);
    expect((shelves.match(/\/manus-storage\/[a-z-]+-book-cover_[a-z0-9]+\.jpg/g) ?? []).length).toBeGreaterThanOrEqual(15);
  });

  it("renders visible cover art and Buy Now links in the reusable shelf", () => {
    const shelf = read("client/src/components/HubResourcesShelf.tsx");
    expect(shelf).toContain("Cover of ${resource.title}");
    expect(shelf).toContain('resource.kind === "book" && resource.coverUrl');
    expect(shelf).toContain('object-contain');
    expect(shelf).toContain("Buy Now");
    expect(shelf).toContain("specialnee06a-20");
  });

  it("places the shared shelf after a standard hub hero and suppresses legacy inline collections", () => {
    const layout = read("client/src/components/PageLayout.tsx");
    const legacy = read("client/src/components/HubProductCollection.tsx");
    expect(layout.indexOf("</section>\n        {effectiveSecondaryNavigation")).toBeLessThan(layout.indexOf("<HubResourcesShelf"));
    expect(legacy).toContain("return null");
    expect(legacy).toContain("centrally after each hub hero");
  });

  it("places dedicated shelves after the custom Housing, Funding, and Education heroes", () => {
    for (const [file, hubKey] of [["HousingHub.tsx", "/housing"], ["FundingHub.tsx", "/funding"], ["EducationHub.tsx", "/education"]] as const) {
      const source = read(`client/src/pages/${file}`);
      expect(source).toContain(`<HubResourcesShelf hubKey="${hubKey}"`);
      expect(source.indexOf("HubSecondaryNavigation")).toBeLessThan(source.indexOf(`<HubResourcesShelf hubKey="${hubKey}"`));
    }
  });
});
