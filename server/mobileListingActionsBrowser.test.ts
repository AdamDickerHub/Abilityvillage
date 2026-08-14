import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("mobile listing actions have equal aligned dimensions and do not overlap the hamburger", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const context = await browser.newContext({
      baseURL: "http://localhost:3000",
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    await page.goto("/directory?q=JOYCE%20KHANDJI&type=Professional", { waitUntil: "domcontentloaded" });
    await page.getByText("JOYCE KHANDJI, M.D.", { exact: true }).first().click();

    const website = page.getByRole("link", { name: "Visit Website" });
    const call = page.getByRole("link", { name: "Call Now" });
    const close = page.getByRole("button", { name: "Close" });
    await website.waitFor();

    const rects = await Promise.all([website, call, close].map(locator => locator.evaluate(element => {
      const rect = element.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, width: rect.width, height: rect.height };
    })));
    const [websiteRect, callRect, closeRect] = rects;

    expect(Math.abs(websiteRect.top - callRect.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(callRect.top - closeRect.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(websiteRect.height - callRect.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(callRect.height - closeRect.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(websiteRect.width - callRect.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(callRect.width - closeRect.width)).toBeLessThanOrEqual(1);

    const hamburger = page.getByRole("button", { name: "Open navigation menu" });
    const hamburgerRect = await hamburger.evaluate(element => {
      const rect = element.getBoundingClientRect();
      return { top: rect.top, bottom: rect.bottom };
    });
    expect(hamburgerRect.bottom).toBeLessThan(websiteRect.top);

    await context.close();
  } finally {
    await browser.close();
  }
}, 60_000);
