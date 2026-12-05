import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import DirectoryFinancialHelp, { financialGuidanceMatchesRegion, resolveFinancialCondition } from "../client/src/components/DirectoryFinancialHelp";

vi.mock("../client/src/components/HubLayout", () => ({ default: ({ children }: { children: React.ReactNode }) => createElement("main", null, children) }));
vi.mock("../client/src/components/GuideActions", () => ({ default: () => null }));
vi.mock("../client/src/components/RelatedGuides", () => ({ default: () => null }));
vi.mock("../client/src/components/SEO", () => ({ default: () => null }));

import FundingGrants, { GRANT_RESOURCES, GRANT_TYPES, grantFilterHref, grantMatchesRegion, groupGrantResources, normalizeGrantCondition, parseGrantFilters } from "../client/src/pages/funding/FundingGrants";

beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());
const renderPanel = (condition: string, region = "usa") => renderToStaticMarkup(createElement(Router, { ssrPath: "/directory" }, createElement(DirectoryFinancialHelp, { condition, region })));
const filter = (query: string) => groupGrantResources(parseGrantFilters(query));
const names = (entries: typeof GRANT_RESOURCES) => entries.map(entry => entry.name);

// No network, DB, source-data modifications or invented grant data are needed for this restoration.
describe("Condition financial-help restoration", () => {
  it("resolves names, slugs and declared ASD aliases to the canonical registry entry", () => {
    for (const alias of ["Autism", "ASD", "autism-spectrum-disorder", "Autism Spectrum Disorder", "Autism Spectrum Disorder (ASD)"]) {
      expect(resolveFinancialCondition(alias)?.slug).toBe("autism-spectrum-disorder");
      expect(normalizeGrantCondition(alias)).toBe("Autism Spectrum Disorder (ASD)");
    }
    expect(resolveFinancialCondition("not-a-condition")).toBeUndefined();
  });

  it("preserves all 25 static resource entries without turning them into directory rows", () => {
    expect(GRANT_RESOURCES).toHaveLength(25);
    const grouped = filter("");
    expect(grouped.specific.length + grouped.general.length).toBe(25);
    expect(grouped.general.every(entry => entry.condition === "Any Disability")).toBe(true);
  });

  it("includes selected-condition entries and a separate Any Disability group, never unrelated diagnoses", () => {
    for (const alias of ["Autism", "ASD", "autism-spectrum-disorder", "Autism Spectrum Disorder (ASD)"]) {
      const grouped = filter(`condition=${encodeURIComponent(alias)}&region=usa`);
      expect(grouped.specific).toHaveLength(3);
      expect(grouped.specific.every(entry => entry.condition === "Autism")).toBe(true);
      expect(grouped.general).toHaveLength(3);
    }
  });

  it("does not invent condition-specific grants for a condition absent from the small catalogue", () => {
    const grouped = filter("condition=Epilepsy&region=usa");
    expect(grouped.specific).toEqual([]);
    expect(grouped.general).toHaveLength(3);
  });

  it("shows Any Disability selection only in the general group", () => {
    const grouped = filter("condition=Any+Disability");
    expect(grouped.specific).toEqual([]);
    expect(grouped.general.length).toBeGreaterThan(3);
  });

  it("applies query AND type AND condition AND region to both groups", () => {
    expect(names(filter("condition=ASD&type=Treatment&q=ACT+Today&region=usa").specific)).toEqual(["ACT Today! (Autism Care and Treatment Today)"]);
    const scholarship = filter("condition=ASD&type=Scholarship&region=usa");
    expect(scholarship.specific).toEqual([]);
    expect(names(scholarship.general)).toEqual(["Microsoft Disability Scholarship"]);
    expect(GRANT_TYPES).toContain("Ongoing");
    expect(GRANT_TYPES).toContain("Research");
    expect(GRANT_TYPES).toContain("Education");
  });

  it("keeps USA national, regional, and mixed-country labels distinct", () => {
    expect(grantMatchesRegion("USA", "usa")).toBe(true);
    for (const label of ["USA (Regional)", "USA/International", "USA/Canada", "International"]) expect(grantMatchesRegion(label, "usa")).toBe(false);
    expect(grantMatchesRegion("USA (Regional)", "usa-regional")).toBe(true);
    expect(grantMatchesRegion("USA/Canada", "usa-canada")).toBe(true);
    expect(grantMatchesRegion("USA/International", "usa-international")).toBe(true);
    expect(filter("condition=Down+Syndrome&region=usa-regional").specific).toHaveLength(1);
  });

  it("uses only explicit country labels, not assumed international/local eligibility", () => {
    expect(grantMatchesRegion("USA/Canada", "canada")).toBe(true);
    expect(grantMatchesRegion("International", "canada")).toBe(false);
    expect(grantMatchesRegion("UK/International", "uk")).toBe(true);
    expect(grantMatchesRegion("International", "europe")).toBe(false);
    expect(filter("region=africa")).toEqual({ specific: [], general: [] });
    expect(filter("region=unknown-place")).toEqual({ specific: [], general: [] });
  });

  it("initializes all URL filters and accepts the older query parameter", () => {
    expect(parseGrantFilters("?condition=ASD&type=scholarship&query=college&region=USA")).toEqual({ condition: "Autism Spectrum Disorder (ASD)", type: "Scholarship", q: "college", region: "usa" });
    expect(parseGrantFilters("condition=All+Conditions&type=All+Types&region=All+Regions")).toEqual({ condition: "", type: "", q: "", region: "all" });
    expect(parseGrantFilters("q=preferred&query=legacy").q).toBe("preferred");
  });

  it("round-trips filters durably, preserving unrelated query parameters and anchors", () => {
    const filters = parseGrantFilters("condition=Autism&type=Scholarship&q=STEM&region=usa");
    const href = grantFilterHref("via=directory&query=old", filters, "#resources");
    const url = new URL(href, "https://example.test");
    expect(parseGrantFilters(url.search)).toEqual(filters);
    expect(url.searchParams.get("via")).toBe("directory");
    expect(url.searchParams.has("query")).toBe(false);
    expect(url.hash).toBe("#resources");
    expect(grantFilterHref("condition=Autism&type=Treatment&q=old&region=usa", parseGrantFilters(""))).toBe("/funding/grants");
  });

  it("renders existing USA financial guidance separately with canonical deep links and no eligibility claim", () => {
    const html = renderPanel("ASD");
    expect(html).toContain("Separate from directory listings");
    expect(html).toContain("Supplemental Security Income (SSI)");
    expect(html).not.toContain("Disability Tax Credit (DTC)");
    expect(html).toContain("not directory listings, open grant applications, or confirmed eligibility matches");
    expect(html).toContain("Some guidance contains older figures");
    expect(html).toContain('href="/conditions/autism-spectrum-disorder#financial"');
    expect(html).toContain('href="/funding/grants?condition=Autism+Spectrum+Disorder+%28ASD%29&amp;region=usa"');
    expect(html).toContain("Confirm current amounts, deadlines, availability, and eligibility with the provider");
  });

  it("retains general grants and funding links for Any condition", () => {
    const html = renderPanel("");
    expect(html).toContain('href="/funding/grants?region=usa"');
    expect(html).toContain('href="/funding"');
    expect(html).not.toContain('href="/conditions/');
    expect(html).toContain("Choose a condition");
  });

  it("handles a condition with no recorded financial guidance without hiding broader funding resources", () => {
    const html = renderPanel("POTS");
    expect(html).toContain("No financial-help guidance is currently recorded");
    expect(html).toContain("This does not mean that no support exists");
    expect(html).toContain("#financial");
    expect(html).toContain("/funding/grants?condition=");
  });

  it("makes unmatched guidance regions explicit rather than substituting national support", () => {
    expect(financialGuidanceMatchesRegion("🇺🇸 USA", "usa")).toBe(true);
    expect(financialGuidanceMatchesRegion("usa", "canada")).toBe(false);
    expect(financialGuidanceMatchesRegion("🇨🇦 Canada", "all")).toBe(true);
    expect(renderPanel("ASD", "africa")).toContain("No existing guidance has a matching region label");
    expect(renderPanel("ASD", "all")).toContain("Disability Tax Credit (DTC)");
  });

  it("renders the funding catalogue with separately named groups and static-data limitations", () => {
    const html = renderToStaticMarkup(createElement(Router, { ssrPath: "/funding/grants" }, createElement(FundingGrants)));
    expect(html).toContain("Condition- and audience-labeled resources");
    expect(html).toContain("General disability resources — Any Disability");
    expect(html).toContain("not a count of open or eligible grants");
    expect(html).toContain("This catalogue has no state-level eligibility data");
    expect(html).toContain("Previously listed amount/support:");
    expect(html).not.toContain("Apply at ");
    expect(html).toContain("Resource region label");
  });
});
