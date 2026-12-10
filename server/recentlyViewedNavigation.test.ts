import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const storage = readFileSync(resolve(process.cwd(), "client/src/lib/recentlyViewed.ts"), "utf8");
const component = readFileSync(resolve(process.cwd(), "client/src/components/RecentlyViewed.tsx"), "utf8");
const pageLayout = readFileSync(resolve(process.cwd(), "client/src/components/PageLayout.tsx"), "utf8");
const conditionDetail = readFileSync(resolve(process.cwd(), "client/src/pages/ConditionDetail.tsx"), "utf8");
const directory = readFileSync(resolve(process.cwd(), "client/src/pages/Directory.tsx"), "utf8");
const professionals = readFileSync(resolve(process.cwd(), "client/src/pages/Professionals.tsx"), "utf8");

describe("recently viewed navigation", () => {
  it("keeps recent entries device-local, bounded, and safely recoverable", () => {
    expect(storage).toContain('const STORAGE_KEY = "abilityvillage_recently_viewed_v1"');
    expect(storage).toContain("const MAX_ITEMS = 6");
    expect(storage).toContain("window.localStorage");
    expect(storage).toContain("slice(0, MAX_ITEMS)");
    expect(storage).toContain("clearRecentlyViewed");
  });

  it("provides an accessible clearable breadcrumb-adjacent shelf", () => {
    expect(component).toContain('aria-label="Recently viewed"');
    expect(component).toContain("Stored only in this browser.");
    expect(component).toContain("excludeHref");
    expect(component).toContain("onOpenProfile");
    expect(pageLayout).toContain("breadcrumbAccessory?: ReactNode");
    expect(pageLayout).toContain("{breadcrumbAccessory}");
  });

  it("tracks conditions and directory discovery while allowing recent profile reopening", () => {
    expect(conditionDetail).toContain('id: `condition:${condition.slug}`');
    expect(conditionDetail).toContain('<RecentlyViewed variant="light" excludeHref={`/conditions/${condition.slug}`}');
    expect(professionals).toContain('id: `directory:professionals:${professionalsHref}`');
    expect(directory).toContain("id: `directory:${directorySearchHref}`");
    expect(directory).toContain("id: `profile:${listing.id}`");
    expect(directory).toContain("const openRecentProfile");
    expect(directory).toContain("breadcrumbAccessory={<RecentlyViewed");
  });
});
