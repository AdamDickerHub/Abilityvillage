/**
 * Fixed maintenance operations, callable only with the cron secret. No free-form SQL.
 *   POST /api/ops/directory-report      row counts per table (both databases) and listing breakdowns
 *   POST /api/ops/events-archive-past   copies past events to a backup table, then deletes them
 */
import type { Express, Request, Response } from "express";
import mysql from "mysql2/promise";
import { authenticateCronRequest } from "./cron";
import { mysqlPoolOptions } from "./mysqlConfig";

async function withDb<T>(url: string | undefined, run: (db: mysql.Connection) => Promise<T>): Promise<T | { error: string }> {
  if (!url) return { error: "not configured" };
  const db = await mysql.createConnection(mysqlPoolOptions(url, {}, { defaultDatabase: true }) as mysql.ConnectionOptions);
  try { return await run(db); } finally { await db.end().catch(() => undefined); }
}

const rows = async (db: mysql.Connection, query: string, params: unknown[] = []) => (await db.query(query, params))[0] as Record<string, unknown>[];

async function directoryReport(db: mysql.Connection) {
  const tables = await rows(db, "SELECT table_name AS t FROM information_schema.tables WHERE table_schema = DATABASE()");
  const counts: Record<string, number> = {};
  for (const { t } of tables) {
    const name = String(t);
    if (!/listing|director|provider|dent|org|professional|import|candidate|staging|workbook|place/i.test(name)) continue;
    counts[name] = Number((await rows(db, `SELECT COUNT(*) AS n FROM \`${name.replace(/`/g, "")}\``))[0].n);
  }
  const has = tables.some(({ t }) => String(t) === "directory_listings");
  return {
    tableCounts: counts,
    listings: has ? {
      byType: await rows(db, "SELECT type, COUNT(*) n FROM directory_listings GROUP BY type ORDER BY n DESC"),
      byRegionCountry: await rows(db, "SELECT region, country, COUNT(*) n FROM directory_listings GROUP BY region, country ORDER BY n DESC LIMIT 15"),
      byState: await rows(db, "SELECT stateCode, COUNT(*) n FROM directory_listings GROUP BY stateCode ORDER BY n DESC LIMIT 25"),
      bySource: await rows(db, "SELECT sourceType, COUNT(*) n FROM directory_listings GROUP BY sourceType ORDER BY n DESC LIMIT 15"),
      missingName: Number((await rows(db, "SELECT COUNT(*) n FROM directory_listings WHERE name IS NULL OR TRIM(name) = ''"))[0].n),
    } : null,
  };
}

async function archivePastEvents(db: mysql.Connection) {
  const today = new Date().toISOString().slice(0, 10);
  const past = "LEFT(COALESCE(NULLIF(TRIM(dateEnd), ''), dateStart), 10) < ? AND dateStart <> 'TBA' AND dateStart REGEXP '^[0-9]{4}-[0-9]{2}-[0-9]{2}'";
  const backup = `events_archive_${today.replace(/-/g, "")}`;
  await db.query(`CREATE TABLE IF NOT EXISTS \`${backup}\` LIKE events`);
  const [copied] = await db.query(`INSERT IGNORE INTO \`${backup}\` SELECT * FROM events WHERE ${past}`, [today]) as unknown as [{ affectedRows: number }];
  const inBackup = Number((await rows(db, `SELECT COUNT(*) n FROM \`${backup}\``))[0].n);
  const toDelete = Number((await rows(db, `SELECT COUNT(*) n FROM events WHERE ${past}`, [today]))[0].n);
  if (inBackup < toDelete) return { error: "backup incomplete, nothing deleted", inBackup, toDelete };
  const [deleted] = await db.query(`DELETE FROM events WHERE ${past}`, [today]) as unknown as [{ affectedRows: number }];
  const remaining = Number((await rows(db, "SELECT COUNT(*) n FROM events"))[0].n);
  return { today, backupTable: backup, copied: copied.affectedRows, deleted: deleted.affectedRows, remaining };
}

export function registerOpsRoutes(app: Express) {
  app.post("/api/ops/:op", async (req: Request, res: Response) => {
    if (!authenticateCronRequest(req)) return res.status(401).json({ error: "unauthorized" });
    try {
      if (req.params.op === "directory-report") {
        return res.json({
          current: await withDb(process.env.DATABASE_URL, directoryReport),
          manus: await withDb(process.env.MANUS_DATABASE_URL, directoryReport),
        });
      }
      if (req.params.op === "events-archive-past") return res.json(await withDb(process.env.DATABASE_URL, archivePastEvents));
      return res.status(404).json({ error: "unknown operation" });
    } catch (error) {
      return res.status(500).json({ error: error instanceof Error ? error.message.slice(0, 300) : "failed" });
    }
  });
}
