import { chromium } from "playwright-core";
import { expect, test } from "vitest";

const publicHubPaths = [
  "/parents",
  "/caregivers",
  "/veterans",
  "/foster-care",
  "/self-advocates",
  "/advocates",
  "/volunteers",
  "/housing",
  "/funding",
  "/education",
  "/technology",
  "/dentistry",
  "/medical-tourism",
  "/mens-health",
  "/womens-health",
];

test("core public hubs render a primary heading without redirecting visitors to sign-in", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const context = await browser.newContext({
      baseURL: "http://localhost:3000",
      viewport: { width: 1280, height: 720 },
    });
    const page = await context.newPage();

    for (const path of publicHubPaths) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.locator("main h1").first().waitFor({ timeout: 20_000 });
      await page.waitForTimeout(250);

      expect(page.url(), `${path} should remain public`).not.toContain("manus.im/app-auth");
      expect(page.url(), `${path} should preserve its route`).toContain(path);
    }

    await context.close();
  } finally {
    await browser.close();
  }
}, 90_000);
