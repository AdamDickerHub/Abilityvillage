import { getDb } from './server/db';

async function main() {
  const db = await getDb();
  
  // Check counts by type
  const [typeRows] = await db.execute("SELECT sourceType, COUNT(*) as cnt FROM directory_listings GROUP BY sourceType") as any;
  console.log('Counts by type:', typeRows);
  
  // Check region distribution
  const [regionRows] = await db.execute("SELECT region, COUNT(*) as cnt FROM directory_listings GROUP BY region ORDER BY cnt DESC LIMIT 10") as any;
  console.log('Top regions:', regionRows);
  
  // Check a sample
  const [sample] = await db.execute("SELECT id, sourceId, sourceType, name, stateCode, city, category FROM directory_listings LIMIT 3") as any;
  console.log('Sample rows:', JSON.stringify(sample, null, 2));
  
  // Check if we need more records (we have 39505 new ones from export)
  const [total] = await db.execute("SELECT COUNT(*) as cnt FROM directory_listings") as any;
  console.log('\nTotal rows:', total[0].cnt);
  console.log('Expected from export: 39505 (10534 orgs + 28971 profs)');
  
  process.exit(0);
}

main().catch(e => { console.error(e); process.exit(1); });
