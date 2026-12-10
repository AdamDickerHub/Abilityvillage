import { expect, test } from "vitest";
import { chromium } from "playwright-core";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

test.skipIf(!RUN_BROWSER_TESTS)("mobile hamburger remains visible and touch-operable after delay, scroll, resize, and repeated open-close cycles", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();

  try {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const toggle = page.getByTestId("mobile-menu-toggle");
    await toggle.waitFor();
    const tapToggle = async () => {
      const box = await toggle.boundingBox();
      if (!box) throw new Error("Mobile navigation control has no tap target");
      await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    };
    await page.waitForTimeout(700);
    const initialWidth = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(initialWidth.content).toBeLessThanOrEqual(initialWidth.viewport + 1);
    await page.evaluate(() => window.scrollTo(0, Math.min(document.body.scrollHeight, 900)));
    await page.waitForTimeout(150);
    expect(await toggle.isVisible()).toBe(true);
    expect(await toggle.getAttribute("aria-expanded")).toBe("false");

    for (let cycle = 0; cycle < 3; cycle += 1) {
      await tapToggle();
      const navigation = page.getByRole("dialog", { name: "Mobile navigation" });
      await navigation.waitFor();
      expect(await toggle.getAttribute("aria-expanded")).toBe("true");
      expect(await page.getByText("Popular paths", { exact: true }).count()).toBe(1);
      await tapToggle();
      await page.waitForTimeout(260);
      expect(await page.getByRole("dialog", { name: "Mobile navigation" }).count()).toBe(0);
      expect(await toggle.isVisible()).toBe(true);
    }

    await page.setViewportSize({ width: 412, height: 915 });
    await page.waitForTimeout(150);
    const pixelNineWidth = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth, root: document.getElementById("root")?.scrollWidth }));
    expect(pixelNineWidth.content).toBeLessThanOrEqual(pixelNineWidth.viewport + 1);
    expect(pixelNineWidth.root).toBeLessThanOrEqual(pixelNineWidth.viewport + 1);
    expect(await toggle.isVisible()).toBe(true);
    await tapToggle();
    await page.getByRole("dialog", { name: "Mobile navigation" }).getByRole("link", { name: "Start here", exact: true }).click();
    await page.getByRole("heading", { name: "Welcome to Ability Village", exact: true }).waitFor();
  } finally {
    await browser.close();
  }
}, 60_000);
