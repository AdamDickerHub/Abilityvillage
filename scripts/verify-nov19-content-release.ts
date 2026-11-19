import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { injectRouteCanonical } from "../server/_core/vite";
import {
  SELF_ADVOCACY_CHAPTERS,
  SELF_ADVOCACY_LEARNING_ROOT,
  selfAdvocacyChapterHref,
} from "../shared/selfAdvocacyLearning";
import {
  VETERAN_BUSINESS_ROOT,
  VETERAN_BUSINESS_DOWNLOADS,
} from "../shared/veteranEntrepreneurship";
const exec = promisify(execFile);
const output = "/home/ubuntu/reports/combined-content-release-2026-11-19";
const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
async function get(url: string) {
  const { stdout } = await exec(
    "curl",
    [
      "--silent",
      "--show-error",
      "--location",
      "--max-time",
      "60",
      "--user-agent",
      "facebookexternalhit/1.1",
      "--write-out",
      "\n%{http_code}",
      url,
    ],
    { maxBuffer: 10000000 }
  );
  const at = stdout.lastIndexOf("\n");
  return { status: Number(stdout.slice(at + 1)), html: stdout.slice(0, at) };
}
const template = await fs.readFile(
  new URL("../dist/public/index.html", import.meta.url),
  "utf8"
);
const learning = [
  SELF_ADVOCACY_LEARNING_ROOT,
  ...SELF_ADVOCACY_CHAPTERS.map(c => selfAdvocacyChapterHref(c.id)),
];
const cases = [
  {
    origin: "https://abilityvillage.com",
    path: "/communication-accessibility",
  },
  { origin: "https://abilityvillage.com", path: "/self-advocates" },
  { origin: "https://neurodiversity.abilityvillage.com", path: "/" },
  { origin: "https://abilityvillage.com", path: VETERAN_BUSINESS_ROOT },
  {
    origin: "https://veterans.abilityvillage.com",
    path: VETERAN_BUSINESS_ROOT,
  },
  ...[
    "https://abilityvillage.com",
    "https://neurodiversity.abilityvillage.com",
  ].flatMap(origin => learning.map(path => ({ origin, path }))),
];
const rows: unknown[] = [];
for (let i = 0; i < cases.length; i += 4) {
  await Promise.all(
    cases.slice(i, i + 4).map(async ({ origin, path }) => {
      const response = await get(origin + path);
      const expected = injectRouteCanonical(
        template,
        path,
        new URL(origin).hostname
      );
      assert.equal(response.status, 200, origin + path);
      const title = (html: string) =>
        decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "");
      const canonical = (html: string) =>
        decode(html.match(/rel="canonical" href="([^"]*)"/)?.[1] || "");
      assert.equal(title(response.html), title(expected), origin + path);
      assert.equal(
        canonical(response.html),
        canonical(expected),
        origin + path
      );
      assert.equal(
        (response.html.match(/property="og:title"/g) || []).length,
        1
      );
      assert.ok(!/name="robots" content="noindex/.test(response.html));
      rows.push({
        url: origin + path,
        status: response.status,
        title: title(response.html),
        canonical: canonical(response.html),
        passed: true,
      });
    })
  );
  console.log(
    `Trusted page cards: ${Math.min(i + 4, cases.length)}/${cases.length}`
  );
}
for (const origin of [
  "https://abilityvillage.com",
  "https://veterans.abilityvillage.com",
]) {
  const response = await get(origin + "/veterans/not-a-real-business-page");
  assert.equal(response.status, 404);
  assert.ok(/name="robots" content="noindex/.test(response.html));
}
for (const path of [
  "/admin/magazine",
  "/self-advocates/meet-sue",
  "/self-advocates/character-gallery",
]) {
  const response = await get("https://abilityvillage.com" + path);
  assert.ok(/name="robots" content="noindex/.test(response.html), path);
}
const sitemap = await get("https://abilityvillage.com/sitemap-pages.xml");
assert.equal(sitemap.status, 200);
for (const path of [
  "/communication-accessibility",
  "/self-advocates",
  VETERAN_BUSINESS_ROOT,
  ...learning,
])
  assert.ok(
    sitemap.html.includes(`<loc>https://abilityvillage.com${path}</loc>`),
    path
  );
assert.ok(!sitemap.html.includes("/self-advocates/meet-sue"));
assert.ok(!sitemap.html.includes("/self-advocates/character-gallery"));
const manifest = JSON.parse(
  await fs.readFile(
    "/home/ubuntu/reports/veteran-entrepreneurship-2026-11-19/public-toolkit-manifest.json",
    "utf8"
  )
);
await fs.mkdir(output, { recursive: true });
const files: unknown[] = [];
for (const file of VETERAN_BUSINESS_DOWNLOADS) {
  const destination = `${output}/${file.filename}`;
  const { stdout } = await exec("curl", [
    "--silent",
    "--show-error",
    "--location",
    "--fail",
    "--max-time",
    "90",
    "--output",
    destination,
    "--write-out",
    "%{http_code} %{content_type}",
    "https://abilityvillage.com" + file.href,
  ]);
  const bytes = await fs.readFile(destination);
  const expected = manifest.find((f: any) => f.filename === file.filename);
  assert.ok(expected);
  assert.equal(bytes.length, expected.size_bytes, file.filename);
  assert.equal(
    createHash("sha256").update(bytes).digest("hex"),
    expected.sha256,
    file.filename
  );
  assert.ok(
    file.filename.endsWith(".pdf")
      ? bytes.subarray(0, 5).toString() === "%PDF-"
      : bytes[0] === 0x50 && bytes[1] === 0x4b,
    file.filename
  );
  files.push({
    filename: file.filename,
    href: file.href,
    response: stdout.trim(),
    bytes: bytes.length,
    sha256: expected.sha256,
    passed: true,
  });
  console.log("Trusted exact toolkit file:", file.filename);
}
await fs.writeFile(
  `${output}/production-verification.json`,
  JSON.stringify(
    {
      checkedAt: new Date().toISOString(),
      rows,
      files,
      sitemapPassed: true,
      unknownBusiness404: true,
      privateNoindexHeld: true,
    },
    null,
    2
  ) + "\n"
);
console.log(
  `${rows.length} trusted page cards, ${files.length} exact toolkit downloads, sitemap and private/404 policies passed.`
);
