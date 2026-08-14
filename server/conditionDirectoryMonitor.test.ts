import { afterEach, describe, expect, it } from "vitest";
import { eq, sql } from "drizzle-orm";
import { conditions } from "../client/src/data/conditions";
import { getConditionDetailSupportLinkProps } from "../client/src/pages/conditionDetailLinks";
import { cmsPages, directoryListingReviews, conditionMonitorChecks, conditionMonitorRuns, directoryListings, siteContent } from "../drizzle/schema";
import { getDb } from "./db";
import { runConditionDirectoryMonitor } from "./conditionDirectoryMonitor";

let monitorRunId: number | undefined;

afterEach(async () => {
  if (!monitorRunId) return;
  const db = await getDb();
  if (!db) return;
  await db.delete(conditionMonitorChecks).where(eq(conditionMonitorChecks.runId, monitorRunId));
  await db.delete(conditionMonitorRuns).where(eq(conditionMonitorRuns.id, monitorRunId));
  monitorRunId = undefined;
});

describe("read-only all-condition directory monitor", () => {
  it("records 120 workflow checks without changing any directory listing", async () => {
    const db = await getDb();
    if (!db) return;
    const [beforeListings] = await db.select({ count: sql<number>`COUNT(*)` }).from(directoryListings);
    const [beforeCmsPages] = await db.select({ count: sql<number>`COUNT(*)` }).from(cmsPages);
    const [beforeSiteContent] = await db.select({ count: sql<number>`COUNT(*)` }).from(siteContent);
    const [beforeOutreachReviews] = await db.select({ count: sql<number>`COUNT(*)` }).from(directoryListingReviews);

    const result = await runConditionDirectoryMonitor("manual");
    monitorRunId = result.runId;

    const [afterListings] = await db.select({ count: sql<number>`COUNT(*)` }).from(directoryListings);
    const [afterCmsPages] = await db.select({ count: sql<number>`COUNT(*)` }).from(cmsPages);
    const [afterSiteContent] = await db.select({ count: sql<number>`COUNT(*)` }).from(siteContent);
    const [afterOutreachReviews] = await db.select({ count: sql<number>`COUNT(*)` }).from(directoryListingReviews);
    const checks = await db.select().from(conditionMonitorChecks).where(eq(conditionMonitorChecks.runId, result.runId));

    expect(new Set(conditions.map(condition => condition.slug)).size).toBe(120);
    expect(result.totalConditions).toBe(120);
    expect(result.passedConditions + result.failedConditions).toBe(120);
    expect(checks).toHaveLength(120);
    expect(Number(afterListings?.count ?? 0)).toBe(Number(beforeListings?.count ?? 0));
    expect(Number(afterCmsPages?.count ?? 0)).toBe(Number(beforeCmsPages?.count ?? 0));
    expect(Number(afterSiteContent?.count ?? 0)).toBe(Number(beforeSiteContent?.count ?? 0));
    expect(Number(afterOutreachReviews?.count ?? 0)).toBe(Number(beforeOutreachReviews?.count ?? 0));
    expect(checks.every(check => typeof check.professionalMatches === "number")).toBe(true);
    for (const condition of conditions) {
      const links = getConditionDetailSupportLinkProps(condition.name);
      expect(links.findSupport.href).toBe(`/directory?condition=${encodeURIComponent(condition.name)}&type=Professional`);
      expect(links.nearbyProviders.href).toBe(`${links.findSupport.href}&nearby=1`);
    }
  }, 60_000);
});
