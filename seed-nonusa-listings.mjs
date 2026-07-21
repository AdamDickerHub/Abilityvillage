/**
 * Seed non-USA listings from static chunk files into the database.
 * Reads listingsChunk1–5 (Africa, South America, Middle East, Asia-Pacific)
 * and listingsChunk6 (Canada, UK, Europe) then batch-inserts them.
 */
import "dotenv/config";
import mysql from "mysql2/promise";
import { readFileSync } from "fs";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read all non-USA chunk JSON files
const DATA_DIR = path.join(__dirname, "client/src/data");

function readJsonChunk(filename) {
  try {
    const raw = readFileSync(path.join(DATA_DIR, filename), "utf8");
    return JSON.parse(raw);
  } catch (e) {
    console.warn(`Could not read ${filename}:`, e.message);
    return [];
  }
}

// Chunk files 1-5 are the non-USA regions (Africa, South America, ME, APAC)
// Chunk file 6 is Canada, UK, Europe from the original listings_full.ts
const chunkFiles = [
  "listingsChunk1.json",
  "listingsChunk2.json",
  "listingsChunk3.json",
  "listingsChunk4.json",
  "listingsChunk5.json",
  "listingsChunk6.json",
];

const allListings = [];
for (const file of chunkFiles) {
  const data = readJsonChunk(file);
  console.log(`  ${file}: ${data.length} listings`);
  allListings.push(...data);
}

// Filter out USA listings (already in DB)
const nonUsaListings = allListings.filter(l => l.region !== "usa");
console.log(`\nTotal non-USA listings to insert: ${nonUsaListings.length}`);

const DB_URL = process.env.DATABASE_URL;
if (!DB_URL) {
  console.error("DATABASE_URL not set");
  process.exit(1);
}

// Parse DATABASE_URL: mysql://user:pass@host:port/dbname
const url = new URL(DB_URL);
const connection = await mysql.createConnection({
  host: url.hostname,
  port: parseInt(url.port || "3306"),
  user: url.username,
  password: url.password,
  database: url.pathname.slice(1),
  ssl: { rejectUnauthorized: false },
});

console.log("Connected to database");

// Check existing count
const [existingRows] = await connection.execute(
  "SELECT COUNT(*) as cnt FROM directory_listings WHERE region != 'usa'"
);
const existingCount = existingRows[0].cnt;
console.log(`Existing non-USA rows in DB: ${existingCount}`);

if (existingCount > 100) {
  console.log("Non-USA listings already seeded. Skipping.");
  await connection.end();
  process.exit(0);
}

// Batch insert
const BATCH_SIZE = 200;
let inserted = 0;
let skipped = 0;

for (let i = 0; i < nonUsaListings.length; i += BATCH_SIZE) {
  const batch = nonUsaListings.slice(i, i + BATCH_SIZE);
  const values = batch.map(l => [
    l.id ?? null,
    l.name ?? null,
    l.type ?? "organization",
    l.region ?? null,
    l.country ?? null,
    l.state ?? null,
    l.city ?? null,
    l.address ?? null,
    l.phone ?? null,
    l.email ?? null,
    l.website ?? null,
    l.description ?? null,
    Array.isArray(l.services) ? l.services.join(",") : (l.services ?? null),
    Array.isArray(l.conditions) ? l.conditions.join(",") : (l.conditions ?? null),
    l.rating ?? null,
    l.reviews ?? l.reviewCount ?? null,
    l.lat ?? null,
    l.lng ?? null,
    l.imageUrl ?? null,
    l.verified ? 1 : 0,
  ]);

  try {
    await connection.query(
      `INSERT IGNORE INTO directory_listings
        (source_id, name, type, region, country, state, city, address, phone, email, website, description, services, conditions, rating, reviews, lat, lng, image_url, verified)
       VALUES ?`,
      [values]
    );
    inserted += batch.length;
    if (i % 1000 === 0) {
      process.stdout.write(`\r  Inserted ${inserted}/${nonUsaListings.length}...`);
    }
  } catch (err) {
    console.error(`\nBatch error at offset ${i}:`, err.message);
    skipped += batch.length;
  }
}

console.log(`\n\nDone! Inserted ${inserted}, skipped ${skipped}`);

// Verify final count
const [finalRows] = await connection.execute(
  "SELECT region, COUNT(*) as cnt FROM directory_listings GROUP BY region ORDER BY cnt DESC"
);
console.log("\nFinal counts by region:");
for (const row of finalRows) {
  console.log(`  ${row.region}: ${row.cnt}`);
}

await connection.end();
