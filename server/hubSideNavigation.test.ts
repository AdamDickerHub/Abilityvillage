import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("unified hub-side navigation", () => {
  it("provides an accessible desktop side menu with hub, resources, and section links", () => {
    const source = read("client/src/components/HubContentWithSideNavigation.tsx");
    expect(source).toContain("aria-label={`${hubName} sections`}");
    expect(source).toContain('label: "Resources", href: "#hub-resources"');
    expect(source).toContain("IntersectionObserver");
    expect(source).toContain("lg:grid-cols-[15.5rem_minmax(0,1fr)]");
    expect(source).toContain("Explore this hub");
  });

  it("uses the shared side-navigation wrapper for every standard top-level community hub", () => {
    const layout = read("client/src/components/PageLayout.tsx");
    expect(layout).toContain("<HubContentWithSideNavigation hubName={breadcrumb[0].label} hubHref={breadcrumb[0].href}");
    expect(layout).toContain("section === \"community\" && breadcrumb?.length === 1");
  });

  it("integrates custom Housing, Funding, and Education content without omitting their existing hub content", () => {
    for (const [file, hubName, hubHref] of [["HousingHub.tsx", "Housing Hub", "/housing"], ["FundingHub.tsx", "Funding & Grants", "/funding"], ["EducationHub.tsx", "Education Hub", "/education"]] as const) {
      const source = read(`client/src/pages/${file}`);
      expect(source).toContain(`<HubContentWithSideNavigation hubName="${hubName}" hubHref="${hubHref}">`);
      expect(source).toContain("</HubContentWithSideNavigation>");
    }
  });

  it("retains the compact navigation only below the desktop side-navigation breakpoint", () => {
    expect(read("client/src/components/HubSecondaryNavigation.tsx")).toContain("lg:hidden");
  });
});
