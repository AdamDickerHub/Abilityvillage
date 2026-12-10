import type { Express, Request, Response } from "express";
import { createPool, type Pool, type RowDataPacket } from "mysql2/promise";
import { isCronAuthorized } from "./cron";
import { storagePutExact, storageExists } from "../storage";

// One-time Manus -> Vercel migration endpoints. They run inside Vercel (the
// only place that can reach both databases and Blob) and are locked behind
// CRON_SECRET. Source: MANUS_DATABASE_URL. Target: DATABASE_URL.
// Safe to re-run: schema uses IF NOT EXISTS and rows use INSERT IGNORE.

let source: Pool | null = null;
let target: Pool | null = null;

function pool(kind: "source" | "target"): Pool {
  const url = kind === "source" ? process.env.MANUS_DATABASE_URL : process.env.DATABASE_URL;
  if (!url) throw new Error(`${kind === "source" ? "MANUS_DATABASE_URL" : "DATABASE_URL"} is not set`);
  if (kind === "source") return (source ??= createPool({ uri: url, connectionLimit: 4, dateStrings: true, supportBigNumbers: true, bigNumberStrings: true }));
  return (target ??= createPool({ uri: url, connectionLimit: 4, dateStrings: true, supportBigNumbers: true, bigNumberStrings: true, multipleStatements: false }));
}

const ident = (name: string) => {
  if (!/^[A-Za-z0-9_$]{1,64}$/.test(name)) throw new Error("bad identifier");
  return `\`${name}\``;
};

async function listTables(kind: "source" | "target"): Promise<string[]> {
  const [rows] = await pool(kind).query<RowDataPacket[]>("SHOW FULL TABLES WHERE Table_type = 'BASE TABLE'");
  return rows.map(row => String(Object.values(row)[0]));
}

async function countRows(kind: "source" | "target", table: string): Promise<number> {
  const [rows] = await pool(kind).query<RowDataPacket[]>(`SELECT COUNT(*) AS n FROM ${ident(table)}`);
  return Number(rows[0]?.n ?? 0);
}

async function orderColumns(table: string): Promise<string[]> {
  const [rows] = await pool("source").query<RowDataPacket[]>(
    "SELECT COLUMN_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND CONSTRAINT_NAME = 'PRIMARY' ORDER BY ORDINAL_POSITION",
    [table]
  );
  return rows.map(row => String(row.COLUMN_NAME));
}

function guard(handler: (req: Request, res: Response) => Promise<unknown>) {
  return async (req: Request, res: Response) => {
    res.set("Cache-Control", "no-store");
    if (!isCronAuthorized(req)) return res.status(401).json({ error: "unauthorized" });
    try {
      await handler(req, res);
    } catch (error) {
      // Never echo connection strings: only the error class/code and a short message.
      const message = error instanceof Error ? error.message.replace(/mysql:\/\/\S+/g, "mysql://***").slice(0, 300) : "error";
      res.status(500).json({ error: message, code: (error as { code?: string })?.code });
    }
  };
}

// mysql2 parses JSON columns into objects; a bare object would be expanded
// into `key = value` pairs, so serialise it back to JSON text.
function toSqlValue(value: unknown) {
  if (value === null || value === undefined) return null;
  if (Buffer.isBuffer(value) || value instanceof Date) return value;
  if (typeof value === "object") return JSON.stringify(value);
  return value;
}

