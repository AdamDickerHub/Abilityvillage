import { chromium } from "playwright-core";
import { expect, test } from "vitest";

test("new compact hub start paths lead to the intended next action", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
    const page = await context.newPage();

    await page.goto("/foster-care", { waitUntil: "domcontentloaded" });
    await page.getByRole("link", { name: "Explore foster care paths" }).click();
    await page.waitForURL(/\/foster-care\/parents$/, { timeout: 20_000 });

    await page.goto("/self-advocates", { waitUntil: "domcontentloaded" });
    await page.getByRole("link", { name: "Start with your rights" }).click();
    await page.waitForURL(/\/self-advocates\/rights$/, { timeout: 20_000 });

    await page.goto("/volunteers", { waitUntil: "domcontentloaded" });
    await page.getByRole("link", { name: "Explore volunteer roles" }).click();
    await page.waitForURL(/\/volunteers#volunteer-roles$/, { timeout: 20_000 });
    await page.locator("#volunteer-roles").waitFor({ timeout: 20_000 });
    expect(await page.locator("#volunteer-roles").count()).toBe(1);

    await context.close();
  } finally {
    await browser.close();
  }
}, 60_000);
