import { firecrawlSearch } from "../firecrawl";
import { rebuildBrowseIndex } from "../routers/directory";
import { DIRECTORY_BROWSE_PAGES } from "@shared/directoryPages";
/**
 * Fixed maintenance operations, callable only with the cron secret. No free-form SQL.
 *   POST /api/ops/directory-report      row counts per table (both databases) and listing breakdowns
 *   POST /api/ops/events-archive-past   copies past events to a backup table, then deletes them
 */
import type { Express, Request, Response } from "express";
import mysql from "mysql2/promise";
import { authenticateCronRequest } from "./cron";
import { mysqlPoolOptions } from "./mysqlConfig";
import { archivePastEvents } from "../eventsArchive";

async function withDb<T>(url: string | undefined, run: (db: mysql.Connection) => Promise<T>): Promise<T | { error: string }> {
  if (!url) return { error: "not configured" };
  const db = await mysql.createConnection(mysqlPoolOptions(url, {}, { defaultDatabase: true }) as mysql.ConnectionOptions);
  try { return await run(db); } finally { await db.end().catch(() => undefined); }
}

const rows = async (db: mysql.Connection, query: string, params: unknown[] = []) => (await db.query(query, params))[0] as Record<string, unknown>[];


async function listingBreakdown(db: mysql.Connection) {
  const cols = new Set((await rows(db, "SELECT column_name AS c FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = 'directory_listings'")).map(r => String(r.c)));
  const pick = (...names: string[]) => names.find(n => cols.has(n));
  const group = async (col: string | undefined, limit = 25) => col ? rows(db, `SELECT \`${col}\` AS v, COUNT(*) n FROM directory_listings GROUP BY \`${col}\` ORDER BY n DESC LIMIT ${limit}`) : [];
  return {
    columns: Array.from(cols),
    total: Number((await rows(db, "SELECT COUNT(*) n FROM directory_listings"))[0].n),
    byType: await group(pick("type")),
    byState: await group(pick("stateCode", "state", "state_code")),
    byCountry: await group(pick("country"), 12),
    bySource: await group(pick("sourceType", "source", "source_type"), 12),
  };
}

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
    listings: has ? await listingBreakdown(db) : null,
  };
}



async function locationGaps(db: mysql.Connection) {
  const q = async (where: string) => Number((await rows(db, `SELECT COUNT(*) n FROM directory_listings WHERE ${where}`))[0].n);
  const noState = "TRIM(COALESCE(state, '')) = ''";
  const addrZip = "COALESCE(address, '') REGEXP '[0-9]{5}(-[0-9]{4})?[[:space:]]*$'";
  const nyCity = "LOWER(TRIM(city)) IN ('new york','brooklyn','bronx','queens','staten island','manhattan','yonkers','buffalo','rochester','albany','syracuse')";
  return {
    noState: await q(noState),
    noStateWithZipInAddress: await q(`${noState} AND ${addrZip}`),
    noStateWithAnyZipInAddress: await q(`${noState} AND COALESCE(address, '') REGEXP '[0-9]{5}'`),
    noStateNyCityName: await q(`${noState} AND ${nyCity}`),
    hiddenNoCategory: await q("TRIM(COALESCE(category, '')) = ''"),
    hiddenNoCountry: await q("TRIM(COALESCE(country, '')) = ''"),
    hiddenNoLocation: await q("TRIM(COALESCE(city, '')) = '' AND TRIM(COALESCE(state, '')) = '' AND TRIM(COALESCE(address, '')) = ''"),
    hiddenNoCountryButUsState: await q("TRIM(COALESCE(country, '')) = '' AND UPPER(TRIM(state)) REGEXP '^[A-Z]{2}$'"),
    hiddenNoCategoryWithType: await q("TRIM(COALESCE(category, '')) = '' AND TRIM(COALESCE(type, '')) <> ''"),
    sampleNoState: await rows(db, `SELECT id, name, city, LEFT(address, 70) address, country, type, category FROM directory_listings WHERE ${noState} ORDER BY RAND() LIMIT 8`),
  };
}


// A listing "has a postal code" when its address carries a US ZIP, a Canadian or UK postcode, or a 4-6 digit code.
const HAS_POSTAL = "(COALESCE(address, '') REGEXP '[0-9]{4,6}' OR UPPER(COALESCE(address, '')) REGEXP '[A-Z][0-9][A-Z][[:space:]]?[0-9][A-Z][0-9]' OR UPPER(COALESCE(address, '')) REGEXP '[A-Z]{1,2}[0-9][A-Z0-9]?[[:space:]]?[0-9][A-Z]{2}')";
const HAS_WEBSITE = "TRIM(COALESCE(website, '')) REGEXP '^(https?://)?[a-z0-9-]+[.][a-z]'";
const NO_ZIP_NO_SITE = `NOT ${HAS_POSTAL} AND NOT ${HAS_WEBSITE}`;

