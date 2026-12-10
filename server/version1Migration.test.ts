import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { apsReportingRecords } from "../shared/apsReporting";
import { familyGoalCategories, familyGoalCount } from "../shared/familyGoals";

describe("Version 1 migration safeguards", () => {
  it("contains one official APS route for every state and the District of Columbia", () => {
    expect(apsReportingRecords).toHaveLength(51);
    expect(new Set(apsReportingRecords.map(record => record.code)).size).toBe(51);
    for (const record of apsReportingRecords) {
      expect(record.sourceUrl).toMatch(/^https:\/\//);
      expect(record.lastVerified).toBe("2026-08-15");
      expect(record.scopeNote.length).toBeGreaterThan(30);
    }
  });

  it("keeps the Top 50 Family Goals tool at exactly fifty actionable goals across eleven categories", () => {
    expect(familyGoalCount).toBe(50);
    expect(familyGoalCategories).toHaveLength(11);
    for (const category of familyGoalCategories) {
      for (const goal of category.goals) {
        expect(goal.starts).toHaveLength(3);
        expect(goal.guideHref).toMatch(/^\//);
        expect(goal.directoryHref).toContain("/directory");
      }
    }
  });

  it("registers high-priority migration pages and legacy redirects without adding main-navigation items", () => {
    const app = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
    [
      "/crisis/report-abuse-neglect",
      "/parents/top-50-goals",
      "/advocates/find-representatives",
      "/education/evaluations-assessments",
      "/parents/stories",
      "/employment",
      "/critical-incident-report",
      "/government-reps",
      "/business-directory",
      "/store",
      "/condition/:slug",
    ].forEach(route => expect(app).toContain(route));
    expect(app).toContain("function RedirectTo");
    expect(app).toContain("/guides/getting-started");
    expect(app).toContain("/advocates/legal-navigator");
    expect(app).toContain("/guides/international-rights");
  });

  it("keeps current guides canonical and removes public predecessor artifacts from discovery", () => {
    // Static sitemap URLs now come from the curated list in sitemap.ts plus the generated public-page list.
    const sitemap = readFileSync(new URL("../server/sitemap.ts", import.meta.url), "utf8")
      + readFileSync(new URL("../server/generatedSitemapPages.json", import.meta.url), "utf8");
    const resources = readFileSync(new URL("../client/src/pages/Resources.tsx", import.meta.url), "utf8");
    const guide = readFileSync(new URL("../client/src/pages/OriginalSiteMigrationGuides.tsx", import.meta.url), "utf8");
    const sourceRoot = new URL("../client/src/", import.meta.url);

    ["/guides/getting-started", "/guides/using-ability-village", "/advocates/legal-navigator", "/guides/taxes-credits-records", "/guides/communication-choices", "/guides/community-health-centers", "/employment/readiness", "/guides/international-rights"].forEach(route => {
      expect(sitemap).toContain(route);
    });
    ["/start-here", "/how-to-use", "/legal-advocacy", "/taxes", "/communication-choices", "/behavioral-assessments", "/community-health-centers", "/readiness", "/international-rights-benefits"].forEach(route => {
      expect(sitemap).not.toContain(`url: \"${route}\"`);
      expect(sitemap).not.toContain(`"${route}"`);
    });
    // The redesigned header no longer lists individual guides; Resources is their discovery surface.
    expect(resources).toContain('href: "/guides/getting-started"');
    expect(resources).toContain('href: "/advocates/legal-navigator"');
    expect(guide).toContain("AbilityVillageResourceGuide");
    expect(existsSync(new URL("components/LegacyLoginModal.tsx", sourceRoot))).toBe(false);
  });

  it("keeps moderation triage and official-source review administrator-controlled", () => {
    const moderation = readFileSync(new URL("../client/src/pages/AdminMigrationSubmissions.tsx", import.meta.url), "utf8");
    const audit = readFileSync(new URL("../client/src/pages/AdminMigrationAudit.tsx", import.meta.url), "utf8");
    const stories = readFileSync(new URL("../client/src/pages/parents/Stories.tsx", import.meta.url), "utf8");
    const employment = readFileSync(new URL("../client/src/pages/Employment.tsx", import.meta.url), "utf8");

    expect(moderation).toContain("Review checklist");
    expect(moderation).toContain("Review note (private)");
    expect(moderation).toContain("QualityCues");
    expect(audit).toContain("Official-source review protocol");
    expect(audit).toContain("No source check automatically changes public content");
    expect(stories).toContain("What the editor checks:");
    expect(employment).toContain("For a clearer review:");
  });
});
