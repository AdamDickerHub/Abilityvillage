import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("Women’s Health postpartum guide keeps urgent routes and support content usable on a phone viewport", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  try {
    await page.goto("/womens-health/postpartum", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Postpartum & New Family Support", exact: true }).waitFor();
    expect(await page.locator('a[href="tel:911"]').count()).toBeGreaterThan(0);
    expect(await page.locator('a[href="tel:18338526262"]').count()).toBeGreaterThan(0);
    expect(await page.locator('a[href="tel:18009444773"]').count()).toBeGreaterThan(0);
    expect(await page.getByText("Do not wait on urgent maternal warning signs", { exact: true }).count()).toBeGreaterThan(0);
    expect(await page.getByRole("heading", { name: "Contact the PSI HelpLine", exact: true }).count()).toBeGreaterThan(0);
    expect(await page.getByText(/PSI’s HelpLine connects people with information/).count()).toBeGreaterThan(0);
    expect(await page.getByText("Newborn safety and sleep", { exact: true }).count()).toBeGreaterThan(0);
    expect(await page.getByText("Official starting points", { exact: true }).count()).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.goto("/womens-health", { waitUntil: "domcontentloaded" });
    expect(await page.getByText("Postpartum & new family support", { exact: true }).count()).toBeGreaterThan(0);
    expect(await page.locator('a[href="/womens-health/postpartum"]').count()).toBeGreaterThan(0);
    expect(await page.getByRole("link", { name: "Call PSI HelpLine", exact: true }).count()).toBeGreaterThan(0);
  } finally {
    await browser.close();
  }
}, 90_000);
