import { readFile } from "node:fs/promises";
import mysql from "mysql2/promise";

const inputPath = "/home/ubuntu/abilityhub/discovery-output/ny-special-needs-dentistry-firecrawl.json";
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) throw new Error("DATABASE_URL is required for the private candidate import.");

const payload = JSON.parse(await readFile(inputPath, "utf8"));
const candidates = Array.isArray(payload.candidates) ? payload.candidates : [];
const connection = await mysql.createConnection(databaseUrl);

let insertedOrUpdated = 0;
for (const candidate of candidates) {
  await connection.execute(
    `INSERT INTO global_discovery_candidates
      (region, country, subdivision, candidate_type, candidate_name, candidate_url, source_title, source_url, source_domain, search_query, summary, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_review')
     ON DUPLICATE KEY UPDATE
       source_title = IF(status = 'pending_review', VALUES(source_title), source_title),
       source_url = IF(status = 'pending_review', VALUES(source_url), source_url),
       source_domain = IF(status = 'pending_review', VALUES(source_domain), source_domain),
       search_query = IF(status = 'pending_review', VALUES(search_query), search_query),
       summary = IF(status = 'pending_review', VALUES(summary), summary)`,
    [
      candidate.region,
      candidate.country,
      candidate.subdivision,
      candidate.candidateType,
      candidate.candidateName,
      candidate.candidateUrl,
      candidate.sourceTitle,
      candidate.sourceUrl,
      candidate.sourceDomain,
      candidate.searchQuery,
      `${candidate.summary}\n\nPublished service signals: ${candidate.services.join("; ")}`,
    ],
  );
  insertedOrUpdated += 1;
}

const [rows] = await connection.execute(
  `SELECT COUNT(*) AS total
   FROM global_discovery_candidates
   WHERE country = 'United States' AND subdivision = 'NY' AND status = 'pending_review'`,
);
await connection.end();

console.log(JSON.stringify({ imported: insertedOrUpdated, pendingNewYorkCandidates: rows[0].total }));
