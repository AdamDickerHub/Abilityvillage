import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { HUB_PAGE_TITLES } from "../shared/hubTitles";

for (const width of [1280, 390]) {
  test(`central ${width}px menu shows all seventeen exact requested hub labels`, async () => {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: process.env.TEST_BASE_URL || "http://localhost:3000", viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await context.route("**/*", route => {
      const request = route.request();
      const path = decodeURIComponent(new URL(request.url()).pathname);
      if (path.startsWith("/__manus__/") || path.includes("pageInterest.recordView") || (path.startsWith("/api/") && !["GET", "HEAD"].includes(request.method()))) return route.abort();
      return route.continue();
    });
    try {
      const page = await context.newPage();
      await page.goto("/", { waitUntil: "domcontentloaded", timeout: 45000 });
      if (width === 390) {
        await page.getByRole("button", { name: "Open main menu", exact: true }).click();
        await page.locator("summary").filter({ hasText: "Browse hubs by life area" }).click();
      } else {
        await page.getByRole("button", { name: "Open Explore Our Hubs menu", exact: true }).click();
      }
      const menu = page.locator(width === 390 ? "#mobile-primary-navigation" : "#header-hubs-panel");
      for (const [key, labels] of Object.entries(HUB_PAGE_TITLES)) {
        const link = menu.getByRole("link", { name: labels.menuLabel, exact: true }).first();
        await link.waitFor({ state: "visible", timeout: 10000 });
        expect(await link.getAttribute("href")).toBe(`/${key}`);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await page.goto("/hubs", { waitUntil: "domcontentloaded", timeout: 45000 });
      const newcomerLabel = HUB_PAGE_TITLES["new-roots"].menuLabel;
      const shortcut = page.locator("main").getByRole("link", { name: newcomerLabel, exact: true });
      await shortcut.waitFor({ state: "visible", timeout: 10000 });
      expect(await shortcut.getAttribute("href")).toBe("/new-roots");
      expect(await page.locator("footer").getByRole("link", { name: newcomerLabel, exact: true }).getAttribute("href")).toBe("/new-roots");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await context.close();
      await browser.close();
    }
  }, 90_000);
}
