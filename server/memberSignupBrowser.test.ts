import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

const baseUrl = "http://localhost:3000";

describe("standalone member signup browser journey", () => {
  it("renders the minimal public form, enforces matching emails locally, and protects the private queue", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      const requests: string[] = [];
      page.on("request", request => { if (request.url().includes("memberSignup.request")) requests.push(request.url()); });
      await page.goto(`${baseUrl}/signup`, { waitUntil: "domcontentloaded" });
      expect(await page.getByRole("heading", { name: "Join Ability Village" }).isVisible()).toBe(true);
      expect(await page.getByLabel("Name *").isVisible()).toBe(true);
      expect(await page.getByLabel("Email *", { exact: true }).isVisible()).toBe(true);
      expect(await page.getByLabel("Confirm email *").isVisible()).toBe(true);
      expect(await page.getByLabel("ZIP or postal code *").isVisible()).toBe(true);
      expect(await page.getByLabel(/Address/).isVisible()).toBe(true);
      await page.getByLabel("Name *").fill("Jamie Example");
      await page.getByLabel("Email *", { exact: true }).fill("jamie@example.com");
      await page.getByLabel("Confirm email *").fill("other@example.com");
      await page.getByLabel("ZIP or postal code *").fill("10001");
      await page.getByRole("button", { name: "Send request" }).click();
      expect(await page.getByText("Email addresses do not match.").isVisible()).toBe(true);
      expect(requests).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

      await page.goto(`${baseUrl}/admin/member-signups`, { waitUntil: "domcontentloaded" });
      const boundary = page.getByRole("heading", { name: "Administrator access required" });
      await boundary.waitFor();
      expect(await boundary.isVisible()).toBe(true);
      const body = await page.locator("body").innerText();
      expect(body).not.toContain("We couldn’t open this page.");
    } finally {
      await browser.close();
    }
  }, 30_000);
});
