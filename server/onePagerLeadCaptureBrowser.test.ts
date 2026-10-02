import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { ONE_PAGER_AUDIENCES, ONE_PAGER_AUDIENCE_KEYS } from "../shared/onePagerAudiences";

test("tailored overview lead forms remain usable on a phone and validate before submission", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  try {
    for (const key of ONE_PAGER_AUDIENCE_KEYS) {
      await page.goto(ONE_PAGER_AUDIENCES[key].path, { waitUntil: "networkidle" });
      await page.getByText("Connect with Ability Village", { exact: true }).waitFor();
      expect(await page.getByRole("button", { name: "Send request" }).count()).toBe(1);
      expect(await page.getByText("We will not add you to a newsletter or sell your information.").count()).toBe(1);
      expect(await page.getByLabel(/I agree that Ability Village may contact me/i).count()).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }

    await page.goto(ONE_PAGER_AUDIENCES.families.path, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Send request" }).click();
    expect(await page.getByText("Please enter your name.").count()).toBe(1);
    expect(await page.getByText("Please enter a valid email address.").count()).toBe(1);
    expect(await page.getByText("Please confirm that Ability Village may follow up about this request.").count()).toBe(1);

    await page.goto("/admin/one-pager-leads", { waitUntil: "networkidle" });
    const body = await page.locator("body").innerText();
    expect(body).toContain("Administrator access required");
    expect(body).not.toContain("We couldn’t open this page.");
    expect(body).not.toContain("An unexpected error occurred.");
  } finally {
    await browser.close();
  }
}, 120_000);
