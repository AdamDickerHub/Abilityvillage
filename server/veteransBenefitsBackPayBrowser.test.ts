import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("Veterans Benefits & Back Pay family guide", () => {
  it("explains benefit-type distinctions, child-centered planning, dedicated-account safeguards, and Veterans hub discovery", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/veterans/benefits-back-pay", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Veterans Benefits & Back Pay: Supporting Your Child" }).waitFor();
      expect(await page.getByText("Important: identify the benefit before spending.", { exact: true }).count()).toBe(1);
      expect(await page.getByText("VA disability compensation or retroactive VA compensation", { exact: true }).count()).toBe(1);
      expect(await page.getByText("A child’s SSI dedicated account", { exact: true }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "Dedicated-account funds have special rules." }).count()).toBe(1);
      expect(await page.getByText("Generally not permitted", { exact: true }).count()).toBe(1);
      expect(await page.locator('a[href="https://www.ssa.gov/ssi/spotlights/spot-dedicated-accounts.htm"]').count()).toBe(1);
      expect(await page.locator('a[href="https://www.va.gov/disability/"]').count()).toBe(1);
      expect(await page.getByRole("button", { name: "Print Guide" }).count()).toBe(1);

      await page.goto("/veterans", { waitUntil: "domcontentloaded" });
      const guideCard = page.getByRole("link", { name: /Benefits & Back Pay for a Child/i });
      expect(await guideCard.count()).toBeGreaterThanOrEqual(1);
      await guideCard.first().click();
      await page.getByRole("heading", { name: "Veterans Benefits & Back Pay: Supporting Your Child" }).waitFor();

      for (const path of ["/benefits-guide", "/education/iep", "/caregivers/benefits-guide", "/future-planning"]) {
        await page.goto(path, { waitUntil: "domcontentloaded" });
        const contextualLink = page.getByRole("link", { name: /Veterans Benefits & Back Pay for a Child/i });
        expect(await contextualLink.count()).toBeGreaterThanOrEqual(1);
        await contextualLink.first().click();
        await page.getByRole("heading", { name: "Veterans Benefits & Back Pay: Supporting Your Child" }).waitFor();
      }
    } finally {
      await browser.close();
    }
  }, 60_000);
});
