import "dotenv/config";
import { readFile } from "node:fs/promises";
import { createConnection, type RowDataPacket } from "mysql2/promise";

const file = new URL("../drizzle/migrations/20261209_brand_authorizations.sql", import.meta.url);
const sql = await readFile(file, "utf8");
const statements = sql.split(/(?:-->\s*statement-breakpoint\s*|;\s*(?=CREATE TABLE IF NOT EXISTS))/).map(statement => statement.trim()).filter(Boolean);
if (statements.length !== 2 || statements.some(statement => !/^CREATE TABLE IF NOT EXISTS `?brand_authorization(?:s|_events)`?\s*\(/i.test(statement.replace(/^\s*--[^\n]*\n/gm, "")))) {
  throw new Error("The brand migration must contain only its two additive CREATE TABLE statements.");
}
if (!process.env.DATABASE_URL) throw new Error("Managed database is not configured.");
const connection = await createConnection(process.env.DATABASE_URL);
try {
  const [existing] = await connection.query<RowDataPacket[]>("SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME IN ('brand_authorizations','brand_authorization_events')");
  console.log(`Existing brand tables: ${existing.length}. No organization permissions will be inserted or modified.`);
  if (process.argv.includes("--apply")) {
    for (const statement of statements) await connection.query(statement);
    console.log("Additive brand schema applied.");
  }
  const [tables] = await connection.query<RowDataPacket[]>("SELECT TABLE_NAME, ENGINE FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME IN ('brand_authorizations','brand_authorization_events') ORDER BY TABLE_NAME");
  for (const row of tables) console.log(`${row.TABLE_NAME}: ${row.ENGINE}`);
  if (process.argv.includes("--apply") && tables.length !== 2) throw new Error("Both brand tables must exist.");
  const expected: Record<string,string[]> = {
    brand_authorizations: ["id","holder_user_id","org_name","website","relationship","hub_id","asset_keys","domains","scope","expires_at_ms","status","agreement_version","accepted_agreement_version","accepted_at_ms","created_at_ms","updated_at_ms","approved_at_ms","approved_by_user_id","revision","private_notes","renewal_requested_at_ms"],
    brand_authorization_events: ["id","authorization_id","actor_user_id","action","from_status","to_status","note","created_at_ms","revision"],
  };
  for (const row of tables) {
    if (!Object.hasOwn(expected,row.TABLE_NAME)) throw new Error("Unexpected table.");
    const [columns] = await connection.query<RowDataPacket[]>("SELECT COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME=? ORDER BY ORDINAL_POSITION", [row.TABLE_NAME]);
    if (columns.map(column=>column.COLUMN_NAME).join(",") !== expected[row.TABLE_NAME].join(",")) throw new Error(`Schema mismatch for ${row.TABLE_NAME}. No automatic destructive repair will be attempted.`);
    const [count] = await connection.query<RowDataPacket[]>(`SELECT COUNT(*) AS count FROM \`${row.TABLE_NAME}\``);
    console.log(`${row.TABLE_NAME}: ${columns.length} verified columns; ${count[0].count} existing records.`);
  }
} finally { await connection.end(); }
