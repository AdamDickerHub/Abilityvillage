import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { createHash } from 'node:crypto';

dotenv.config({ quiet: true });
const args = process.argv.slice(2);
if (args[0] !== '--publish-approved-workbook' || !args[1] || !args[2]) {
  throw new Error('Manual use only: node scripts/import-approved-ny-dental-workbook.mjs --publish-approved-workbook <native-row-json> <audit-output-directory>');
}
const preparedPayload = await fs.readFile(args[1], 'utf8');
assert.equal(createHash('sha256').update(preparedPayload).digest('hex'), '5c989ef71013882a7f6267c0fb0b98613636def7cab2023c3bdce8edcea947d6', 'Only the exact prepared user-approved workbook payload may be imported.');
const data = JSON.parse(preparedPayload);
const sourcePrefix = 'ny-dental-workbook:2026-11-02:';
assert.equal(data.length, 181, 'The approved manifest contains exactly 181 entries.');
assert.equal(new Set(data.map(row => row.sourceId)).size, 181, 'Every workbook ID must be unique.');
for (const row of data) {
  assert.match(row.sourceId, /^ny-dental-workbook:2026-11-02:NY-\d{3}$/);
  assert.equal(row.state, 'NY'); assert.equal(row.region, 'usa'); assert.equal(row.country, 'United States');
  assert.equal(row.type, 'Professional'); assert.equal(row.verified, false); assert.equal(row.featured, false);
  assert.equal(row.insurance, '[]'); assert.equal(row.languages, '[]'); assert.equal(row.city, null);
  assert.match(row.website, /^https?:\/\//); assert.equal(row.sourceUrl, row.website);
  assert.equal(row.lat, undefined); assert.equal(row.lng, undefined); assert.equal(row.coordinateSource, undefined);
  assert.equal(row.email, undefined, 'No personal or appointment data is imported.');
}
if (!process.env.DATABASE_URL) throw new Error('Existing project database configuration is required.');
const connection = await mysql.createConnection(process.env.DATABASE_URL);
const output = path.resolve(args[2]);
await fs.mkdir(output, { recursive: true });
const ids = data.map(row => row.sourceId);
const columns = ['sourceId', 'name', 'type', 'category', 'region', 'country', 'state', 'city', 'phone', 'website', 'description', 'address', 'services', 'specialties', 'insurance', 'languages', 'conditions', 'verified', 'featured', 'sourceUrl'];
try {
  const [existing] = await connection.query('SELECT * FROM directory_listings WHERE sourceId IN (?)', [ids]);
  const [priorReviewed] = await connection.query("SELECT * FROM directory_listings WHERE sourceId LIKE 'dentistry-review:%' ORDER BY id");
  const [priorPrivate] = await connection.query('SELECT id, record_status, published_listing_id FROM dentistry_review_candidates ORDER BY id');
  await fs.writeFile(path.join(output, 'pre-import-snapshot.json'), JSON.stringify({ capturedAt: new Date().toISOString(), approvedScope: 'Exact user-supplied workbook inclusion approved 2026-11-06; no clinical verification, Firebase unlock, billing, or general-directory deletion.', sourcePrefix, existing, priorReviewed, priorPrivate }, null, 2) + '\n');
  console.log(`Prepared transaction for 181 approved workbook entries; ${existing.length} matching source IDs already present.`);
  await connection.beginTransaction();
  const fields = columns.map(column => '`' + column + '`').join(', ');
  // The only possible conflict is the exact, stable workbook sourceId. Existing
  // dentistry-review candidates and unrelated directory rows are never updated.
  const updates = columns.filter(column => column !== 'sourceId').map(column => '`' + column + '` = VALUES(`' + column + '`)').join(', ');
  await connection.query(`INSERT INTO directory_listings (${fields}) VALUES ? ON DUPLICATE KEY UPDATE ${updates}`, [data.map(row => columns.map(column => row[column]))]);
  const [published] = await connection.query('SELECT id, sourceId, state, type, verified, featured, insurance, languages, lat, lng, coordinateSource FROM directory_listings WHERE sourceId IN (?) ORDER BY sourceId', [ids]);
  assert.equal(published.length, 181);
  assert.deepEqual(new Set(published.map(row => row.sourceId)), new Set(ids));
  for (const row of published) {
    assert.equal(row.state, 'NY'); assert.equal(row.type, 'Professional'); assert.equal(Number(row.verified), 0);
    assert.equal(Number(row.featured), 0); assert.equal(row.insurance, '[]'); assert.equal(row.languages, '[]');
    assert.equal(row.lat, null); assert.equal(row.lng, null); assert.equal(row.coordinateSource, null);
  }
  const [afterReviewed] = await connection.query("SELECT * FROM directory_listings WHERE sourceId LIKE 'dentistry-review:%' ORDER BY id");
  const [afterPrivate] = await connection.query('SELECT id, record_status, published_listing_id FROM dentistry_review_candidates ORDER BY id');
  assert.deepEqual(afterReviewed, priorReviewed, 'Previous individually reviewed public listings must remain unchanged.');
  assert.deepEqual(afterPrivate, priorPrivate, 'Private review candidates must remain unchanged.');
  await connection.commit();
  await fs.writeFile(path.join(output, 'published-record-ids.json'), JSON.stringify({ completedAt: new Date().toISOString(), entries: published, previousReviewedUnchanged: true, privateCandidatesUnchanged: true, firebaseAccessed: false, billingChanged: false }, null, 2) + '\n');
  console.log('Committed exactly 181 workbook entries. All clinical verification flags OFF; prior public/private reviews unchanged; Firebase and billing untouched.');
} catch (error) {
  await connection.rollback();
  throw error;
} finally {
  await connection.end();
}
