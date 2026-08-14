import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("Organization submission form", () => {
  it("keeps text inputs focused during continuous typing and resets the location selector when the region changes", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    try {
      await page.goto("/list-your-practice", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: /Organization or Clinic/i }).click();
      await page.locator("select").first().selectOption("organization");
      await page.getByRole("button", { name: /Continue/i }).click();

      const organization = page.locator('input[placeholder^="e.g. Bright Futures"]');
      await organization.focus();
      await organization.pressSequentially("Ability Village");
      expect(await organization.inputValue()).toBe("Ability Village");
      expect(await page.evaluate(() => document.activeElement?.getAttribute("placeholder"))).toContain("Bright Futures");

      const firstName = page.locator('input[placeholder="e.g. Sarah"]');
      await firstName.focus();
      await firstName.pressSequentially("Jordan");
      expect(await firstName.inputValue()).toBe("Jordan");
      expect(await page.evaluate(() => document.activeElement?.getAttribute("placeholder"))).toBe("e.g. Sarah");

      await page.locator('input[placeholder="e.g. Johnson"]').fill("Lee");
      await page.locator('main input[type="email"]').fill("jordan@example.com");
      await page.locator('main input[type="tel"]').fill("5555555555");
      await page.getByRole("button", { name: /Continue/i }).click();

      const region = page.locator("#listing-region");
      const location = page.locator("#listing-location");
      await region.selectOption("usa");
      expect(await location.isEnabled()).toBe(true);
      await location.selectOption({ label: "Tennessee" });
      expect(await location.inputValue()).toBe("Tennessee");

      await region.selectOption("canada");
      expect(await location.inputValue()).toBe("");
      expect(await location.locator("option").allTextContents()).toContain("Ontario");
      await location.selectOption({ label: "Ontario" });
      expect(await location.inputValue()).toBe("Ontario");
      await page.screenshot({ path: "/home/ubuntu/webdev-static-assets/organization-form-location-mobile.png", fullPage: true });
    } finally {
      await browser.close();
    }
  }, 60_000);
});
