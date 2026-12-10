import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

describe("Dental Access campaign form correction flows", () => {
  it.skipIf(!RUN_BROWSER_TESTS)("shows field-level guidance for empty petition, story, and professional forms without submitting records", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/petiton_for_dental_care", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "Sign the petition" }).last().click();
      await page.getByText("Please enter your full name.", { exact: true }).waitFor();
      expect(await page.getByText("Please enter your email address.", { exact: true }).isVisible()).toBe(true);
      expect(await page.getByText("Choose the role that best fits you.", { exact: true }).isVisible()).toBe(true);
      expect(await page.getByText("Please confirm that you want to add your name to this petition.", { exact: true }).isVisible()).toBe(true);

      await page.getByRole("button", { name: "Share your dental story" }).last().click();
      await page.getByText("Please share at least a few sentences so the team can understand your experience.", { exact: true }).waitFor();
      expect(await page.getByText("Please acknowledge the privacy and review process.", { exact: true }).isVisible()).toBe(true);

      await page.getByRole("button", { name: "Share professional feedback" }).click();
      await page.getByText("Please enter your name.", { exact: true }).last().waitFor();
      expect(await page.getByText("Please acknowledge the private review process.", { exact: true }).isVisible()).toBe(true);

      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 60_000);

  it.skipIf(!RUN_BROWSER_TESTS)("retains petition entries and shows an error when the petition endpoint is temporarily unavailable", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/petiton_for_dental_care", { waitUntil: "domcontentloaded" });
      const petition = page.locator("#sign");
      await petition.getByLabel("Full name *").fill("Campaign Validation Example");
      await petition.getByLabel("Email address *").fill("validation@example.com");
      await petition.getByLabel("I am signing as *").selectOption("community_member");
      await petition.getByLabel(/I want to add my name in support/i).check();
      await page.route("**/api/trpc/dentalAccess.signPetition**", route => route.abort("failed"));
      await petition.getByRole("button", { name: "Sign the petition" }).click();
      await petition.getByRole("alert").waitFor();
      expect(await petition.getByLabel("Full name *").inputValue()).toBe("Campaign Validation Example");
      expect(await petition.getByLabel("Email address *").inputValue()).toBe("validation@example.com");
      expect(await petition.getByLabel("I am signing as *").inputValue()).toBe("community_member");
    } finally {
      await browser.close();
    }
  }, 60_000);

  it.skipIf(!RUN_BROWSER_TESTS)("renders cited dental-access evidence and direct source links without mobile overflow", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    try {
      await page.goto("/petiton_for_dental_care", { waitUntil: "domcontentloaded" });
      const evidence = page.getByRole("heading", { name: "The dental-access gap is documented—and solvable." });
      await evidence.scrollIntoViewIfNeeded();
      expect(await evidence.isVisible()).toBe(true);
      expect(await page.getByText("30.2%", { exact: true }).isVisible()).toBe(true);
      expect(await page.getByText("20%", { exact: true }).isVisible()).toBe(true);
      expect(await page.getByText("10% / 70%", { exact: true }).isVisible()).toBe(true);
      const sources = page.locator("#evidence-sources");
      expect(await sources.getByRole("link", { name: /CareQuest Institute/i }).getAttribute("target")).toBe("_blank");
      expect(await sources.getByRole("link", { name: /Nelson et al/i }).getAttribute("href")).toBe("https://pubmed.ncbi.nlm.nih.gov/21406145/");

      await page.setViewportSize({ width: 390, height: 844 });
      await evidence.scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      expect(await page.getByRole("heading", { name: "Evidence references" }).isVisible()).toBe(true);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
