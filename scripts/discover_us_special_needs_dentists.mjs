import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const apiKey = process.env.FIRECRAWL_API_KEY;
if (!apiKey) throw new Error("FIRECRAWL_API_KEY is required for this review-first discovery run.");

const allStates = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
];
const requestedCodes = new Set((process.env.STATE_CODES ?? "").split(",").map(value => value.trim().toUpperCase()).filter(Boolean));
const states = requestedCodes.size > 0
  ? allStates.filter(([code]) => requestedCodes.has(code))
  : allStates;
if (states.length === 0) throw new Error("No valid state codes were selected.");
const requestDelayMs = Math.max(0, Number(process.env.REQUEST_DELAY_MS ?? "2500"));
const outputSuffix = (process.env.OUTPUT_SUFFIX ?? "").replace(/[^a-z0-9_-]/gi, "");

const excludedDomains = new Set(["facebook.com", "instagram.com", "linkedin.com", "yelp.com", "healthgrades.com", "zocdoc.com", "mapquest.com", "youtube.com", "x.com", "twitter.com"]);
const text = (value) => String(value ?? "").replace(/\s+/g, " ").trim();
const domainOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; } };
const has = (value, pattern) => pattern.test(value);

function extractEvidence(result, query, code) {
  const sourceUrl = text(result.url);
  const sourceTitle = text(result.title) || domainOf(sourceUrl);
  const corpus = text([result.description, result.markdown, result.content].filter(Boolean).join(" "));
  const domain = domainOf(sourceUrl);
  const specialNeeds = has(corpus, /special needs|special care|developmental disabilit|autism|intellectual disabilit|patients? with disabilit/i);
  const sedation = [has(corpus, /nitrous oxide|laughing gas/i) && "nitrous oxide", has(corpus, /oral sedation/i) && "oral sedation", has(corpus, /IV sedation|intravenous sedation/i) && "IV sedation", has(corpus, /general anesthesia/i) && "general anesthesia"].filter(Boolean);
  const oralSurgery = has(corpus, /oral surgery|oral surgeon|tooth extraction|surgical extraction|surgical dentistry/i);
  const intake = has(corpus, /waitlist|wait list|new patients|accepting new patients|schedule (an |a )?consultation|request an appointment/i);
  if (!sourceUrl || !domain || excludedDomains.has(domain) || !specialNeeds) return null;

  const services = [
    "Special-needs / disability-informed dental care",
    ...sedation.map((item) => `Published sedation option: ${item}`),
    ...(oralSurgery ? ["Published oral-surgery or extraction service"] : []),
    ...(intake ? ["Published intake or scheduling information (not a stated wait time)"] : []),
  ];
  const summary = [
    "Special-needs experience: stated on source.",
    `Sedation: ${sedation.length ? sedation.join(", ") : "not stated on reviewed source"}.`,
    `Oral surgery: ${oralSurgery ? "stated on source" : "not stated on reviewed source"}.`,
    `Wait time: ${intake ? "source includes intake or scheduling language; no wait duration inferred" : "not published — call to ask"}.`,
    `Source summary: ${text(result.description).slice(0, 650)}`,
  ].join(" ").slice(0, 3500);
  return { region: "usa", country: "United States", subdivision: code, candidateType: "professional", candidateName: sourceTitle.slice(0, 256), candidateUrl: sourceUrl.slice(0, 512), sourceTitle: sourceTitle.slice(0, 256), sourceUrl: sourceUrl.slice(0, 512), sourceDomain: domain.slice(0, 256), searchQuery: query.slice(0, 512), services, summary };
}

async function search(query, code) {
  const response = await fetch("https://api.firecrawl.dev/v2/search", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, limit: 10, sources: ["web"], scrapeOptions: { formats: [{ type: "markdown" }] } }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!response.ok) throw new Error(`Firecrawl search failed for ${code} (${query}): ${response.status} ${await response.text()}`);
  const body = await response.json();
  const results = Array.isArray(body?.data?.web) ? body.data.web : Array.isArray(body?.data) ? body.data : [];
  return results.map((item) => extractEvidence(item, query, code)).filter(Boolean);
}

const jobs = states.flatMap(([code, state]) => [
  { code, query: `special needs dentist ${state} ${code}` },
  { code, query: `pediatric sedation dentistry special needs ${state}` },
  { code, query: `hospital dentistry oral surgery special needs ${state}` },
]);
const batches = [];
const failures = [];
const concurrency = Math.max(1, Math.min(Number(process.env.CONCURRENCY ?? "1"), states.length));
let cursor = 0;
async function worker() {
  while (cursor < jobs.length) {
    const job = jobs[cursor++];
    if (requestDelayMs > 0) await new Promise(resolve => setTimeout(resolve, requestDelayMs));
    try { batches.push(...await search(job.query, job.code)); }
    catch (error) { failures.push({ ...job, error: String(error) }); }
  }
}
await Promise.all(Array.from({ length: Math.min(concurrency, states.length) }, worker));
const candidates = [...new Map(batches.map((candidate) => [candidate.candidateUrl, candidate])).values()].sort((a, b) => a.candidateName.localeCompare(b.candidateName));
const outputDir = "/home/ubuntu/dental-discovery-output";
await mkdir(outputDir, { recursive: true });
const outputPath = join(outputDir, `us-special-needs-dentistry-firecrawl${outputSuffix ? `-${outputSuffix}` : ""}.json`);
await writeFile(outputPath, JSON.stringify({ collectedAt: new Date().toISOString(), scope: "U.S. special-needs dentistry; private review candidates only", states: states.map(([code, name]) => ({ code, name })), queries: jobs.map((job) => job.query), candidateCount: candidates.length, failureCount: failures.length, failures, candidates }, null, 2));
console.log(JSON.stringify({ candidateCount: candidates.length, failureCount: failures.length, output: outputPath }));
