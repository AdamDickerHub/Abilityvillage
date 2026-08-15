import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";
import { sdk } from "./_core/sdk";

const PHIL_OPEN_ID = "T8GMrLxQSCbYFRL6v7wZRJ";

describe("Speech Progress Tracker first-visit onboarding", () => {
  it("shows once, opens profile creation, persists dismissal, and leaves the detailed guide independently controllable", async () => {
    const browser = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const token = await sdk.createSessionToken(PHIL_OPEN_ID, { name: "Phil Vetrano" });
    await context.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
    const page = await context.newPage();

    try {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.evaluate(() => {
        Object.keys(localStorage)
          .filter(key => key.startsWith("av-first-tracker-visit:") || key === "spt-guide-dismissed")
          .forEach(key => localStorage.removeItem(key));
      });

      await page.goto("/tools/speech-progress-tracker/dashboard", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Begin with one private profile" }).waitFor();
      await page.getByTestId("tracker-first-visit-prompt").getByRole("button", { name: "Create first profile" }).click();
      await page.getByRole("heading", { name: "Create a new profile" }).waitFor();
      await page.getByRole("button", { name: "Cancel" }).click();

      await page.getByText("Start Here — How to use the Speech Progress Tracker", { exact: true }).waitFor();
      await page.evaluate(() => {
        Object.keys(localStorage)
          .filter(key => key.startsWith("av-first-tracker-visit:") || key === "spt-guide-dismissed")
          .forEach(key => localStorage.removeItem(key));
      });
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Begin with one private profile" }).waitFor();
      await page.getByRole("button", { name: "See the detailed guide" }).click();
      expect(await page.getByRole("heading", { name: "Begin with one private profile" }).count()).toBe(0);
      expect(await page.getByTestId("tracker-first-visit-prompt").count()).toBe(0);
      await page.getByTestId("tracker-detailed-guide").waitFor({ state: "visible" });
      await page.getByText("Start Here — How to use the Speech Progress Tracker", { exact: true }).waitFor();
      await page.screenshot({ path: "/home/ubuntu/webdev-static-assets/tracker-detailed-guide-transition.png", fullPage: true });

      await page.reload({ waitUntil: "domcontentloaded" });
      expect(await page.getByRole("heading", { name: "Begin with one private profile" }).count()).toBe(0);
      await page.getByText("Start Here — How to use the Speech Progress Tracker", { exact: true }).waitFor();

      await page.getByRole("button", { name: "Don't show again" }).click();
      await page.reload({ waitUntil: "domcontentloaded" });
      expect(await page.getByText("Start Here — How to use the Speech Progress Tracker", { exact: true }).count()).toBe(0);

      const mobileContext = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true });
      await mobileContext.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
      const mobilePage = await mobileContext.newPage();
      try {
        await mobilePage.goto("/", { waitUntil: "domcontentloaded" });
        await mobilePage.evaluate(() => {
          Object.keys(localStorage)
            .filter(key => key.startsWith("av-first-tracker-visit:") || key === "spt-guide-dismissed")
            .forEach(key => localStorage.removeItem(key));
        });
        await mobilePage.goto("/tools/speech-progress-tracker/dashboard", { waitUntil: "domcontentloaded" });
        await mobilePage.getByTestId("tracker-first-visit-prompt").waitFor({ state: "visible" });
        await mobilePage.screenshot({ path: "/home/ubuntu/webdev-static-assets/tracker-first-visit-mobile.png", fullPage: true });
        await mobilePage.getByRole("button", { name: "See the detailed guide" }).click();
        expect(await mobilePage.getByTestId("tracker-first-visit-prompt").count()).toBe(0);
        await mobilePage.getByTestId("tracker-detailed-guide").waitFor({ state: "visible" });
        await mobilePage.screenshot({ path: "/home/ubuntu/webdev-static-assets/tracker-detailed-guide-mobile.png", fullPage: true });
      } finally {
        await mobileContext.close();
      }
    } finally {
      await browser.close();
    }
  }, 60_000);
});
