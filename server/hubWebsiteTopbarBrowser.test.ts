import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import HubWebsiteHeader from "../client/src/components/HubWebsiteHeader";
import { hubWebsiteContent, PUBLIC_HUB_WEBSITE_KEYS } from "../shared/hubWebsiteContent";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
let browser: Browser;

// Exercise the real shared component for every hub, not a source-string match.
describe("Every hub top bar exposes central Home separately from its own home", () => {
  for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
    it(`${key} retains its own home and exposes central Home, all hubs, and urgent support`, () => {
      const website = hubWebsiteContent[key];
      const html = renderToStaticMarkup(createElement(Router, { ssrPath: website.rootPath },
        createElement(HubWebsiteHeader, { websiteKey: key })));
      const topbar = html.slice(html.indexOf('data-testid="hub-website-topbar"'));
      expect(topbar).toContain('aria-label="Ability Village navigation"');
      expect(topbar).toMatch(/href="https:\/\/abilityvillage\.com\/"[^>]*>Home<\/a>/);
      expect(topbar).toContain('href="https://abilityvillage.com/hubs"');
      expect(topbar).toContain('aria-label="All Ability Village hubs"');
      expect(topbar).toContain(`href="${website.crisisHref.replace(/&/g, "&amp;")}"`);
      const brandHome = html.match(/<a\b[^>]*aria-label="[^"]* home — Ability Village"[^>]*>/)?.[0];
      expect(brandHome).toContain(`href="${website.rootPath}"`);
      expect(topbar).toContain("focus-visible:outline-white");
      expect(topbar).not.toContain('target="_blank"');
    });
  }
});

beforeAll(async () => {
  // The server-test transform uses classic JSX; Vite uses automatic JSX in the app.
  vi.stubGlobal("React", React);
  browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"] });
}, 30_000);
afterAll(async () => { await browser?.close(); vi.unstubAllGlobals(); }, 30_000);

async function withPage(width: number, run: (page: Page) => Promise<void>) {
  const ctx = await browser.newContext({ baseURL, viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  await ctx.route("**/*", route => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.resourceType() === "media") return route.abort();
    if (url.pathname.startsWith("/__manus__/") ||
      (url.pathname.startsWith("/api/") && !["GET", "HEAD"].includes(request.method())) ||
      (url.pathname.startsWith("/api/trpc/") && /pageInterest\.record(?:View)?(?:,|$)/.test(url.pathname)) ||
      /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net)$/.test(url.hostname) ||
      /(?:^|\/)(?:umami|collect)(?:\/|$)/.test(url.pathname)) return route.abort();
    // For preview tests, retain the real central destination in the address bar
    // while serving its homepage/modules from preview; never publish fake visits.
    if (url.hostname === "abilityvillage.com" && new URL(baseURL).hostname !== "abilityvillage.com") {
      const upstream = new URL(`${url.pathname}${url.search}`, baseURL);
      return route.fetch({ url: upstream.href, timeout: 30_000 }).then(response => route.fulfill({ response }));
    }
    return route.continue();
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(20_000);
  try { await run(page); } finally {
    await ctx.unrouteAll({ behavior: "ignoreErrors" });
    await ctx.close();
  }
}

describe("Shared hub top-bar Home link responsive and keyboard behavior", () => {
  for (const key of ["veterans", "parents", "womens-health", "new-roots"] as const) {
    for (const width of [1280, 320]) {
      it(`${key} keeps all top-bar links visible and non-overlapping at ${width}px`, async () => {
        await withPage(width, async page => {
          const website = hubWebsiteContent[key];
          const response = await page.goto(website.rootPath, { waitUntil: "domcontentloaded", timeout: 30_000 });
          expect(response?.ok()).toBe(true);
          const topbar = page.getByTestId("hub-website-topbar");
          await topbar.waitFor({ state: "visible" });
          await page.evaluate(async () => { await document.fonts.ready; });
          const home = topbar.getByRole("link", { name: "Home", exact: true });
          const hubs = topbar.getByRole("link", { name: "All Ability Village hubs", exact: true });
          const urgent = topbar.getByRole("link", { name: "Urgent support", exact: true });
          expect(await home.getAttribute("href")).toBe("https://abilityvillage.com/");
          expect(await hubs.getAttribute("href")).toBe("https://abilityvillage.com/hubs");
          expect(await urgent.getAttribute("href")).toBe(website.crisisHref);
          const boxes = [];
          for (const link of [home, hubs, urgent]) {
            expect(await link.isVisible()).toBe(true);
            const box = await link.boundingBox();
            expect(box).not.toBeNull();
            if (!box) throw new Error("Top bar link must have bounds");
            expect(box.x).toBeGreaterThanOrEqual(0);
            expect(box.x + box.width).toBeLessThanOrEqual(width);
            boxes.push(box);
          }
          expect(boxes[0].x + boxes[0].width).toBeLessThanOrEqual(boxes[1].x);
          expect(boxes[1].x + boxes[1].width).toBeLessThanOrEqual(boxes[2].x);
          const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth,
            document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
          expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
          expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
          await home.focus();
          expect(await home.evaluate(el => el === document.activeElement)).toBe(true);
          await page.keyboard.press("Tab");
          expect(await hubs.evaluate(el => el === document.activeElement)).toBe(true);
          await page.keyboard.press("Tab");
          expect(await urgent.evaluate(el => el === document.activeElement)).toBe(true);
          // The existing brand home still returns to its own hub, not central Home.
          expect(await page.getByTestId("hub-website-header").getByRole("link", {
            name: `${website.name} home — Ability Village`, exact: true }).getAttribute("href")).toBe(website.rootPath);
        });
      }, 60_000);
    }
  }

  it("the nested Veterans guide Home link opens the central homepage via Enter", async () => {
    await withPage(390, async page => {
      await page.goto("/veterans/before-discharge", { waitUntil: "domcontentloaded", timeout: 30_000 });
      const topbar = page.getByTestId("hub-website-topbar");
      await topbar.waitFor({ state: "visible" });
      const home = topbar.getByRole("link", { name: "Home", exact: true });
      expect(await home.getAttribute("href")).toBe("https://abilityvillage.com/");
      await home.focus();
      await page.keyboard.press("Enter");
      await page.waitForURL("https://abilityvillage.com/", { timeout: 30_000, waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { level: 1, name: "A clear starting place for disability support.", exact: true }).waitFor({ state: "visible" });
      expect(await page.getByTestId("hub-website-header").count()).toBe(0);
    });
  }, 60_000);
});
