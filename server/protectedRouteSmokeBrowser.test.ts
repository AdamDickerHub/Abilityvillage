import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

const protectedRoutes = [
  "/account",
  "/admin",
  "/admin/crash-telemetry",
  "/admin/hub-task-insights",
  "/admin/one-pager-leads",
  "/admin/veterans-directory",
  "/editors",
  "/editors/articles",
  "/editors/magazine-intake",
  "/editors/resource-concerns",
  "/cms",
  "/person-hub",
];

describe("protected route client navigation", () => {
  it("does not render the global error boundary or a hook-order crash on protected routes", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      const errors: string[] = [];
      page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
      page.on("pageerror", error => errors.push(error.message));
      await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });

      for (const route of protectedRoutes) {
        await page.evaluate(nextRoute => {
          history.pushState({}, "", "/");
          dispatchEvent(new PopStateEvent("popstate"));
          history.pushState({}, "", nextRoute);
          dispatchEvent(new PopStateEvent("popstate"));
        }, route);
        await page.waitForTimeout(350);
        const body = await page.locator("body").innerText();
        expect(body, `${route} should not render the global error boundary`).not.toContain("We couldn’t open this page.");
        expect(body, `${route} should not render the legacy error screen`).not.toContain("An unexpected error occurred.");
      }

      expect(errors.join("\n")).not.toMatch(/Rendered fewer hooks|Minified React error #300/i);
    } finally {
      await browser.close();
    }
  }, 45_000);
});