const STORAGE_KEY_RE = /\/manus-storage\/([A-Za-z0-9._\-\/%]+?)(?=["'`)\s<>?#\\]|$)/g;

export function registerMigrationRoutes(app: Express) {
  // Row counts on both sides.
  app.get("/api/admin/migrate/status", guard(async (_req, res) => {
    const tables = await listTables("source");
    const targetTables = new Set(await listTables("target").catch(() => [] as string[]));
    const out: Array<{ table: string; source: number; target: number | null }> = [];
    for (const table of tables) {
      out.push({ table, source: await countRows("source", table), target: targetTables.has(table) ? await countRows("target", table) : null });
    }
    res.json({ tables: out });
  }));

  // Recreate every table on the target exactly as on the source.
  app.post("/api/admin/migrate/schema", guard(async (_req, res) => {
    const tables = await listTables("source");
    const created: string[] = [];
    const failed: Array<{ table: string; error: string }> = [];
    for (const table of tables) {
      const [rows] = await pool("source").query<RowDataPacket[]>(`SHOW CREATE TABLE ${ident(table)}`);
      let ddl = String(rows[0]?.["Create Table"] ?? "");
      ddl = ddl.replace(/^CREATE TABLE /, "CREATE TABLE IF NOT EXISTS ");
      try {
        await pool("target").query(ddl);
        created.push(table);
      } catch (error) {
        failed.push({ table, error: error instanceof Error ? error.message.slice(0, 200) : "error" });
      }
    }
    res.json({ created: created.length, failed });
  }));

  // Copy one page of rows. Body: { table, offset, limit }.
  app.post("/api/admin/migrate/rows", guard(async (req, res) => {
    const table = String(req.body?.table ?? "");
    const offset = Math.max(0, Number(req.body?.offset ?? 0));
    const limit = Math.min(5000, Math.max(1, Number(req.body?.limit ?? 1000)));
    const keys = await orderColumns(table);
    const order = keys.length ? `ORDER BY ${keys.map(ident).join(", ")}` : "";
    const [rows] = await pool("source").query<RowDataPacket[]>(`SELECT * FROM ${ident(table)} ${order} LIMIT ? OFFSET ?`, [limit, offset]);
    if (rows.length) {
      const columns = Object.keys(rows[0]);
      const placeholders = `(${columns.map(() => "?").join(", ")})`;
      for (let i = 0; i < rows.length; i += 200) {
        const chunk = rows.slice(i, i + 200);
        await pool("target").query(
          `INSERT IGNORE INTO ${ident(table)} (${columns.map(ident).join(", ")}) VALUES ${chunk.map(() => placeholders).join(", ")}`,
          chunk.flatMap(row => columns.map(column => toSqlValue(row[column])))
        );
      }
    }
    res.json({ table, copied: rows.length, nextOffset: offset + rows.length, done: rows.length < limit });
  }));

  // Every /manus-storage/<key> referenced anywhere in the (target) database.
  app.get("/api/admin/migrate/storage-keys", guard(async (_req, res) => {
    const [columns] = await pool("target").query<RowDataPacket[]>(
      "SELECT TABLE_NAME, COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND DATA_TYPE IN ('varchar','text','mediumtext','longtext','json','tinytext')"
    );
    const keys = new Set<string>();
    for (const column of columns) {
      const table = String(column.TABLE_NAME);
      const name = String(column.COLUMN_NAME);
      const [rows] = await pool("target").query<RowDataPacket[]>(
        `SELECT ${ident(name)} AS v FROM ${ident(table)} WHERE ${ident(name)} LIKE '%/manus-storage/%'`
      );
      for (const row of rows) {
        const text = typeof row.v === "string" ? row.v : JSON.stringify(row.v);
        for (const match of Array.from(text.matchAll(STORAGE_KEY_RE))) keys.add(decodeURIComponent(match[1]));
      }
    }
    res.json({ count: keys.size, keys: Array.from(keys).sort() });
  }));

  // Copy files from the live Manus site into Blob. Body: { keys: string[], origin? }.
  app.post("/api/admin/migrate/files", guard(async (req, res) => {
    const keys: string[] = Array.isArray(req.body?.keys) ? req.body.keys.map(String).slice(0, 50) : [];
    const origin = typeof req.body?.origin === "string" && /^https:\/\/[a-z0-9.-]+$/i.test(req.body.origin) ? req.body.origin : "https://abilityvillage.com";
    const force = req.body?.force === true;
    const results: Array<{ key: string; status: string; bytes?: number }> = [];
    await Promise.all(keys.map(async key => {
      if (key.includes("..")) return results.push({ key, status: "skipped" });
      try {
        if (!force && (await storageExists(key))) return results.push({ key, status: "exists" });
        const response = await fetch(`${origin}/manus-storage/${key.split("/").map(encodeURIComponent).join("/")}`, { redirect: "follow", signal: AbortSignal.timeout(120_000) });
        if (!response.ok) return results.push({ key, status: `source ${response.status}` });
        const body = Buffer.from(await response.arrayBuffer());
        await storagePutExact(key, body, response.headers.get("content-type") ?? "application/octet-stream");
        results.push({ key, status: "copied", bytes: body.length });
      } catch (error) {
        results.push({ key, status: `error: ${error instanceof Error ? error.message.slice(0, 120) : "unknown"}` });
      }
    }));
    res.json({ results });
  }));
}
