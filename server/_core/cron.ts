import mysql from "mysql2/promise";
import { archivePastEvents } from "../eventsArchive";
import { sweepPendingSponsorshipCheckouts } from "../sponsorshipStripe";
import { rebuildBrowseIndex, refreshPopularDirectoryCounts } from "../routers/directory";
import { DIRECTORY_BROWSE_PAGES } from "@shared/directoryPages";
import { mysqlPoolOptions } from "./mysqlConfig";
import type { Express, Request, RequestHandler, Response } from "express";
import { timingSafeEqual } from "node:crypto";
import { sql } from "drizzle-orm";
import { getDb, getAllUsers } from "../db";
import { memberFromUser, syncMembers } from "./memberSync";

/**
 * Replaces Manus "heartbeat" cron sessions. Vercel Cron calls GET with
 * `Authorization: Bearer $CRON_SECRET`. Per-row jobs (automated blog writers,
 * foster-care source monitors) were Manus cron tasks keyed by
 * `schedule_cron_task_uid`; the daily dispatcher now runs each enabled row by
 * passing that uid in `x-cron-task-uid`.
 */
export type CronCaller = { isCron: true; taskUid?: string };

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function isCronAuthorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = req.headers.authorization ?? "";
  return header.startsWith("Bearer ") && safeEqual(header.slice(7), secret);
}

/** Throws-free check used by the scheduled handlers. Returns null when not a cron caller. */
export function authenticateCronRequest(req: Request): CronCaller | null {
  if (!isCronAuthorized(req)) return null;
  const raw = req.headers["x-cron-task-uid"] ?? req.query.taskUid;
  const taskUid = typeof raw === "string" && /^[\w-]{1,65}$/.test(raw) ? raw : undefined;
  return { isCron: true, taskUid };
}

type Handlers = Record<string, RequestHandler>;

async function selfCall(req: Request, path: string, taskUid: string) {
  const origin = `${req.protocol}://${req.get("host")}`;
  const response = await fetch(new URL(path, origin), {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.CRON_SECRET}`,
      "x-cron-task-uid": taskUid,
      "content-type": "application/json",
    },
    body: "{}",
    signal: AbortSignal.timeout(250_000),
  });
  return { path, taskUid, status: response.status };
}

export function registerCronRoutes(app: Express, handlers: Handlers) {
  // Direct GET invocation of a single job (manual runs / debugging).
  for (const [path, handler] of Object.entries(handlers)) {
    app.get(path, (req, res, next) => {
      if (!isCronAuthorized(req)) return res.status(401).json({ error: "cron-only endpoint" });
      req.body = req.body && Object.keys(req.body).length ? req.body : {};
      return handler(req, res, next);
    });
  }

  // Daily dispatcher (vercel.json crons -> /api/cron/daily).
  app.get("/api/cron/daily", async (req: Request, res: Response) => {
    if (!isCronAuthorized(req)) return res.status(401).json({ error: "cron-only endpoint" });
    const db = await getDb();
    if (!db) return res.status(503).json({ error: "database unavailable" });
    const results: Array<{ path: string; taskUid: string; status: number | string }> = [];
    const jobs: Array<{ path: string; query: ReturnType<typeof sql> }> = [
      {
        path: "/api/scheduled/automated-blog-writer",
        query: sql`SELECT schedule_cron_task_uid AS uid FROM automated_blog_writers WHERE enabled=true AND schedule_cron_task_uid IS NOT NULL`,
      },
      {
        path: "/api/scheduled/foster-care-source-review",
        query: sql`SELECT schedule_cron_task_uid AS uid FROM foster_care_source_review_monitors WHERE schedule_cron_task_uid IS NOT NULL`,
      },
    ];
    for (const job of jobs) {
      try {
        const [rows] = (await db.execute(job.query)) as unknown as [Array<{ uid: string }>, unknown];
        for (const row of rows) {
          try {
            results.push(await selfCall(req, job.path, String(row.uid)));
          } catch (error) {
            results.push({ path: job.path, taskUid: String(row.uid), status: `error: ${String(error).slice(0, 120)}` });
          }
        }
      } catch (error) {
        results.push({ path: job.path, taskUid: "-", status: `query failed: ${String(error).slice(0, 120)}` });
      }
    }
    let pastEvents: unknown = null;
    try {
      pastEvents = await withConnection(connection => archivePastEvents(connection));
    } catch (error) {
      pastEvents = `error: ${String(error).slice(0, 120)}`;
    }
    let membersSynced: number | string = 0;
    try {
      membersSynced = (await syncMembers((await getAllUsers()).map(memberFromUser))).sent;
    } catch (error) {
      membersSynced = `error: ${String(error).slice(0, 120)}`;
    }
    let sponsorCheckouts: unknown = null;
    try {
      sponsorCheckouts = await sweepPendingSponsorshipCheckouts();
    } catch (error) {
      sponsorCheckouts = `error: ${String(error).slice(0, 120)}`;
    }
    let browseIndex: unknown = null;
    try {
      browseIndex = await rebuildBrowseIndex(DIRECTORY_BROWSE_PAGES);
    } catch (error) {
      browseIndex = `error: ${String(error).slice(0, 120)}`;
    }
    let directoryCounts: unknown = null;
    try {
      directoryCounts = await refreshPopularDirectoryCounts();
    } catch (error) {
      directoryCounts = `error: ${String(error).slice(0, 120)}`;
    }
    res.set("Cache-Control", "no-store").json({ ok: true, ran: results.length, results, pastEvents, membersSynced, sponsorCheckouts, browseIndex, directoryCounts });
  });
}

async function withConnection<T>(run: (connection: mysql.Connection) => Promise<T>): Promise<T | null> {
  if (!process.env.DATABASE_URL) return null;
  const connection = await mysql.createConnection(mysqlPoolOptions(process.env.DATABASE_URL, {}, { defaultDatabase: true }) as mysql.ConnectionOptions);
  try { return await run(connection); } finally { await connection.end().catch(() => undefined); }
}
