import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const component = readFileSync(resolve(process.cwd(), "client/src/components/Breadcrumb.tsx"), "utf8");
const conditionDetail = readFileSync(resolve(process.cwd(), "client/src/pages/ConditionDetail.tsx"), "utf8");
const conditions = readFileSync(resolve(process.cwd(), "client/src/pages/Conditions.tsx"), "utf8");
const directory = readFileSync(resolve(process.cwd(), "client/src/pages/Directory.tsx"), "utf8");
const professionals = readFileSync(resolve(process.cwd(), "client/src/pages/Professionals.tsx"), "utf8");

describe("dynamic condition and directory breadcrumbs", () => {
  it("keeps the shared breadcrumb control accessible and marks the current page", () => {
    expect(component).toContain('aria-label="Breadcrumb"');
    expect(component).toContain('aria-current={isLast ? "page" : undefined}');
    expect(component).toContain('variant?: "light" | "dark"');
  });

  it("adds category-aware visual and schema breadcrumbs to condition pages", () => {
    expect(conditionDetail).toContain('import Breadcrumb from "@/components/Breadcrumb"');
    expect(conditionDetail).toContain('name: categoryLabel, href: `/conditions#${condition.category}`');
    // The schema BreadcrumbList is now built by the shared SEO component from its breadcrumbs prop.
    expect(conditionDetail).toContain('breadcrumbs={[{ name: "Conditions A–Z", url: "/conditions" }, { name: condition.name, url: `/conditions/${condition.slug}` }]}');
    expect(readFileSync(resolve(process.cwd(), "client/src/components/SEO.tsx"), "utf8")).toContain('"@type": "BreadcrumbList"');
    expect(conditionDetail).toContain('overflow-hidden pt-[88px]');
    expect(conditions).toContain('import Breadcrumb from "@/components/Breadcrumb"');
    expect(conditions).toContain('items={[{ name: "Conditions A–Z" }]}');
  });

  it("derives directory breadcrumbs from listing type, condition, and geography", () => {
    expect(directory).toContain("const directoryBreadcrumb = [");
    expect(directory).toContain('const listingTypeLabel = activeListingType === "Professional"');
    expect(directory).toContain('...(conditionFilter ? [{ name: conditionFilter');
    expect(directory).toContain('...(geoCountry ? [{ name: geoCountry');
    expect(directory).toContain('...(geoState ? [{ name: geoState');
    expect(directory).toContain('breadcrumbs={[');
  });

  it("keeps professional breadcrumbs aligned with state, specialty, and sharable filter URLs", () => {
    expect(professionals).toContain('const professionalsHref = useMemo(() => {');
    expect(professionals).toContain('const professionalBreadcrumbItems = [');
    expect(professionals).toContain('window.history.replaceState(window.history.state, "", professionalsHref)');
    expect(professionals).toContain('<Breadcrumb variant="light" className="mb-5" items={professionalBreadcrumbItems} />');
  });
});
