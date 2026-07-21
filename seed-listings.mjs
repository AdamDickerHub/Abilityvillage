/**
 * seed-listings.mjs
 * Inserts all directory listings from the JSON chunk files into the MySQL database.
 * Run with: node seed-listings.mjs
 * Safe to re-run — uses INSERT IGNORE on sourceId to avoid duplicates.
 */
import 'dotenv/config';
import mysql from 'mysql2/promise';
import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, 'client/src/data');

const DB_URL = process.env.DATABASE_URL;
if (!DB_URL) {
  console.error('DATABASE_URL not set');
  process.exit(1);
}

const url = new URL(DB_URL);
const conn = await mysql.createConnection({
  host: url.hostname,
  port: parseInt(url.port || '3306'),
  user: url.username,
  password: url.password,
  database: url.pathname.slice(1),
  ssl: { rejectUnauthorized: false },
  multipleStatements: false,
});

console.log('Connected to database');

const [countRows] = await conn.execute('SELECT COUNT(*) as cnt FROM directory_listings');
console.log(`Existing rows: ${countRows[0].cnt}`);

// Clear existing rows to allow clean re-seed
await conn.execute('DELETE FROM directory_listings');
console.log('Cleared existing rows');

// Helper to safely get a string value, never undefined
const s = (v, maxLen = 511) => {
  if (v === undefined || v === null) return null;
  return String(v).slice(0, maxLen) || null;
};

const arr = (v) => {
  if (!v || !Array.isArray(v)) return '[]';
  return JSON.stringify(v.map(x => String(x || '')).filter(Boolean).slice(0, 10));
};

// Load all JSON chunk files
const chunkFiles = readdirSync(DATA_DIR)
  .filter(f => f.match(/^listingsChunk\d+\.json$/))
  .sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]));

console.log(`Found ${chunkFiles.length} JSON chunk files`);

let totalInserted = 0;
const BATCH_SIZE = 200;

for (const chunkFile of chunkFiles) {
  const filePath = join(DATA_DIR, chunkFile);
  const data = JSON.parse(readFileSync(filePath, 'utf8'));
  
  process.stdout.write(`Processing ${chunkFile} (${data.length} rows)...`);
  
  for (let i = 0; i < data.length; i += BATCH_SIZE) {
    const batch = data.slice(i, i + BATCH_SIZE);
    
    const rows = batch.map(l => {
      const type = l.type === 'Professional' ? 'Professional' : 'Organization';
      return [
        s(l.id, 63),                              // sourceId
        s(l.name, 511) || 'Unknown',              // name
        type,                                      // type
        s(l.category, 127) || 'Disability Services', // category
        s(l.region, 63) || 'usa',                 // region
        s(l.country, 127),                        // country
        s(l.state, 63),                           // state
        s(l.city, 127),                           // city
        s(l.phone, 63),                           // phone
        s(l.website, 511),                        // website
        s(l.description, 65535),                  // description
        s(l.address, 65535),                      // address
        arr(l.services),                          // services
        arr(l.specialties),                       // specialties
        arr(l.insurance),                         // insurance
        arr(l.languages),                         // languages
        arr(l.conditions),                        // conditions
        l.verified ? 1 : 0,                       // verified
        l.featured ? 1 : 0,                       // featured
        s(String(l.rating ?? 4.0), 7),            // rating
        parseInt(l.reviews ?? 0) || 0,            // reviews
      ];
    });
    
    const placeholders = rows.map(() => '(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)').join(',');
    const flatValues = rows.flat();
    
    try {
      const [result] = await conn.execute(
        `INSERT IGNORE INTO directory_listings 
         (sourceId, name, type, category, region, country, state, city, phone, website, 
          description, address, services, specialties, insurance, languages, conditions,
          verified, featured, rating, reviews)
         VALUES ${placeholders}`,
        flatValues
      );
      totalInserted += result.affectedRows;
    } catch (err) {
      console.error(`\n  Error at ${chunkFile} offset ${i}: ${err.message}`);
      // Log the first problematic row for debugging
      if (rows[0]) {
        const badIdx = rows[0].findIndex(v => v === undefined);
        if (badIdx >= 0) console.error(`  Undefined at column index ${badIdx}`);
      }
    }
    
    process.stdout.write(`\r  ${Math.min(i + BATCH_SIZE, data.length)}/${data.length} | total inserted: ${totalInserted}    `);
  }
  console.log('');
}

const [finalRows] = await conn.execute('SELECT COUNT(*) as cnt FROM directory_listings');
const [byRegion] = await conn.execute(
  'SELECT region, COUNT(*) as cnt FROM directory_listings GROUP BY region ORDER BY cnt DESC'
);

console.log(`\n✓ Done! Total rows: ${finalRows[0].cnt}`);
console.log('\nBy region:');
byRegion.forEach(r => console.log(`  ${r.region}: ${r.cnt}`));

await conn.end();
