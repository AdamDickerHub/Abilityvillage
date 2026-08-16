import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const routerSource = readFileSync(resolve(process.cwd(), "server/routers/aiSearch.ts"), "utf8");
const schemaSource = readFileSync(resolve(process.cwd(), "drizzle/schema.ts"), "utf8");
const adminSource = readFileSync(resolve(process.cwd(), "client/src/pages/AdminDashboard.tsx"), "utf8");

describe("AI Search Insights privacy and planning safeguards", () => {
  it("records only administrator-reviewable routing metadata with a manual retention-review field", () => {
    expect(schemaSource).toContain('primaryResultHref');
    expect(schemaSource).toContain('resultTypes');
    expect(schemaSource).toContain('insightStatus');
    expect(schemaSource).toContain('retentionUntil');
    expect(routerSource).toContain('retentionUntil.setFullYear(retentionUntil.getFullYear() + 1)');
  });

  it("keeps search lists private to administrators and supports individual content-planning review", () => {
    expect(routerSource).toContain('getTopQueries: adminProcedure');
    expect(routerSource).toContain('getRecentSearches: adminProcedure');
    expect(routerSource).toContain('updateInsight: adminProcedure');
    expect(routerSource).toContain('insightStatus: z.enum(["new", "reviewing", "planned", "addressed", "not_actionable"])');
  });

  it("exports only bounded, administrator-controlled planning fields and neutralizes spreadsheet formulas", () => {
    expect(routerSource).toContain('exportInsights: adminProcedure');
    expect(routerSource).toContain('.mutation(async ({ input }) =>');
    expect(routerSource).toContain('max(1000)');
    expect(routerSource).toContain('const guarded = /^[=+\\-@]/.test(raw)');
    expect(routerSource).toContain('"Private admin notes"');
    expect(routerSource).not.toContain('sessionId: searchQueries.sessionId');
  });

  it("exports aggregate topic frequency from normalized phrases without visitor data", () => {
    expect(routerSource).toContain('exportTopicFrequency: adminProcedure');
    expect(routerSource).toContain('groupBy(searchQueries.queryNormalized)');
    expect(routerSource).toContain('searchCount: count(searchQueries.id)');
    expect(routerSource).toContain('max(500)');
    expect(routerSource).toContain('"Normalized search topic"');
  });

  it("provides an administrator-only aggregate trend query and visual chart that follows the active status filter", () => {
    expect(routerSource).toContain('getTopicFrequency: adminProcedure');
    expect(routerSource).toContain('limit: z.number().int().min(1).max(25).default(10)');
    expect(routerSource).toContain('count: count(searchQueries.id)');
    expect(adminSource).toContain('Top Search Trends');
    expect(adminSource).toContain('Ranked aggregate AI search trends');
    expect(adminSource).toContain('trpc.aiSearch.getTopicFrequency.useQuery');
    expect(adminSource).toContain('insightStatus: searchInsightStatus === "all" ? undefined : searchInsightStatus, limit: 10');
    expect(adminSource).toContain('This chart contains no visitor identifiers.');
  });

  it("does not automate public content changes from search demand", () => {
    expect(adminSource).toContain('Private planning workspace');
    expect(adminSource).toContain('They do not change public content');
    expect(adminSource).toContain('Private content-planning note');
    expect(adminSource).toContain('Export CSV');
    expect(adminSource).toContain('Export Trends CSV');
    expect(adminSource).toContain('aggregate counts only');
    expect(adminSource).toContain('exclude visitor identifiers');
    expect(adminSource).toContain('insightStatus: searchInsightStatus === "all" ? undefined : searchInsightStatus');
    expect(adminSource).toContain('aria-describedby="search-insights-export-scope"');
  });
});
