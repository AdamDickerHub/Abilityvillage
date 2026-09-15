import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("Justin Gonyea homepage hero", () => {
  it("renders the selected Justin Gonyea hero image and accessible description at desktop and phone widths", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();

    try {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      const heroImage = page.locator('img[src="/manus-storage/justin-gonyea-bocce-hero_71b3d42f.jpeg"]');
      await heroImage.waitFor();
      expect(await heroImage.getAttribute("alt")).toBe("Justin Gonyea standing outdoors in a blue polo shirt with a red-ribbon medal");

      await page.setViewportSize({ width: 390, height: 844 });
      expect(await heroImage.isVisible()).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 45_000);
});
