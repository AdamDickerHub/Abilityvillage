import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("administrator petition supporter list access boundary", () => {
  it("does not expose private supporter details to a signed-out visitor", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      await page.goto("http://localhost:3000/admin/petition-supporters", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Administrator access required" }).waitFor();
      expect(await page.getByText("Dental Access petition supporter details are private").isVisible()).toBe(true);
      expect(await page.getByText("Supporters", { exact: true }).count()).toBe(0);
      expect(await page.locator('main a[href^="mailto:"]').count()).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
