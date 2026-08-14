import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";

describe("Speech Progress Tracker optional consent acknowledgment", () => {
  it("provides a printable, optional consent form without blocking non-audio tracking", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/tools/speech-progress-tracker/consent-acknowledgment", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Optional recording consent acknowledgment" }).waitFor();
      expect(await page.getByText("It is not a requirement to use the Speech Progress Tracker", { exact: false }).count()).toBe(1);
      expect(await page.getByRole("button", { name: "Print acknowledgment" }).count()).toBe(1);
      await page.getByLabel("Person being supported").fill("Taylor");
      await page.getByText("I acknowledge that audio is optional.", { exact: false }).click();
      expect(await page.getByRole("checkbox").isChecked()).toBe(true);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
