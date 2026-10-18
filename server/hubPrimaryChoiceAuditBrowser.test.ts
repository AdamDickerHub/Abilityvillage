import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const hubs = [
  "/parents", "/caregivers", "/self-advocates", "/foster-care", "/veterans",
  "/education", "/funding", "/advocates", "/dentistry", "/womens-health",
  "/mens-health", "/medical-tourism", "/housing", "/technology", "/volunteers", "/history",
] as const;

test("every canonical hub has one independent primary-choice module without numbered Start Here framing", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();

  try {
    for (const hub of hubs) {
      await page.goto(hub, { waitUntil: "domcontentloaded" });
      const primaryChoices = page.locator('main [data-testid^="hub-task-pathways-"], main [data-testid="hub-hero-start-paths"]');
      expect(await primaryChoices.count()).toBe(1);
      expect(await primaryChoices.first().getAttribute("aria-label")).not.toBe("Choose a starting path in this hub");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  } finally {
    await context.close();
    await browser.close();
  }
}, 120_000);
