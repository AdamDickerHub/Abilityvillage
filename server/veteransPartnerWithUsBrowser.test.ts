import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";

describe("Veterans Partner with Us public journey", () => {
  it("shows the review standards, private intake route, and responsive urgent-support guidance", async () => {
    const browser = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });

    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto(`${baseURL}/veterans/partner-with-us`, { waitUntil: "domcontentloaded" });

      await page.getByTestId("veterans-partner-intro").waitFor({ timeout: 20_000 });
      await page.getByRole("heading", { name: "Partner with the Veterans Resource Hub" }).waitFor();
      expect(await page.getByRole("link", { name: "Submit a Veterans resource" }).first().getAttribute("href")).toBe("/veterans/directory/submit");

      await page.getByTestId("veterans-partner-review-standards").scrollIntoViewIfNeeded();
      expect(await page.getByText("Safety, informed consent, and crisis planning", { exact: true }).isVisible()).toBe(true);
      expect(await page.getByText("Outcomes and accountability", { exact: true }).isVisible()).toBe(true);
      await page.getByTestId("veterans-partner-badge").scrollIntoViewIfNeeded();
      expect(await page.getByTestId("veterans-partner-badge").locator('img[alt="Proud Supporter of the Ability Village Veterans Hub"]').isVisible()).toBe(true);
      expect(await page.getByTestId("veterans-partner-safety-note").isVisible()).toBe(true);
      expect(await page.locator("#root").evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 30_000);

  it("links from the Veterans Resource Hub to the partnership page", async () => {
    const browser = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });

    try {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(`${baseURL}/veterans`, { waitUntil: "domcontentloaded" });
      await page.getByTestId("veterans-directory-network").waitFor({ timeout: 20_000 });
      expect(await page.getByRole("link", { name: "Partner with us" }).getAttribute("href")).toBe("/veterans/partner-with-us");
    } finally {
      await browser.close();
    }
  }, 30_000);
});
