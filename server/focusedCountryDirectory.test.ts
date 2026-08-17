import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("focused country directory view", () => {
  const source = readFileSync(resolve(process.cwd(), "client/src/pages/Directory.tsx"), "utf8");
  const categories = readFileSync(resolve(process.cwd(), "client/src/data/listings.ts"), "utf8");

  it("replaces global navigation with country context and explicit broadening controls", () => {
    expect(source).toContain("Viewing {geoCountry}");
    expect(source).toContain("View all {regionLabel}");
    expect(source).toContain("All countries");
  });

  it("scopes search language and displayed totals to the active country", () => {
    expect(source).toContain("Search ${geoCountry} Professionals & Organizations");
    expect(source).toContain("Search within ${geoCountry} by name, condition, service, or city...");
    expect(source).toContain("${dbTotal.toLocaleString()} listings in ${geoCountry}");
  });

  it("keeps an explicit support-group category available alongside country-focused results", () => {
    expect(categories).toContain("'Support Group'");
    expect(source).toContain("category: activeCategory !== \"all\" ? activeCategory : undefined");
  });
});
