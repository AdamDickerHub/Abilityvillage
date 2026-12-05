// Finite user-authorized live verification. Never run without the explicit live flag.
import { chromium, type Page } from "playwright-core";
import { expect, test } from "vitest";

async function setup() {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "https://abilityvillage.com", viewport: { width: 320, height: 900 } });
  context.setDefaultTimeout(25000);
  await context.addInitScript(() => { if (window.top === window) localStorage.setItem("abilityhub_region", "usa"); });
  await context.route("**/*", route => {
    const request = route.request();
    // The public ZIP resolver is a POST procedure, but only performs a transient
    // provider lookup. Permit this exact test ZIP; never permit business writes.
    let exactZipLookup = false;
    if (request.method() === "POST" && new URL(request.url()).pathname === "/api/trpc/directory.resolveUsZip") {
      try {
        const payload = request.postDataJSON();
        const inputs = Object.values(payload) as Array<{ json?: { zip?: string } }>;
        exactZipLookup = inputs.length === 1 && inputs[0]?.json?.zip === "10001";
      } catch { /* malformed requests remain blocked */ }
    }
    if (!["GET", "HEAD"].includes(request.method()) && !exactZipLookup) return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  return { page, context, close: async () => { await context.close(); await browser.close(); } };
}
async function ready(page: Page) {
  await page.waitForFunction(() => document.querySelector('[data-testid="directory-results"]')?.getAttribute("aria-busy") === "false" && document.querySelectorAll('[data-testid="directory-results"] article').length > 0, undefined, { timeout: 60000 });
}

test.runIf(process.env.LIVE_DIRECTORY_ACCEPTANCE === "1")("live count failure preserves results and restores real counts after retry", async () => {
  const { page, context, close } = await setup();
  try {
    await context.route("**/api/trpc/directory.getFilterCounts**", route => route.abort("failed"));
    await page.goto("/directory?region=usa", { waitUntil: "domcontentloaded" });
    await ready(page);
    const retry = page.getByRole("button", { name: "Retry filter choices", exact: true });
    await retry.waitFor({ timeout: 60000 });
    expect(await page.locator('[data-testid="directory-results"] article').count()).toBeGreaterThan(0);
    expect(await page.getByLabel("Listing type", { exact: true }).inputValue()).toBe("all");
    await context.unroute("**/api/trpc/directory.getFilterCounts**");
    await retry.click();
    await page.waitForFunction(() => /Not listed.*\([\d,]+\)/.test(document.querySelector('select[aria-label="Insurance"] option[value="__unknown__"]')?.textContent ?? ""), undefined, { timeout: 60000 });
    expect(await retry.count()).toBe(0);
    expect(await page.locator("main").evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  } finally { await close(); }
}, 150000);

test.runIf(process.env.LIVE_DIRECTORY_ACCEPTANCE === "1")("live SDK failure exposes fallback and retries to a real rendered map", async () => {
  const { page, context, close } = await setup();
  const sdk = /\/v1\/maps\/proxy\/maps\/api\/js\?/;
  try {
    await page.goto("/directory?region=usa&sort=distance", { waitUntil: "domcontentloaded" }); await ready(page);
    await page.getByLabel("U.S. ZIP code", { exact: true }).fill("10001");
    await page.getByRole("button", { name: "Search near ZIP", exact: true }).click();
    await page.getByText(/Using ZIP 10001\./).waitFor({ timeout: 45000 }); await ready(page);
    await context.route(sdk, route => route.abort("failed"));
    await page.getByRole("button", { name: "Near Me map view", exact: true }).click();
    const map = page.getByTestId("directory-map");
    const retry = map.getByRole("button", { name: "Retry map", exact: true });
    await retry.waitFor({ timeout: 30000 });
    expect(await map.getByRole("alert").innerText()).toContain("directory list");
    await context.unroute(sdk); await retry.click();
    await map.locator(".gm-style").first().waitFor({ timeout: 40000 });
    await map.getByRole("button", { name: /street-address location$/ }).first().waitFor({ state: "visible", timeout: 30000 });
    expect(await retry.count()).toBe(0);
    expect(await page.locator("main").evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  } finally { await close(); }
}, 150000);
