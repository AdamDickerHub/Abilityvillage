import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

describe("Community support homepage hero", () => {
  it.skipIf(!RUN_BROWSER_TESTS)("renders the selected community support hero image and accessible description at desktop and phone widths", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();

    try {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      const heroImage = page.locator('img[src="/manus-storage/ability-village-hero-optimized_05e6b5a4.webp"]');
      await heroImage.waitFor();
      expect(await heroImage.getAttribute("alt")).toBe("Diverse families and individuals with disabilities supported by Ability Village");

      await page.setViewportSize({ width: 390, height: 844 });
      expect(await heroImage.isVisible()).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 45_000);
});
