import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("ZIP/postal control resolves a service area and requests nearest professional sorting", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await context.newPage();
    await page.goto("/directory?region=usa&state=TX&type=Professional", { waitUntil: "domcontentloaded" });

    const postal = page.getByLabel("ZIP or postal code for nearest professionals");
    await postal.waitFor();
    await postal.fill("75001");
    await page.getByRole("button", { name: "Nearest" }).click();

    await page.getByText(/Nearest-first results from|Distance sorting is temporarily unavailable/).waitFor({ timeout: 30_000 });
    const sort = page.locator("#directory-sort");
    expect(await sort.inputValue()).toBe("distance");
    expect(await page.getByText("Professional Directory Results").isVisible()).toBe(true);
    expect(await page.getByText(/(mi|km|m) away/).first().isVisible()).toBe(true);
    await context.close();
  } finally {
    await browser.close();
  }
}, 60_000);
