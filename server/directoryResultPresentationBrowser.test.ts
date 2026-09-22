import { chromium } from "playwright-core";
import { expect, test } from "vitest";

test("New York directory cards use primary specialties and omit zero-match condition choices", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  try {
    await page.goto("/directory?type=Professional&category=Inclusive%20Dentistry&region=usa&state=New%20York", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "New York Healthcare Professional Directory" }).waitFor({ timeout: 30_000 });
    await page.getByRole("region", { name: "New York distance sorting" }).waitFor();
    expect(await page.getByRole("button", { name: "Sign in for closest first" }).count()).toBe(1);

    await page.getByRole("button", { name: "Toggle directory filters" }).click();
    const conditionLabel = page.locator("label", { hasText: /^Condition/ });
    const conditionSelect = conditionLabel.locator("select");
    await conditionSelect.waitFor({ state: "visible" });
    await page.waitForFunction(() => {
      const select = [...document.querySelectorAll("label")]
        .find(label => label.querySelector("span")?.textContent?.trim() === "Condition")
        ?.querySelector("select") as HTMLSelectElement | null;
      return Boolean(select && ![...select.options].some(option => /loading matching conditions/i.test(option.text)));
    }, undefined, { timeout: 30_000 });
    const optionTexts = await conditionSelect.locator("option").allTextContents();
    expect(optionTexts.filter(text => /\(0\)$/.test(text.trim()))).toEqual([]);
    expect(await page.getByText("Only conditions with matching professionals are listed.").count()).toBe(1);

    await page.locator("article").filter({ hasText: "Primary specialty:" }).first().waitFor({ timeout: 30_000 });
    expect(await page.getByText("Primary specialty:", { exact: false }).count()).toBeGreaterThan(0);
    expect(await page.locator("article p").filter({ hasText: /^Professional$/ }).count()).toBe(0);

    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.locator("main").evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
  } finally {
    await context.close();
    await browser.close();
  }
}, 60_000);
