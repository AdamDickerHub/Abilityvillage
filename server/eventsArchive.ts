/**
 * Removes events whose last day is before today, after copying them to a backup table
 * (nothing is deleted unless every row is in the backup). Used daily and by /api/ops.
 */
import type mysql from "mysql2/promise";

const rows = async (db: mysql.Connection, query: string, params: unknown[] = []) => (await db.query(query, params))[0] as Record<string, unknown>[];

export async function archivePastEvents(db: mysql.Connection, backup = "events_archive") {
  const today = new Date().toISOString().slice(0, 10);
  const past = "LEFT(COALESCE(NULLIF(TRIM(dateEnd), ''), dateStart), 10) < ? AND dateStart <> 'TBA' AND dateStart REGEXP '^[0-9]{4}-[0-9]{2}-[0-9]{2}'";
  await db.query(`CREATE TABLE IF NOT EXISTS \`${backup}\` LIKE events`);
  const [copied] = await db.query(`INSERT IGNORE INTO \`${backup}\` SELECT * FROM events WHERE ${past}`, [today]) as unknown as [{ affectedRows: number }];
  const missing = Number((await rows(db, `SELECT COUNT(*) n FROM events e WHERE ${past} AND NOT EXISTS (SELECT 1 FROM \`${backup}\` b WHERE b.id = e.id)`, [today]))[0].n);
  if (missing > 0) return { error: "backup incomplete, nothing deleted", missing };
  const [deleted] = await db.query(`DELETE FROM events WHERE ${past}`, [today]) as unknown as [{ affectedRows: number }];
  const remaining = Number((await rows(db, "SELECT COUNT(*) n FROM events"))[0].n);
  return { today, backupTable: backup, copied: copied.affectedRows, deleted: deleted.affectedRows, remaining };
}
