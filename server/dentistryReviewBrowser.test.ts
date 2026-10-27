import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("New York dentistry private review boundary", () => {
  it("shows only the signed-out administrator boundary and no queue data", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      await page.goto("http://localhost:3000/admin/dental-candidates/new-york", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Administrator access required" }).waitFor({ state: "visible", timeout: 15_000 });
      const body = await page.locator("body").innerText();
      expect(body).toContain("New York dentistry candidates and source evidence are private research records.");
      expect(body).toContain("Open Dentistry Resource Hub");
      expect(body).not.toContain("Private candidate queue");
      expect(body).not.toContain("Firebase intake is not connected");
      expect(body).not.toContain("Publish reviewed listing");
    } finally {
      await browser.close();
    }
  }, 30_000);

  it("keeps the signed-out boundary responsive at 390px and leaves public Dentistry free of admin controls", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto("http://localhost:3000/admin/dental-candidates/new-york", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Administrator access required" }).waitFor({ state: "visible", timeout: 15_000 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      await page.goto("http://localhost:3000/dentistry", { waitUntil: "domcontentloaded" });
      await page.locator("main h1").first().waitFor({ state: "visible", timeout: 15_000 });
      const body = await page.locator("body").innerText();
      expect(body).not.toContain("New York dental candidates");
      expect(body).not.toContain("Private evidence review");
      expect(body).not.toContain("Publish reviewed listing");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 30_000);
});
