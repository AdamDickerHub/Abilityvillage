import fs from "node:fs/promises";
import path from "node:path";
import { PUBLIC_CONDITION_SITEMAP_SLUGS } from "../shared/publicConditionRegistry";
const output = "/home/ubuntu/reports/indexing-2026-11-16/production-verification.json";
const cases: Array<[string, number, string?]> = [
  ["https://abilityvillage.com/directory?type=Professional&condition=Epilepsy", 200, "/directory"],
  ["https://abilityvillage.com/iep", 200, "/iep"],
  ["https://abilityvillage.com/events", 200, "/events"],
  ["https://abilityvillage.com/conditions/ptsd", 200, "/conditions/ptsd"],
  ["https://abilityvillage.com/advocates/legal-navigator", 200, "/advocates/legal-navigator"],
  ["https://abilityvillage.com/gardening", 200, "/gardening"],
  ["https://abilityvillage.com/brain-health", 200, "/brain-health"],
  ["https://abilityvillage.com/magazine", 200, "/magazine"],
  ["https://veterans.abilityvillage.com/", 200, "/veterans"],
  ["https://caregivers.abilityvillage.com/", 200, "/caregivers"],
  ["https://abilityvillage.com/$", 404],
  ["https://abilityvillage.com/conditions/not-a-published-condition", 404],
  ["https://abilityvillage.com/conditions/hemophilia", 404],
  ["https://abilityvillage.com/events/123abc", 404],
  ["https://abilityvillage.com/events/calendar", 404],
  ["https://abilityvillage.com/education/504-plan", 404],
  ["https://abilityvillage.com/about/one-pager/not-an-audience", 404],
  ["https://abilityvillage.com/assets/no-such-indexing-file.js", 404],
  ["https://abilityvillage.com/account", 200],
  ["https://abilityvillage.com/cms-preview/999999999", 200],
  ["https://abilityvillage.com/veterans/directory/submit", 200],
];
const rows: object[] = [];
const headers = { "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" };
let failures = 0;
for (const [url, status, canonical] of cases) {
  try {
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(25_000), redirect: "follow" });
    const html = await response.text();
    const actualCanonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] || "";
    const isPrivate = /\/account|\/cms-preview|\/veterans\/directory\/submit/.test(url);
    const passed = response.status === status && (!canonical || actualCanonical === `https://abilityvillage.com${canonical}`)
      && ((status === 404 || isPrivate) ? robots.includes("noindex") : !robots.includes("noindex"));
    if (!passed) failures++;
    rows.push({ url, status: response.status, actualCanonical, robots, passed });
    console.log(`${passed ? "PASS" : "FAIL"} ${response.status} ${url}`);
  } catch (error) { failures++; rows.push({ url, passed: false, error: String(error).slice(0, 180) }); console.log(`FAIL ${url}`); }
}
for (const section of ["pages", "conditions"]) {
  const url = `https://abilityvillage.com/sitemap-${section}.xml`;
  try {
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(25_000) });
    const xml = await response.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
    const expected = section === "conditions" ? PUBLIC_CONDITION_SITEMAP_SLUGS.map(slug => `https://abilityvillage.com/conditions/${slug}`) : ["/events", "/education/504", "/directory", "/hubs", "/new-roots"].map(p => `https://abilityvillage.com${p}`);
    const missing = expected.filter(loc => !locs.includes(loc));
    const invalid = locs.filter(loc => /\/events\/calendar$|\/education\/504-plan$|\/(?:admin|account)(?:\/|$)|[?]/.test(loc));
    const passed = response.status === 200 && !missing.length && !invalid.length && new Set(locs).size === locs.length;
    if (!passed) failures++;
    rows.push({ url, count: locs.length, missing, invalid, passed });
    console.log(`${passed ? "PASS" : "FAIL"} sitemap ${section}: ${locs.length} entries`);
  } catch (error) { failures++; rows.push({ url, passed: false, error: String(error).slice(0, 180) }); }
}
await fs.mkdir(path.dirname(output), { recursive: true });
await fs.writeFile(output, JSON.stringify({ checkedAt: new Date().toISOString(), failures, rows }, null, 2) + "\n");
console.log(`Saved ${output}; ${failures} failures.`);
process.exitCode = failures ? 1 : 0;
