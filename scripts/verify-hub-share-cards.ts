import { writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { HUB_SUBDOMAIN_PREFIXES } from "../shared/hubWebsite";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";

const reportPath = process.argv[2] || "/home/ubuntu/reports/hub-websites/hub-share-cards-production.json";
const origin = "https://abilityvillage.com";
const decode = (value: string) => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const readMetas = (html: string) => {
  const tags = new Map<string, string[]>();
  for (const tag of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = new Map(Array.from(tag[0].matchAll(/([\w:-]+)="([^"]*)"/g), m => [m[1].toLowerCase(), decode(m[2])]));
    const key = attrs.get("property") || attrs.get("name");
    if (key && attrs.has("content")) tags.set(key, [...(tags.get(key) || []), attrs.get("content")!]);
  }
  return tags;
};

type Result = { key: string; url: string; status: string; issues: string[]; title?: string; image?: string; http?: number; error?: string };
const results: Result[] = [];
const jobs = Object.entries(HUB_SUBDOMAIN_PREFIXES).flatMap(([key, prefix]) => [
  { key, url: `${origin}${hubWebsiteContent[key].rootPath}` },
  { key, url: `https://${prefix}.abilityvillage.com/` },
]);
let cursor = 0;
async function worker() {
  while (cursor < jobs.length) {
    const job = jobs[cursor++];
    const hub = hubWebsiteContent[job.key];
    const result: Result = { ...job, status: "pending", issues: [] };
    try {
      const response = await fetch(job.url, {
        headers: { "User-Agent": "facebookexternalhit/1.1", "Cache-Control": "no-cache" },
        redirect: "manual", signal: AbortSignal.timeout(25_000),
      });
      result.http = response.status;
      if (response.status !== 200) result.issues.push(`Expected direct HTTP 200; received ${response.status}`);
      const html = await response.text();
      const metas = readMetas(html);
      const titles = Array.from(html.matchAll(/<title>([^<]*)<\/title>/gi), m => decode(m[1]));
      result.title = titles[0];
      if (titles.length !== 1 || titles[0] !== hub.seoTitle) result.issues.push("Raw HTML title mismatch or duplication");
      const canonical = `${origin}${hub.rootPath}`;
      const images = `${origin}${hub.image}`;
      const expected: Record<string, string> = {
        description: hub.description,
        "og:title": hub.seoTitle, "og:description": hub.description,
        "og:site_name": `Ability Village · ${hub.name}`, "og:image": images,
        "og:image:alt": hub.imageAlt, "og:image:width": "1440", "og:image:height": "960",
        "og:url": canonical, "og:type": "website",
        "twitter:card": "summary_large_image", "twitter:title": hub.seoTitle,
        "twitter:description": hub.description, "twitter:image": images, "twitter:image:alt": hub.imageAlt,
      };
      for (const [key, value] of Object.entries(expected)) {
        const got = metas.get(key) || [];
        if (got.length !== 1 || got[0] !== value) result.issues.push(`${key} mismatch or duplication`);
      }
      const canonicals = Array.from(html.matchAll(/<link rel="canonical" href="([^"]*)"\s*\/?>/g), m => decode(m[1]));
      if (canonicals.length !== 1 || canonicals[0] !== canonical) result.issues.push("Canonical mismatch or duplication");
      if ((metas.get("robots")?.[0] || "").includes("noindex")) result.issues.push("Public hub unexpectedly noindexed");
      if (html.includes('name="av-share-diagnostic"') || response.headers.has("x-av-share-host")) result.issues.push("Temporary diagnostic not removed");
      result.image = metas.get("og:image")?.[0];
      if (job.url === canonical && !result.issues.length) {
        const imageResponse = await fetch(images, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(25_000) });
        if (imageResponse.status !== 200 || !imageResponse.headers.get("content-type")?.startsWith("image/")) {
          result.issues.push("Share image not publicly retrievable as an image");
        }
      }
      result.status = result.issues.length ? "metadata_mismatch" : "verified";
    } catch (error) {
      result.status = "tls_dns_or_network_blocked";
      result.error = String(error);
      const cause = (error as { cause?: unknown }).cause;
      if (cause) result.error += `; ${String(cause)}`;
    }
    results.push(result);
    console.log(`${result.status}: ${result.url}${result.issues.length ? ` — ${result.issues.join(", ")}` : ""}`);
  }
}
await Promise.all(Array.from({ length: 3 }, () => worker()));
const summary = results.reduce<Record<string, number>>((counts, row) => ({ ...counts, [row.status]: (counts[row.status] || 0) + 1 }), {});
await mkdir(dirname(reportPath), { recursive: true });
await writeFile(reportPath, JSON.stringify({ checkedAt: new Date().toISOString(), summary, results: results.sort((a, b) => a.url.localeCompare(b.url)) }, null, 2) + "\n");
console.log("Summary:", summary, "Report:", reportPath);
if (results.some(row => row.status === "metadata_mismatch")) process.exitCode = 1;
