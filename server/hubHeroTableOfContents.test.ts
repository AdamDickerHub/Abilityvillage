import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const layout = readFileSync(new URL("../client/src/components/PageLayout.tsx", import.meta.url), "utf8");
const contents = readFileSync(new URL("../client/src/components/HubHeroTableOfContents.tsx", import.meta.url), "utf8");
const parents = readFileSync(new URL("../client/src/pages/Parents.tsx", import.meta.url), "utf8");
const funding = readFileSync(new URL("../client/src/pages/FundingHub.tsx", import.meta.url), "utf8");
const education = readFileSync(new URL("../client/src/pages/EducationHub.tsx", import.meta.url), "utf8");
const housing = readFileSync(new URL("../client/src/pages/HousingHub.tsx", import.meta.url), "utf8");

describe("hub hero table of contents", () => {
  it("keeps an accessible hero navigation control and stable generated anchors", () => {
    expect(contents).toContain('aria-label="Jump to a section of this hub"');
    expect(contents).toContain('document.querySelectorAll<HTMLElement>("main h2")');
    expect(contents).toContain("heading.classList.add(\"scroll-mt-28\")");
  });

  it("enables the shared control for every top-level community hub", () => {
    expect(layout).toContain('section === "community" && breadcrumb?.length === 1');
    expect(layout).not.toContain("primaryHubRoots");
    expect(layout).toContain("effectiveHubContents");
    expect(layout).toContain("HubHeroTableOfContents");
  });

  it("preserves tailored or automatic hero navigation for representative hubs", () => {
    expect(parents).toContain("hubTableOfContents={[");
    expect(parents).toContain('href: "#parents-guides"');
    expect(funding).toContain('<HubHeroTableOfContents items="auto" hubKey="/funding" />');
    expect(education).toContain('<HubHeroTableOfContents items="auto" hubKey="/education" />');
    expect(housing).toContain('<HubHeroTableOfContents items="auto" hubKey="/housing" />');
  });
});
