import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("School Safety & Emergency Planning guide", () => {
  it("renders both pathways and hosted printable-guide links without horizontal overflow", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto("http://localhost:3000/education/school-safety-emergency-guide", { waitUntil: "networkidle" });
      const body = await page.locator("body").innerText();
      expect(body).toContain("School Safety & Emergency Planning");
      expect(body).toMatch(/Family and student pathway/i);
      expect(body).toMatch(/Disabled, neurodivergent, and individual-support pathway/i);
      const familyPdf = await page.getByRole("link", { name: "Family & student PDF" }).getAttribute("href");
      const supportPdf = await page.getByRole("link", { name: "Individual-support PDF" }).getAttribute("href");
      expect(familyPdf).toMatch(/Families_Students_ab7287fb\.pdf$/);
      expect(supportPdf).toMatch(/Disabilities_Special_Needs_8f18fe73\.pdf$/);
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBeLessThanOrEqual(390);
    } finally {
      await browser.close();
    }
  }, 30_000);

  it("connects the Education Hub safety callout to the new working guide", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      await page.goto("http://localhost:3000/education", { waitUntil: "networkidle" });
      const href = await page.getByRole("link", { name: "School Safety Plan" }).getAttribute("href");
      expect(href).toBe("/education/school-safety-emergency-guide");
    } finally {
      await browser.close();
    }
  }, 30_000);
});
