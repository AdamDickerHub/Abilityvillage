import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";

const pdfPath = "/tmp/ability-village-postpartum-checklist.pdf";

test("postpartum checklist is usable on a phone and prints as one letter-sized page", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  try {
    await page.goto("/womens-health/postpartum-checklist", { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Postpartum Support & Emergency Contacts Checklist", exact: true }).waitFor();
    expect(await page.getByRole("button", { name: "Print checklist", exact: true }).count()).toBe(1);
    expect(await page.locator('input[type="checkbox"]').count()).toBe(8);
    expect(await page.locator('a[href="/womens-health/postpartum"]').count()).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.emulateMedia({ media: "print" });
    await page.pdf({ path: pdfPath, format: "Letter", printBackground: true, margin: { top: "0.38in", right: "0.38in", bottom: "0.38in", left: "0.38in" } });
  } finally {
    await browser.close();
  }

  expect(existsSync(pdfPath)).toBe(true);
  const pdfInfo = execFileSync("pdfinfo", [pdfPath], { encoding: "utf8" });
  expect(pdfInfo).toMatch(/Pages:\s+1\b/);
  rmSync(pdfPath, { force: true });
}, 120_000);
