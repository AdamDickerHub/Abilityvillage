import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";
import { VETERANS_TOP_50 } from "@shared/veteransTop50";

describe("Veterans Top 50 Crisis Situations guide", () => {
  it("renders all fifty crisis situations, their tailored response guidance, immediate support routes, and Veterans hub entry points", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/veterans/crisis-situations", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Veterans: Top 50 Crisis Situations" }).waitFor();
      expect(await page.locator('article[id^="issue-"]').count()).toBe(50);
      expect(await page.getByText("Warning signs for this situation", { exact: true }).count()).toBe(50);
      expect(await page.getByText("How to deal with it", { exact: true }).count()).toBe(50);
      expect(await page.getByText("Afterward and follow up", { exact: true }).count()).toBe(50);
      expect(await page.getByText("Relevant next supports", { exact: true }).count()).toBe(5);
      expect(await page.getByRole("heading", { name: "Notice. Act. Stabilize. Follow up." }).count()).toBe(1);
      expect(await page.getByText("Print-ready emergency contact card", { exact: true }).count()).toBe(1);
      expect(await page.getByText("Talking about dying, giving away belongings", { exact: false }).count()).toBe(1);
      expect(await page.getByText("Saying life is not worth living, withdrawing", { exact: false }).count()).toBe(1);
      expect(await page.getByText("An eviction, utility shutoff, benefit deadline", { exact: false }).count()).toBe(1);
      expect(await page.getByText("Arrest, a summons, probation contact", { exact: false }).count()).toBe(1);
      expect(await page.getByText("A denial letter, appeal deadline", { exact: false }).count()).toBe(1);
      expect(await page.getByText("Running out of essential medication", { exact: false }).count()).toBe(1);
      expect(await page.locator('a[href="tel:988"]').count()).toBeGreaterThanOrEqual(1);
      expect(await page.locator('a[href="tel:18774243838"]').count()).toBeGreaterThanOrEqual(1);
      expect(await page.getByText("If there is immediate danger, call 911", { exact: false }).count()).toBe(1);
      expect(await page.getByRole("button", { name: "Print this guide" }).count()).toBe(1);
      const normalizeIssueText = (text: string) => text.trim().replace(/\s+/g, " ").replace(/^(\d+)\./, "$1. ");
      const fullGuideIssueOrder = (await page.locator('[data-testid="full-guide-top-50-list"] a').allTextContents()).map(normalizeIssueText);
      expect(fullGuideIssueOrder).toEqual(VETERANS_TOP_50.map(issue => `${issue.number}. ${issue.label}`));
      expect(await page.locator('article[id^="issue-"]').count()).toBe(50);
      await page.goto("/veterans/crisis-situations#issue-3", { waitUntil: "domcontentloaded" });
      await page.locator("#issue-3").waitFor();
      expect(await page.locator("#issue-3").getByRole("heading", { name: /3\. A weapon is involved/i }).count()).toBe(1);

      await page.locator("#veterans-crisis-plan").scrollIntoViewIfNeeded();
      expect(await page.getByRole("heading", { name: "My Veteran Family Crisis Plan" }).count()).toBe(1);
      const safePlace = page.getByLabel("Safer place or location");
      await safePlace.fill("Meet at the trusted neighbor's home");
      await page.waitForTimeout(500);
      await page.reload({ waitUntil: "domcontentloaded" });
      expect(await page.getByLabel("Safer place or location").inputValue()).toBe("Meet at the trusted neighbor's home");
      await page.locator("#veterans-crisis-plan").screenshot({ path: "/home/ubuntu/webdev-static-assets/veterans-crisis-plan-desktop.png" });
      await page.emulateMedia({ media: "print" });
      const printReference = page.getByText("Veteran Family Emergency Plan — Quick Reference", { exact: true });
      expect(await printReference.count()).toBe(1);
      expect(await printReference.evaluate(element => getComputedStyle(element.parentElement!).display)).toBe("block");
      expect(await printReference.evaluate(element => getComputedStyle(element.closest(".veterans-plan-sheet-two")!).breakBefore)).toBe("page");
      await page.pdf({ path: "/home/ubuntu/webdev-static-assets/veterans-family-emergency-plan.pdf", format: "A4", printBackground: true, displayHeaderFooter: false });
      await page.emulateMedia({ media: "screen" });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/veterans/crisis-situations#veterans-crisis-plan", { waitUntil: "domcontentloaded" });
      await page.locator("#veterans-crisis-plan").waitFor();
      await page.locator("#veterans-crisis-plan").screenshot({ path: "/home/ubuntu/webdev-static-assets/veterans-crisis-plan-mobile.png" });

      await page.goto("/veterans", { waitUntil: "domcontentloaded" });
      const hubIssueLinks = page.locator('[data-testid="veterans-hub-top-50-list"] a[href^="/veterans/crisis-situations#issue-"]');
      expect(await hubIssueLinks.count()).toBe(50);
      const hubIssueOrder = (await hubIssueLinks.allTextContents()).map(normalizeIssueText);
      expect(hubIssueOrder).toEqual(VETERANS_TOP_50.map(issue => `${issue.number}. ${issue.label}`));
      expect(await hubIssueLinks.nth(0).getAttribute("href")).toBe("/veterans/crisis-situations#issue-1");
      expect(await hubIssueLinks.nth(49).getAttribute("href")).toBe("/veterans/crisis-situations#issue-50");
      expect(await page.locator('[data-testid="full-veterans-crisis-guide-cta"]').getAttribute("href")).toBe("/veterans/crisis-situations#top-50-issues");
      const crisisGuideCard = page.getByRole("link", { name: /Top 50 Crisis Situations/i });
      expect(await crisisGuideCard.count()).toBeGreaterThanOrEqual(1);
      await crisisGuideCard.first().click();
      await page.getByRole("heading", { name: "Veterans: Top 50 Crisis Situations" }).waitFor();
    } finally {
      await browser.close();
    }
  }, 60_000);
});
