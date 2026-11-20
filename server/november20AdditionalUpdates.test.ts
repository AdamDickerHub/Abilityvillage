import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { describe, expect, it, vi, beforeAll, afterAll } from "vitest";
import { HUB_OLLIES, PROGRAM_OLLIES } from "../shared/hubOllies";
import { HUB_STANDARD_OLLIE } from "../shared/ollieMascotBase";
import { COMMUNICATION_COMPANY as company } from "../shared/communicationCompany";
import { COMMUNICATION_RECORDINGS as records } from "../shared/communicationInterviews";
import Library from "../client/src/components/CommunicationInterviewLibrary";
const baseline = "b446eec1da65b7399557cfb680b3858277caced3";
const source = (p: string) =>
  readFileSync(new URL("../" + p, import.meta.url), "utf8");
const original = (p: string) =>
  execFileSync("git", ["show", `${baseline}:${p}`], {
    cwd: new URL("../", import.meta.url),
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
  });
function priorModule(path: string) {
  const exports: Record<string, any> = {};
  runInNewContext(
    ts.transpileModule(original(path), {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText,
    {
      exports,
      require: (specifier: string) => {
        if (specifier === "./ollieMascotBase") return { HUB_STANDARD_OLLIE };
        throw new Error(`Unexpected baseline import: ${specifier}`);
      },
    }
  );
  return exports;
}
beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());
describe("November20 additional requests: narrow preservation", () => {
  it("changes only the two requested hub artwork entries; preserves the other28 and both programs", () => {
    const prior = priorModule("shared/hubOllies.ts");
    expect(Object.keys(HUB_OLLIES).sort()).toEqual(
      Object.keys(prior.HUB_OLLIES).sort()
    );
    for (const [key, value] of Object.entries(HUB_OLLIES)) {
      if (["self-advocates", "wandering-safety"].includes(key))
        expect(value).not.toEqual(prior.HUB_OLLIES[key]);
      else expect(value, key).toEqual(prior.HUB_OLLIES[key]);
    }
    expect(PROGRAM_OLLIES).toEqual(prior.PROGRAM_OLLIES);
    expect(HUB_OLLIES["autism-neurodiversity"]).toEqual(
      prior.HUB_OLLIES["autism-neurodiversity"]
    );
  });
  it("uses exact new provenance and separate managed full-canvas hero/footer URLs", () => {
    for (const [key, filename, hero, compact] of [
      [
        "wandering-safety",
        "pasted_file_tZ5B0P_image.png",
        "/manus-storage/ollie-wandering-safely-back-home-hero_6a85b4d5.webp",
        "/manus-storage/ollie-wandering-safely-back-home-compact_65ea8416.webp",
      ],
      [
        "self-advocates",
        "pasted_file_CDJDyC_image.png",
        "/manus-storage/ollie-neurodiversity-mask-hero_509e5354.webp",
        "/manus-storage/ollie-neurodiversity-mask-compact_5f6d7d4d.webp",
      ],
    ] as const)
      expect(HUB_OLLIES[key]).toMatchObject({
        sourceId: `user-upload:${filename}`,
        sourceFilename: filename,
        src: hero,
        compactSrc: compact,
        width: 800,
        height: 960,
      });
  });
  it("discloses example sign details only for Wandering without changing the shared image renderer", () => {
    expect(HUB_OLLIES["wandering-safety"]?.artworkNote).toBe(
      "The phone number, location and ID on Ollie’s sign are examples only—not real contact details."
    );
    for (const [key, art] of Object.entries(HUB_OLLIES))
      if (key !== "wandering-safety") expect(art?.artworkNote).toBeUndefined();
    expect(source("client/src/pages/AdditionalHub.tsx")).toContain(
      'data-testid="hub-ollie-artwork-note"'
    );
    expect(source("client/src/components/HubOllieImage.tsx")).toBe(
      original("client/src/components/HubOllieImage.tsx")
    );
  });
  for (const p of [
    "shared/ollieMascotBase.ts",
    "shared/additionalHubContent.ts",
    "shared/hubBadges.ts",
    "shared/hubWebsite.ts",
    "shared/hubWebsiteContent.ts",
    "shared/footerHubs.ts",
    "shared/canonicalUrl.ts",
    "client/src/components/Header.tsx",
    "client/src/components/MainNavigation.tsx",
    "client/src/components/HubWebsiteHeader.tsx",
    "client/src/index.css",
    "client/src/pages/SelfAdvocates.tsx",
  ])
    it(`${p}: retains prior branding, content, safety, navigation and privacy bytes`, () =>
      expect(source(p)).toBe(original(p)));
  it("corrects only record2’s displayed company heading and source note; keeps all eight sources, summaries and caption safeguards", () => {
    const old = priorModule(
      "shared/communicationInterviews.ts"
    ).COMMUNICATION_RECORDINGS;
    expect(records[1].title).toBe(
      "John & Chase Prieve, Founders of Hi There Solutions"
    );
    expect(records[1].verificationNote).toContain(
      "single company name Hi There Solutions"
    );
    records.forEach((r, index) => {
      if (r.number !== 2) expect(r).toEqual(old[index]);
      else {
        const { title, verificationNote, ...retained } = r;
        const { title: _, verificationNote: __, ...previous } = old[index];
        expect(retained).toEqual(previous);
      }
    });
  });
  it("links the exact official logo and both verified iOS apps, not the unavailable Android listing", () => {
    expect(company.featuresUrl).toBe("https://hitheresolutions.com/how.php");
    expect(company.logoSrc).toBe(
      "/manus-storage/HiThereSolutionsCaptioning-logo_fd1be870.png"
    );
    expect([company.logoWidth, company.logoHeight]).toEqual([474, 580]);
    expect(company.apps.map(app => app.url)).toEqual([
      "https://apps.apple.com/app/id1586610854",
      "https://apps.apple.com/us/app/just-talk-live-chat/id6746819420",
    ]);
    const html = renderToStaticMarkup(createElement(Library));
    expect(html).toContain('data-testid="communication-company-logo-link"');
    expect(html).toContain('referrerPolicy="no-referrer"');
    expect(html).toContain('width="474" height="580"');
    expect(html).toContain("object-contain");
    expect(html).toContain("not independently accessibility-certified");
    expect(html).toContain('dateTime="2026-11-20"');
    expect(html).not.toContain("play.google.com");
    for (const app of company.apps) expect(html).toContain(`href="${app.url}"`);
    expect(html).not.toMatch(/<iframe|<video|<audio|<form|<input|<textarea/);
  });
});
