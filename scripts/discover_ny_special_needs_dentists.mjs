import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const apiKey = process.env.FIRECRAWL_API_KEY;

if (!apiKey) {
  throw new Error("FIRECRAWL_API_KEY is required for this review-first discovery run.");
}

const queries = [
  "special needs dentist New York NY sedation",
  "autism developmental disabilities dentist New York NY",
  "special needs dentistry Long Island NY",
  "special needs dentist Westchester New York",
  "special needs dentistry Albany NY",
  "special needs dentist Rochester NY",
  "special needs dentist Buffalo NY",
  "special needs dentist Syracuse NY",
  "hospital dentistry special needs New York",
  "oral surgery special needs dental New York",
];

const excludedDomains = new Set([
  "facebook.com", "instagram.com", "linkedin.com", "yelp.com", "healthgrades.com",
  "zocdoc.com", "mapquest.com", "youtube.com", "x.com", "twitter.com",
]);

const text = (value) => String(value ?? "").replace(/\s+/g, " ").trim();
const domainOf = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; }
};
const has = (value, pattern) => pattern.test(value);

function extractEvidence(result, query) {
  const sourceUrl = text(result.url);
  const sourceTitle = text(result.title) || domainOf(sourceUrl);
  const corpus = text([result.description, result.markdown, result.content].filter(Boolean).join(" "));
  const domain = domainOf(sourceUrl);

  const specialNeeds = has(corpus, /special needs|special care|developmental disabilit|autism|intellectual disabilit|patients? with disabilit/i);
  const sedation = [
    has(corpus, /nitrous oxide|laughing gas/i) && "nitrous oxide",
    has(corpus, /oral sedation/i) && "oral sedation",
    has(corpus, /IV sedation|intravenous sedation/i) && "IV sedation",
    has(corpus, /general anesthesia/i) && "general anesthesia",
  ].filter(Boolean);
  const oralSurgery = has(corpus, /oral surgery|oral surgeon|tooth extraction|surgical extraction|surgical dentistry/i);
  const waitInfo = has(corpus, /waitlist|wait list|new patients|accepting new patients|schedule (an |a )?consultation|request an appointment/i);

  if (!sourceUrl || !domain || excludedDomains.has(domain) || !specialNeeds) return null;

  const services = [
    "Special-needs / disability-informed dental care",
    ...sedation.map(item => `Published sedation option: ${item}`),
    ...(oralSurgery ? ["Published oral-surgery or extraction service"] : []),
    ...(waitInfo ? ["Published intake or scheduling information (not a stated wait time)"] : []),
  ];

  const evidenceBits = [
    `Special-needs experience: stated on source.`,
    `Sedation: ${sedation.length ? sedation.join(", ") : "not stated on reviewed source"}.`,
    `Oral surgery: ${oralSurgery ? "stated on source" : "not stated on reviewed source"}.`,
    `Wait time: ${waitInfo ? "source includes intake or scheduling language; no wait duration inferred" : "not published — call to ask"}.`,
  ];

  return {
    region: "usa",
    country: "United States",
    subdivision: "NY",
    candidateType: "professional",
    candidateName: sourceTitle.slice(0, 256),
    candidateUrl: sourceUrl.slice(0, 512),
    sourceTitle: sourceTitle.slice(0, 256),
    sourceUrl: sourceUrl.slice(0, 512),
    sourceDomain: domain.slice(0, 256),
    searchQuery: query.slice(0, 512),
    services,
    summary: `${evidenceBits.join(" ")} Source summary: ${text(result.description).slice(0, 650)}`.slice(0, 3500),
  };
}

async function search(query) {
  const response = await fetch("https://api.firecrawl.dev/v2/search", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      limit: 10,
      sources: ["web"],
      scrapeOptions: { formats: [{ type: "markdown" }] },
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!response.ok) {
    throw new Error(`Firecrawl search failed for ${query}: ${response.status} ${await response.text()}`);
  }
  const body = await response.json();
  const results = Array.isArray(body?.data?.web) ? body.data.web : Array.isArray(body?.data) ? body.data : [];
  return results.map(item => extractEvidence(item, query)).filter(Boolean);
}

const batches = [];
for (const query of queries) {
  batches.push(...await search(query));
}

const candidates = [...new Map(batches.map(candidate => [candidate.candidateUrl, candidate])).values()]
  .sort((a, b) => a.candidateName.localeCompare(b.candidateName));

const outputDir = "/home/ubuntu/abilityhub/discovery-output";
await mkdir(outputDir, { recursive: true });
const output = {
  collectedAt: new Date().toISOString(),
  scope: "New York special-needs dentistry; private review candidates only",
  queries,
  candidateCount: candidates.length,
  candidates,
};
await writeFile(join(outputDir, "ny-special-needs-dentistry-firecrawl.json"), JSON.stringify(output, null, 2));
console.log(JSON.stringify({ candidateCount: candidates.length, output: join(outputDir, "ny-special-needs-dentistry-firecrawl.json") }));
