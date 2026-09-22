import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("account route navigation", () => {
  it("navigates from a public page to Account without a React hook-order crash", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      const errors: string[] = [];
      page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
      page.on("pageerror", error => errors.push(error.message));
      await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
      await page.evaluate(() => {
        history.pushState({}, "", "/account");
        dispatchEvent(new PopStateEvent("popstate"));
      });
      // Account is intentionally protected and may immediately start the configured
      // sign-in flow in an anonymous browser. Give React a paint after the client
      // route transition, then assert that it never rendered the error boundary.
      await page.waitForTimeout(750);
      const body = await page.locator("body").innerText();
      expect(body).not.toContain("An unexpected error occurred.");
      expect(errors.join("\n")).not.toMatch(/Rendered fewer hooks|Minified React error #300/i);
    } finally {
      await browser.close();
    }
  }, 30_000);
});
