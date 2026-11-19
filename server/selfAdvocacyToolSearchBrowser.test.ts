import { chromium, type Browser, type Page } from "playwright-core";
import { beforeAll, afterAll, describe, it, expect } from "vitest";
import { mkdir } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { PRACTICAL_TOOL_CATEGORIES as categories, filterPracticalTools, practicalToolHref } from "../shared/selfAdvocacyToolSearch";
import { SELF_ADVOCACY_LEARNING_ROOT as root } from "../shared/selfAdvocacyLearning";

import { SELF_ADVOCACY_LANDING_TITLE } from "../shared/selfAdvocacyHubCopy";
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const live = process.env.LIVE_SELF_ADVOCACY === "1";
const output = "/home/ubuntu/reports/neuro-practical-search-2026-11-19";
let browser: Browser;
beforeAll(async () => { await mkdir(output, { recursive: true }); browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] }); }, 30000);
afterAll(async () => { await browser?.close(); }, 30000);

async function journey(alias: boolean, width: number, run: (page: Page, origin: string, leaks: string[]) => Promise<void>) {
  const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 }, reducedMotion: "reduce", serviceWorkers: "block", acceptDownloads: true });
  const upstream = new URL(base);
  const origin = alias ? "https://neurodiversity.abilityvillage.com" : upstream.origin;
  const leaks: string[] = [];
  let closing = false;
  await context.route("**/*", async route => {
    const request = route.request(), url = new URL(request.url());
    if ((request.postData() || "").includes("TOOL_SEARCH_TEST_ONLY") || url.href.includes("TOOL_SEARCH_TEST_ONLY")) leaks.push(url.pathname);
    if (url.pathname.startsWith("/__manus__/") || /(?:google-analytics|googletagmanager|doubleclick|umami|collect)/.test(url.href) || url.pathname.includes("pageInterest.record") || (url.pathname.startsWith("/api/") && !["GET", "HEAD"].includes(request.method()))) return route.abort();
    if (alias && !live && url.hostname === "neurodiversity.abilityvillage.com") {
      try {
        const target = new URL(url.pathname + url.search, upstream);
        const headers = { ...request.headers(), host: upstream.host, ...(request.isNavigationRequest() ? { "x-original-host": url.hostname, "x-forwarded-host": url.hostname } : {}) };
        const response = await route.fetch({ url: target.href, headers, timeout: 60000 });
        return await route.fulfill({ response });
      } catch (error) { if (!closing) throw error; return; }
    }
    return route.continue();
  });
  await context.addInitScript(() => { Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async (text: string) => { (window as any).__toolSearchCopied = text; } } }); });
  const page = await context.newPage();
  try { await run(page, origin, leaks); } finally { closing = true; await page.close(); await context.close(); }
}
async function go(page: Page, origin: string, path: string) {
  const response = await page.goto(origin + path, { waitUntil: "commit", timeout: 90000 });
  await page.locator("h1").first().waitFor({ timeout: 90000 });
  expect(response?.status()).toBe(200);
}
async function noOverflow(page: Page) { expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true); }

