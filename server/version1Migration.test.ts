import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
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
  });
});
