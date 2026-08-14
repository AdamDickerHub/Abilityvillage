import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("Medical versus Educational Disability parent guide", () => {
  it("renders the diagnosis, IEP, and 504 distinctions with practical parent routes", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/guides/medical-vs-educational-disability", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Medical Disability vs. Educational Disability" }).waitFor();
      expect(await page.getByText("A diagnosis describes a condition. School eligibility describes an educational need.", { exact: true }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "Medical system" }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "IDEA / IEP" }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "Section 504" }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "Benefits programs ask a different set of questions." }).count()).toBe(1);
      expect(await page.getByText("The right fit is not always either/or.", { exact: true }).count()).toBe(1);
      expect(await page.locator('a[href="/iep-analyzer"]').count()).toBeGreaterThanOrEqual(1);
      expect(await page.locator('a[href="/education/504"]').count()).toBeGreaterThanOrEqual(1);
      expect(await page.locator('a[href="/benefits-guide"]').count()).toBeGreaterThanOrEqual(1);

      await page.goto("/veterans", { waitUntil: "domcontentloaded" });
      expect(await page.getByRole("link", { name: /Medical vs. Educational Disability/i }).count()).toBeGreaterThanOrEqual(1);

      await page.goto("/education", { waitUntil: "domcontentloaded" });
      expect(await page.getByRole("link", { name: /Medical vs. Educational Disability/i }).count()).toBeGreaterThanOrEqual(1);

      for (const path of ["/education/iep", "/benefits-guide", "/resources/parent-library"]) {
        await page.goto(path, { waitUntil: "domcontentloaded" });
        expect(await page.locator('a[href="/guides/medical-vs-educational-disability"]').count()).toBeGreaterThanOrEqual(1);
      }
    } finally {
      await browser.close();
    }
  }, 60_000);
});
