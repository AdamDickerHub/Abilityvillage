import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("hub discovery organization", () => {
  it("starts local discovery with country and keeps location refinement progressive", () => {
    const discovery = source("../client/src/components/HubLocalDiscovery.tsx");
    expect(discovery).toContain("Begin with a country");
    expect(discovery).toContain("Narrow your local search");
    expect(discovery).toContain("<details");
    expect(discovery).toContain("Browse local support");
  });

  it("groups related guides into expandable semantic sections without removing link cards", () => {
    const guides = source("../client/src/components/RelatedGuides.tsx");
    expect(guides).toContain("CATEGORY_LABELS");
    expect(guides).toContain("Object.entries(groupedGuides)");
    expect(guides).toContain("<details");
    expect(guides).toContain("group.map((guide)");
  });
});
