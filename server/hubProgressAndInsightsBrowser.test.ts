import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

test("hub checklists retain task labels, keep progress on-device, and send a minimized task payload", async () => {
  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({
    baseURL: "http://localhost:3000",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  let capturedPayload = "";

  try {
    await page.route(/pageInterest\.record/, async (route) => {
      await route.abort();
    });
    await page.route(/hubTaskInsights\.record/, async (route) => {
      capturedPayload = route.request().postData() ?? "";
      await route.abort();
    });

    for (const hub of HUB_ARCHITECTURE) {
      await page.goto(hub.rootPath, { waitUntil: "domcontentloaded" });
      const checklist = page.getByTestId(`hub-progress-checklist-${hub.id}`);
      await checklist.waitFor();
      expect(await checklist.locator('input[type="checkbox"]').count()).toBe(3);
      for (let index = 0; index < hub.topics.length; index += 1) {
        expect(await checklist.getByTestId(`hub-progress-step-${hub.id}-${index + 1}`).textContent()).toContain(hub.topics[index].label);
      }
    }

    await page.goto("/parents", { waitUntil: "domcontentloaded" });
    const parentsChecklist = page.getByTestId("hub-progress-checklist-parents");
    const firstStep = parentsChecklist.getByTestId("hub-progress-step-parents-1").locator('input[type="checkbox"]');
    await firstStep.check();
    expect(await parentsChecklist.textContent()).toContain("1 of 3 marked");
    await page.reload({ waitUntil: "domcontentloaded" });
    expect(await page.getByTestId("hub-progress-step-parents-1").locator('input[type="checkbox"]').isChecked()).toBe(true);
    await page.getByRole("button", { name: "Clear choices" }).click();
    expect(await page.getByTestId("hub-progress-step-parents-1").locator('input[type="checkbox"]').isChecked()).toBe(false);
    expect(await page.evaluate(() => window.localStorage.getItem("ability-village:hub-progress:parents"))).toBeNull();

    const taskLink = page.getByTestId("hub-task-card-link-parents-1");
    await taskLink.click();
    await expect.poll(() => capturedPayload).not.toBe("");
    expect(capturedPayload).toContain("parents");
    expect(capturedPayload).toContain("taskPosition");
    expect(capturedPayload).not.toMatch(/email|user_id|userId|ip_address|ipAddress|session_id|sessionId|browser/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } finally {
    await browser.close();
  }
}, 150_000);
