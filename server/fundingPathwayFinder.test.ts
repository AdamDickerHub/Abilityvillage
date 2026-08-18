import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const finder = readFileSync(new URL("../client/src/pages/FundingPathwayFinder.tsx", import.meta.url), "utf8");
const fundingHub = readFileSync(new URL("../client/src/pages/FundingHub.tsx", import.meta.url), "utf8");
const app = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
const pathwayRouter = readFileSync(new URL("./routers/hubPathways.ts", import.meta.url), "utf8");
const hubNavigation = readFileSync(new URL("../client/src/components/HubHeroTableOfContents.tsx", import.meta.url), "utf8");

describe("Funding Pathway Finder", () => {
  it("provides broad, non-determinative funding paths without collecting private details", () => {
    expect(finder).toContain("does not determine eligibility, availability, or funding outcomes");
    expect(finder).toContain("does not ask for names, income, diagnoses, or account details");
    expect(finder).toContain("not an eligibility decision or financial, legal, or tax advice");
    expect(finder).toContain('href: "/funding/federal"');
    expect(finder).toContain('href: "/funding/canada"');
    expect(finder).toContain('href: "/funding/uk-europe"');
  });

  it("is linked from Funding and registered as a public tool route", () => {
    expect(fundingHub).toContain('href="/tools/funding-pathway-finder"');
    expect(app).toContain('path="/tools/funding-pathway-finder"');
  });
});

describe("editor-controlled hub pathway order", () => {
  it("permits only known hub keys and anchor paths, requiring existing site-content scope", () => {
    expect(pathwayRouter).toContain("COMMUNITY_HUB_REGISTRY");
    expect(pathwayRouter).toContain("Unknown community hub");
    expect(pathwayRouter).toContain("requireCmsScope(ctx.user, \"site_content\")");
    expect(pathwayRouter).toContain("/^#[a-z0-9-]+$/");
  });

  it("keeps ordering controls editor-only and leaves the public Explore this hub links intact", () => {
    expect(hubNavigation).toContain('Editor controls: pathway order');
    expect(hubNavigation).toContain('canEdit = user?.role === "admin" || user?.role === "editor"');
    expect(hubNavigation).toContain('aria-label="Jump to a section of this hub"');
  });
});
