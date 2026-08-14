import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";

describe("Veterans Top 50 Crisis Situations guide", () => {
  it("renders all fifty crisis situations, their tailored response guidance, immediate support routes, and Veterans hub entry points", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/veterans/crisis-situations", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Veterans: Top 50 Crisis Situations" }).waitFor();
      expect(await page.locator("article").count()).toBe(50);
      expect(await page.getByText("Warning signs for this situation", { exact: true }).count()).toBe(50);
      expect(await page.getByText("How to deal with it", { exact: true }).count()).toBe(50);
      expect(await page.getByText("Afterward and follow up", { exact: true }).count()).toBe(50);
      expect(await page.getByText("Relevant next supports", { exact: true }).count()).toBe(5);
      expect(await page.getByRole("heading", { name: "Notice. Act. Stabilize. Follow up." }).count()).toBe(1);
      expect(await page.getByText("Print-ready emergency contact card", { exact: true }).count()).toBe(1);
      expect(await page.getByText("Talking about dying, giving away belongings", { exact: false }).count()).toBe(1);
      expect(await page.getByText("Saying life is not worth living, withdrawing", { exact: false }).count()).toBe(1);
      expect(await page.getByText("An eviction, utility shutoff, benefit deadline", { exact: false }).count()).toBe(1);
      expect(await page.getByText("Arrest, a summons, probation contact", { exact: false }).count()).toBe(1);
      expect(await page.getByText("A denial letter, appeal deadline", { exact: false }).count()).toBe(1);
      expect(await page.getByText("Running out of essential medication", { exact: false }).count()).toBe(1);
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
