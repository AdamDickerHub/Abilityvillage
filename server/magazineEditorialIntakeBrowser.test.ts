import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("Magazine editorial intake private route", () => {
  it("shows a clear access boundary to a signed-out visitor without exposing the intake control", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.goto("http://localhost:3000/editors/magazine-intake", { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(1_000);
      const accessHeading = page.getByRole("heading", { name: "Magazine editor access required" });
      const accessMessage = page.getByText("This private intake workspace is available only to authorized Ability Village editors and administrators.");
      expect(await accessHeading.count()).toBe(1);
      expect(await accessHeading.isVisible()).toBe(true);
      expect(await accessMessage.isVisible()).toBe(true);
      expect(await page.getByRole("button", { name: "Record internal intake" }).count()).toBe(0);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow).toBe(false);
      expect(errors.join("\n")).not.toMatch(/Rendered fewer hooks|Minified React error #300/i);
    } finally {
      await browser.close();
    }
  }, 30_000);
});
