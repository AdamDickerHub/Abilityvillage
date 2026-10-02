import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { COMMUNITY_HUB_COUNT } from "../shared/communityHubs";

test("the Ability Village overview is responsive and exposes its primary pathways", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const context = await browser.newContext({
    baseURL: "http://localhost:3000",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();

  try {
    await page.goto("/about/one-pager", { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Support should be easier to find, understand, and use." }).waitFor();

    expect(await page.getByRole("link", { name: "Find your next step" }).count()).toBe(1);
    expect(await page.getByRole("link", { name: "Browse all resources" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Print / save as PDF" }).count()).toBe(1);
    expect(await page.locator('#resource-hubs section a[href^="/"]').count()).toBe(COMMUNITY_HUB_COUNT);
    expect(await page.locator("#resource-hubs").getByRole("link", { name: "Veterans Resource Hub", exact: true }).count()).toBe(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } finally {
    await browser.close();
  }
}, 120_000);
