import type { Request, Response } from "express";
import { and, desc, eq, like, or, sql } from "drizzle-orm";
import { conditions } from "../client/src/data/conditions";
import { getConditionSearchTerms } from "../shared/conditionSearch";
import { getConditionDetailSupportLinkProps } from "../client/src/pages/conditionDetailLinks";
import { conditionMonitorChecks, conditionMonitorRuns, conditionMonitorSettings, directoryListings } from "../drizzle/schema";
import { getDb } from "./db";
import { sdk } from "./_core/sdk";

export type MonitorTrigger = "manual" | "scheduled";

export function isSundayThreeAmEastern(value: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(value);
  const weekday = parts.find(part => part.type === "weekday")?.value;
  const hour = Number(parts.find(part => part.type === "hour")?.value ?? -1);
  return weekday === "Sun" && hour === 3;
}

type MonitorCheckDraft = {
  conditionSlug: string;
  conditionName: string;
  status: "passed" | "failed";
  professionalMatches: number;
  coverageGap: boolean;
  detail: string;
};

/**
 * Runs a read-only contract check for every public condition guide. It writes
 * only monitor-run tables; directory listings, public content, and outreach
 * records are never changed.
 */
export async function runConditionDirectoryMonitor(trigger: MonitorTrigger, scheduleCronTaskUid?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");

  const uniqueConditions = Array.from(new Map(conditions.map(condition => [condition.slug, condition])).values());
  const [runResult] = await db.insert(conditionMonitorRuns).values({
    trigger,
    status: "running",
    totalConditions: uniqueConditions.length,
    scheduleCronTaskUid: scheduleCronTaskUid ?? null,
    summary: "Read-only monitor started.",
  });
  const runId = Number((runResult as { insertId: number }).insertId);

  try {
    const checks: MonitorCheckDraft[] = [];

    for (const condition of uniqueConditions) {
      const terms = getConditionSearchTerms(condition.name);
      const textClauses = terms.flatMap(term => {
        const match = `%${term}%`;
        return [
          like(directoryListings.conditions, match),
          like(directoryListings.description, match),
          like(directoryListings.services, match),
          like(directoryListings.category, match),
        ];
      });

      const [countRow] = await db.select({ count: sql<number>`COUNT(*)` })
        .from(directoryListings)
        .where(and(
          eq(directoryListings.type, "Professional"),
          textClauses.length ? or(...textClauses) : undefined,
        ));
      const professionalMatches = Number(countRow?.count ?? 0);
      const links = getConditionDetailSupportLinkProps(condition.name);
      const paginationRow = professionalMatches > 50
        ? await db.select({ id: directoryListings.id }).from(directoryListings)
          .where(and(eq(directoryListings.type, "Professional"), textClauses.length ? or(...textClauses) : undefined))
          .limit(1).offset(50)
        : [];
      const hasPaginationContract = professionalMatches <= 50 || paginationRow.length > 0;
      const hasValidContract = Boolean(
        condition.slug &&
        condition.name &&
        links.findSupport.href.includes(`condition=${encodeURIComponent(condition.name)}`) &&
        links.findSupport.href.includes("type=Professional") &&
        links.nearbyProviders.href.includes("nearby=1") &&
        hasPaginationContract,
      );

      checks.push({
        conditionSlug: condition.slug,
        conditionName: condition.name,
        status: hasValidContract ? "passed" : "failed",
        professionalMatches,
        coverageGap: professionalMatches === 0,
        detail: hasValidContract
          ? professionalMatches === 0
            ? "Shared Find Support and nearby-provider contract passed; no current professional match was found."
            : professionalMatches > 50
              ? "Shared Find Support and nearby-provider contract passed; additional professional result pages are available."
              : "Shared Find Support and nearby-provider contract passed."
          : "Condition is missing the shared professional, nearby-provider, or pagination workflow contract.",
      });
    }

    if (checks.length) {
      await db.insert(conditionMonitorChecks).values(checks.map(check => ({ ...check, runId })));
    }

    const failedConditions = checks.filter(check => check.status === "failed").length;
    const coverageGapConditions = checks.filter(check => check.coverageGap).length;
    const passedConditions = checks.length - failedConditions;
    const status = failedConditions ? "failed" : "passed";
    const summary = `${passedConditions}/${checks.length} condition workflow contracts passed; ${coverageGapConditions} conditions currently have no matching professional record.`;

    await db.update(conditionMonitorRuns).set({
      status,
      passedConditions,
      failedConditions,
      coverageGapConditions,
      summary,
      completedAt: new Date(),
    }).where(eq(conditionMonitorRuns.id, runId));

    return { runId, status, totalConditions: checks.length, passedConditions, failedConditions, coverageGapConditions, summary };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown monitor error";
    await db.update(conditionMonitorRuns).set({ status: "failed", error: message, completedAt: new Date() })
      .where(eq(conditionMonitorRuns.id, runId));
    throw error;
  }
}

export async function getConditionMonitorSnapshot() {
  const db = await getDb();
  if (!db) return { settings: null, latestRun: null, failedChecks: [], coverageGaps: [] };

  const [settings] = await db.select().from(conditionMonitorSettings).where(eq(conditionMonitorSettings.id, 1)).limit(1);
  const [latestRun] = await db.select().from(conditionMonitorRuns).orderBy(desc(conditionMonitorRuns.id)).limit(1);
  if (!latestRun) return { settings: settings ?? null, latestRun: null, failedChecks: [], coverageGaps: [] };

  const failedChecks = await db.select().from(conditionMonitorChecks)
    .where(and(eq(conditionMonitorChecks.runId, latestRun.id), eq(conditionMonitorChecks.status, "failed")))
    .orderBy(conditionMonitorChecks.conditionName);
  const coverageGaps = await db.select().from(conditionMonitorChecks)
    .where(and(eq(conditionMonitorChecks.runId, latestRun.id), eq(conditionMonitorChecks.coverageGap, true)))
    .orderBy(conditionMonitorChecks.conditionName)
    .limit(24);

  return { settings: settings ?? null, latestRun, failedChecks, coverageGaps };
}

export async function scheduledConditionDirectoryMonitorHandler(req: Request, res: Response) {
  try {
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only endpoint" });

    const db = await getDb();
    if (!db) throw new Error("Database unavailable");
    const [settings] = await db.select().from(conditionMonitorSettings).where(eq(conditionMonitorSettings.id, 1)).limit(1);
    if (!settings || !settings.enabled) return res.json({ ok: true, skipped: "orphan-or-disabled" });
    const allowedTaskUids = [settings.scheduleCronTaskUid, settings.scheduleCronTaskUidSecondary].filter((taskUid): taskUid is string => Boolean(taskUid));
    if (!allowedTaskUids.includes(user.taskUid)) return res.json({ ok: true, skipped: "orphan" });
    if (!isSundayThreeAmEastern()) return res.json({ ok: true, skipped: "outside-eastern-3am-window" });

    const result = await runConditionDirectoryMonitor("scheduled", user.taskUid);
    return res.json({ ok: true, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown monitor error";
    console.error("[condition-directory-monitor]", error);
    return res.status(500).json({ error: message, timestamp: new Date().toISOString(), context: { path: req.path } });
  }
}
