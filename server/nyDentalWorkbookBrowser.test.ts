import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdir } from "node:fs/promises";
import { nyDentalWorkbookRecords } from "./data/nyDentalWorkbookData";
import { nyDentalWorkbookSearchSchema } from "./routers/nyDentalWorkbook";
import { NY_DENTAL_CATEGORIES, matchesNyDentalWorkbookRecord, NY_DENTAL_WORKBOOK_PATH } from "../shared/nyDentalWorkbook";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const production = process.env.LIVE_NY_WORKBOOK === "1";
const fixture = process.env.NY_WORKBOOK_BROWSER_FIXTURE === "1";
const report = "/home/ubuntu/reports/ny-dental-workbook";
let browser: Browser;
beforeAll(async () => {
  if (production && fixture) throw new Error("Production journeys must never use fixture results.");
  await mkdir(report, { recursive: true });
  browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox", "--disable-dev-shm-usage"], headless: true });
}, 30_000);
afterAll(async () => { await browser?.close(); }, 30_000);

function fixtureResponse(raw: unknown) {
  const input = nyDentalWorkbookSearchSchema.parse(raw);
  const published = nyDentalWorkbookRecords.map((record, index) => ({ ...record, listingId: 600000 + index }));
  const filtered = published.filter(record => matchesNyDentalWorkbookRecord(record, input));
  filtered.sort((a, b) => (input.sort === "name-desc" ? -1 : 1) * a.name.localeCompare(b.name) || a.workbookId.localeCompare(b.workbookId));
  return { results: filtered.slice(input.offset, input.offset + input.limit), total: filtered.length, collectionTotal: 181,
    allCategoryTotal: published.filter(record => matchesNyDentalWorkbookRecord(record, { ...input, category: "all" })).length,
    categoryCounts: Object.fromEntries(NY_DENTAL_CATEGORIES.map(category => [category.id, published.filter(record => matchesNyDentalWorkbookRecord(record, { ...input, category: category.id })).length])),
    counties: Array.from(new Set(published.map(record => record.county).filter(Boolean))).sort(), specificNeeds: Array.from(new Set(published.flatMap(record => record.specificNeeds))).sort(), databaseAvailable: true,
  };
}
async function journey(alias: boolean, width: number, run: (page: Page) => Promise<void>) {
  const upstream = new URL(baseURL);
  const origin = alias ? "https://dental.abilityvillage.com" : upstream.origin;
  const context = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  let closing = false;
  await context.route("**/*", async route => {
    const request = route.request(); const url = new URL(request.url());
    if (url.pathname.startsWith("/__manus__/") || /\.(mp4|webm)(?:$|\?)/.test(url.href)) return route.abort();
    if (url.pathname.startsWith("/api/") && !["GET", "HEAD"].includes(request.method())) return route.abort();
    if (/pageInterest\.record|hubTaskInsights\.record|clientTelemetry\.record/.test(url.pathname)) return route.abort();
    if (/google-analytics|googletagmanager|googlesyndication|doubleclick/.test(url.hostname) || /(?:^|\/)(?:umami|collect)(?:\/|$)/.test(url.pathname)) return route.abort();
    const target = alias && !production && url.hostname === "dental.abilityvillage.com" ? new URL(url.pathname + url.search, upstream).href : url.href;
    const headers = { ...request.headers() };
    if (alias && !production && url.hostname === "dental.abilityvillage.com") {
      headers.host = upstream.host;
      if (headers.origin) headers.origin = upstream.origin;
      if (request.isNavigationRequest()) { headers["x-original-host"] = "dental.abilityvillage.com"; headers["x-forwarded-host"] = "dental.abilityvillage.com"; }
    }
    const names = url.pathname.replace("/api/trpc/", "").split(",");
    if (fixture && names.includes("nyDentalWorkbook.search")) {
      const inputs = JSON.parse(url.searchParams.get("input") || "{}");
      let data: any[];
      if (names.length > 1) {
        const response = await route.fetch({ url: target, headers, timeout: 45_000 });
        data = await response.json();
      } else data = [{}];
      names.forEach((name, index) => { if (name === "nyDentalWorkbook.search") data[index] = { result: { data: { json: fixtureResponse(inputs[String(index)]?.json || {}) } } }; });
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(data) });
    }
    if (alias && !production && url.hostname === "dental.abilityvillage.com") {
      try { const response = await route.fetch({ url: target, headers, maxRedirects: request.isNavigationRequest() ? 0 : 20, timeout: 45_000 }); return route.fulfill({ response }); }
      catch { if (!closing) await route.abort(); return; }
    }
    if (!production && /(?:^|\.)abilityvillage\.com$/.test(url.hostname)) return route.abort();
    return route.continue();
  });
  const page = await context.newPage(); page.setDefaultTimeout(25_000); page.setDefaultNavigationTimeout(45_000);
  try { await page.goto(origin + (alias ? "/" : "/dentistry"), { waitUntil: "domcontentloaded" }); await run(page); }
  finally { closing = true; await context.unrouteAll({ behavior: "ignoreErrors" }); await context.close(); }
}
async function expectTotal(page: Page, total: number) {
  await page.waitForFunction(total => {
    const status = document.querySelector('[data-testid="ny-workbook-results-status"]')?.textContent || "";
    return status.startsWith(`${total} matching`) && !status.includes("Updating");
  }, total);
  expect(await page.getByTestId("ny-workbook-card").count()).toBe(Math.min(total, 20));
}
async function noOverflow(page: Page) {
  const sizes = await page.evaluate(() => [document.documentElement.clientWidth, document.documentElement.scrollWidth, document.body.scrollWidth]);
  expect(sizes[1]).toBeLessThanOrEqual(sizes[0]); expect(sizes[2]).toBeLessThanOrEqual(sizes[0]);
}
const counts = { "developmental-intellectual": 164, physical: 32, neurological: 14, cognitive: 14, "sensory-communication": 30, "complex-medical": 29, general: 8 };

