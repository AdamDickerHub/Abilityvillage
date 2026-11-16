import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { chromium, type Browser } from "playwright-core";
const BASE = process.env.TEST_BASE_URL || "http://localhost:3000";
let browser: Browser;
beforeAll(async () => { browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] }); });
afterAll(async () => { await browser?.close(); });

describe("Read-only indexing repair acceptance", () => {
  for (const width of [1280, 390]) {
    it(`${width}px public navigation/canonicals, real404 and private noindex survive rendering`, async () => {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.route("**/*", async route => {
        const request = route.request();
        if (!["GET", "HEAD"].includes(request.method()) || /analytics|umami|doubleclick|debug-collector/.test(request.url())) return route.abort();
        // Existing calendar list reads have lazy-expiration writes; no use in this audit.
        if (request.url().includes("events.list")) return route.fulfill({ status: 200, contentType: "application/json", body: '[{"result":{"data":{"json":{"events":[],"total":0,"totalPages":0,"page":1}}}}]' });
        if (request.resourceType() === "media") return route.abort();
        return route.continue();
      });
      const page = await context.newPage();
      const crashes: string[] = []; page.on("pageerror", error => crashes.push(error.message));
      try {
        for (const path of ["/directory?type=Professional&condition=Epilepsy", "/iep", "/events", "/advocates/legal-navigator", "/veterans/ai-transition/academy/7", "/gardening", "/magazine", "/conditions/ptsd"]) {
          const response = await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded", timeout: 90_000 });
          expect(response?.status(), path).toBe(200);
          await page.locator("h1").first().waitFor({ state: "visible", timeout: 60_000 });
          const canonical = `https://abilityvillage.com${path.split("?")[0]}`;
          await page.waitForFunction(expected => document.querySelector('link[rel="canonical"]')?.getAttribute("href") === expected, canonical);
          expect(await page.locator('link[rel="canonical"]').count()).toBe(1);
          expect(await page.locator('meta[name="robots"]').getAttribute("content")).not.toContain("noindex");
          if (path.includes("?")) expect(page.url()).toContain("condition=Epilepsy");
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2), path).toBe(true);
        }
        for (const path of ["/$", "/conditions/not-a-published-condition", "/events/123abc", "/about/one-pager/not-an-audience"]) {
          const response = await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded", timeout: 90_000 });
          expect(response?.status(), path).toBe(404);
          await page.waitForFunction(() => !!document.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex"));
          await page.locator("h1").first().waitFor({ state: "visible" });
          expect(await page.locator('meta[name="robots"]').getAttribute("content")).toContain("noindex");
        }
        await page.goto(`${BASE}/cms-preview/999999999`, { waitUntil: "domcontentloaded", timeout: 90_000 });
        await page.waitForFunction(() => !!document.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex"));
        expect(await page.locator('meta[name="robots"]').getAttribute("content")).toBe("noindex, nofollow");
        expect(crashes).toEqual([]);
      } finally { await context.close(); }
    }, 420_000);
  }
});
