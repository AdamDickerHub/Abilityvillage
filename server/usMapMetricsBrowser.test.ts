import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { US_STATES } from "../client/src/components/NorthAmericaMap";

test("homepage map displays live U.S. and New York directory metrics", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  try {
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 800 }, hasTouch: false });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const worldMap = page.locator('svg[aria-label="Interactive world map showing Ability Village coverage by region"]');
    await worldMap.scrollIntoViewIfNeeded();
    await worldMap.waitFor({ timeout: 30_000 });
    await page.locator('path[aria-label^="United States"]').click();

    await page.getByText(/United States — 120 national condition guides · .* professionals · .* organizations/).waitFor({ timeout: 30_000 });
    const newYork = page.locator('path[aria-label^="New York — click to browse listings"]');
    await newYork.hover();
    const newYorkTooltip = page.locator("div.fixed.z-50").filter({ hasText: "New York" });
    await newYorkTooltip.waitFor({ timeout: 30_000 });
    const tooltipText = await newYorkTooltip.innerText();
    expect(tooltipText).toMatch(/\d[\d,]* professionals/);
    expect(tooltipText).toMatch(/\d[\d,]* organizations/);
    expect(tooltipText).toMatch(/condition-tagged listings/);

    const metricsResponse = await page.request.get("/api/trpc/directory.getUsMapMetrics?batch=1&input=%7B%7D");
    expect(metricsResponse.ok()).toBe(true);
    const payload = await metricsResponse.json() as Array<{ result: { data: { json: { states: Record<string, { total: number; professionals: number; organizations: number; conditionTaggedListings: number }> } } } }>;
    const stateMetrics = payload[0]?.result.data.json.states;
    expect(Object.keys(stateMetrics).sort()).toEqual(Object.keys(US_STATES).sort());
    for (const state of Object.keys(US_STATES)) {
      const metrics = stateMetrics[state];
      expect(metrics.total).toBe(metrics.professionals + metrics.organizations);
      expect(metrics.conditionTaggedListings).toBeGreaterThanOrEqual(0);
      expect(metrics.conditionTaggedListings).toBeLessThanOrEqual(metrics.total);
    }
    await context.close();
  } finally {
    await browser.close();
  }
}, 60_000);
