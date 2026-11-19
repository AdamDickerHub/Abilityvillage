import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { SELF_ADVOCACY_CHAPTERS, SELF_ADVOCACY_LEARNING_ROOT, selfAdvocacyChapterHref, getSelfAdvocacyLearningMetadata } from "../shared/selfAdvocacyLearning";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
const exec = promisify(execFile);
const output = "/home/ubuntu/reports/neurodivergence-direction-2026-11-19";
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
async function get(url: string) {
  const { stdout } = await exec("curl", ["--silent", "--show-error", "--location", "--max-time", "40", "--user-agent", "facebookexternalhit/1.1", "--write-out", "\n%{http_code}", url], { maxBuffer: 8000000 });
  const split = stdout.lastIndexOf("\n"); return { status: Number(stdout.slice(split + 1)), html: stdout.slice(0, split) };
}
const paths = [SELF_ADVOCACY_LEARNING_ROOT, ...SELF_ADVOCACY_CHAPTERS.map(c => selfAdvocacyChapterHref(c.id))];
const inputs = ["https://abilityvillage.com", "https://neurodiversity.abilityvillage.com"].flatMap(origin => paths.map(path => ({ origin, path })));
const rows: unknown[] = [];
for (let i = 0; i < inputs.length; i += 4) {
  await Promise.all(inputs.slice(i, i + 4).map(async ({ origin, path }) => {
    const response = await get(origin + path), meta = getSelfAdvocacyLearningMetadata(path)!;
    assert.equal(response.status, 200, origin + path);
    const title = decode(response.html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "");
    assert.equal(title, meta.title, origin + path);
    assert.ok(response.html.includes(`rel="canonical" href="https://abilityvillage.com${path}"`));
    assert.ok(response.html.includes(hubWebsiteContent["self-advocates"].image));
    assert.equal((response.html.match(/property="og:title"/g) || []).length, 1);
    assert.ok(!/name="robots" content="noindex/.test(response.html));
    rows.push({ url: origin + path, status: response.status, title, canonical: `https://abilityvillage.com${path}`, passed: true });
  }));
  console.log(`Public learning cards checked: ${Math.min(i + 4, inputs.length)}/${inputs.length}`);
}
for (const origin of ["https://abilityvillage.com", "https://neurodiversity.abilityvillage.com"]) {
  const response = await get(origin + SELF_ADVOCACY_LEARNING_ROOT + "/not-a-real-topic");
  assert.equal(response.status, 404); assert.ok(/name="robots" content="noindex/.test(response.html));
}
const sitemap = await get("https://abilityvillage.com/sitemap-pages.xml");
assert.equal(sitemap.status, 200);
for (const path of paths) assert.ok(sitemap.html.includes(`<loc>https://abilityvillage.com${path}</loc>`), path);
assert.ok(!sitemap.html.includes("/self-advocates/meet-sue"));
assert.ok(!sitemap.html.includes("/self-advocates/character-gallery"));
await fs.mkdir(output, { recursive: true });
await fs.writeFile(`${output}/production-metadata.json`, JSON.stringify({ checkedAt: new Date().toISOString(), rows, knownPages: paths.length, missingTopics404: true, sitemapPassed: true, sourceMaterialsHeld: true }, null, 2) + "\n");
console.log(`${rows.length} trusted public cards, two real404s and all${paths.length} canonical sitemap entries pass.`);
