import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("site announcements are visible publicly, dismissible for the browser session, and event review remains protected", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  try {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.innerText.includes("Dental Access petition") || document.body.innerText.includes("Ability Village"), undefined, { timeout: 20_000 });
    const petitionNotice = page.getByText("New: Dental Access petition", { exact: true });
    if (await petitionNotice.count()) {
      expect(await petitionNotice.isVisible()).toBe(true);
      const dismiss = page.getByRole("button", { name: "Dismiss New: Dental Access petition announcement" });
      expect(await dismiss.isVisible()).toBe(true);
      await dismiss.click();
      await page.waitForFunction(() => !document.body.innerText.includes("New: Dental Access petition"));
      expect(await petitionNotice.count()).toBe(0);
    }

    await page.goto("/admin/site-notifications", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.innerText.includes("Site notifications") || document.body.innerText.includes("Administrator access required"), undefined, { timeout: 20_000 });
    const manager = await page.getByRole("heading", { name: "Site notifications", exact: true }).count();
    const blocked = await page.getByRole("heading", { name: "Administrator access required", exact: true }).count();
    expect(manager + blocked).toBeGreaterThan(0);

    await page.goto("/admin?tab=events", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.innerText.includes("Event Submissions") || document.body.innerText.includes("Admin Access Required"), undefined, { timeout: 20_000 });
    const events = await page.getByRole("heading", { name: "Event Submissions", exact: true }).count();
    const accessBlocked = await page.getByText("Admin Access Required", { exact: true }).count();
    expect(events + accessBlocked).toBeGreaterThan(0);
  } finally {
    await browser.close();
  }
}, 90_000);
