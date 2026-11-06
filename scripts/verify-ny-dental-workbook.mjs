import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';
const output = '/home/ubuntu/reports/ny-dental-workbook/public-verification.json';
const expectedCounts = { 'developmental-intellectual': 164, physical: 32, neurological: 14, cognitive: 14, 'sensory-communication': 30, 'complex-medical': 29, general: 8 };
const origins = ['https://abilityvillage.com', 'https://dental.abilityvillage.com'];
const route = '/dentistry/new-york';
async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000), redirect: 'follow' });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response;
}
async function query(origin, input) {
  const url = new URL('/api/trpc/nyDentalWorkbook.search', origin);
  url.searchParams.set('batch', '1'); url.searchParams.set('input', JSON.stringify({ '0': { json: input } }));
  const json = await (await get(url)).json();
  if (json[0]?.error) throw new Error(JSON.stringify(json[0].error));
  const data = json[0]?.result?.data?.json;
  assert(data?.databaseAvailable, 'The live database must be available.');
  return data;
}
const evidence = [];
for (const origin of origins) {
  const response = await get(origin + route); const html = await response.text();
  assert.equal(new URL(response.url).origin, origin); assert.equal(new URL(response.url).pathname, route);
  assert.match(html, /New York Special-Needs Dental Directory/);
  assert(html.includes('https://abilityvillage.com/dentistry/new-york'));
  const all = await query(origin, {}); assert.equal(all.total, 181); assert.equal(all.collectionTotal, 181);
  assert.deepEqual(all.categoryCounts, expectedCounts);
  for (const [category, count] of Object.entries(expectedCounts)) assert.equal((await query(origin, { category })).total, count);
  assert.equal((await query(origin, { category: 'developmental-intellectual', evidence: 'provider' })).total, 47);
  assert.equal((await query(origin, { category: 'developmental-intellectual', evidence: 'directory' })).total, 117);
  for (const input of [{ insurance: 'Medicaid' }, { insurance: 'yes' }, { telehealth: 'yes' }, { telehealth: 'no' }, { newPatients: 'yes' }]) assert.equal((await query(origin, input)).total, 0);
  assert.equal((await query(origin, { insurance: 'unknown' })).total, 181);
  assert.equal((await query(origin, { newPatients: 'no' })).total, 1);
  const ids = [];
  for (let offset = 0; offset < 181; offset += 50) {
    const page = await query(origin, { offset, limit: 50 });
    for (const record of page.results) {
      assert.match(record.sourceId, /^ny-dental-workbook:2026-11-02:NY-\d{3}$/);
      assert.equal(record.insurance, 'unknown'); assert.equal(record.telehealth, 'unknown'); assert.equal(record.workbookReviewed, '2026-11-02');
      assert(Number.isInteger(record.listingId) && record.listingId > 0);
      ids.push(record.workbookId);
    }
  }
  assert.equal(ids.length, 181); assert.equal(new Set(ids).size, 181);
  evidence.push({ origin, trustedHttps: true, correctCanonical: true, total: all.total, categoryCounts: all.categoryCounts, exactUniqueIds: ids.length, unsupportedInsuranceTelehealthAndAcceptanceReturnZero: true });
  console.log(`${origin}: 181 exact unique entries; all category counts and unknown-state safeguards pass.`);
}
await fs.mkdir('/home/ubuntu/reports/ny-dental-workbook', { recursive: true });
await fs.writeFile(output, JSON.stringify({ checkedAt: new Date().toISOString(), results: evidence }, null, 2) + '\n');
console.log('Saved', output);
