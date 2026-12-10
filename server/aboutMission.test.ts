import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

describe("Ability Village About mission statement", () => {
  it.skipIf(!RUN_BROWSER_TESTS)("renders the supplied mission statement without clipping at desktop and phone widths", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: process.env.TEST_BASE_URL || "http://localhost:3000" });
    const page = await context.newPage();

    try {
      await page.goto("/about", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Ability Village Mission Statement" }).waitFor();
      expect(await page.getByText("Ability Village exists to make support easier to find, understand, and use.", { exact: true }).isVisible()).toBe(true);
      expect(await page.getByText("One community. Many needs. A clearer path forward.", { exact: true }).isVisible()).toBe(true);

      const melissaPortrait = page.getByRole("img", { name: "Melissa O’Neal" });
      await melissaPortrait.scrollIntoViewIfNeeded();
      await melissaPortrait.waitFor();
      expect(await melissaPortrait.getAttribute("src")).toBe("/manus-storage/melissa-oneal-linkedin_797ff6ff.jpg");
      expect(await page.getByRole("link", { name: "Melissa O’Neal on LinkedIn" }).getAttribute("href")).toBe("https://www.linkedin.com/in/melissa-oneal/");

      const maryPortrait = page.getByRole("img", { name: "Mary Stanley" });
      await maryPortrait.scrollIntoViewIfNeeded();
      await maryPortrait.waitFor();
      expect(await maryPortrait.getAttribute("src")).toBe("/manus-storage/mary-stanley-linkedin_75943861.jpg");
      expect(await page.getByRole("link", { name: "Mary Stanley on LinkedIn" }).getAttribute("href")).toBe("https://www.linkedin.com/in/marystanleysupportiveminds/");

      const brettPortrait = page.getByRole("img", { name: "Brett Cotter" });
      await brettPortrait.scrollIntoViewIfNeeded();
      await brettPortrait.waitFor();
      expect(await brettPortrait.getAttribute("src")).toBe("/manus-storage/brett-cotter_5fb5c5c4.jpg");
      await expect.poll(
        () => brettPortrait.evaluate((image) => image.complete && image.naturalWidth > 0),
        { timeout: 10_000 },
      ).toBe(true);
      expect(await page.getByRole("link", { name: "Brett Cotter on LinkedIn" }).count()).toBe(0);
      expect(await page.getByText("Brett Cotter", { exact: true }).isVisible()).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.getByRole("heading", { name: "Ability Village Mission Statement" }).isVisible()).toBe(true);
      expect(await page.getByText("We are committed to seeing the whole person, respecting individual differences, supporting families and caregivers, recognizing underlying needs, and providing information that is useful in real life — not just another list of referrals.", { exact: true }).isVisible()).toBe(true);
      await melissaPortrait.scrollIntoViewIfNeeded();
      expect(await melissaPortrait.isVisible()).toBe(true);
      await maryPortrait.scrollIntoViewIfNeeded();
      expect(await maryPortrait.isVisible()).toBe(true);
      await brettPortrait.scrollIntoViewIfNeeded();
      expect(await brettPortrait.isVisible()).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 45_000);
});
