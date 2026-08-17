import mysql from "mysql2/promise";

const API_URL = "https://api.firecrawl.dev/v1/search";
const RESULTS_PER_QUERY = 10;
const MAX_QUERIES = Number(process.env.MAX_QUERIES ?? 6);
const DELAY_MS = Number(process.env.FIRECRAWL_DELAY_MS ?? 15_000);
const PROFESSIONAL_TARGET = Number(process.env.PROFESSIONAL_TARGET ?? 100);
const ONLY_COUNTRY = process.env.ONLY_COUNTRY?.trim().toLowerCase();
const DISCOVERY_MODE = process.env.DISCOVERY_MODE?.trim().toLowerCase();

const TARGETS = [
  ["usa", "United States"],
  ["africa", "South Africa"], ["africa", "Kenya"], ["africa", "Nigeria"], ["africa", "Ghana"], ["africa", "Uganda"], ["africa", "Tanzania"], ["africa", "Egypt"], ["africa", "Morocco"],
  ["europe", "United Kingdom"], ["europe", "Ireland"], ["europe", "Germany"], ["europe", "France"], ["europe", "Spain"], ["europe", "Italy"], ["europe", "Netherlands"], ["europe", "Sweden"], ["europe", "Poland"], ["europe", "Romania"], ["europe", "Portugal"], ["europe", "Belgium"],
  ["asia-pacific", "India"], ["asia-pacific", "Philippines"], ["asia-pacific", "Australia"], ["asia-pacific", "New Zealand"],
];

const professionalTopics = [
  "occupational therapist disability services", "speech language therapist disability services", "physiotherapist disability services", "clinical psychologist disability services",
  "special education professional disability support", "autism specialist therapist", "developmental disability clinician", "behavioral therapist disability support",
  "pediatric rehabilitation professional", "assistive technology specialist", "social worker disability services", "inclusive education specialist",
  "rehabilitation physician disability services", "audiologist hearing disability services", "pediatrician developmental disability services", "psychotherapist disability support",
  "orthotist prosthetist mobility disability services", "special needs nurse disability services", "disability employment specialist", "low vision rehabilitation professional",
];
const organizationTopics = [
  "disability support organization services directory", "autism support organization", "inclusive education organization", "disability rights organization", "parent disability support group",
];
const supportGroupTopics = [
  "disability peer support group official", "autism parent support group official", "caregiver disability support group official", "disability family support network official",
];
const countrySpecificProfessionalTopics = {
  Italy: [
    "Associazione Italiana Terapisti Occupazionali AITO directory",
    "Italian speech language therapist professional association directory",
    "Italy developmental neuropsychiatry disability clinic directory",
    "Italian physiotherapy professional association disability rehabilitation directory",
  ],
  Netherlands: [
    "Ergotherapie Nederland occupational therapist directory disability",
    "Netherlands intellectual disability physician professional association directory",
    "Dutch speech language therapist professional association disability directory",
    "Netherlands rehabilitation physician disability clinic directory",
  ],
  Romania: [
    "Professional Association of Occupational Therapists from Romania directory",
    "Romania Professional Association of Social Assistance disability services directory",
    "Romania rehabilitation medicine disability clinic directory",
    "Romanian speech language therapist professional association directory",
  ],
  Sweden: [
    "Swedish Association of Occupational Therapists disability directory",
    "Sweden Disability Rights Federation member organization directory",
    "Sweden rehabilitation medicine disability clinic directory",
    "Sweden speech language therapist professional association directory",
  ],
};

if (!process.env.FIRECRAWL_API_KEY) throw new Error("FIRECRAWL_API_KEY is not configured");
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured");

const db = await mysql.createConnection(process.env.DATABASE_URL);

const pause = (milliseconds) => new Promise(resolve => setTimeout(resolve, milliseconds));

function domainFromUrl(value) {
  try { return new URL(value).hostname.replace(/^www\./, ""); } catch { return null; }
}

async function discover(query) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, limit: RESULTS_PER_QUERY }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`Firecrawl search failed (${response.status})`);
  const body = await response.json();
  return body.success && Array.isArray(body.data) ? body.data : [];
}

let searches = 0;
let inserted = 0;
let duplicates = 0;
const errors = [];

for (const [region, country] of TARGETS) {
  if (ONLY_COUNTRY && country.toLowerCase() !== ONLY_COUNTRY) continue;
  for (const [candidateType, candidateSubtype, topics] of [["professional", null, professionalTopics], ["organization", null, organizationTopics], ["organization", "support_group", supportGroupTopics]]) {
    if (DISCOVERY_MODE === "support-groups" && candidateSubtype !== "support_group") continue;
    const countryTopics = candidateType === "professional"
      ? [...topics, ...(countrySpecificProfessionalTopics[country] ?? [])]
      : topics;
    for (const topic of countryTopics) {
    if (searches >= MAX_QUERIES) break;
    const [priorRows] = await db.execute(
      "SELECT COUNT(*) AS total FROM global_discovery_candidates WHERE country = ? AND candidate_type = ? AND (candidate_subtype <=> ?)",
      [country, candidateType, candidateSubtype],
    );
    if (candidateType === "professional" && Number(priorRows[0]?.total ?? 0) >= PROFESSIONAL_TARGET) break;
    const query = `${country} ${topic} official directory`;
    const [queryRows] = await db.execute(
      "SELECT id FROM global_discovery_candidates WHERE search_query = ? LIMIT 1",
      [query],
    );
    if (queryRows.length) continue;
    try {
      const results = await discover(query);
      searches += 1;
      for (const result of results) {
        if (!result?.url || !result?.title) continue;
        const [existing] = await db.execute("SELECT id FROM global_discovery_candidates WHERE candidate_url = ? LIMIT 1", [result.url]);
        if (existing.length) { duplicates += 1; continue; }
        await db.execute(
          `INSERT INTO global_discovery_candidates
            (region, country, candidate_type, candidate_subtype, candidate_name, candidate_url, source_title, source_url, source_domain, search_query, summary, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_review')`,
          [
            region, country, candidateType, candidateSubtype, String(result.title).slice(0, 256), String(result.url).slice(0, 512),
            `Firecrawl research: ${country}`, String(result.url).slice(0, 512), domainFromUrl(result.url), query,
            String(result.description ?? "Candidate discovered through a controlled research query. Verify organizational identity, location, services, and credentials before creating any draft or publishing.").slice(0, 8000),
          ],
        );
        inserted += 1;
      }
    } catch (error) {
      errors.push({ country, candidateType, message: error instanceof Error ? error.message : String(error) });
      if (String(error).includes("429")) break;
    }
    await pause(DELAY_MS);
    }
    if (searches >= MAX_QUERIES) break;
  }
  if (searches >= MAX_QUERIES) break;
}

await db.end();
console.log(JSON.stringify({ searches, inserted, duplicates, errors, notice: "Every result is a private candidate with pending_review status. No listing was created, contacted, or published." }, null, 2));
