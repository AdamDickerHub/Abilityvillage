import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";

const plainEnglishAnalysis = {
  overallScore: 76,
  strengthsCount: 1,
  issuesCount: 1,
  strengths: [{ title: "Services are listed", description: "The plan identifies weekly speech support." }],
  issues: [{ severity: "medium", category: "goals", title: "A goal needs clearer measurement", description: "The goal does not show the starting point.", recommendation: "Ask the team to add a baseline and a measurable target." }],
  missingAccommodations: [],
  missingServices: [],
  questionsToAsk: ["What starting point will the team use to measure progress?"],
  summary: "The plan includes useful support and needs a clearer way to measure one goal.",
  plainEnglishSummary: {
    headline: "A useful plan that needs one clearer goal",
    explanation: "Your child will receive speech support. One goal should say where your child is starting and how the school will know progress is happening.",
    goodToKnow: ["Weekly speech support is listed."],
    priorityNextSteps: ["Ask for a starting point and a specific progress target."],
  },
};

describe("Audit My IEP upload", () => {
  it("extracts a text IEP locally for review before an audit and supports clearing it", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    const iepText = "Present levels describe current academic performance and communication needs. Annual goals include measurable reading, communication, and self-advocacy objectives. Special education services include direct instruction, speech therapy, occupational therapy, accommodations, progress reporting, and family participation in every meeting.";

    try {
      await page.goto("/iep-analyzer", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Audit My IEP" }).waitFor();
      expect(await page.getByText("The selected file is read locally", { exact: false }).count()).toBe(1);
      expect(await page.getByRole("button", { name: "Upload IEP" }).count()).toBe(1);

      await page.setInputFiles("#iep-document-upload", {
        name: "sample-iep.txt",
        mimeType: "text/plain",
        buffer: Buffer.from(iepText),
      });

      await page.getByText("Ready to review:", { exact: false }).waitFor();
      expect(await page.locator("#iep-audit-text").inputValue()).toContain("Present levels");
      expect(await page.getByRole("button", { name: /Start My IEP Audit/i }).isEnabled()).toBe(true);

      await page.getByRole("button", { name: /Clear/i }).click();
      expect(await page.locator("#iep-audit-text").inputValue()).toBe("");
    } finally {
      await browser.close();
    }
  }, 60_000);

  it("shows the same parent-friendly plain-English summary after either uploaded or pasted IEP text is analyzed", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    const iepText = "Present levels describe current academic performance and communication needs. Annual goals include measurable reading, communication, and self-advocacy objectives. Special education services include direct instruction, speech therapy, occupational therapy, accommodations, progress reporting, and family participation in every meeting.";

    try {
      await page.route("**/api/trpc/**", async route => {
        if (!route.request().url().includes("iepAnalyzer.analyzeIEP")) {
          await route.continue();
          return;
        }
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([{ result: { data: { json: plainEnglishAnalysis } } }]),
        });
      });

      await page.goto("/iep-analyzer", { waitUntil: "domcontentloaded" });
      await page.setInputFiles("#iep-document-upload", { name: "uploaded-iep.txt", mimeType: "text/plain", buffer: Buffer.from(iepText) });
      await page.getByRole("button", { name: /Start My IEP Audit/i }).click();
      await page.getByRole("heading", { name: "In Plain English" }).waitFor();
      expect(await page.getByText("A useful plan that needs one clearer goal", { exact: true }).count()).toBe(1);
      expect(await page.getByText("Focus on next", { exact: true }).count()).toBe(1);
      await page.getByRole("heading", { name: "In Plain English" }).scrollIntoViewIfNeeded();
      await page.screenshot({ path: "/home/ubuntu/webdev-static-assets/iep-plain-english-summary-desktop.png", fullPage: false });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: "/home/ubuntu/webdev-static-assets/iep-plain-english-summary-mobile.png", fullPage: true });

      await page.getByRole("button", { name: "Analyze Another IEP" }).click();
      await page.locator("#iep-audit-text").fill(iepText);
      await page.getByRole("button", { name: /Start My IEP Audit/i }).click();
      await page.getByRole("heading", { name: "In Plain English" }).waitFor();
      expect(await page.getByText("Weekly speech support is listed.", { exact: true }).count()).toBe(1);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
