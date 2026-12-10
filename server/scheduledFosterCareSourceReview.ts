/**
 * Project-owned scheduled source monitor for the foster-care statistic.
 * It verifies the designated public source and alerts the administrator; it
 * deliberately never edits user-facing text or database content automatically.
 */
import type { Request, Response } from "express";
import { sql } from "drizzle-orm";
import { fosterCareSourceReviewRuns } from "../drizzle/schema";
import { getDb } from "./db";
import { authenticateCronRequest } from "./_core/cron";
import { notifyOwner } from "./_core/notification";

type Monitor = { id: number; source_url: string; source_name: string; expected_statistic: string };

function quarterKey(date = new Date()) {
  return `${date.getUTCFullYear()}-Q${Math.floor(date.getUTCMonth() / 3) + 1}`;
}

function summarizeSource(body: string, expectedStatistic: string) {
  const text = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").toLowerCase();
  const mentionsSpecialHealthNeed = /special\s+health\s+care\s+need/.test(text);
  const mentionsExpectedMeasure = /\b27\s*%|one\s+in\s+four|more\s+than\s+one\s+in\s+four/.test(text);
  if (mentionsSpecialHealthNeed && mentionsExpectedMeasure) {
    return { status: "confirmed" as const, summary: `The published source still contains the expected special-health-care-needs measure (${expectedStatistic}). A human review is still required before any site change.` };
  }
  return { status: "needs_review" as const, summary: `The published source was reachable but the expected wording or measure (${expectedStatistic}) was not found. Review the source before relying on or changing the site statistic.` };
}

export async function fosterCareSourceReviewHandler(req: Request, res: Response) {
  try {
    const user = authenticateCronRequest(req);
    if (!user?.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only endpoint" });

    const db = await getDb();
    if (!db) return res.status(500).json({ error: "Database unavailable", timestamp: new Date().toISOString() });
    const [monitorRows] = await db.execute(sql`SELECT id, source_url, source_name, expected_statistic FROM foster_care_source_review_monitors WHERE schedule_cron_task_uid=${user.taskUid} LIMIT 1`) as unknown as [Monitor[], unknown];
    const monitor = monitorRows[0];
    if (!monitor) return res.json({ ok: true, skipped: "orphaned schedule" });

    const period = quarterKey();
    const [priorRows] = await db.execute(sql`SELECT id FROM foster_care_source_review_runs WHERE monitor_id=${monitor.id} AND check_period=${period} LIMIT 1`) as unknown as [Array<{ id: number }>, unknown];
    if (priorRows[0]) return res.json({ ok: true, skipped: "already reviewed this quarter", period });

    let result: { status: "confirmed" | "needs_review" | "source_unavailable"; summary: string };
    try {
      const response = await fetch(monitor.source_url, { headers: { "user-agent": "AbilityVillage source monitor (+https://abilityvillage.com)" }, signal: AbortSignal.timeout(30_000) });
      if (!response.ok) throw new Error(`Source returned HTTP ${response.status}`);
      result = summarizeSource(await response.text(), monitor.expected_statistic);
    } catch (error) {
      result = { status: "source_unavailable", summary: `The designated source could not be checked this quarter: ${error instanceof Error ? error.message : "unknown error"}. Review it manually before changing the site statistic.` };
    }

    await db.insert(fosterCareSourceReviewRuns).values({ monitorId: monitor.id, checkPeriod: period, status: result.status, summary: result.summary });
    await db.execute(sql`UPDATE foster_care_source_review_monitors SET last_checked_at=NOW(), last_status=${result.status}, last_summary=${result.summary} WHERE id=${monitor.id}`);
    try {
      await notifyOwner({
        title: `Quarterly foster-care source review: ${result.status.replace("_", " ")}`,
        content: `${monitor.source_name}: ${result.summary}`,
        review: { queueLabel: "Foster-care source monitoring", itemLabel: `${period} review of ${monitor.source_name}`, reviewUrl: "https://abilityvillage.com/foster-care/children-disabilities" },
      });
    } catch (notificationError) {
      console.warn("[foster-care-source-review] Owner notification failed", notificationError);
    }
    return res.json({ ok: true, period, status: result.status, summary: result.summary });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[foster-care-source-review] Error", error);
    return res.status(500).json({ error: message, timestamp: new Date().toISOString(), context: { url: req.originalUrl } });
  }
}
