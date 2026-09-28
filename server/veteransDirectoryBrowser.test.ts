import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";

describe("Veterans directory public intake", () => {
  it("shows review-first guidance and validates incomplete submissions locally", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto(`${baseURL}/veterans/directory/submit`, { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Submit a Veterans Resource" }).waitFor({ timeout: 20_000 });
      await page.getByText("Every submission stays private until an Ability Village administrator reviews it.", { exact: true }).waitFor();
      expect(await page.getByText("Every submission stays private until an Ability Village administrator reviews it.", { exact: true }).isVisible()).toBe(true);
      expect(await page.getByText("This form is not monitored for emergencies", { exact: false }).count()).toBeGreaterThan(0);
      await page.getByRole("button", { name: "Submit for review" }).click();
      await page.getByText("Enter the organization or business name.").waitFor();
      expect(await page.getByText("Please correct the marked fields before submitting.").isVisible()).toBe(true);
      expect(await page.locator("#root").evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    } finally { await browser.close(); }
  }, 30_000);

  it("shows the current supplied badge and a submit route in the Veterans hub", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    try {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(`${baseURL}/veterans`, { waitUntil: "domcontentloaded" });
      await page.getByTestId("veterans-directory-network").waitFor({ timeout: 20_000 });
      expect(await page.getByRole("link", { name: "Submit a Veterans resource" }).getAttribute("href")).toBe("/veterans/directory/submit");
      expect(await page.locator('img[src*="veterans-partner-supporter-badge_695956d4.png"]').count()).toBeGreaterThan(0);
    } finally { await browser.close(); }
  }, 30_000);
});

describe("Directory compact specialty and coverage controls", () => {
  it("shows a coverage disclosure and a zero-match-safe specialty picker", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto(`${baseURL}/directory?type=Professional&region=usa&state=New+York`, { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Find a specialty" }).waitFor({ timeout: 20_000 });
      expect(await page.getByText("Only specialties with matching published professionals", { exact: false }).isVisible()).toBe(true);
      await page.getByText("Directory coverage report", { exact: true }).click();
      const coverage = page.locator("details", { hasText: "Directory coverage report" });
      expect((await coverage.textContent()) ?? "").toContain("public source URL");
      expect(await page.locator("#root").evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    } finally { await browser.close(); }
  }, 30_000);
});
