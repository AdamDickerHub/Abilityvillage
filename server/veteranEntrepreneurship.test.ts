import { describe, expect, it, vi } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { inflateRawSync } from "node:zlib";
import {
  VETERAN_BUSINESS_ROOT as root,
  VETERAN_BUSINESS_TITLE as title,
  VETERAN_BUSINESS_TAGLINE as tagline,
  VETERAN_BUSINESS_STAGES as stages,
  VETERAN_BUSINESS_RESOURCES as resources,
  VETERAN_BUSINESS_DOWNLOADS as downloads,
  getVeteranBusinessMetadata,
  veteranBusinessWorksheetText,
} from "../shared/veteranEntrepreneurship";
import {
  CLIENT_STATIC_ROUTES,
  CLIENT_DYNAMIC_ROUTES,
} from "../shared/clientRouteRegistry";
import { getCanonicalUrl } from "../shared/canonicalUrl";
import { getHubWebsite } from "../shared/hubWebsite";
import { createPublicPageResponseResolver } from "./publicPageResponse";
import { injectRouteCanonical } from "./_core/vite";

const source = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const page = source("client/src/pages/veterans/VeteransEntrepreneurship.tsx");
const worksheet = source("client/src/components/VeteranBusinessWorksheet.tsx");
const compact = (text: string) => text.replace(/\s+/g, " ");
const escapeHtml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const manifestPath =
  "/home/ubuntu/reports/veteran-entrepreneurship-2026-11-19/public-toolkit-manifest.json";
type ManifestEntry = {
  filename: string;
  local_path: string;
  type: string;
  description: string;
  size_bytes: number;
  sha256: string;
  href: string;
};
// The toolkit manifest and its local binaries are an out-of-repo upload report
// from the previous host. When it is not present on this machine the
// manifest-binding checks are skipped (the in-repo download registry checks
// still run).
const hasManifest = existsSync(manifestPath);
const manifest: ManifestEntry[] = hasManifest
  ? JSON.parse(readFileSync(manifestPath, "utf8"))
  : [];
const sha256 = (bytes: Buffer) =>
  createHash("sha256").update(bytes).digest("hex");
const missingPaths = [
  `${root}/not-a-real-business-stage`,
  `${root}/unbuilt-academy`,
  `${root}/academy`,
  `${root}/matching`,
  `${root}/directory`,
  "/veterans/entrepreneurship-not-a-real-page",
];

