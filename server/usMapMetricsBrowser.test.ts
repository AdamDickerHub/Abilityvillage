import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("homepage map displays live U.S. and New York directory metrics", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  try {
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const worldMap = page.locator('svg[aria-label="Interactive world map showing Ability Village coverage by region"]');
    await worldMap.scrollIntoViewIfNeeded();
    await worldMap.waitFor({ timeout: 30_000 });
    await page.locator('path[aria-label^="United States"]').click();

    await page.getByText(/United States — 120 condition guides · 28,976 professionals · 10,534 organizations/).waitFor({ timeout: 30_000 });
    const newYork = page.locator('path[aria-label^="New York — click to browse listings"]');
    await newYork.hover();
    const newYorkTooltip = page.locator("div.fixed.z-50").filter({ hasText: "New York" });
    await newYorkTooltip.waitFor({ timeout: 30_000 });
    const tooltipText = await newYorkTooltip.innerText();
    expect(tooltipText).toMatch(/\d[\d,]* professionals/);
    expect(tooltipText).toMatch(/\d[\d,]* organizations/);
    expect(tooltipText).toContain("120 condition guides");
    await context.close();
  } finally {
    await browser.close();
  }
}, 60_000);
