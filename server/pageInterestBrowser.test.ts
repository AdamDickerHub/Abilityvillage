import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = { executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] };

test("page interest tracks only approved public surfaces with minimized payloads and session dedupe", async () => {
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
    await expect.poll(() => payloads.length).toBe(1);
    expect(payloads[0]).toContain("hub_root");
    expect(payloads[0]).toContain("parents");
    expect(payloads[0]).not.toMatch(/ignored|topic|email|user_id|userId|ip_address|ipAddress|session_id|sessionId|browser|referrer|pathname|query|slug/i);

    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForTimeout(150);
    expect(payloads).toHaveLength(1);

    await page.goto("/hubs", { waitUntil: "domcontentloaded" });
    await expect.poll(() => payloads.length).toBe(2);
    expect(payloads[1]).toContain("support_hubs");

    await page.goto("/parents/school-rights", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(150);
    expect(payloads).toHaveLength(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } finally {
    await browser.close();
  }
}, 60_000);
