import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("world map country-first routing", () => {
  const source = readFileSync(resolve(process.cwd(), "client/src/components/WorldMap.tsx"), "utf8");

  it("opens an individual country without carrying a broader region filter", () => {
    expect(source).toContain("navigate(`/directory?country=${encodeURIComponent(country)}`)");
    expect(source).toContain("onClick={() => handleCountryClick(iso3, region)}");
    expect(source).not.toContain("onClick={() => handleClick(region)}");
  });

  it("keeps continent navigation explicit through the separate region controls", () => {
    expect(source).toContain("navigate(`/directory?region=${r}`)");
  });
});
