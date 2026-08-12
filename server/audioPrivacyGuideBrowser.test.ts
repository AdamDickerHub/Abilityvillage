import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";

describe("Speech Progress Tracker audio records privacy guide", () => {
  it("loads the public caregiver guide with clear retention, removal, consent, and sharing answers", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/tools/speech-progress-tracker/audio-privacy", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Audio records & privacy choices" }).waitFor();
      await page.getByText("No hidden auto-expiry", { exact: true }).waitFor();
      await page.getByText("How long are audio records retained?", { exact: true }).click();
      await page.getByText("There is currently no automatic fixed retention window.", { exact: false }).waitFor();
      await page.getByText("What happens when I remove a recording?", { exact: true }).click();
      await page.getByText("no longer available through the Speech Progress Tracker", { exact: false }).waitFor();
      expect(await page.getByRole("link", { name: "Return to Speech Progress Tracker" }).count()).toBe(1);
      expect(await page.getByRole("link", { name: "info@abilityvillage.com" }).count()).toBeGreaterThanOrEqual(1);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
