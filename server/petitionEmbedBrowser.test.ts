import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

const petitionUrl = "https://abilityvillage.com/petiton_for_dental_care";
const embedUrl = "http://localhost:3000/embed/dental-access-petition";

describe("Dental petition website embed", () => {
  it("copies a responsive iframe snippet and renders a compact official petition card inside an iframe", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 900 } });
    await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "http://localhost:3000" });
    const page = await context.newPage();

    try {
      await page.goto("/petiton_for_dental_care", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Add the petition to your website" }).waitFor();
      expect(await page.getByRole("link", { name: "Preview the embed" }).getAttribute("href")).toBe("https://abilityvillage.com/embed/dental-access-petition");
      expect(await page.locator("pre code").textContent()).toContain('src="https://abilityvillage.com/embed/dental-access-petition"');
      expect(await page.locator("pre code").textContent()).toContain('height="480"');

      await page.getByRole("button", { name: "Copy embed code" }).click();
      expect(await page.getByRole("button", { name: "Embed code copied" }).isVisible()).toBe(true);
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      expect(copied).toContain('title="Dental Access for Every Ability petition"');
      expect(copied).toContain('referrerpolicy="strict-origin-when-cross-origin"');

      await page.setContent(`<main style="width: 320px"><iframe title="Partner page preview" src="${embedUrl}" style="border: 0; width: 100%; height: 480px"></iframe></main>`);
      const frame = page.frameLocator('iframe[title="Partner page preview"]');
      await frame.getByRole("heading", { name: "Dental Access for Every Ability™" }).waitFor();
      const callToAction = frame.getByRole("link", { name: "Read & sign the petition" });
      expect(await callToAction.getAttribute("href")).toBe(`${petitionUrl}#sign`);
      expect(await callToAction.getAttribute("target")).toBe("_blank");
      expect(await frame.getByText("Names stay private").isVisible()).toBe(true);

      await page.setViewportSize({ width: 390, height: 844 });
      expect(await frame.locator("main").evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