describe("Practical-tool discovery and in-memory worksheet preservation", () => {
  for (const alias of [false, true]) for (const width of [1280, 390]) it(`${alias ? "alias" : "main"} ${width}px: combined filters, same-host tool links, edited-note retention and reload privacy`, async () => {
    await journey(alias, width, async (page, origin, leaks) => {
      await go(page, origin, alias ? "/" : "/self-advocates");
      expect(await page.locator("h1").textContent()).toBe(SELF_ADVOCACY_LANDING_TITLE);
      const hubFinder = page.getByTestId("practical-tool-finder");
      await hubFinder.waitFor({ timeout: 60000 });
      const hubSearch = hubFinder.getByRole("searchbox", { name: "Search practical tools", exact: true });
      expect(await hubFinder.locator('[data-testid="practical-tool-result"]:visible').count()).toBe(5);
      expect(await hubSearch.evaluate(el => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
      for (const category of categories) {
        const button = hubFinder.getByRole("button", { name: new RegExp("^" + category.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) });
        await button.focus(); await page.keyboard.press("Enter");
        expect(await button.getAttribute("aria-pressed")).toBe("true");
        expect(await button.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
        expect(await hubFinder.locator('[data-testid="practical-tool-result"]:visible').count()).toBe(filterPracticalTools("", category.id).length);
      }
      await hubSearch.fill("TOOL_SEARCH_TEST_ONLY unmatched query");
      expect(await hubFinder.locator('[data-testid="practical-tool-result"]:visible').count()).toBe(0);
      expect(await hubFinder.textContent()).toMatch(/no (?:practical )?tools|no matches/i);
      expect(new URL(page.url()).search).toBe("");
      await hubFinder.getByRole("button", { name: "Reset filters", exact: true }).first().click();
      expect(await hubSearch.inputValue()).toBe("");
      expect(await hubFinder.locator('[data-testid="practical-tool-result"]:visible').count()).toBe(5);
      await hubSearch.fill("  MÉDICAL—APPOINTMENTS  ");
      expect(await hubFinder.locator('[data-testid="practical-tool-result"]:visible').count()).toBe(filterPracticalTools("MÉDICAL—APPOINTMENTS").length);
      await hubFinder.getByRole("button", { name: /^Medical appointments/ }).click();
      expect(await hubFinder.locator('[data-testid="practical-tool-result"]:visible').count()).toBe(1);
      await hubFinder.scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${output}/${live ? "production" : "preview"}-${alias ? "alias" : "main"}-${width}-finder.png` });
      await noOverflow(page);
      await hubFinder.locator(`a[href="${practicalToolHref("medical-communication")}"]`).click();
      await page.getByTestId("learning-overview").waitFor({ timeout: 90000 });
      expect(new URL(page.url()).origin).toBe(origin);
      const finder = page.getByTestId("practical-tool-finder");
      const box = finder.locator('[data-tool-id="medical-communication"]');
      await page.waitForFunction(() => document.querySelector('#tool-medical-communication')?.hasAttribute("open"));
      expect(await box.isVisible()).toBe(true);
      const field = box.getByTestId("worksheet-input-0");
      await field.fill("TOOL_SEARCH_TEST_ONLY old entry");
      await field.fill("TOOL_SEARCH_TEST_ONLY current medical edit");
      const search = finder.getByRole("searchbox", { name: "Search practical tools", exact: true });
      await finder.getByRole("button", { name: /^Housing & daily support/ }).click();
      expect(await box.isVisible()).toBe(false);
      expect(await finder.locator('[data-testid="practical-tool"]:visible').count()).toBe(1);
      await finder.getByRole("button", { name: /^Medical appointments/ }).click();
      expect(await box.isVisible()).toBe(true);
      expect(await box.getAttribute("open")).toBeNull();
      await box.locator("summary").focus(); await page.keyboard.press("Enter");
      expect(await field.inputValue()).toBe("TOOL_SEARCH_TEST_ONLY current medical edit");
      await search.fill("TOOL_SEARCH_TEST_ONLY");
      expect(await finder.locator('[data-testid="practical-tool"]:visible').count()).toBe(0);
      expect(await search.evaluate(el => document.activeElement === el)).toBe(true);
      await finder.getByRole("button", { name: "Reset filters", exact: true }).first().click();
      expect(await finder.locator('[data-testid="practical-tool"]:visible').count()).toBe(5);
      await box.locator("summary").focus(); await page.keyboard.press("Enter");
      expect(await field.inputValue()).toBe("TOOL_SEARCH_TEST_ONLY current medical edit");
      await box.getByRole("button", { name: "Copy worksheet", exact: true }).click();
      await page.waitForFunction(() => (window as any).__toolSearchCopied?.includes("current medical edit"));
      expect(await page.evaluate(() => (window as any).__toolSearchCopied.includes("old entry"))).toBe(false);
      const downloadPromise = page.waitForEvent("download");
      await box.getByRole("button", { name: "Download text worksheet", exact: true }).click();
      const download = await downloadPromise;
      expect(readFileSync((await download.path())!, "utf8")).toContain("TOOL_SEARCH_TEST_ONLY current medical edit");
      expect(download.suggestedFilename()).not.toContain("TOOL_SEARCH_TEST_ONLY");
      expect(await page.evaluate(() => [...Object.values(localStorage), ...Object.values(sessionStorage)].some(value => value.includes("TOOL_SEARCH_TEST_ONLY")))).toBe(false);
      expect(new URL(page.url()).search).toBe("");
      await box.getByRole("button", { name: "Clear worksheet", exact: true }).click();
      expect(await field.inputValue()).toBe("");
      await field.fill("TOOL_SEARCH_TEST_ONLY reload discard");
      await page.reload({ waitUntil: "commit", timeout: 90000 });
      await page.getByTestId("learning-overview").waitFor({ timeout: 90000 });
      await page.waitForFunction(() => document.querySelector('#tool-medical-communication')?.hasAttribute("open"));
      expect(await page.locator('#tool-medical-communication').getByTestId("worksheet-input-0").inputValue()).toBe("");
      await noOverflow(page);
      expect(leaks).toEqual([]);
      expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(`https://abilityvillage.com${root}`);
    });
  }, 240000);
});