async function noZipReport(db: mysql.Connection) {
  const n = async (where: string) => Number((await rows(db, `SELECT COUNT(*) n FROM directory_listings WHERE ${where}`))[0].n);
  return {
    total: await n("1=1"),
    withPostal: await n(HAS_POSTAL),
    withWebsite: await n(HAS_WEBSITE),
    toDelete: await n(NO_ZIP_NO_SITE),
    toDeleteByType: await rows(db, `SELECT type v, COUNT(*) n FROM directory_listings WHERE ${NO_ZIP_NO_SITE} GROUP BY type ORDER BY n DESC`),
    toDeleteByCountry: await rows(db, `SELECT country v, COUNT(*) n FROM directory_listings WHERE ${NO_ZIP_NO_SITE} GROUP BY country ORDER BY n DESC LIMIT 10`),
    toDeleteWithPhone: await n(`${NO_ZIP_NO_SITE} AND TRIM(COALESCE(phone, '')) <> ''`),
    toDeleteWithAddress: await n(`${NO_ZIP_NO_SITE} AND TRIM(COALESCE(address, '')) <> ''`),
    sample: await rows(db, `SELECT id, name, type, city, state, LEFT(address, 50) address, phone FROM directory_listings WHERE ${NO_ZIP_NO_SITE} ORDER BY RAND() LIMIT 10`),
  };
}

async function deleteNoZip(db: mysql.Connection) {
  const backup = `directory_listings_removed_${new Date().toISOString().slice(0, 10).replace(/-/g, "")}`;
  await db.query(`CREATE TABLE IF NOT EXISTS \`${backup}\` LIKE directory_listings`);
  const [copied] = await db.query(`INSERT IGNORE INTO \`${backup}\` SELECT * FROM directory_listings WHERE ${NO_ZIP_NO_SITE}`) as unknown as [{ affectedRows: number }];
  const missing = Number((await rows(db, `SELECT COUNT(*) n FROM directory_listings d WHERE ${NO_ZIP_NO_SITE} AND NOT EXISTS (SELECT 1 FROM \`${backup}\` b WHERE b.id = d.id)`))[0].n);
  if (missing > 0) return { error: "backup incomplete, nothing deleted", missing };
  const [deleted] = await db.query(`DELETE FROM directory_listings WHERE ${NO_ZIP_NO_SITE}`) as unknown as [{ affectedRows: number }];
  return { backupTable: backup, copied: copied.affectedRows, deleted: deleted.affectedRows, remaining: Number((await rows(db, "SELECT COUNT(*) n FROM directory_listings"))[0].n) };
}


async function filterCoverage(db: mysql.Connection) {
  const pub = "id REGEXP '^[0-9]+$' AND TRIM(COALESCE(name, '')) <> '' AND TRIM(COALESCE(category, '')) <> '' AND TRIM(COALESCE(country, '')) <> '' AND (TRIM(COALESCE(city, '')) <> '' OR TRIM(COALESCE(state, '')) <> '' OR TRIM(COALESCE(address, '')) <> '')";
  const n = async (where: string) => Number((await rows(db, `SELECT COUNT(*) n FROM directory_listings WHERE ${pub} AND ${where}`))[0].n);
  const noCond = `(conditions IS NULL OR TRIM(conditions) IN ('', '[]', 'null', '[""]'))`;
  return {
    public: await n("1=1"),
    byType: await rows(db, `SELECT type v, COUNT(*) n FROM directory_listings WHERE ${pub} GROUP BY type`),
    noConditions: await n(noCond),
    noConditionsByType: await rows(db, `SELECT type v, COUNT(*) n FROM directory_listings WHERE ${pub} AND ${noCond} GROUP BY type`),
    usNoState: await n("country IN ('United States','USA','US') AND TRIM(COALESCE(state, '')) = ''"),
    noCity: await n("TRIM(COALESCE(city, '')) = ''"),
    sampleNoConditions: await rows(db, `SELECT id, name, type, category, LEFT(description, 90) description FROM directory_listings WHERE ${pub} AND ${noCond} ORDER BY RAND() LIMIT 6`),
    conditionsSample: await rows(db, `SELECT conditions FROM directory_listings WHERE ${pub} AND NOT ${noCond} ORDER BY RAND() LIMIT 5`),
  };
}


