import type { Express, Request, Response } from "express";
import { createPool, type Pool, type RowDataPacket } from "mysql2/promise";
import { isCronAuthorized } from "./cron";
import { DEFAULT_DATABASE, mysqlPoolOptions, needsDefaultDatabase } from "./mysqlConfig";
import { createHmac, timingSafeEqual } from "node:crypto";
import { storagePutExact, storageExists } from "../storage";
import CODE_STORAGE_KEYS from "./storageKeys.generated.json";

// One-time Manus -> Vercel migration endpoints. They run inside Vercel (the
// only place that can reach both databases and Blob) and are locked behind
// CRON_SECRET. Source: MANUS_DATABASE_URL. Target: DATABASE_URL.
// Safe to re-run: schema uses IF NOT EXISTS and rows use INSERT IGNORE.

let source: Pool | null = null;
let target: Pool | null = null;

function pool(kind: "source" | "target"): Pool {
  const url = kind === "source" ? process.env.MANUS_DATABASE_URL : process.env.DATABASE_URL;
  if (!url) throw new Error(`${kind === "source" ? "MANUS_DATABASE_URL" : "DATABASE_URL"} is not set`);
  const opts = { connectionLimit: 4, dateStrings: true, supportBigNumbers: true, bigNumberStrings: true };
  // The source is read as-is; never redirect it to another schema.
  if (kind === "source") return (source ??= createPool(mysqlPoolOptions(url, opts, { defaultDatabase: false })));
  if (!target) {
    target = createPool(mysqlPoolOptions(url, opts));
    // Tables are copied in name order, so parents may arrive after children.
    target.on("connection", connection => {
      connection.query("SET SESSION foreign_key_checks = 0");
      // Match the Manus source, which stores some legacy empty enum values.
      connection.query("SET SESSION sql_mode = ''");
    });
  }
  return target;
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

// GET runner for tools that can only issue plain GETs (Vercel's deployment
// fetch). Auth: sig = HMAC-SHA256(CRON_SECRET, "<step>:<ts>"), valid 10 min.
// The secret itself never appears in a URL. Progress lives in the target DB so
// repeated calls continue where the last one stopped.
function signatureOk(step: string, ts: string, sig: string) {
  const secret = process.env.CRON_SECRET;
  const time = Number(ts);
  if (!secret || !Number.isFinite(time) || Math.abs(Date.now() / 1000 - time) > 600 || !/^[0-9a-f]{64}$/.test(sig)) return false;
  const expected = createHmac("sha256", secret).update(`${step}:${ts}`).digest();
  return timingSafeEqual(expected, Buffer.from(sig, "hex"));
}

async function ensureProgressTable() {
  await pool("target").query("CREATE TABLE IF NOT EXISTS _av_migration_progress (tbl VARCHAR(64) PRIMARY KEY, next_offset BIGINT NOT NULL DEFAULT 0, done BOOLEAN NOT NULL DEFAULT FALSE, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)");
}

async function copyPage(table: string, offset: number, limit: number, verb: "INSERT IGNORE" | "REPLACE" = "INSERT IGNORE") {
  const keys = await orderColumns(table);
  const order = keys.length ? `ORDER BY ${keys.map(ident).join(", ")}` : "";
  const [rows] = await pool("source").query<RowDataPacket[]>(`SELECT * FROM ${ident(table)} ${order} LIMIT ? OFFSET ?`, [limit, offset]);
  if (rows.length) {
    const columns = Object.keys(rows[0]);
    const placeholders = `(${columns.map(() => "?").join(", ")})`;
    for (let i = 0; i < rows.length; i += 200) {
      const chunk = rows.slice(i, i + 200);
      await pool("target").query(
        `${verb} INTO ${ident(table)} (${columns.map(ident).join(", ")}) VALUES ${chunk.map(() => placeholders).join(", ")}`,
        chunk.flatMap(row => columns.map(column => toSqlValue(row[column])))
      );
    }
  }
  return rows.length;
}

async function dbStorageKeys(): Promise<string[]> {
  const [columns] = await pool("target").query<RowDataPacket[]>(
    "SELECT TABLE_NAME, COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND DATA_TYPE IN ('varchar','text','mediumtext','longtext','json','tinytext') AND TABLE_NAME NOT LIKE '\\_av\\_%'"
  );
  const keys = new Set<string>();
  for (const column of columns) {
    const [rows] = await pool("target").query<RowDataPacket[]>(
      `SELECT ${ident(String(column.COLUMN_NAME))} AS v FROM ${ident(String(column.TABLE_NAME))} WHERE ${ident(String(column.COLUMN_NAME))} LIKE '%/manus-storage/%'`
    );
    for (const row of rows) {
      const text = typeof row.v === "string" ? row.v : JSON.stringify(row.v);
      for (const match of Array.from(text.matchAll(STORAGE_KEY_RE))) {
        try { keys.add(decodeURIComponent(match[1])); } catch { keys.add(match[1]); }
      }
    }
  }
  return Array.from(keys);
}

type StepResult = { status: number; body: Record<string, any> };
const ok = (body: Record<string, any>): StepResult => ({ status: 200, body });

async function runStep(step: string, offsetParam: string): Promise<StepResult> {
  const req = { query: { offset: offsetParam } };
  const started = Date.now();
    const budgetMs = 150_000;
    const safe = (error: unknown) => (error instanceof Error ? error.message.replace(/mysql:\/\/\S+/g, "mysql://***").slice(0, 300) : "error");
  try {
      if (step === "ping") {
        const out: Record<string, unknown> = {};
        for (const kind of ["source", "target"] as const) {
          try {
            const [rows] = await pool(kind).query<RowDataPacket[]>("SELECT VERSION() AS v");
            out[kind] = { ok: true, version: String(rows[0]?.v ?? ""), tables: (await listTables(kind)).length };
          } catch (error) {
            out[kind] = { ok: false, error: safe(error), code: (error as { code?: string })?.code };
          }
        }
        return ok(out);
      }
      if (step === "schema") {
        const tables = await listTables("source");
        const failed: Array<{ table: string; error: string }> = [];
        let created = 0;
        for (const table of tables) {
          const [rows] = await pool("source").query<RowDataPacket[]>(`SHOW CREATE TABLE ${ident(table)}`);
          const ddl = String(rows[0]?.["Create Table"] ?? "").replace(/^CREATE TABLE /, "CREATE TABLE IF NOT EXISTS ");
          try { await pool("target").query(ddl); created++; } catch (error) { failed.push({ table, error: safe(error) }); }
        }
        return ok({ tables: tables.length, created, failed });
      }
      if (step === "copy") {
        await ensureProgressTable();
        const tables = await listTables("source");
        const [progressRows] = await pool("target").query<RowDataPacket[]>("SELECT tbl, next_offset, done FROM _av_migration_progress");
        const progress = new Map(progressRows.map(row => [String(row.tbl), { offset: Number(row.next_offset), done: Boolean(row.done) }]));
        const log: Array<{ table: string; copied: number; done: boolean; error?: string }> = [];
        for (const table of tables) {
          let state = progress.get(table) ?? { offset: 0, done: false };
          if (state.done) continue;
          let copied = 0;
          try {
            while (!state.done && Date.now() - started < budgetMs) {
              const n = await copyPage(table, state.offset, 500);
              copied += n;
              state = { offset: state.offset + n, done: n < 500 };
              await pool("target").query("INSERT INTO _av_migration_progress (tbl, next_offset, done) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE next_offset = VALUES(next_offset), done = VALUES(done)", [table, state.offset, state.done]);
            }
            log.push({ table, copied, done: state.done });
            console.log(`[migration] ${JSON.stringify({ phase: "copy-table", table, copied, offset: state.offset, done: state.done, ms: Date.now() - started })}`);
          } catch (error) {
            log.push({ table, copied, done: false, error: safe(error) });
            console.log(`[migration] ${JSON.stringify({ phase: "copy-table", table, error: safe(error) })}`);
          }
          if (Date.now() - started >= budgetMs) break;
        }
        const [doneRows] = await pool("target").query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM _av_migration_progress WHERE done = TRUE");
        return ok({ tablesDone: Number(doneRows[0]?.n ?? 0), tablesTotal: tables.length, thisRun: log });
      }
      if (step === "status") {
        const tables = await listTables("source");
        const out: Array<{ table: string; source: number; target: number | null }> = [];
        const targetTables = new Set(await listTables("target"));
        for (let i = 0; i < tables.length; i += 8) {
          out.push(...(await Promise.all(tables.slice(i, i + 8).map(async table => ({
            table,
            source: await countRows("source", table),
            target: targetTables.has(table) ? await countRows("target", table).catch(() => -1) : null,
          })))));
        }
        const mismatched = out.filter(row => row.source !== row.target);
        return ok({ tables: out.length, mismatched, all: out });
      }
      if (step === "files") {
        const keys = Array.from(new Set([...(CODE_STORAGE_KEYS as string[]), ...(await dbStorageKeys())])).filter(key => key && !key.includes(".."));
        const offset = Math.max(0, Number(req.query.offset ?? 0));
        const results: Record<string, number> = {};
        const failures: Array<{ key: string; status: string }> = [];
        let index = offset;
        while (index < keys.length && Date.now() - started < budgetMs) {
          const batch = keys.slice(index, index + 8);
          await Promise.all(batch.map(async key => {
            let status: string;
            try {
              if (await storageExists(key)) status = "exists";
              else {
                const response = await fetch(`https://abilityvillage.com/manus-storage/${key.split("/").map(encodeURIComponent).join("/")}`, { redirect: "follow", signal: AbortSignal.timeout(90_000) });
                if (!response.ok) status = `source ${response.status}`;
                else {
                  await storagePutExact(key, Buffer.from(await response.arrayBuffer()), response.headers.get("content-type") ?? "application/octet-stream");
                  status = "copied";
                }
              }
            } catch (error) {
              status = `error: ${safe(error).slice(0, 100)}`;
            }
            const bucket = status.startsWith("source") || status.startsWith("error") ? "failed" : status;
            results[bucket] = (results[bucket] ?? 0) + 1;
            if (bucket === "failed") failures.push({ key, status });
          }));
          index += batch.length;
        }
        return ok({ total: keys.length, nextOffset: index, done: index >= keys.length, results, failures: failures.slice(0, 50) });
      }
      return { status: 400, body: { error: "unknown step" } };
    } catch (error) {
      return { status: 500, body: { error: error instanceof Error ? error.message.replace(/mysql:\/\/\S+/g, "mysql://***").slice(0, 300) : "error", code: (error as { code?: string })?.code } };
    }
}

export function registerMigrationRunner(app: Express) {
  app.get("/api/admin/migrate/run", async (req: Request, res: Response) => {
    res.set("Cache-Control", "no-store");
    const step = String(req.query.step ?? "");
    if (!signatureOk(step, String(req.query.ts ?? ""), String(req.query.sig ?? ""))) return res.status(401).json({ error: "unauthorized" });
    const result = await runStep(step, String(req.query.offset ?? "0"));
    return res.status(result.status).json(result.body);
  });
}

async function ensureTargetDatabase() {
  const url = process.env.DATABASE_URL ?? "";
  if (!needsDefaultDatabase(url)) return;
  const bootstrap = createPool(mysqlPoolOptions(url, { connectionLimit: 1 }, { defaultDatabase: false }));
  try {
    await bootstrap.query(`CREATE DATABASE IF NOT EXISTS ${ident(DEFAULT_DATABASE)}`);
  } finally {
    await bootstrap.end().catch(() => undefined);
  }
}

async function diagnostics() {
  const out: Record<string, unknown> = {};
  for (const kind of ["source", "target"] as const) {
    try {
      const [rows] = await pool(kind).query<RowDataPacket[]>("SELECT DATABASE() AS db, CURRENT_USER() AS who");
      const [grants] = await pool(kind).query<RowDataPacket[]>("SHOW GRANTS");
      out[kind] = { db: rows[0]?.db ?? null, user: String(rows[0]?.who ?? "").replace(/^[^.]+\./, "*."), grants: grants.map(g => String(Object.values(g)[0]).slice(0, 160)) };
    } catch (error) {
      out[kind] = { error: error instanceof Error ? error.message.slice(0, 200) : "error" };
    }
  }
  return out;
}

// Reports go to the log and to Resend's test sink (accepted, never delivered),
// where they can be read back through the Resend API.
async function report(kind: string, data: Record<string, unknown>) {
  const text = JSON.stringify({ kind, build: process.env.AV_BUILD_ID, ...data });
  console.log(`[migration] ${text.slice(0, 20000)}`);
  const { sendEmail } = await import("./email");
  await sendEmail({ to: "delivered@resend.dev", subject: `[av-migration] ${kind} ${process.env.AV_BUILD_ID ?? ""}`, text, html: `<pre>${text.replace(/[<&]/g, c => (c === "<" ? "&lt;" : "&amp;"))}</pre>` }).catch(() => false);
}

// Temporary driver: a per-minute Vercel Cron advances the migration one step
// at a time by calling the signed runner on this same deployment, and logs a
// one-line JSON summary (read through the Vercel runtime-logs API).
export function registerMigrationCron(app: Express) {
  app.get("/api/cron/migrate", async (req: Request, res: Response) => {
    res.set("Cache-Control", "no-store");
    if (!isCronAuthorized(req)) return res.status(401).json({ error: "unauthorized" });
    if (!process.env.MANUS_DATABASE_URL) return res.json({ skipped: "no MANUS_DATABASE_URL" });
    try {
      await ensureTargetDatabase();
    } catch (error) {
      console.log(`[migration] ${JSON.stringify({ phase: "setup", error: error instanceof Error ? error.message.slice(0, 300) : "error", diagnostics: await diagnostics() })}`);
      return res.status(500).json({ error: "setup failed" });
    }
    const t = pool("target");
    let rows: RowDataPacket[];
    try {
      await t.query("CREATE TABLE IF NOT EXISTS _av_migration_state (k VARCHAR(32) PRIMARY KEY, v VARCHAR(255) NOT NULL)");
      [rows] = await t.query<RowDataPacket[]>("SELECT k, v FROM _av_migration_state");
    } catch (error) {
      console.log(`[migration] ${JSON.stringify({ phase: "state", error: error instanceof Error ? error.message.slice(0, 300) : "error", diagnostics: await diagnostics() })}`);
      return res.status(500).json({ error: "state table failed" });
    }
    const state = Object.fromEntries(rows.map(row => [String(row.k), String(row.v)]));
    const phase = state.phase ?? "ping";
    // Time-limited lease (not GET_LOCK: a timed-out request can leave a pooled
    // connection holding a session lock on a still-warm instance).
    const leaseUntil = Math.floor(Date.now() / 1000) + 290;
    await t.query("INSERT IGNORE INTO _av_migration_state (k, v) VALUES ('lease', '0')");
    const [leaseResult] = await t.query("UPDATE _av_migration_state SET v = ? WHERE k = 'lease' AND CAST(v AS UNSIGNED) < ?", [String(leaseUntil), Math.floor(Date.now() / 1000)]);
    if (Number((leaseResult as { affectedRows?: number }).affectedRows ?? 0) !== 1) {
      console.log(`[migration] ${JSON.stringify({ phase, skipped: "busy" })}`);
      return res.json({ phase, skipped: "busy" });
    }
    console.log(`[migration] ${JSON.stringify({ tick: phase })}`);
    const setState = (k: string, v: string) => t.query("INSERT INTO _av_migration_state (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)", [k, v]);
    try {
      // Remove throwaway test accounts (Resend test-sink addresses only).
      const [testUsers] = await t.query<RowDataPacket[]>("SELECT id FROM users WHERE email LIKE 'delivered+avtest%@resend.dev'");
      if (testUsers.length) {
        const ids = testUsers.map(row => Number(row.id));
        for (const table of ["user_credentials", "auth_tokens"]) await t.query(`DELETE FROM ${table} WHERE user_id IN (?)`, [ids]).catch(() => undefined);
        await t.query("DELETE FROM users WHERE id IN (?) AND email LIKE 'delivered+avtest%@resend.dev'", [ids]);
        await report("test-cleanup", { deletedUsers: ids.length });
      }
      if (phase === "finished") {
        const key = (process.env.AV_BUILD_ID || process.env.VERCEL_DEPLOYMENT_ID || "local").slice(0, 64);
        // Final resync after the DNS switch: upsert every row again so edits
        // made on Manus since the first copy are kept. Bump RESYNC_TOKEN to run.
        const RESYNC_TOKEN = "after-switch-2";
        if (process.env.MIGRATION_RESYNC === "1" && state.resync_done !== RESYNC_TOKEN) {
          await t.query("CREATE TABLE IF NOT EXISTS _av_resync2_progress (tbl VARCHAR(64) PRIMARY KEY, next_offset BIGINT NOT NULL DEFAULT 0, done BOOLEAN NOT NULL DEFAULT FALSE)");
          const [prog] = await t.query<RowDataPacket[]>("SELECT tbl, next_offset, done FROM _av_resync2_progress");
          const progress = new Map(prog.map(r => [String(r.tbl), { offset: Number(r.next_offset), done: Boolean(r.done) }]));
          const tables = (await listTables("source")).filter(name => !name.startsWith("_av_"));
          const begun = Date.now();
          let current = "";
          try {
          for (const table of tables) {
            current = table;
            let st = progress.get(table) ?? { offset: 0, done: false };
            while (!st.done && Date.now() - begun < 150_000) {
              const n = await copyPage(table, st.offset, 500, "REPLACE");
              st = { offset: st.offset + n, done: n < 500 };
              await t.query("INSERT INTO _av_resync2_progress (tbl, next_offset, done) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE next_offset = VALUES(next_offset), done = VALUES(done)", [table, st.offset, st.done]);
            }
            if (Date.now() - begun >= 150_000) break;
          }
          } catch (error) {
            // Skip a table that can't be upserted (reported), so the rest continue.
            await report("resync-error", { table: current, error: error instanceof Error ? error.message.slice(0, 400) : "error" });
            if (current) await t.query("INSERT INTO _av_resync2_progress (tbl, next_offset, done) VALUES (?, 0, TRUE) ON DUPLICATE KEY UPDATE done = TRUE", [current]);
          }
          const [left] = await t.query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM _av_resync2_progress WHERE done = TRUE");
          const finished = Number(left[0]?.n ?? 0) >= tables.length;
          if (finished) {
            await setState("resync_done", RESYNC_TOKEN);
            await setState("status_logged", "");
            const files = await runStep("files", "0");
            await report("resync", { tables: tables.length, files: { total: files.body.total, results: files.body.results, failures: files.body.failures } });
          }
          if (!finished) await report("resync-progress", { tablesDone: Number(left[0]?.n ?? 0), tables: tables.length });
          return res.json({ phase: "resync", finished });
        }
        if (state.status_logged !== key) {
          const status = await runStep("status", "0");
          let ai: string;
          try {
            const { invokeLLM } = await import("./llm");
            const out = await invokeLLM({ messages: [{ role: "user", content: "Reply with the single word: ok" }], maxTokens: 20 });
            ai = `ok: ${String(out.choices?.[0]?.message?.content ?? "").slice(0, 40)}`;
          } catch (error) {
            ai = `error: ${error instanceof Error ? error.message.slice(0, 300) : "unknown"}`;
          }
          await report("rowcounts", { ai, status: status.status, error: status.body.error, tables: status.body.tables, mismatched: status.body.mismatched, totals: (status.body.all ?? []).map((r: any) => `${r.table}=${r.source}/${r.target}`).join(" "), filesOffset: state.files_offset });
          await setState("status_logged", key);
          return res.json({ phase: "report" });
        }
        if (state.crawl_done === key) {
          console.log(`[migration] ${JSON.stringify({ phase: "idle", crawledBuild: key })}`);
          return res.json({ phase, crawled: true });
        }
        const { crawlBatch } = await import("./crawlCompare");
        const result = await crawlBatch(t, key, 140_000);
        if (result.done) await setState("crawl_done", key);
        await report("crawl", { ...result });
        return res.json({ phase: "crawl", checked: result.checked });
      }
      const step = phase === "verify" ? "status" : phase;
      const response = await runStep(step, state.files_offset ?? "0");
      const result = response.body;
      let next = phase;
      if (response.status === 200) {
        if (phase === "ping" && result.source?.ok && result.target?.ok) next = "schema";
        else if (phase === "schema" && !(result.failed?.length)) next = "copy";
        else if (phase === "copy" && result.tablesDone === result.tablesTotal) next = "verify";
        else if (phase === "verify") next = "files";
        else if (phase === "files") {
          await setState("files_offset", String(result.nextOffset ?? 0));
          if (result.done) next = "finished";
        }
      }
      await setState("phase", next);
      const summary = phase === "verify" ? { tables: result.tables, mismatched: result.mismatched, totals: (result.all ?? []).filter((r: any) => r.source > 0).map((r: any) => `${r.table}=${r.source}/${r.target}`).join(" ") } : result;
      console.log(`[migration] ${JSON.stringify({ phase, next, status: response.status, summary }).slice(0, 15000)}`);
      return res.json({ phase, next });
    } finally {
      await t.query("UPDATE _av_migration_state SET v = '0' WHERE k = 'lease' AND v = ?", [String(leaseUntil)]).catch(() => undefined);
    }
  });
}
