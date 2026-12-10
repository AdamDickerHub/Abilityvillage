import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The hero table of contents was replaced by the shared sticky "On this hub"
// navigation (HubSecondaryNavigation) rendered by PageLayout beneath hub heroes.
const layout = readFileSync(new URL("../client/src/components/PageLayout.tsx", import.meta.url), "utf8");
const navigation = readFileSync(new URL("../client/src/components/HubSecondaryNavigation.tsx", import.meta.url), "utf8");
const parents = readFileSync(new URL("../client/src/pages/Parents.tsx", import.meta.url), "utf8");

describe("hub hero table of contents", () => {
  it("keeps an accessible hub navigation control and stable generated anchors", () => {
    expect(navigation).toContain("aria-label={`Navigate ${title.toLowerCase()}`}");
    expect(navigation).toContain('document.querySelector("[data-hub-content]")');
    expect(navigation).toContain('querySelectorAll<HTMLElement>("h2")');
    expect(navigation).toContain('heading.classList.add("scroll-mt-32")');
    expect(navigation).toContain("focus:ring-2");
  });

  it("enables the shared control for every top-level community hub", () => {
    expect(layout).toContain('section === "community" && breadcrumb?.length === 1');
    expect(layout).not.toContain("primaryHubRoots");
    expect(layout).toContain("effectiveSecondaryNavigation");
    expect(layout).toContain('<HubSecondaryNavigation title="On this hub" />');
  });

  it("renders representative hubs through the shared community layout", () => {
    expect(parents).toContain('<PageLayout section="community"');
    expect(parents).toContain('href: "#parents-guides"');
  });
});
