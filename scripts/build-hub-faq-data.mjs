import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const inputPath = "/home/ubuntu/research_hub_faq_pool.json";
const outputPath = path.join(root, "client/src/data/hubFaqs.ts");
const entriesToTrim = new Set([
  "/parents", "/caregivers", "/education", "/funding", "/advocates",
  "/veterans", "/foster-care", "/self-advocates", "/housing", "/technology",
]);

const raw = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const escape = value => JSON.stringify(value);
const hostLabel = value => new URL(value).hostname.replace(/^www\./, "");
const normalizeCandidates = value => {
  return value
    .split(/\n(?=(?:What|How|Can|Does|Where|Who|Are|Why|When|Which|Do|Is|Should)\b)/)
    .map(record => record.replace(/\n/g, "").trim())
    .filter(Boolean);
};
const allHubs = raw.results.map(({ input, output }) => {
  const count = entriesToTrim.has(input) ? 13 : 14;
  const entries = normalizeCandidates(output.faq_candidates).slice(0, count).map((line, index) => {
    const [question, answer, sourceHref, highStakes = "no"] = line.split(" | ");
    if (!question || !answer || !sourceHref) throw new Error(`Could not parse FAQ candidate for ${input}: ${line}`);
    return { id: `${input.slice(1)}-${index + 1}`, question, answer, sourceHref, sourceLabel: hostLabel(sourceHref), highStakes: highStakes.trim().toLowerCase() === "yes" };
  });
  return { path: input, sourceSummary: output.source_summary, limitations: output.research_limitations, entries };
});

const total = allHubs.reduce((sum, hub) => sum + hub.entries.length, 0);
if (total !== 200) throw new Error(`Expected 200 curated FAQs, received ${total}`);

const output = `/* Generated from the source-reviewed research pool on 2026-08-16.\n * Each answer is general information, must remain visible to readers, and links to its cited source. */\n\nexport type HubFaq = {\n  id: string;\n  question: string;\n  answer: string;\n  sourceHref: string;\n  sourceLabel: string;\n  highStakes: boolean;\n};\n\nexport type HubFaqCollection = {\n  path: string;\n  sourceSummary: string;\n  limitations: string;\n  entries: HubFaq[];\n};\n\nexport const HUB_FAQ_COLLECTIONS: HubFaqCollection[] = ${JSON.stringify(allHubs, null, 2)} as const;\n\nexport const HUB_FAQ_BY_PATH = Object.fromEntries(HUB_FAQ_COLLECTIONS.map(collection => [collection.path, collection])) as Record<string, HubFaqCollection>;\n\nexport const HUB_FAQ_TOTAL = ${total};\n`;
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, output);
console.log(`Wrote ${total} source-reviewed hub FAQ entries to ${outputPath}`);
