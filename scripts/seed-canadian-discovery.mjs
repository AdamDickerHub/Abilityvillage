import mysql from "mysql2/promise";

const sources = [
  ["AB", "Alberta", "https://www.alberta.ca/alberta-supports"],
  ["BC", "British Columbia", "https://www.communitylivingbc.ca/"],
  ["MB", "Manitoba", "https://www.manitoba.ca/fs/imd/index.html"],
  ["NB", "New Brunswick", "https://www2.gnb.ca/content/gnb/en/contacts.html"],
  ["NL", "Newfoundland and Labrador", "https://www.gov.nl.ca/hcs/findhealthservices/in-your-community/"],
  ["NS", "Nova Scotia", "https://novascotia.ca/coms/department/contact/index.html"],
  ["NT", "Northwest Territories", "https://www.hss.gov.nt.ca/en/services/services-persons-disabilities"],
  ["NU", "Nunavut", "https://www.gov.nu.ca/en/social-supports/income-assistance-office-list"],
  ["ON", "Ontario", "https://www.ontario.ca/page/people-disabilities"],
  ["PE", "Prince Edward Island", "https://www.princeedwardisland.ca/en/information/social-development-and-seniors/211-pei"],
  ["QC", "Quebec", "https://www.quebec.ca/en/health/health-system-and-services/service-organization/clsc"],
  ["SK", "Saskatchewan", "https://www.saskhealthauthority.ca/facilities-locations"],
  ["YT", "Yukon", "https://yukon.ca/en/health-and-wellness/care-services/find-services-if-you-have-disability"],
];

const apiKey = process.env.FIRECRAWL_API_KEY;
const databaseUrl = process.env.DATABASE_URL;
if (!apiKey || !databaseUrl) throw new Error("FIRECRAWL_API_KEY and DATABASE_URL are required.");

const connection = await mysql.createConnection(databaseUrl);
let inserted = 0;
const report = [];

try {
  for (const [code, province, sourceUrl] of sources) {
    const domain = new URL(sourceUrl).hostname.replace(/^www\./, "");
    const response = await fetch("https://api.firecrawl.dev/v1/search", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: `disability services ${province} site:${domain}`, limit: 3 }),
    });
    if (!response.ok) { report.push({ code, inserted: 0, status: `search ${response.status}` }); continue; }
    const payload = await response.json();
    const items = Array.isArray(payload?.data) ? payload.data : [];
    let provinceInserted = 0;
    for (const item of items) {
      if (!item?.url || !item?.title || item.url === sourceUrl) continue;
      const [existing] = await connection.execute("SELECT id FROM canadian_discovery_candidates WHERE candidate_url = ? LIMIT 1", [item.url]);
      if (existing.length) continue;
      await connection.execute(
        `INSERT INTO canadian_discovery_candidates
          (province_code, candidate_name, candidate_url, source_title, source_url, summary, discovery_method, status)
         VALUES (?, ?, ?, ?, ?, ?, 'official_source_search', 'pending_review')`,
        [code, String(item.title).slice(0, 256), String(item.url).slice(0, 512), `${province} official service source`, sourceUrl, String(item.description ?? "Official-source discovery candidate. Review independently before any contact or listing decision.").slice(0, 3000)],
      );
      inserted += 1;
      provinceInserted += 1;
    }
    report.push({ code, inserted: provinceInserted, status: "review only" });
  }
  console.log(JSON.stringify({ inserted, report }, null, 2));
} finally {
  await connection.end();
}
