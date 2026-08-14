import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";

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
});
