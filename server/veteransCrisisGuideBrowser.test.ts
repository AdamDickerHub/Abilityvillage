import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";

describe("Veterans Top 50 Crisis Situations guide", () => {
  it("renders all fifty crisis situations, immediate support routes, and Veterans hub entry points", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/veterans/crisis-situations", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Veterans: Top 50 Crisis Situations" }).waitFor();
      expect(await page.locator("article").count()).toBe(50);
      expect(await page.locator('a[href="tel:988"]').count()).toBeGreaterThanOrEqual(1);
      expect(await page.locator('a[href="tel:18774243838"]').count()).toBeGreaterThanOrEqual(1);
      expect(await page.getByText("If there is immediate danger, call 911", { exact: false }).count()).toBe(1);
      expect(await page.getByRole("button", { name: "Print this guide" }).count()).toBe(1);

      await page.goto("/veterans", { waitUntil: "domcontentloaded" });
      const crisisGuideCard = page.getByRole("link", { name: /Top 50 Crisis Situations/i });
      expect(await crisisGuideCard.count()).toBeGreaterThanOrEqual(1);
      await crisisGuideCard.first().click();
      await page.getByRole("heading", { name: "Veterans: Top 50 Crisis Situations" }).waitFor();
    } finally {
      await browser.close();
    }
  }, 60_000);
});
