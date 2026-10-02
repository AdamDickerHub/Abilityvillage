import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { ONE_PAGER_AUDIENCES, ONE_PAGER_AUDIENCE_KEYS } from "../shared/onePagerAudiences";

test("audience one-pagers remain responsive and surface audience-specific routes", async () => {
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
    for (const key of ONE_PAGER_AUDIENCE_KEYS) {
      const audience = ONE_PAGER_AUDIENCES[key];
      await page.goto(audience.path, { waitUntil: "networkidle" });
      await page.getByRole("heading", { name: audience.title }).waitFor();
      expect(await page.getByRole("link", { name: audience.primaryAction }).count()).toBe(1);
      expect(await page.getByRole("link", { name: audience.secondaryAction }).count()).toBe(1);
      expect(await page.getByRole("link", { name: "Download partner handout" }).count()).toBe(1);
      expect(await page.getByRole("button", { name: "Share on Facebook" }).count()).toBeGreaterThan(0);
      expect(await page.getByRole("button", { name: "Share on LinkedIn" }).count()).toBeGreaterThan(0);
      expect(await page.locator(`a[href="${audience.primaryHref}"]`).count()).toBeGreaterThan(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }

    await page.goto(ONE_PAGER_AUDIENCES.families.path, { waitUntil: "networkidle" });
    const trackingRequest = page.waitForRequest(request => request.url().includes("onePagerInsights.record"));
    await page.getByRole("button", { name: "Share on Facebook" }).first().click();
    const request = await trackingRequest;
    const body = request.postData() ?? "";
    expect(body).toContain("share:facebook");
    expect(body).toContain("families");
    expect(body).not.toMatch(/email|ip_address|user_id/);
  } finally {
    await browser.close();
  }
}, 120_000);
