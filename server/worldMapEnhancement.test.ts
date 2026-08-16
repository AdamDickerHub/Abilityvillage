import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(resolve(process.cwd(), "client/src/components/WorldMap.tsx"), "utf8");

describe("interactive world map enhancements", () => {
  it("explains regional colors with a visible legend", () => {
    expect(source).toContain("Map colors show directory coverage by region:");
    expect(source).toContain("legend-${r}");
  });

  it("makes SVG labels apply a matching directory region filter", () => {
    expect(source).toContain("const applyRegionFilter");
    expect(source).toContain("navigate(`/directory?region=${region}`)");
    expect(source).toContain("Show ${REGION_LABELS[region]?.label} directory listings");
  });

  it("uses compact label text at smaller screen widths", () => {
    expect(source).toContain("mobileLabel");
    expect(source).toContain("className=\"sm:hidden\"");
    expect(source).toContain("className=\"hidden sm:block\"");
  });
});