describe("New York dental workbook desktop/phone same-host journeys", () => {
  it("keeps dental-origin and legacy NY discovery workbook-only without changing New Jersey or general NY directory routes", async () => {
    await journey(false, 1280, async page => {
      const origin = new URL(page.url()).origin;
      for (const path of ["/directory?via=dental-hub&region=usa&state=NY&type=Professional&profession=Dentist", "/directory?category=Inclusive%20Dentistry"]) {
        await page.goto(origin + path, { waitUntil: "domcontentloaded" });
        await page.getByTestId("ny-dental-workbook").waitFor();
        expect(new URL(page.url()).pathname).toBe(NY_DENTAL_WORKBOOK_PATH);
        await expectTotal(page, 181);
      }
      for (const path of ["/directory?via=dental-hub&region=usa&state=NJ&type=Professional&profession=Dentist", "/directory?region=usa&state=NY&type=Professional&profession=Dentist"]) {
        await page.goto(origin + path, { waitUntil: "domcontentloaded" });
        await page.locator("h1").waitFor();
        expect(new URL(page.url()).pathname).toBe("/directory");
        expect(await page.getByTestId("ny-dental-workbook").count()).toBe(0);
      }
    });
  }, 150_000);
  for (const alias of [false, true]) for (const width of [1280, 390]) {
    it(`${alias ? "Dental alias" : "main site"} ${width}px: workbook-only categories, evidence, unknown handling and keyboard navigation`, async () => {
      await journey(alias, width, async page => {
        const host = new URL(page.url()).host;
        await page.getByTestId("ny-dentist-directory-link").click();
        await page.getByTestId("ny-dental-workbook").waitFor(); await expectTotal(page, 181);
        expect(new URL(page.url()).host).toBe(host); expect(new URL(page.url()).pathname).toBe(NY_DENTAL_WORKBOOK_PATH);
        expect(await page.locator("h1").count()).toBe(1);
        expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(`https://abilityvillage.com${NY_DENTAL_WORKBOOK_PATH}`);
        await page.getByRole("link", { name: "View matching entries", exact: true }).click();
        await page.waitForFunction(() => document.activeElement?.id === "ny-workbook-results");
        if (width < 500) {
          const showFilters = page.getByRole("button", { name: "Show filters", exact: true });
          expect(await showFilters.getAttribute("aria-expanded")).toBe("false");
          await showFilters.click();
          expect(await page.getByRole("button", { name: "Hide filters", exact: true }).getAttribute("aria-expanded")).toBe("true");
        }
        expect(await page.getByTestId("ny-dental-workbook").innerText()).toContain("Unconfirmed = unknown");
        const currentIds = await page.getByTestId("ny-workbook-card").evaluateAll(cards => cards.map(card => card.getAttribute("data-workbook-id")));
        expect(currentIds.every(id => nyDentalWorkbookRecords.some(record => record.workbookId === id))).toBe(true);
        await noOverflow(page);
        for (const category of NY_DENTAL_CATEGORIES) {
          const button = page.getByTestId(`ny-workbook-category-${category.id}`);
          await button.click(); await expectTotal(page, counts[category.id]);
          expect(await button.getAttribute("aria-pressed")).toBe("true");
          expect(new URL(page.url()).searchParams.get("category")).toBe(category.id);
        }
        await page.getByTestId("ny-workbook-category-developmental-intellectual").click(); await expectTotal(page, 164);
        await page.getByLabel("Evidence level", { exact: true }).selectOption("directory"); await expectTotal(page, 117);
        expect(await page.getByTestId("ny-workbook-card").first().innerText()).toContain("Directory-listed");
        await page.getByLabel("Specific published need", { exact: true }).selectOption("Autism");
        const directoryAutism = nyDentalWorkbookRecords.filter(record => matchesNyDentalWorkbookRecord(record, { category: "developmental-intellectual", evidence: "directory", specificNeed: "Autism" })).length;
        await expectTotal(page, directoryAutism);
        expect(directoryAutism).toBeLessThan(117);
        await page.getByRole("button", { name: "Reset all", exact: true }).click(); await expectTotal(page, 181);
        await page.getByLabel("Telehealth", { exact: true }).selectOption("yes"); await expectTotal(page, 0);
        await page.getByLabel("Telehealth", { exact: true }).selectOption("unknown"); await expectTotal(page, 181);
        await page.getByLabel("Insurance acceptance", { exact: true }).selectOption("yes"); await expectTotal(page, 0);
        await page.getByRole("button", { name: "Reset all", exact: true }).click(); await expectTotal(page, 181);
        await page.getByLabel("Location search", { exact: true }).fill("Elmira"); await page.getByRole("button", { name: "Search workbook", exact: true }).click();
        await expectTotal(page, nyDentalWorkbookRecords.filter(record => matchesNyDentalWorkbookRecord(record, { location: "Elmira" })).length);
        await page.getByRole("button", { name: "Reset all", exact: true }).click(); await expectTotal(page, 181);
        const keyboardTarget = page.getByTestId("ny-workbook-category-physical"); await keyboardTarget.focus(); await page.keyboard.press("Enter"); await expectTotal(page, 32);
        await page.reload({ waitUntil: "domcontentloaded" }); await expectTotal(page, 32);
        expect(new URL(page.url()).host).toBe(host); expect(await page.getByTestId("ny-workbook-category-physical").getAttribute("aria-pressed")).toBe("true");
        await page.getByRole("button", { name: "Reset all", exact: true }).click(); await expectTotal(page, 181);
        const firstPage = await page.getByTestId("ny-workbook-card").first().getAttribute("data-workbook-id");
        await page.getByRole("button", { name: "Next", exact: true }).click();
        await page.waitForFunction(() => document.querySelector('[data-testid="ny-workbook-results-status"]')?.textContent?.includes("Showing 21–40"));
        expect(await page.getByTestId("ny-workbook-card").first().getAttribute("data-workbook-id")).not.toBe(firstPage);
        await page.getByRole("button", { name: "Previous", exact: true }).click(); await page.waitForFunction(() => document.querySelector('[data-testid="ny-workbook-results-status"]')?.textContent?.includes("Showing 1–20"));
        const firstCard = page.getByTestId("ny-workbook-card").first();
        await firstCard.locator("summary").click();
        expect(await firstCard.innerText()).toContain("November 2, 2026");
        expect(await page.getByTestId("ny-dental-workbook").locator('a[href="/crisis-support"]').count()).toBeGreaterThan(0);
        const paragraphSize = await page.getByTestId("ny-dental-workbook").locator("p").first().evaluate(element => Number.parseFloat(getComputedStyle(element).fontSize));
        expect(paragraphSize).toBeGreaterThanOrEqual(16);
        await noOverflow(page); await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: `${report}/${production ? "production" : fixture ? "fixture-preview" : "preview"}-${alias ? "dental" : "main"}-${width}.png` });
      });
    }, 240_000);
  }
});
