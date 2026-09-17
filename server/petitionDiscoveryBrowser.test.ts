import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

const petitionPath = "/petiton_for_dental_care";
const socialImage = "https://abilityvillage.com/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png";

describe("Dental petition discovery and social preview", () => {
  it("shows a dismissible homepage petition notice, prominent Dentistry Hub pathway, and supplied preview image", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    try {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      const notice = page.locator('aside[aria-labelledby="petition-notice-heading"]');
      await notice.waitFor();
      expect(await notice.getByRole("link", { name: "Read & sign" }).getAttribute("href")).toBe(petitionPath);
      await notice.getByRole("button", { name: "Dismiss Dental Access petition notice" }).click();
      await notice.waitFor({ state: "hidden" });
      await page.reload({ waitUntil: "domcontentloaded" });
      await notice.waitFor({ state: "hidden" });

      await page.goto("/dentistry", { waitUntil: "domcontentloaded" });
      const dentistryNotice = page.getByRole("heading", { name: "Help make inclusive dental care easier to find." });
      await dentistryNotice.waitFor();
      const heroPaths = page.getByTestId("hub-hero-start-paths");
      expect(await heroPaths.getByRole("link", { name: /Sign the Dental Access petition/i }).getAttribute("href")).toBe("#dental-petition-notice-heading");
      expect(await page.getByRole("link", { name: "Read & sign the petition" }).first().getAttribute("href")).toBe(petitionPath);

      await page.goto(petitionPath, { waitUntil: "domcontentloaded" });
      await page.locator("h1", { hasText: "Dental Access for Every Ability™" }).waitFor();
      expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toBe(socialImage);
      expect(await page.locator('meta[name="twitter:image"]').getAttribute("content")).toBe(socialImage);
      expect(await page.locator('meta[property="og:image:width"]').getAttribute("content")).toBe("1254");
      expect(await page.locator('meta[property="og:image:height"]').getAttribute("content")).toBe("1254");

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.locator('aside[aria-labelledby="petition-notice-heading"]').waitFor({ state: "hidden" });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

      const newVisitor = await context.newPage();
      await newVisitor.addInitScript(() => sessionStorage.removeItem("ability-village-petition-notice-dismissed"));
      await newVisitor.goto("/", { waitUntil: "domcontentloaded" });
      await newVisitor.locator('aside[aria-labelledby="petition-notice-heading"]').waitFor();
      expect(await newVisitor.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
