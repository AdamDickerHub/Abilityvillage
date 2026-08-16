import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const hubs = ["/parents", "/caregivers", "/education", "/funding", "/advocates", "/veterans", "/foster-care", "/self-advocates", "/housing", "/technology", "/dentistry", "/medical-tourism", "/mens-health", "/womens-health", "/volunteers"];

test("hub ordering and source-reviewed FAQ data keep the requested public-navigation coverage", () => {
  const header = fs.readFileSync(path.join(root, "client/src/components/Header.tsx"), "utf8");
  const faqData = fs.readFileSync(path.join(root, "client/src/data/hubFaqs.ts"), "utf8");
  const expectedOrder = ["/parents", "/caregivers", "/funding", "/education", "/self-advocates", "/housing", "/foster-care", "/dentistry", "/advocates"];

  let cursor = header.indexOf("const priorityHubPaths");
  for (const href of expectedOrder) {
    const next = header.indexOf(`href: \"${href}\"`, cursor);
    expect(next, `Expected ${href} in requested priority order`).toBeGreaterThan(cursor);
    cursor = next;
  }
  expect(faqData).toContain("export const HUB_FAQ_TOTAL = 200");
  expect((faqData.match(/\"question\"/g) ?? []).length).toBe(200);
});

test("every hub exposes a usable contents control with distinct existing anchor targets", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  try {
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
    const page = await context.newPage();
    for (const hub of hubs) {
      await page.goto(hub, { waitUntil: "domcontentloaded" });
      const contents = page.locator('aside[aria-label$="contents"]');
      await contents.waitFor({ state: "visible", timeout: 20_000 });
      expect(await contents.count(), `Missing desktop contents sidebar on ${hub}`).toBe(1);
      const hrefs = await contents.locator("a").evaluateAll(links => links.map(link => link.getAttribute("href") ?? ""));
      expect(hrefs.length, `Expected multiple section links on ${hub}`).toBeGreaterThanOrEqual(5);
      const uniqueTargets = new Set(hrefs);
      expect(uniqueTargets.size, `Expected unique section targets on ${hub}`).toBe(hrefs.length);
      const resolved = await page.evaluate(targets => targets.filter(target => Boolean(document.querySelector(target))).length, hrefs);
      expect(resolved, `Expected every listed item to resolve on ${hub}`).toBe(hrefs.length);
    }
    await context.close();
  } finally {
    await browser.close();
  }
}, 180_000);

test("mobile navigation foregrounds the requested priority hub order", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  try {
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto("/parents", { waitUntil: "domcontentloaded" });
    await page.getByTestId("mobile-menu-toggle").click();
    const labels = await page.locator('[aria-label="Priority hubs"] a').allTextContents();
    expect(labels).toEqual(["Parents", "Caregivers", "Funding", "Education", "Self-Advocates", "Housing", "Foster Care", "Dentistry", "Legal & Advocacy"]);
    await context.close();
  } finally {
    await browser.close();
  }
}, 60_000);
