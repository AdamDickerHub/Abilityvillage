import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";

const finder = readFileSync(new URL("../client/src/pages/FundingPathwayFinder.tsx", import.meta.url), "utf8");
const fundingHub = readFileSync(new URL("../client/src/pages/FundingHub.tsx", import.meta.url), "utf8");
const fundingChecklist = readFileSync(new URL("../client/src/pages/FundingMeetingChecklist.tsx", import.meta.url), "utf8");
const app = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
const pathwayRouter = readFileSync(new URL("./routers/hubPathways.ts", import.meta.url), "utf8");
const fundingNotesRouter = readFileSync(new URL("./routers/fundingNotes.ts", import.meta.url), "utf8");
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
    // The Funding hub hero is driven by its shared hub website content.
    expect(fundingHub).toContain('hubWebsiteContent["funding"]');
    expect(hubWebsiteContent.funding.actions).toContainEqual({ label: "Find my funding path", href: "/tools/funding-pathway-finder" });
    expect(hubWebsiteContent.funding.navigation).toContainEqual({ label: "Start here", href: "/tools/funding-pathway-finder" });
    expect(app).toContain('path="/tools/funding-pathway-finder"');
    expect(finder).toContain('href: "/tools/funding-meeting-checklist"');
    expect(finder).toContain('href: "/benefits-appeal-readiness"');
    expect(app).toContain('path="/tools/funding-meeting-checklist"');
    expect(finder).toContain("Print results");
  });

  it("keeps the funding meeting checklist printable, non-determinative, and careful with sensitive details", () => {
    expect(fundingChecklist).toContain("@media print");
    expect(fundingChecklist).toContain("window.print()");
    expect(fundingChecklist).toContain("does not submit an application, determine eligibility, guarantee funding");
    expect(fundingChecklist).toContain("Avoid Social Security numbers, account numbers");
    expect(finder).toContain('href: "/benefits-appeal-readiness"');
  });
});

describe("editor-controlled hub pathway order", () => {
  it("permits only known hub keys and anchor paths, requiring existing site-content scope", () => {
    expect(pathwayRouter).toContain("COMMUNITY_HUB_REGISTRY");
    expect(pathwayRouter).toContain("Unknown community hub");
    expect(pathwayRouter).toContain("requireCmsScope(ctx.user, \"site_content\")");
    expect(pathwayRouter).toContain("/^#[a-z0-9-]+$/");
  });

  it("keeps recommendation and ordering controls editor-only while leaving public Explore this hub links intact", () => {
    expect(hubNavigation).toContain('Editor controls: order &amp; recommendations');
    expect(hubNavigation).toContain('canEdit = user?.role === "admin" || user?.role === "editor"');
    expect(hubNavigation).toContain('aria-label="Explore this hub"');
    expect(hubNavigation).toContain('Mark recommended');
    expect(pathwayRouter).toContain('updateRecommendations');
    expect(hubNavigation).toContain("Restore hub starter set");
    expect(hubNavigation).toContain("starterRecommendations");
  });

  it("requires explicit privacy confirmation and emails notes only to the signed-in user", () => {
    expect(fundingNotesRouter).toContain("privacyConfirmed: z.literal(true)");
    expect(fundingNotesRouter).toContain("const accountEmail = ctx.user.email");
    expect(fundingNotesRouter).toContain("to: accountEmail");
    expect(fundingNotesRouter).toContain("not stored by this feature after delivery");
    expect(finder).toContain("I understand that this sends my chosen note to my own account email");
  });
});
