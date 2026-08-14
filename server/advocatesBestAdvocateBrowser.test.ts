import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("Advocates hub offers practical child-and-spouse family advocacy guidance", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000" });
  const page = await context.newPage();

  try {
    await page.goto("/advocates#best-advocate", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Be Your Best Advocate for Your Child or Spouse" }).waitFor();
    expect(await page.getByText("When is it time to advocate?", { exact: true }).count()).toBe(1);
    expect(await page.getByText("For your child", { exact: true }).count()).toBeGreaterThanOrEqual(3);
    expect(await page.getByText("For your spouse", { exact: true }).count()).toBeGreaterThanOrEqual(3);
    expect(await page.getByText("A practical five-step advocacy plan", { exact: true }).count()).toBe(1);
    expect(await page.getByText("If the first answer is “no”", { exact: true }).count()).toBe(1);
    const guide = page.locator("#best-advocate");
    expect(await guide.getByRole("link", { name: "Audit My IEP" }).getAttribute("href")).toBe("/iep-analyzer");
    expect(await guide.getByRole("link", { name: "Prepare for an IEP Meeting" }).getAttribute("href")).toBe("/education/iep");
    expect(await guide.getByRole("link", { name: "Caregiver Benefits Guide" }).getAttribute("href")).toBe("/caregivers/benefits");
    expect(await guide.getByRole("link", { name: "Plan Ahead Together" }).getAttribute("href")).toBe("/future-planning");
    await guide.screenshot({ path: "/home/ubuntu/webdev-static-assets/best-advocate-desktop.png" });
    await page.setViewportSize({ width: 390, height: 844 });
    await guide.screenshot({ path: "/home/ubuntu/webdev-static-assets/best-advocate-mobile.png" });
  } finally {
    await browser.close();
  }
}, 60_000);
