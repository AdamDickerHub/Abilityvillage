import { describe, expect, it } from "vitest";
import { buildEventMetaDescription, buildEventMetaTitle, getPublicEventDescription, isAttributionOnlyEventDescription } from "../client/src/lib/eventSeo";

describe("event detail SEO metadata", () => {
  it("suppresses legacy and replacement attribution-only descriptions from public event content", () => {
    expect(isAttributionOnlyEventDescription("by SpecialNeeds.help")).toBe(true);
    expect(isAttributionOnlyEventDescription("by HELPipedia / Ability Village")).toBe(true);
    expect(getPublicEventDescription("by Ability Village")).toBe("");
  });

  it("builds event-specific descriptions without legacy wording and within the common snippet limit", () => {
    const description = buildEventMetaDescription({
      title: "Introduction to Ability Village Directory — Free Webinar (Aug 27)",
      description: "by SpecialNeeds.help",
      typeLabel: "Webinar",
      isVirtual: true,
      dateDisplay: "Thursday, August 27, 2026 · 7:00 PM Eastern",
      organizer: "Ability Village",
    });

    expect(description).toContain("Introduction to Ability Village Directory");
    expect(description).not.toContain("SpecialNeeds.help");
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("keeps recurring directory webinar titles distinct and within the full-title search-result range", () => {
    const general = buildEventMetaTitle("Introduction to Ability Village Directory — Free Webinar (Aug 27)", "Webinar");
    const organization = buildEventMetaTitle("Introduction to Ability Village Directory for Organizations & Professionals (Sep 9)", "Webinar");
    for (const title of [general, organization]) {
      const fullTitle = `${title} | Ability Village`;
      expect(fullTitle.length).toBeGreaterThanOrEqual(45);
      expect(fullTitle.length).toBeLessThanOrEqual(60);
    }
    expect(general).toContain("Aug 27");
    expect(organization).toContain("Organizations");
  });
});
