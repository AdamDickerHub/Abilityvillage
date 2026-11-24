import AxeBuilder from "@axe-core/playwright";
import type { Browser, BrowserContext, Page } from "playwright-core";

export const ACCESSIBILITY_RULES = ["label", "select-name", "button-name", "link-name", "color-contrast", "label-title-only", "aria-input-field-name", "label-content-name-mismatch"];
export const ACCESSIBILITY_SMOKE_ROUTES = ["/", "/contact", "/events/submit", "/list-your-practice", "/directory", "/iep-prep", "/future-care-plan/assessment", "/share-your-story", "/veterans", "/womens-health", "/new-roots", "/self-advocates"];
export const accessibilityBase = () => process.env.A11Y_BASE_URL || "http://localhost:3000";
export const chromiumOptions = { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] };

const browserErrors = new WeakMap<Page, string[]>();

/** Isolated browser state; all mutations and analytics are blocked, including on live QA. */
export async function accessibilityContext(browser: Browser, width: number): Promise<BrowserContext> {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  context.on("page", page => {
    const errors: string[] = [];
    browserErrors.set(page, errors);
    page.on("pageerror", error => errors.push(error.message));
  });
  await context.addInitScript(() => {
    try {
      localStorage.setItem("abilityhub_region", "all");
      localStorage.removeItem("abilityhub_subregion");
    } catch { /* Axe helper frames can have opaque origins; no preferences exist there. */ }
  });
  await context.route("**/*", async route => {
    const request = route.request();
    const url = request.url();
    if (!["GET", "HEAD"].includes(request.method()) || /ipapi\.co|google-analytics|googletagmanager|analytics\.|\/umami|clarity\.ms|facebook\.com\/tr|pageInterest\.record|telemetry\.report/.test(url)) return route.abort();
    return route.continue();
  });
  return context;
}

export async function openAccessibilityPage(page: Page, base: string, path: string) {
  const response = await page.goto(new URL(path, base).href, { waitUntil: "domcontentloaded", timeout: 35_000 });
  const status = response?.status() ?? 0;
  if (status !== 200) throw new Error(`Navigation ${path} returned HTTP ${status}`);
  await page.waitForFunction(() => (document.querySelector("#root")?.childElementCount ?? 0) > 0, null, { timeout: 20_000 });
  await page.locator("main").first().waitFor({ timeout: 15_000 });
  await page.evaluate(async () => { await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 2500))]); });
  // Give route queries and existing disclosure initialization a bounded settling period.
  await page.waitForTimeout(350);
  return status;
}

export async function scanAccessibility(page: Page) {
  const errors = browserErrors.get(page) ?? [];
  if (errors.length) throw new Error(`Browser errors: ${errors.join("; ")}`);
  const result = await new AxeBuilder({ page }).withRules(ACCESSIBILITY_RULES).analyze();
  if (errors.length) throw new Error(`Browser errors during scan: ${errors.join("; ")}`);
  const map = (item: typeof result.violations[number]) => ({
    rule: item.id, impact: item.impact, description: item.description, helpUrl: item.helpUrl,
    nodes: item.nodes.map(node => ({ target: node.target, html: node.html, message: node.failureSummary ?? "Manual review required", checks: [...node.any, ...node.all, ...node.none].map(check => ({ id: check.id, message: check.message, data: check.data })) })),
  });
  return { engine: result.testEngine, violations: result.violations.map(map), incomplete: result.incomplete.map(map), passes: result.passes.map(item => item.id) };
}