/** Adds condition labels (from the specialneeds.help source) to listings by sourceId; originals backed up first. */
async function applyConditionTags(db: mysql.Connection, tags: Record<string, string[]>) {
  const backup = "directory_listings_conditions_backup";
  await db.query(`CREATE TABLE IF NOT EXISTS \`${backup}\` (id INT PRIMARY KEY, conditions TEXT, savedAt DATETIME DEFAULT CURRENT_TIMESTAMP)`);
  let matched = 0, updated = 0;
  const perLabel: Record<string, number> = {};
  for (const [label, ids] of Object.entries(tags)) {
    if (!label.trim() || !Array.isArray(ids)) continue;
    perLabel[label] = 0;
    for (let i = 0; i < ids.length; i += 500) {
      const batch = ids.slice(i, i + 500).filter(id => /^snh-[po]-[0-9a-f]{8}$/.test(id));
      if (!batch.length) continue;
      await db.query(`INSERT IGNORE INTO \`${backup}\` (id, conditions) SELECT id, conditions FROM directory_listings WHERE sourceId IN (?)`, [batch]);
      const [found] = await db.query("SELECT COUNT(*) n FROM directory_listings WHERE sourceId IN (?)", [batch]) as unknown as [Array<{ n: number }>];
      matched += Number(found[0].n);
      const [result] = await db.query(
        `UPDATE directory_listings SET conditions = CASE
           WHEN conditions IS NULL OR JSON_VALID(conditions) = 0 OR JSON_TYPE(conditions) <> 'ARRAY' OR JSON_LENGTH(conditions) = 0 THEN JSON_ARRAY(?)
           ELSE JSON_ARRAY_APPEND(conditions, '$', ?) END
         WHERE sourceId IN (?) AND (conditions IS NULL OR JSON_VALID(conditions) = 0 OR JSON_CONTAINS(conditions, JSON_QUOTE(?)) = 0)`,
        [label, label, batch, label],
      ) as unknown as [{ affectedRows: number }];
      updated += result.affectedRows;
      perLabel[label] += result.affectedRows;
    }
  }
  return { matched, updated, perLabel, backupTable: backup };
}


async function allTableCounts(db: mysql.Connection) {
  const tables = await rows(db, "SELECT table_name AS t FROM information_schema.tables WHERE table_schema = DATABASE()");
  const out: Record<string, number> = {};
  for (const { t } of tables) out[String(t)] = Number((await rows(db, `SELECT COUNT(*) n FROM \`${String(t).replace(/`/g, "")}\``))[0].n);
  return out;
}


const US_COUNTRY = "LOWER(TRIM(COALESCE(country, ''))) IN ('united states', 'usa', 'us', 'united states of america')";
const NEEDS_ZIP_COORDS = `${US_COUNTRY} AND (coordinateSource IS NULL OR coordinateSource = '') AND address REGEXP '[0-9]{5}'`;

/**
 * Approximate coordinates from the centre of each listing's ZIP code, so distance sorting
 * covers nearly every U.S. listing. Rows with street-geocoded coordinates are left alone.
 * Processes one batch per call; call until remaining is 0.
 */
