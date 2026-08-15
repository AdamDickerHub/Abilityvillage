import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "..");

async function source(relativePath: string) {
  return readFile(path.join(root, relativePath), "utf8");
}

describe("site optimization safeguards", () => {
  it("keeps migration stories, employment, and removal requests reachable from the unified approval inbox", async () => {
    const approvals = await source("client/src/pages/AdminApprovals.tsx");
    const triage = await source("client/src/pages/AdminMigrationSubmissions.tsx");

    expect(approvals).toContain('label: "Family stories"');
    expect(approvals).toContain('label: "Employment opportunities"');
    expect(approvals).toContain('label: "Story removal requests"');
    expect(approvals).toContain("/admin/migration-submissions?queue=stories");
    expect(approvals).toContain("/admin/migration-submissions?queue=jobs");
    expect(approvals).toContain("/admin/migration-submissions?queue=removals");
    expect(triage).toContain("useSearch");
    expect(triage).toContain('requestedTab === "jobs" || requestedTab === "removals"');
  });

  it("prioritizes hero imagery and defers noncritical homepage imagery", async () => {
    const home = await source("client/src/pages/Home.tsx");
    const pageLayout = await source("client/src/components/PageLayout.tsx");

    expect(home).toContain('fetchPriority="high"');
    expect(home).toContain('loading="eager"');
    expect(home.match(/loading="lazy"/g)?.length).toBeGreaterThanOrEqual(8);
    expect(home.match(/decoding="async"/g)?.length).toBeGreaterThanOrEqual(9);
    expect(pageLayout).toContain('loading="eager"');
    expect(pageLayout).toContain('fetchPriority="high"');
  });

  it("exposes explicit serial-browser and full-suite commands", async () => {
    const packageJson = JSON.parse(await source("package.json")) as { scripts?: Record<string, string> };
    const runbook = await source("regression-runbook.md");

    expect(packageJson.scripts?.["test:browser"]).toContain("server/*Browser.test.ts");
    expect(packageJson.scripts?.["test:full"]).toContain("--reporter=verbose");
    expect(runbook).toContain("fileParallelism: false");
    expect(runbook).toContain("225.61 seconds");
  });
});
