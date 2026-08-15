import { chromium } from "playwright-core";
import { test, expect } from "vitest";
import { CA_PROVINCES } from "../client/src/components/NorthAmericaMap";

test("homepage map displays live Canadian and all province/territory directory metrics", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const worldMap = page.locator('svg[aria-label="Interactive world map showing Ability Village coverage by region"]');
    await worldMap.scrollIntoViewIfNeeded();
    await worldMap.waitFor({ timeout: 30_000 });
    await page.locator('path[aria-label^="Canada"]').evaluate((element) => {
      element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    await page.getByText(/Canada — .* professionals · .* organizations · .* condition-tagged listings/).waitFor({ timeout: 30_000 });

    const ontario = page.locator('path[aria-label^="Ontario — click to browse listings"]');
    await ontario.hover();
    const ontarioTooltip = page.locator("div.fixed.z-50").filter({ hasText: "Ontario" });
    await ontarioTooltip.waitFor({ timeout: 30_000 });
    const tooltipText = await ontarioTooltip.innerText();
    expect(tooltipText).toMatch(/professionals/);
    expect(tooltipText).toMatch(/organizations/);
    expect(tooltipText).toMatch(/condition-tagged listings/);

    await ontario.evaluate((element) => {
      element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    await page.waitForURL(/\/directory\?region=canada&state=ON/, { timeout: 30_000 });
    await page.getByText(/Ontario Professionals & Organizations|Directory.*Ontario/i).first().waitFor({ timeout: 30_000 });

    const metricsResponse = await page.request.get("/api/trpc/directory.getUsMapMetrics?batch=1&input=%7B%7D");
    expect(metricsResponse.ok()).toBe(true);
    const payload = await metricsResponse.json() as Array<{ result: { data: { json: { canada: { total: number; professionals: number; organizations: number; conditionTaggedListings: number }; provinces: Record<string, { total: number; professionals: number; organizations: number; conditionTaggedListings: number }> } } } }>;
    const canadaMetrics = payload[0]?.result.data.json.canada;
    const provinceMetrics = payload[0]?.result.data.json.provinces;
    expect(canadaMetrics.total).toBe(canadaMetrics.professionals + canadaMetrics.organizations);
    expect(canadaMetrics.conditionTaggedListings).toBeGreaterThanOrEqual(0);
    expect(Object.keys(provinceMetrics).sort()).toEqual(Object.keys(CA_PROVINCES).sort());
    for (const province of Object.keys(CA_PROVINCES)) {
      const metrics = provinceMetrics[province];
      expect(metrics.total).toBe(metrics.professionals + metrics.organizations);
      expect(metrics.conditionTaggedListings).toBeGreaterThanOrEqual(0);
      expect(metrics.conditionTaggedListings).toBeLessThanOrEqual(metrics.total);
    }
    await context.close();
  } finally {
    await browser.close();
  }
}, 60_000);