async function zipCentroidBatch(db: mysql.Connection, batchSize = 1500) {
  const { default: zipcodes } = await import("zipcodes");
  const batch = await rows(db, `SELECT id, address, state FROM directory_listings WHERE ${NEEDS_ZIP_COORDS} ORDER BY id LIMIT ${batchSize}`);
  const resolved: Array<[number, number, number, string]> = [];
  const unresolved: number[] = [];
  for (const row of batch) {
    // ZIPs appear as 12345, 12345-6789 or 123456789 (ZIP+4 without a hyphen); use the last one.
    const zips = Array.from(String(row.address ?? "").matchAll(/\b(\d{5})(?:-?\d{4})?\b/g), match => match[1]);
    const zip = zips[zips.length - 1];
    const hit = zip ? zipcodes.lookup(zip) : undefined;
    const listingState = String(row.state ?? "").trim().toUpperCase();
    const stateOk = !listingState || !hit || listingState === String(hit.state).toUpperCase() || listingState.length > 2;
    if (hit && stateOk && Number.isFinite(hit.latitude) && Number.isFinite(hit.longitude)) resolved.push([Number(row.id), hit.latitude, hit.longitude, zip!]);
    else unresolved.push(Number(row.id));
  }
  for (let i = 0; i < resolved.length; i += 300) {
    const chunk = resolved.slice(i, i + 300);
    const ids = chunk.map(([id]) => id);
    const latCase = chunk.map(() => "WHEN ? THEN ?").join(" ");
    const params: unknown[] = [];
    chunk.forEach(([id, lat]) => params.push(id, String(lat)));
    chunk.forEach(([id, , lng]) => params.push(id, String(lng)));
    chunk.forEach(([id, , , zip]) => params.push(id, zip));
    await db.query(`UPDATE directory_listings SET lat = CASE id ${latCase} END, lng = CASE id ${latCase} END, coordinateAddress = CASE id ${latCase} END, coordinateSource = 'zip_centroid' WHERE id IN (?)`, [...params, ids]);
  }
  if (unresolved.length) await db.query("UPDATE directory_listings SET coordinateSource = 'zip_unresolved' WHERE id IN (?)", [unresolved]);
  const remaining = Number((await rows(db, `SELECT COUNT(*) n FROM directory_listings WHERE ${NEEDS_ZIP_COORDS}`))[0].n);
  const totals = await rows(db, "SELECT COALESCE(coordinateSource, 'none') v, COUNT(*) n FROM directory_listings GROUP BY coordinateSource");
  return { processed: batch.length, resolved: resolved.length, unresolved: unresolved.length, remaining, totals };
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
      if (req.params.op === "directory-location-gaps") return res.json(await withDb(process.env.DATABASE_URL, locationGaps));
      if (req.params.op === "listings-no-zip-report") return res.json(await withDb(process.env.DATABASE_URL, noZipReport));
      if (req.params.op === "listings-delete-no-zip-no-website") return res.json(await withDb(process.env.DATABASE_URL, deleteNoZip));
      if (req.params.op === "directory-filter-coverage") return res.json(await withDb(process.env.DATABASE_URL, filterCoverage));
      if (req.params.op === "listings-apply-condition-tags") return res.json(await withDb(process.env.DATABASE_URL, db => applyConditionTags(db, (req.body?.tags ?? {}) as Record<string, string[]>)));
      if (req.params.op === "integrations-check") {
        // Status codes only; never returns key values.
        const firecrawl = process.env.FIRECRAWL_API_KEY ? await firecrawlSearch("epilepsy research news", { limit: 3, sources: ["news", "web"], timeoutMs: 20_000 }).then(results => ({ results: results.length, sample: results[0]?.title ?? null })).catch(e => ({ error: String(e).slice(0, 120) })) : "not set";
        const stripe = process.env.STRIPE_SECRET_KEY ? { mode: process.env.STRIPE_SECRET_KEY.startsWith("sk_live") || process.env.STRIPE_SECRET_KEY.startsWith("rk_live") ? "live" : "test", status: await fetch("https://api.stripe.com/v1/balance", { headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` } }).then(r => r.status).catch(() => 0) } : "not set";
        const gemini = process.env.GEMINI_API_KEY ? await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1", { headers: { "x-goog-api-key": process.env.GEMINI_API_KEY } }).then(r => r.status).catch(() => 0) : "not set";
        return res.json({ firecrawl, stripe, gemini });
      }
      if (req.params.op === "browse-index-rebuild") {
        const started = Date.now();
        return res.json({ counts: await rebuildBrowseIndex(DIRECTORY_BROWSE_PAGES), ms: Date.now() - started });
      }
      if (req.params.op === "directory-indexes") return res.json(await withDb(process.env.DATABASE_URL, async db => {
        // Idempotent: the listing page's "similar listings" lookup needs (state, category).
        try {
          await db.query("CREATE INDEX IF NOT EXISTS idx_directory_listings_state_category ON directory_listings (state, category)");
        } catch {
          // TEXT columns need a prefix length.
          await db.query("CREATE INDEX IF NOT EXISTS idx_directory_listings_state_category ON directory_listings (state(64), category(128))");
        }
        const [rows] = await db.query("SHOW INDEX FROM directory_listings") as unknown as [Array<{ Key_name: string; Column_name: string }>];
        return rows.map(row => `${row.Key_name}:${row.Column_name}`);
      }));
      if (req.params.op === "listings-import-static") return res.json(await withDb(process.env.DATABASE_URL, db => importStaticListings(db, (req.body?.listings ?? []) as StaticListing[], Boolean(req.body?.dryRun))));
      if (req.params.op === "hub-traffic") return res.json(await withDb(process.env.DATABASE_URL, async db => {
        // Read-only: hub root page views from the aggregate daily counter (no visitor data).
        const [last30] = await db.query("SELECT hub_id, SUM(view_count) AS views FROM public_page_view_daily WHERE page_surface = 'hub_root' AND metric_date >= DATE_FORMAT(NOW() - INTERVAL 30 DAY, '%Y-%m-%d') GROUP BY hub_id ORDER BY views DESC LIMIT 15");
        const [allTime] = await db.query("SELECT hub_id, SUM(view_count) AS views, MIN(metric_date) AS since FROM public_page_view_daily WHERE page_surface = 'hub_root' GROUP BY hub_id ORDER BY views DESC LIMIT 15");
        return { last30, allTime };
      }));
      if (req.params.op === "table-counts") return res.json({ current: await withDb(process.env.DATABASE_URL, allTableCounts), manus: await withDb(process.env.MANUS_DATABASE_URL, allTableCounts) });
      if (req.params.op === "listings-zip-centroids-reset") return res.json(await withDb(process.env.DATABASE_URL, async db => { const [r] = await db.query("UPDATE directory_listings SET coordinateSource = NULL WHERE coordinateSource = 'zip_unresolved'") as unknown as [{ affectedRows: number }]; return { reset: r.affectedRows }; }));
      if (req.params.op === "listings-zip-centroids") return res.json(await withDb(process.env.DATABASE_URL, db => zipCentroidBatch(db)));
      if (req.params.op === "events-archive-past") return res.json(await withDb(process.env.DATABASE_URL, db => archivePastEvents(db, `events_archive_${new Date().toISOString().slice(0, 10).replace(/-/g, "")}`)));
      return res.status(404).json({ error: "unknown operation" });
    } catch (error) {
      return res.status(500).json({ error: error instanceof Error ? error.message.slice(0, 300) : "failed" });
    }
  });
}


type StaticListing = {
  id: string; name: string; type?: string; category: string; region: string; country: string; city?: string; state?: string;
  phone?: string; website?: string; description?: string; conditions?: string[]; services?: string[]; specialties?: string[];
  insurance?: string[]; languages?: string[]; address?: string; email?: string; verified?: boolean; featured?: boolean; rating?: number; reviews?: number;
};

/** One-off: copy the site's hard-coded listings into the database, skipping any already there (same name and country). */
async function importStaticListings(db: mysql.Connection, listings: StaticListing[], dryRun: boolean) {
  const key = (name: unknown, country: unknown) => `${String(name ?? "").trim().toLowerCase()}|${String(country ?? "").trim().toLowerCase()}`;
  const [rows] = await db.query("SELECT name, country, sourceId FROM directory_listings") as unknown as [Array<{ name: string; country: string; sourceId: string | null }>];
  const existing = new Set(rows.map(row => key(row.name, row.country)));
  const existingSource = new Set(rows.map(row => row.sourceId).filter(Boolean));
  const [columnRows] = await db.query("SHOW COLUMNS FROM directory_listings") as unknown as [Array<{ Field: string }>];
  const columns = new Set(columnRows.map(row => row.Field));
  const json = (value: unknown) => (Array.isArray(value) && value.length ? JSON.stringify(value) : null);
  const text = (value: unknown, max: number) => { const v = typeof value === "string" ? value.trim() : ""; return v ? v.slice(0, max) : null; };
  let inserted = 0, skipped = 0;
  for (const listing of listings) {
    const sourceId = `av-static-${listing.id}`.slice(0, 64);
    if (!listing?.name || existing.has(key(listing.name, listing.country)) || existingSource.has(sourceId)) { skipped += 1; continue; }
    existing.add(key(listing.name, listing.country));
    if (dryRun) { inserted += 1; continue; }
    const values: Record<string, unknown> = {
      sourceId, sourceType: "organization", name: text(listing.name, 512), type: "Organization", category: text(listing.category, 256) ?? "Disability Services",
      region: listing.region, country: text(listing.country, 128), state: text(listing.state, 128), city: text(listing.city, 256),
      address: text(listing.address, 512), phone: text(listing.phone, 64), email: text(listing.email, 320), website: text(listing.website, 1024),
      description: text(listing.description, 8000), services: json(listing.services), conditions: json(listing.conditions), specialties: json(listing.specialties),
      insurance: json(listing.insurance), languages: json(listing.languages), rating: listing.rating ? String(listing.rating).slice(0, 8) : null,
      reviews: Number(listing.reviews ?? 0) || 0, verified: listing.verified ? 1 : 0, featured: listing.featured ? 1 : 0,
    };
    const cols = Object.keys(values).filter(column => columns.has(column));
    await db.query(`INSERT INTO directory_listings (${cols.map(c => `\`${c}\``).join(", ")}) VALUES (${cols.map(() => "?").join(", ")})`, cols.map(c => values[c]));
    inserted += 1;
  }
  return { received: listings.length, inserted, skipped, dryRun };
}
