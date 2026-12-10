import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

describe("Dental Access sharing enhancements", () => {
  it.skipIf(!RUN_BROWSER_TESTS)("copies captions, downloads the printable flyer, and preserves aggregate-only activity language on phone", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000", acceptDownloads: true });
    await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "http://localhost:3000" });
    const page = await context.newPage();

    try {
      // This test exercises UI behavior without inserting artificial aggregate activity into the database.
      await page.route("**/api/trpc/dentalAccess.recordShareActivity**", route => route.abort());
      await page.goto("/petiton_for_dental_care", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Share the petition for special-needs dental care" }).waitFor();

      const copyCaption = page.getByRole("button", { name: "Copy caption" }).first();
      await copyCaption.click();
      expect(await page.getByRole("button", { name: "Copied" }).first().isVisible()).toBe(true);

      const downloadPromise = page.waitForEvent("download");
      await page.getByRole("link", { name: "Download flyer (PDF)" }).click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toBe("ability-village-dental-access-petition-flyer.pdf");

      expect(await page.getByRole("heading", { name: "Interaction signals from this page" }).isVisible()).toBe(true);
      expect(await page.getByText("They do not show names, contact information, message contents", { exact: false }).isVisible()).toBe(true);

      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.getByRole("heading", { name: "Ready-to-copy captions" }).isVisible()).toBe(true);
      expect(await page.getByRole("link", { name: "Download flyer (PDF)" }).isVisible()).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 45_000);
});
