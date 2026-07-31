import { getDb } from './server/db';

async function main() {
  const db = await getDb();
  
  // Check if table exists
  const [rows] = await db.execute("SHOW TABLES LIKE 'directory_listings'") as any;
  console.log('Table exists?', rows.length > 0 ? 'YES' : 'NO');
  
  if (rows.length === 0) {
    console.log('Creating directory_listings table...');
    await db.execute(`
      CREATE TABLE \`directory_listings\` (
        \`id\` int AUTO_INCREMENT NOT NULL,
        \`sourceId\` varchar(64),
        \`sourceType\` enum('organization','professional') NOT NULL,
        \`name\` varchar(512) NOT NULL,
        \`type\` varchar(128),
        \`category\` varchar(256),
        \`region\` varchar(64) NOT NULL DEFAULT 'usa',
        \`country\` varchar(128) DEFAULT 'United States',
        \`stateCode\` varchar(8),
        \`city\` varchar(256),
        \`address\` varchar(512),
        \`zipCode\` varchar(16),
        \`phone\` varchar(64),
        \`email\` varchar(320),
        \`website\` varchar(1024),
        \`description\` text,
        \`services\` text,
        \`ageGroups\` text,
        \`conditions\` text,
        \`lat\` varchar(32),
        \`lng\` varchar(32),
        \`rating\` varchar(8),
        \`verified\` boolean NOT NULL DEFAULT false,
        \`featured\` boolean NOT NULL DEFAULT false,
        \`createdAt\` timestamp NOT NULL DEFAULT (now()),
        CONSTRAINT \`directory_listings_id\` PRIMARY KEY(\`id\`)
      )
    `);
    console.log('Table created successfully!');
    
    // Add indexes for common queries
    await db.execute("CREATE INDEX idx_dl_region ON directory_listings(region)");
    await db.execute("CREATE INDEX idx_dl_state ON directory_listings(stateCode)");
    await db.execute("CREATE INDEX idx_dl_source_type ON directory_listings(sourceType)");
    await db.execute("CREATE FULLTEXT INDEX idx_dl_fulltext ON directory_listings(name, description, city)");
    console.log('Indexes created!');
  } else {
    console.log('Table already exists, checking row count...');
    const [countRows] = await db.execute("SELECT COUNT(*) as cnt FROM directory_listings") as any;
    console.log('Current row count:', countRows[0].cnt);
  }
  
  process.exit(0);
}

main().catch(e => { console.error(e); process.exit(1); });
