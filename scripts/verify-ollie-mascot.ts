import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { OLLIE_MASCOT, OLLIE_DENTAL_MASCOT } from "../shared/ollieMascot";
const exec = promisify(execFile);
const out = "/home/ubuntu/reports/ollie-mascot-2026-11-19";
const expected = (
  await fs.readFile(
    new URL("../dist/public/index.html", import.meta.url),
    "utf8"
  )
).match(/assets\/index-[^" ]+\.js/)?.[0];
assert.ok(expected);
async function page(url: string) {
  const { stdout } = await exec(
    "curl",
    [
      "--silent",
      "--show-error",
      "--location",
      "--max-time",
      "45",
      "--user-agent",
      "facebookexternalhit/1.1",
      "--write-out",
      "\n%{http_code}",
      url,
    ],
    { maxBuffer: 5000000 }
  );
  const split = stdout.lastIndexOf("\n");
  return {
    html: stdout.slice(0, split),
    status: Number(stdout.slice(split + 1)),
  };
}
for (let attempt = 0; attempt < 30; attempt++) {
  const result = await page("https://abilityvillage.com/");
  const actual = result.html.match(/assets\/index-[^" ]+\.js/)?.[0];
  if (result.status === 200 && actual === expected) {
    console.log("Fresh public mascot build:", actual);
    break;
  }
  if (attempt === 29)
    throw new Error(
      "The saved mascot build has not published within the bounded verification window."
    );
  console.log(
    "Waiting for public build",
    attempt + 1,
    "expected",
    expected,
    "current",
    actual || "unavailable"
  );
  await new Promise(resolve => setTimeout(resolve, 15000));
}
const pages = [
  ["https://abilityvillage.com/", "https://abilityvillage.com/"],
  ["https://abilityvillage.com/about", "https://abilityvillage.com/about"],
  [
    "https://abilityvillage.com/dentistry",
    "https://abilityvillage.com/dentistry",
  ],
  [
    "https://veterans.abilityvillage.com/",
    "https://abilityvillage.com/veterans",
  ],
  [
    "https://dental.abilityvillage.com/",
    "https://abilityvillage.com/dentistry",
  ],
];
const rows: unknown[] = [];
for (const [url, canonical] of pages) {
  const result = await page(url);
  assert.equal(result.status, 200, url);
  assert.ok(result.html.includes(expected), url);
  assert.ok(result.html.includes(`rel="canonical" href="${canonical}"`), url);
  assert.ok(!/name="robots" content="noindex/.test(result.html), url);
  assert.equal(
    (result.html.match(/property="og:title"/g) || []).length,
    1,
    url
  );
  rows.push({ url, status: result.status, canonical, passed: true });
  console.log("Trusted public page:", url);
}
const local = "/home/ubuntu/webdev-static-assets/ollie-mascot-2026-11-19";
const assets = [
  { href: OLLIE_MASCOT.src, filename: "ollie-the-otter.webp" },
  { href: OLLIE_MASCOT.compactSrc, filename: "ollie-the-otter-compact.webp" },
  { href: OLLIE_DENTAL_MASCOT.src, filename: "ollie-the-otter-dental.webp" },
  { href: OLLIE_DENTAL_MASCOT.heroSrc, filename: "ollie-the-otter-dental-hero.webp" },
];
const files: unknown[] = [];
for (const asset of assets) {
  const destination = `${out}/production-${asset.filename}`;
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
    "https://abilityvillage.com" + asset.href,
  ]);
  const actual = await fs.readFile(destination),
    original = await fs.readFile(`${local}/${asset.filename}`);
  const digest = (bytes: Buffer) =>
    createHash("sha256").update(bytes).digest("hex");
  assert.equal(digest(actual), digest(original));
  assert.equal(actual.length, original.length);
  assert.equal(actual.subarray(0, 4).toString(), "RIFF");
  assert.equal(actual.subarray(8, 12).toString(), "WEBP");
  assert.match(stdout, /200 image\/webp/);
  files.push({
    ...asset,
    bytes: actual.length,
    sha256: digest(actual),
    response: stdout,
    passed: true,
  });
  console.log("Exact trusted mascot artwork:", asset.filename);
}
await fs.writeFile(
  `${out}/production-http-verification.json`,
  JSON.stringify(
    { checkedAt: new Date().toISOString(), build: expected, rows, files },
    null,
    2
  ) + "\n"
);
console.log(
  "All five trusted public cards and four exact managed mascot assets passed."
);
