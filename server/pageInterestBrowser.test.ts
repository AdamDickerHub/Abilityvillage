import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = { executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] };

test("local and preview browsers never write page-interest counts", async () => {
  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  const payloads: string[] = [];

  try {
    await page.route(/pageInterest\.record/, async (route) => {
      payloads.push(route.request().postData() ?? "");
      await route.abort();
    });
    await page.goto("/parents?ignored=1#topic", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(250);
    await page.goto("/hubs", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(250);
    await page.goto("/parents/school-rights", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(250);

    expect(payloads).toHaveLength(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } finally {
    await browser.close();
  }
}, 60_000);
