import mysql from "mysql2/promise";

const sources = [
  ["QC", "Quebec", "https://www.quebec.ca/en/health/health-system-and-services/service-organization/clsc"],
  ["SK", "Saskatchewan", "https://www.saskhealthauthority.ca/facilities-locations"],
  ["YT", "Yukon", "https://yukon.ca/en/health-and-wellness/care-services/find-services-if-you-have-disability"],
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const apiKey = process.env.FIRECRAWL_API_KEY;
const databaseUrl = process.env.DATABASE_URL;
if (!apiKey || !databaseUrl) throw new Error("FIRECRAWL_API_KEY and DATABASE_URL are required.");

const connection = await mysql.createConnection(databaseUrl);
const report = [];

try {
  for (const [code, province, sourceUrl] of sources) {
    const domain = new URL(sourceUrl).hostname.replace(/^www\./, "");
    const response = await fetch("https://api.firecrawl.dev/v1/search", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: `disability services ${province} site:${domain}`, limit: 3 }),
    });
    if (!response.ok) { report.push({ code, inserted: 0, status: `search ${response.status}` }); await wait(12_000); continue; }
    const payload = await response.json();
    const results = Array.isArray(payload?.data) ? payload.data : [];
    let inserted = 0;
    for (const result of results) {
      if (!result?.url || !result?.title || result.url === sourceUrl) continue;
      const [existing] = await connection.execute("SELECT id FROM canadian_discovery_candidates WHERE candidate_url = ? LIMIT 1", [result.url]);
      if (existing.length) continue;
      await connection.execute(
        `INSERT INTO canadian_discovery_candidates
          (province_code, candidate_name, candidate_url, source_title, source_url, summary, discovery_method, status)
         VALUES (?, ?, ?, ?, ?, ?, 'official_source_retry', 'pending_review')`,
        [code, String(result.title).slice(0, 256), String(result.url).slice(0, 512), `${province} official service source`, sourceUrl, String(result.description ?? "Official-source discovery candidate. Review independently before any contact or listing decision.").slice(0, 3000)],
      );
      inserted += 1;
    }
    report.push({ code, inserted, status: "review only" });
    await wait(12_000);
  }
  console.log(JSON.stringify({ report }, null, 2));
} finally {
  await connection.end();
}