/** Read central-directory entries, not ZIP headers guessed from an extension. */
function zipEntries(bytes: Buffer): Map<string, Buffer> {
  let end = bytes.length - 22;
  while (
    end >= Math.max(0, bytes.length - 65557) &&
    bytes.readUInt32LE(end) !== 0x06054b50
  )
    end--;
  if (end < Math.max(0, bytes.length - 65557))
    throw new Error("Missing ZIP central directory");
  expect(bytes.readUInt16LE(end + 4)).toBe(0);
  expect(bytes.readUInt16LE(end + 6)).toBe(0);
  const count = bytes.readUInt16LE(end + 10);
  let cursor = bytes.readUInt32LE(end + 16);
  const entries = new Map<string, Buffer>();
  for (let i = 0; i < count; i++) {
    expect(bytes.readUInt32LE(cursor)).toBe(0x02014b50);
    const flags = bytes.readUInt16LE(cursor + 8);
    const method = bytes.readUInt16LE(cursor + 10);
    const compressedSize = bytes.readUInt32LE(cursor + 20);
    const uncompressedSize = bytes.readUInt32LE(cursor + 24);
    const nameLength = bytes.readUInt16LE(cursor + 28);
    const extraLength = bytes.readUInt16LE(cursor + 30);
    const commentLength = bytes.readUInt16LE(cursor + 32);
    const offset = bytes.readUInt32LE(cursor + 42);
    const name = bytes
      .subarray(cursor + 46, cursor + 46 + nameLength)
      .toString("utf8");
    expect(flags & 1, `${name}: no encrypted content`).toBe(0);
    expect(name).not.toMatch(/(^\/|\\|(?:^|\/)\.\.(?:\/|$))/);
    expect(entries.has(name), `${name}: no duplicate ZIP names`).toBe(false);
    expect(bytes.readUInt32LE(offset)).toBe(0x04034b50);
    const start =
      offset +
      30 +
      bytes.readUInt16LE(offset + 26) +
      bytes.readUInt16LE(offset + 28);
    const compressed = bytes.subarray(start, start + compressedSize);
    if (method !== 0 && method !== 8)
      throw new Error(`Unsupported ZIP method ${method}`);
    const content = method === 8 ? inflateRawSync(compressed) : compressed;
    expect(content.length, name).toBe(uncompressedSize);
    entries.set(name, content);
    cursor += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}

describe("Initial Veteran entrepreneurship sub-village: source contracts", () => {
  it("retains the exact public title, route and four independent original stages", () => {
    expect(root).toBe("/veterans/entrepreneurship");
    expect(title).toBe("Veteran Entrepreneurship & Business Development");
    expect(tagline).toBe(
      "From Service to Startup — Building Your Next Mission."
    );
    expect(stages.map(stage => [stage.id, stage.title])).toEqual([
      ["business-planning-startup", "Business Planning & Startup"],
      ["branding-business-identity", "Branding & Business Identity"],
      ["marketing-networking", "Marketing & Networking"],
      ["funding-business-growth", "Funding & Business Growth"],
    ]);
    for (const stage of stages) {
      expect(stage.summary.trim()).not.toBe("");
      expect(stage.steps.length).toBeGreaterThanOrEqual(4);
      expect(stage.questions).toHaveLength(5);
      expect(new Set(stage.questions).size).toBe(stage.questions.length);
      expect(new Set(stage.resourceIds).size).toBe(stage.resourceIds.length);
      for (const text of [...stage.steps, ...stage.questions])
        expect(text.trim()).not.toBe("");
      for (const id of stage.resourceIds)
        expect(resources.some(resource => resource.id === id)).toBe(true);
    }
  });

  it("keeps eight dated official/nonprofit resources with separate cost and jurisdiction", () => {
    expect(resources).toHaveLength(8);
    expect(new Set(resources.map(resource => resource.id)).size).toBe(8);
    for (const resource of resources) {
      const url = new URL(resource.url);
      expect(url.protocol).toBe("https:");
      expect(["www.sba.gov", "www.irs.gov", "www.score.org"]).toContain(
        url.hostname
      );
      expect(resource.organization.trim()).not.toBe("");
      expect(resource.jurisdiction).toContain("United States");
      expect(resource.cost).toContain("$0");
      expect(resource.description.trim()).not.toBe("");
      expect(resource.checkedAt).toBe("2026-11-19");
    }
    expect(
      resources.find(resource => resource.id === "sba-financing")?.cost
    ).toContain("Financing is not guaranteed");
    expect(
      resources.find(resource => resource.id === "score-mentoring-learning")
        ?.cost
    ).toContain("variable fees");
    expect(
      resources.find(resource => resource.id === "sba-vetcert")?.description
    ).toContain(
      "separate from business registration, SAM registration, and a contract award"
    );
    expect(stages[3].steps.join(" ")).toContain(
      "SBA does not provide general grants to start or expand a business"
    );
    for (const binding of [
      "resource.organization",
      "resource.description",
      "resource.jurisdiction",
      "resource.cost",
      "resource.checkedAt",
      "resource.url",
    ])
      expect(page).toContain(binding);
    for (const label of ["Scope:", "Cost:", "Last source check:", "Source URL"])
      expect(page).toContain(label);
    expect(page).toContain("dateTime={resource.checkedAt}");
    expect(page).toContain('rel="noopener noreferrer"');
    expect(compact(page)).toContain(
      "A source review is not an endorsement, partnership, or promise of funding, mentor placement, certification, or contracting success."
    );
    expect(compact(page)).toContain(
      "No loan, grant, certification, contract, income, or business outcome is guaranteed."
    );
  });

  it("registers precisely six downloadable toolkit files", () => {
    expect(downloads).toHaveLength(6);
    expect(new Set(downloads.map(download => download.href)).size).toBe(6);
    expect(
      downloads.map(download => download.filename.split(".").pop()).sort()
    ).toEqual(["docx", "docx", "pdf", "xlsx", "xlsx", "zip"]);
    expect(page).toContain("href={download.href}");
    expect(page).toContain("download={download.filename}");
    expect(compact(page)).toContain(
      "Your answers are never added automatically."
    );
  });

  it.skipIf(!hasManifest)("binds precisely six real files to the uploaded toolkit manifest", () => {
    expect(manifest).toHaveLength(6);
    expect(downloads).toHaveLength(6);
    expect(new Set(downloads.map(download => download.href)).size).toBe(6);
    expect(new Set(manifest.map(entry => entry.filename)).size).toBe(6);
    expect(
      downloads.map(download => download.filename.split(".").pop()).sort()
    ).toEqual(["docx", "docx", "pdf", "xlsx", "xlsx", "zip"]);
    for (const download of downloads) {
      expect(download.href).toMatch(
        /^\/manus-storage\/[A-Za-z0-9_-]+\.(?:docx|xlsx|pdf|zip)$/
      );
      expect(download.filename).toMatch(
        /^[A-Za-z0-9_-]+\.(?:docx|xlsx|pdf|zip)$/
      );
      const entry = manifest.find(item => item.href === download.href);
      expect(entry, download.href).toBeDefined();
      expect(entry?.filename).toBe(download.filename);
      expect(entry?.description).toBe(download.description);
      expect(entry?.sha256).toMatch(/^[a-f0-9]{64}$/);
      expect(entry?.size_bytes).toBeGreaterThan(1000);
    }
    expect(page).toContain("href={download.href}");
    expect(page).toContain("download={download.filename}");
    expect(compact(page)).toContain(
      "Your answers are never added automatically."
    );
  });

  it.skipIf(!hasManifest).each(manifest)(
    "$filename has the manifest size, SHA-256 and real binary/container signature",
    entry => {
      const bytes = readFileSync(entry.local_path);
      expect(bytes.length).toBe(entry.size_bytes);
      expect(sha256(bytes)).toBe(entry.sha256);
      if (entry.filename.endsWith(".pdf")) {
        expect(entry.type).toBe("application/pdf");
        expect(bytes.subarray(0, 5).toString("ascii")).toBe("%PDF-");
        expect(bytes.subarray(-1024).toString("latin1")).toContain("%%EOF");
      } else {
        expect(bytes.subarray(0, 4)).toEqual(
          Buffer.from([0x50, 0x4b, 0x03, 0x04])
        );
        const entries = zipEntries(bytes);
        if (
          entry.filename.endsWith(".docx") ||
          entry.filename.endsWith(".xlsx")
        ) {
          expect(entries.has("[Content_Types].xml")).toBe(true);
          expect(entries.has("_rels/.rels")).toBe(true);
          const docx = entry.filename.endsWith(".docx");
          expect(
            entries.has(docx ? "word/document.xml" : "xl/workbook.xml")
          ).toBe(true);
          expect(entry.type).toBe(
            docx
              ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          );
        } else {
          expect(entry.type).toBe("application/zip");
          const members = manifest.filter(
            item => !item.filename.endsWith(".zip")
          );
          expect([...entries.keys()].sort()).toEqual(
            members.map(item => item.filename).sort()
          );
          for (const member of members)
            expect(sha256(entries.get(member.filename)!)).toBe(member.sha256);
        }
      }
    }
  );

  it("exports only current optional answers as plain text with a 2,000-character limit", () => {
    const answers = [
      "<img src=x onerror=alert(1)>",
      "Current edit",
      "",
      "0",
      "x".repeat(3000),
      "MUST_NOT_EXPORT_EXTRA_ANSWER",
    ];
    const result = veteranBusinessWorksheetText(stages[0], answers);
    expect(result).toContain(title);
    expect(result).toContain(stages[0].title);
    expect(result).toContain("<img src=x onerror=alert(1)>");
    expect(result).toContain("Current edit");
    expect(result).toContain("x".repeat(2000));
    expect(result).not.toContain("x".repeat(2001));
    expect(result).not.toContain("MUST_NOT_EXPORT_EXTRA_ANSWER");
    for (const question of stages[0].questions)
      expect(result).toContain(question);
    expect(result).toContain(
      "not a submitted business plan or funding application"
    );
    expect(result).toContain("Entries are not saved by Ability Village");
    expect(result).toContain(
      "Copies and printouts remain wherever you store or share them"
    );
    expect(veteranBusinessWorksheetText(stages[0], [])).not.toMatch(
      /undefined|null/
    );
    expect(answers[4]).toHaveLength(3000);
  });

  it("retains memory-only notes and truthful copy, reset, download and one-owner print status", () => {
    expect(worksheet).not.toMatch(
      /localStorage|sessionStorage|indexedDB|document\.cookie|sendBeacon|fetch\s*\(|XMLHttpRequest|WebSocket|useMutation|axios|dangerouslySetInnerHTML/
    );
    expect(page).not.toMatch(
      /useMutation|axios|fetch\s*\(|dangerouslySetInnerHTML/
    );
    expect(compact(page)).toContain(
      "Notes and progress are not saved, sent, scored, or tied to an account."
    );
    expect(compact(worksheet)).toContain(
      "Your answers stay only in this open page's memory and clear when you leave or reload."
    );
    expect(worksheet).toContain("maxLength={2000}");
    expect(worksheet).toContain('autoComplete="off"');
    expect(worksheet).toContain('role="status"');
    expect(worksheet).toContain('aria-live="polite"');
    expect(worksheet).toContain("aria-describedby={`${privacyId} ${limitId}`}");
    for (const event of ["pagehide", "pageshow", "afterprint"])
      expect(worksheet).toContain(`"${event}"`);
    expect(worksheet).toContain("if (event.persisted) discard()");
    expect(worksheet).toContain("operation !== operationRef.current");
    expect(worksheet).toContain("URL.revokeObjectURL");
    expect(worksheet).toContain("const safeStageId = stage.id.replace");
    expect(worksheet).toContain("avBusinessPrintOwner");
    expect(worksheet).toContain("if (!printing || !active) return");
    expect(worksheet).toContain("disabled={!active || printing}");
    expect(worksheet).toContain("<pre>{worksheetText}</pre>");
    expect(compact(worksheet)).toContain(
      "Reset does not erase clipboard copies, downloaded files, or printed pages."
    );
    expect(compact(worksheet)).toContain("Automatic copying is unavailable.");
    expect(compact(worksheet)).toContain(
      "Printing is unavailable here. Use Copy worksheet or Download .txt instead."
    );
    expect(compact(worksheet)).toContain(
      "Ordinary page printing must not accidentally include private notes."
    );
  });

  it("keeps exact route lookup and approved host alias canonical without database access", async () => {
    const getDb = vi.fn(async () => {
      throw new Error("Source route test must not access a database");
    });
    const resolve = createPublicPageResponseResolver({ getDb });
    expect(await resolve(root)).toEqual({
      status: 200,
      kind: "static",
      pathname: root,
    });
    expect(CLIENT_STATIC_ROUTES.filter(path => path === root)).toHaveLength(1);
    expect(CLIENT_DYNAMIC_ROUTES.some(path => path.startsWith(root))).toBe(
      false
    );
    expect(source("client/src/App.tsx")).toContain(
      `<Route path="${root}" component={VeteransEntrepreneurship} />`
    );
    expect(source("client/src/pages/Veterans.tsx")).toContain(
      `href: "${root}"`
    );
    expect(getHubWebsite("veterans.abilityvillage.com")?.rootPath).toBe(
      "/veterans"
    );
    const metadata = getVeteranBusinessMetadata(root)!;
    expect(metadata.title).toBe(`${title} | Ability Village`);
    expect(metadata.canonicalPath).toBe(root);
    for (const host of ["abilityvillage.com", "veterans.abilityvillage.com"]) {
      expect(
        getCanonicalUrl(
          undefined,
          `https://${host}${root}?view=worksheet#business-roadmap`
        )
      ).toBe(`https://abilityvillage.com${root}`);
      const html = injectRouteCanonical(
        source("client/index.html"),
        root,
        host,
        await resolve(root)
      );
      expect(html).toContain(`<title>${escapeHtml(metadata.title)}</title>`);
      expect(html).toContain(
        `rel="canonical" href="https://abilityvillage.com${root}"`
      );
      expect(html).toContain(
        `property="og:url" content="https://abilityvillage.com${root}"`
      );
      expect(html).not.toMatch(/name="robots" content="noindex/);
      expect(html.match(/rel="canonical"/g)).toHaveLength(1);
    }
    expect(getDb).not.toHaveBeenCalled();
  });

  it.each(missingPaths)(
    "%s is a true 404/noindex, not a fabricated future service",
    async path => {
      const getDb = vi.fn(async () => {
        throw new Error("Unknown business routes must not consult a database");
      });
      const resolve = createPublicPageResponseResolver({ getDb });
      const response = await resolve(path);
      expect(response).toMatchObject({
        status: 404,
        kind: "not-found",
        pathname: path,
        robots: "noindex, follow",
      });
      expect(getVeteranBusinessMetadata(path)).toBeNull();
      for (const host of [
        "abilityvillage.com",
        "veterans.abilityvillage.com",
      ]) {
        const html = injectRouteCanonical(
          source("client/index.html"),
          path,
          host,
          response
        );
        expect(html).toContain('data-public-http-status="404"');
        expect(html).toContain('name="robots" content="noindex, follow"');
        expect(html).toContain("Page not found | Ability Village");
        expect(html).not.toContain(escapeHtml(title));
      }
      expect(getDb).not.toHaveBeenCalled();
    }
  );

  it("nominates only the central public root in the sitemap, never file/state/future routes", () => {
    const sitemap = source("server/sitemap.ts");
    const nominations = [...sitemap.matchAll(/url:\s*"([^"]+)"/g)].map(
      match => match[1]
    );
    expect(nominations.filter(path => path.startsWith(root))).toEqual([root]);
    expect(sitemap).toContain('const SITE_URL = "https://abilityvillage.com"');
    expect(sitemap).toContain("loc: `${SITE_URL}${page.url}`");
    expect(sitemap).not.toContain("veterans.abilityvillage.com");
    expect(sitemap).not.toContain("VETERAN_BUSINESS_DOWNLOADS.map");
    expect(nominations).not.toContain("/manus-storage");
    for (const path of missingPaths) expect(nominations).not.toContain(path);
    expect(
      nominations.filter(path =>
        /entrepreneurship.*(?:worksheet|progress|notes|enroll|matching|directory|academy)/.test(
          path
        )
      )
    ).toEqual([]);
  });

  it("keeps future business services inactive, commercial disclosure and existing urgent/return routes", () => {
    const future = page.slice(
      page.indexOf('aria-labelledby="business-future-heading"'),
      page.indexOf('aria-labelledby="business-collaboration-heading"')
    );
    expect(future).toContain("Future development · Not activated");
    expect(compact(future)).toContain(
      "No enrollment, matching request, or listing submission is open here."
    );
    expect(compact(future)).toContain("This business Academy is not live");
    expect(compact(future)).toContain(
      "Ability Village business mentor matching is not active"
    );
    expect(compact(future)).toContain(
      "not an active listing service or procurement marketplace"
    );
    expect(future).not.toMatch(
      /<(?:a|Link|button|input|form|select|textarea)\b|href=/
    );
    expect(page).toContain("Lisa Benson — Co-Lead");
    expect(page).toContain("Commercial affiliation disclosure:");
    expect(compact(page)).toContain(
      "not a paid-service recommendation, referral, or recruitment offer"
    );
    expect(compact(page)).toContain("do not require purchasing services");
    expect(page).toContain('href="/veterans/everyday-support/need-help-now"');
    expect(page).toContain(
      "These tools are not monitored and cannot provide crisis care"
    );
    expect(page).toContain('href="/veterans"');
    expect(page).toContain("Back to the Veterans Hub");
    expect(page).not.toMatch(
      /(?:href|action)=["'](?:mailto:|https:\/\/[^"']*debella)/i
    );
  });

  it("preserves native anchor navigation and stage/source focus clearance without canceling default behavior", () => {
    const anchorHelper = page.slice(
      page.indexOf("function focusNativeAnchor("),
      page.indexOf("function BusinessStage(")
    );
    expect(anchorHelper).not.toMatch(
      /\.preventDefault\s*\(|\.stopPropagation\s*\(|history\.(?:pushState|replaceState)/
    );
    for (const modifier of [
      "metaKey",
      "ctrlKey",
      "shiftKey",
      "altKey",
      "defaultPrevented",
    ])
      expect(anchorHelper).toContain(`event.${modifier}`);
    expect(anchorHelper).toContain(
      "destination.focus({ preventScroll: true })"
    );
    expect(anchorHelper).toContain("focused !== anchor");
    expect(page).toContain('href="#business-roadmap"');
    expect(page).toContain('href="#business-downloads"');
    expect(page).toContain('href="#business-resources"');
    expect(page).toContain("href={`#business-stage-${stage.id}`}");
    expect(page).toContain("href={`#business-resource-${resource.id}`}");
    expect(page).toContain("scroll-mt-40");
    expect(page).toContain("tabIndex={-1}");
    expect(page).toContain("min-height: 44px");
    expect(worksheet).toContain("min-h-11");
    expect(worksheet).toContain("text-base");
  });
});
