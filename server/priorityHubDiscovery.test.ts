import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("priority hub local discovery", () => {
  it("uses only supported directory URL parameters for country, region, and locality", () => {
    const source = read("client/src/components/HubLocalDiscovery.tsx");
    expect(source).toContain('params.set("region", "usa")');
    expect(source).toContain('params.set("region", "canada")');
    expect(source).toContain('params.set("region", "uk")');
    expect(source).toContain('params.set(country === "Canada" ? "province" : "state"');
    expect(source).toContain('params.set("city", city.trim())');
    expect(source).toContain('params.set("category", directoryCategory)');
  });

  it("adds geographic discovery to each approved priority hub", () => {
    for (const page of ["FundingHub.tsx", "EducationHub.tsx", "HousingHub.tsx", "Veterans.tsx", "Dentistry.tsx"]) {
      expect(read(`client/src/pages/${page}`)).toContain("HubLocalDiscovery");
    }
  });

  it("renders a shared secondary navigation for top-level community pages and moves AI clear of the widget corner", () => {
    const layout = read("client/src/components/PageLayout.tsx");
    const floatingAi = read("client/src/components/FloatingAskAI.tsx");
    expect(layout).toContain("HubSecondaryNavigation");
    expect(layout).toContain("effectiveSecondaryNavigation");
    expect(floatingAi).toContain("right-24");
    expect(floatingAi).toContain("sm:right-28");
  });
});
