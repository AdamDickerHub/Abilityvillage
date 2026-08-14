import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";

describe("Therapist comparison structured export", () => {
  it("opens a private print-ready summary with saved provider answers and decision ratings", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();

    try {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.evaluate(() => {
        localStorage.setItem("av-therapist-checklist-v2", JSON.stringify([
          {
            name: "Jordan Lee, SLP",
            specialty: "Communication First Clinic",
            location: "Austin, TX",
            notes: "Ask about after-school availability before deciding.",
            checked: ["t1", "t6"],
            responses: {
              t1: { rating: "good-fit", note: "Licensed SLP with eight years of AAC experience." },
              t6: { rating: "follow-up", note: "Uses device-based AAC and picture supports; confirm parent coaching." },
            },
          },
        ]));
      });
      await page.goto("/education/therapist-questions-checklist", { waitUntil: "domcontentloaded" });
      const exportPagePromise = context.waitForEvent("page");
      await page.getByRole("button", { name: "Export structured PDF" }).click();
      const exportPage = await exportPagePromise;
      await exportPage.waitForLoadState("domcontentloaded");

      await exportPage.getByRole("heading", { name: "Therapist Comparison Summary" }).waitFor();
      await exportPage.getByText("Jordan Lee, SLP", { exact: true }).first().waitFor();
      await exportPage.getByText("Good fit", { exact: true }).waitFor();
      await exportPage.getByText("Ask more", { exact: true }).waitFor();
      await exportPage.getByText("Ask about after-school availability before deciding.", { exact: true }).waitFor();
      expect(await exportPage.getByRole("button", { name: "Download PDF / Print" }).count()).toBe(1);
      expect(await exportPage.getByText("This export is assembled from information stored in this browser.", { exact: false }).count()).toBe(1);
    } finally {
      await browser.close();
    }
  }, 60_000);

  it("requires a recipient and privacy confirmation before enabling private email sharing", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.evaluate(() => localStorage.setItem("av-therapist-checklist-v2", JSON.stringify([{
        name: "Jordan Lee",
        specialty: "SLP",
        location: "Austin",
        notes: "Private follow-up",
        checked: ["t1"],
        responses: { t1: { rating: "good-fit", note: "Private response note" } },
      }])));
      await page.goto("/education/therapist-questions-checklist/export", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "Email private summary" }).click();
      const sendButton = page.getByRole("button", { name: "Send selected private summary" });
      expect(await sendButton.isDisabled()).toBe(true);
      await page.getByLabel("Recipient email").fill("slp@example.com");
      expect(await sendButton.isDisabled()).toBe(true);
      await page.getByText("I confirm that I have permission to email the selected private information to this recipient.", { exact: false }).click();
      expect(await sendButton.isDisabled()).toBe(false);
      expect(await page.getByText("Your comparison is not uploaded or shared through a link.", { exact: false }).count()).toBe(1);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
