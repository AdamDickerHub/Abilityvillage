import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("Veterans directory discovery controls", () => {
  it("keeps public Veterans service filters responsive without horizontal overflow", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto("http://localhost:3000/directory?type=Organization", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: /filters/i }).waitFor({ state: "visible", timeout: 15_000 });
      await page.getByRole("button", { name: /filters/i }).click();
      expect(await page.getByRole("heading", { name: "Veterans service filters" }).isVisible()).toBe(true);
      const viewport = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
      expect(viewport.scrollWidth).toBeLessThanOrEqual(viewport.clientWidth + 1);
    } finally { await browser.close(); }
  }, 30_000);
});
