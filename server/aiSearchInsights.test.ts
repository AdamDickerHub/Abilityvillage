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

  it("does not automate public content changes from search demand", () => {
    expect(adminSource).toContain('Private planning workspace');
    expect(adminSource).toContain('They do not change public content');
    expect(adminSource).toContain('Private content-planning note');
  });
});
