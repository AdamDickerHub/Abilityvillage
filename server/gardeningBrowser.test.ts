import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("Gardening for Every Ability browser experience", () => {
  it("renders an accessible public checklist, Gardens4Us destination, and collaborative demonstrations on a phone viewport", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      await page.goto("http://localhost:3000/gardening", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Grow something that feels possible—then grow with community." }).waitFor();
      const hubLinks = page.getByRole("link", { name: "Visit Gardens4Us Community Hub" });
      expect(await hubLinks.count()).toBeGreaterThanOrEqual(2);
      expect(await hubLinks.first().getAttribute("href")).toBe("https://www.gardens4us.net/");
      await page.getByRole("heading", { name: "Your Pop-Up Garden Checklist" }).scrollIntoViewIfNeeded();
      const firstStep = page.getByRole("button", { name: /Choose one small growing space/i });
      expect(await firstStep.getAttribute("aria-pressed")).toBe("false");
      await firstStep.click();
      expect(await firstStep.getAttribute("aria-pressed")).toBe("true");
      await page.getByRole("heading", { name: "Garden Climate & Season Navigator" }).scrollIntoViewIfNeeded();
      expect(await page.getByRole("link", { name: /Open demonstration/i }).count()).toBe(2);
      expect(await page.locator('a[href*="1GT2ThOc_Ol06eT6HxId29TW4y3X_f5e9"]').count()).toBe(1);
      expect(await page.locator('a[href*="16xckcdfg6q837NrIuf3HNM_pT5NPaq67"]').count()).toBe(1);
      expect(await page.getByText("Gardens4Us creators collaborative efforts, not Patrice’s individual tools.").count()).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
