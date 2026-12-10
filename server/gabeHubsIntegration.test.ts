import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import FaithHub from "../client/src/pages/FaithHub";
import FaithBeforeYouVisit from "../client/src/pages/FaithBeforeYouVisit";
import {
  FAITH_DIVISION,
  FAITH_VISIT_GUIDE,
  FAITH_VIDEO,
  getFaithGuideMetadata,
} from "../shared/faithHub";
import { FINANCE_HUB } from "../shared/financeHub";
import {
  PUBLIC_HUB_WEBSITE_KEYS,
  hubWebsiteContent,
} from "../shared/hubWebsiteContent";
import { HUB_BADGES } from "../shared/hubBadges";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { HUB_SUBDOMAIN_PREFIXES } from "../shared/hubWebsite";
import { CLIENT_STATIC_ROUTES } from "../shared/clientRouteRegistry";
import { injectRouteCanonical } from "./_core/vite";
import { getPublicPageResponse } from "./publicPageResponse";

vi.mock("../client/src/components/Header", () => ({
  default: () => createElement("header", null, "Shared header"),
}));
vi.mock("../client/src/components/Footer", () => ({
  default: () => createElement("footer", null, "Shared footer"),
}));
vi.mock("../client/src/components/SEO", () => ({ default: () => null }));
beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());
const render = (node: React.ReactElement, path: string) =>
  renderToStaticMarkup(createElement(Router, { ssrPath: path }, node));
const source = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

function decode(text: string) {
  return text
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"');
}

describe("Gabe’s December 3 hub sources and integration", () => {
  it("adds only Finance to the already published 31-hub baseline and keeps all aliases unchanged", () => {
    const previous = execFileSync(
      "git",
      ["show", "cee9c382:shared/hubWebsiteContent.ts"],
      { encoding: "utf8" }
    );
    const priorKeys = [
      ...previous
        .split("export const PUBLIC_HUB_WEBSITE_KEYS = [")[1]
        .split("] as const")[0]
        .matchAll(/"([a-z-]+)"/g),
    ].map(m => m[1]);
    expect(priorKeys).toHaveLength(31);
    expect(PUBLIC_HUB_WEBSITE_KEYS.filter(key => key !== "finance")).toEqual(
      priorKeys
    );
    expect(FOOTER_HUBS).toHaveLength(32);
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    expect(Object.keys(HUB_SUBDOMAIN_PREFIXES)).toHaveLength(17);
    expect(hubWebsiteContent.funding.rootPath).toBe("/funding");
    expect(hubWebsiteContent.finance.rootPath).toBe("/finance");
  });
  it("adds the two exact public routes, keeps prior routes and keeps unknown descendants true404", async () => {
    const previous = execFileSync(
      "git",
      ["show", "cee9c382:shared/clientRouteRegistry.ts"],
      { encoding: "utf8" }
    );
    const prior = [
      ...previous
        .split("export const CLIENT_STATIC_ROUTES = [")[1]
        .split("] as const")[0]
        .matchAll(/"([^"]+)"/g),
    ].map(m => m[1]);
    // Later releases added further routes (brand, legal and auth pages), so check that every
    // prior route survives and the two hub routes are present, rather than an exact list.
    for (const path of prior) expect(CLIENT_STATIC_ROUTES).toContain(path);
    for (const path of ["/finance", "/faith/before-you-visit"])
      expect(CLIENT_STATIC_ROUTES).toContain(path);
    for (const path of ["/finance", "/faith/before-you-visit"])
      expect(await getPublicPageResponse(path)).toMatchObject({
        status: 200,
        kind: "static",
      });
    expect(
      await getPublicPageResponse("/finance/not-a-guide", {
        getDb: async () => null,
      })
    ).toMatchObject({ status: 404, robots: "noindex, follow" });
    expect(
      await getPublicPageResponse("/faith/before-you-visit/extra", {
        getDb: async () => null,
      })
    ).toMatchObject({ status: 404 });
  });
  it("uses supplied badges without changing any preexisting badge asset", () => {
    expect(HUB_BADGES.faith.src).toBe(
      "/manus-storage/public/faith-badge_ac8ef5be.webp"
    );
    expect(HUB_BADGES.finance.src).toBe(
      "/manus-storage/public/finance-badge_b2f2edf1.webp"
    );
    const previous = execFileSync(
      "git",
      ["show", "cee9c382:shared/hubBadges.ts"],
      { encoding: "utf8" }
    );
    const now = source("shared/hubBadges.ts")
      .split("\n")
      .filter(
        line =>
          !line.startsWith('  "faith":') && !line.startsWith('  "finance":')
      )
      .join("\n");
    expect(now).toBe(previous);
  });
  it("states the actual Christian Division leadership and future-division model without inventing a welcome recording", () => {
    const html = decode(render(createElement(FaithHub), "/faith"));
    expect(html).toContain("Christian Division, led by Gabe Self");
    expect(html).toContain(FAITH_DIVISION.verse);
    expect(html).toContain(FAITH_DIVISION.verseReference);
    expect(html).toContain(
      "As leaders from other faith traditions step forward"
    );
    expect(html).toContain("not active programs yet");
    expect(html).toContain(
      "welcome script in the supplied draft is for Gabe to review"
    );
    expect(html).toContain('href="/contact"');
    expect(html).toContain(`href="${FAITH_VIDEO.url}"`);
    expect(html).not.toContain("<iframe");
  });
  it("makes the six original family questions and exact optional script accessible as page text", () => {
    const html = decode(
      render(createElement(FaithBeforeYouVisit), FAITH_VISIT_GUIDE.path)
    );
    expect(FAITH_VISIT_GUIDE.questions).toHaveLength(6);
    for (const question of FAITH_VISIT_GUIDE.questions)
      expect(html).toContain(question);
    expect(html).toContain(FAITH_VISIT_GUIDE.script);
    expect(html).toContain(
      "A short visit, a tour during a quieter time, or watching online first"
    );
    expect(html).toContain("ask everyone who attended what felt welcoming");
    expect(html).toContain("Download the original family guide (Word)");
    expect(html).toContain(FAITH_VISIT_GUIDE.downloadUrl);
    expect(html).toContain("Copy the visit script");
    expect(html).toContain("No account needed");
    expect(source("client/src/pages/FaithBeforeYouVisit.tsx")).not.toMatch(
      /localStorage|sessionStorage|useMutation|fetch\(|axios|\.post\(/
    );
  });
  it("gives family guide and Finance exact raw metadata, clean canonicals, and sitemap entries", () => {
    for (const [path, title] of [
      [FAITH_VISIT_GUIDE.path, FAITH_VISIT_GUIDE.seoTitle],
      [FINANCE_HUB.rootPath, FINANCE_HUB.seoTitle],
    ]) {
      const html = decode(
        injectRouteCanonical(
          source("client/index.html"),
          `${path}?utm_source=qa`
        )
      );
      expect(html).toContain(`<title>${title}</title>`);
      expect(html).toContain(`href="https://abilityvillage.com${path}"`);
      expect(html).not.toContain("utm_source=qa");
      expect(source("server/sitemap.ts")).toContain(`{ url: "${path}",`);
    }
    expect(
      getFaithGuideMetadata("/faith/before-you-visit/extra")
    ).toBeUndefined();
    expect(getFaithGuideMetadata("/account")).toBeUndefined();
  });
});
