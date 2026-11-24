import fs from "node:fs";
import path from "node:path";
import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, expect, test } from "vitest";
import { ACCESSIBILITY_SMOKE_ROUTES, accessibilityBase, accessibilityContext, chromiumOptions, openAccessibilityPage, scanAccessibility } from "./accessibilityScan";

const base = accessibilityBase();
const output = path.resolve(process.env.A11Y_REPORT_DIR || "test-results/accessibility");
let browser: Browser;
beforeAll(async () => { fs.mkdirSync(output, { recursive: true }); browser = await chromium.launch(chromiumOptions); }, 30_000);
afterAll(async () => { await browser?.close(); });

async function assertAccessible(page: Page, name: string) {
  const result = await scanAccessibility(page);
  fs.writeFileSync(path.join(output, `${name.replace(/[^a-z0-9-]/gi, "-")}.json`), JSON.stringify({ name, base, scannedAt: new Date().toISOString(), ...result }, null, 2) + "\n");
  const findings = result.violations.flatMap(item => item.nodes.map(node => ({ rule: item.rule, target: node.target, message: node.message, help: item.helpUrl })));
  // Incomplete checks are retained in the JSON artifacts, never recast as passes.
  expect(findings, JSON.stringify(findings, null, 2)).toEqual([]);
}

for (const width of [1280, 390]) {
  for (const route of ACCESSIBILITY_SMOKE_ROUTES) {
    test(`axe ${width}px ${route}: whole visible page has no name/label/text-contrast violations`, async () => {
      const context = await accessibilityContext(browser, width);
      const page = await context.newPage();
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      try {
        expect(await openAccessibilityPage(page, base, route)).toBe(200);
        await assertAccessible(page, `${width}-${route === "/" ? "home" : route}`);
        expect(errors).toEqual([]);
      } finally { await context.close(); }
    }, 90_000);
  }

  test(`axe ${width}px IEP revealed steps, native Space toggle, draft recovery and redo`, async () => {
    const context = await accessibilityContext(browser, width);
    const page = await context.newPage();
    try {
      await openAccessibilityPage(page, base, "/iep-prep");
      await page.getByRole("button", { name: "Next", exact: true }).click();
      await assertAccessible(page, `${width}-iep-age`);
      const age = page.getByRole("button", { name: "Ages 6–11 (Elementary School)", exact: true });
      await age.focus(); await age.press("Space");
      expect(await age.getAttribute("aria-pressed")).toBe("true");
      await page.getByRole("button", { name: "Next", exact: true }).click();
      await page.getByRole("combobox", { name: "What state are you in?", exact: true }).selectOption("New York");
      await assertAccessible(page, `${width}-iep-state`);
      await page.getByRole("button", { name: "Generate My Checklist", exact: true }).click();
      const checkbox = page.getByRole("checkbox").first();
      await checkbox.focus(); await checkbox.press("Space");
      expect(await checkbox.isChecked()).toBe(true);
      await page.waitForTimeout(800);
      await assertAccessible(page, `${width}-iep-checklist-selected`);
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Your IEP Prep Checklist", exact: true }).waitFor();
      expect(await page.getByRole("checkbox").first().isChecked()).toBe(true);
      await page.getByRole("button", { name: "Redo", exact: true }).click();
      await page.getByRole("textbox", { name: "What is your child's primary disability or condition?", exact: true }).waitFor();
      expect(await page.getByRole("checkbox").count()).toBe(0);
    } finally { await context.close(); }
  }, 120_000);

  test(`axe ${width}px Story Studio formats remain device-off and named`, async () => {
    const context = await accessibilityContext(browser, width);
    await context.addInitScript(() => {
      (window as any).__a11yDeviceRequests = 0;
      if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = async () => { (window as any).__a11yDeviceRequests++; throw new DOMException("Test forbids devices", "NotAllowedError"); };
    });
    const page = await context.newPage();
    try {
      await openAccessibilityPage(page, base, "/share-your-story");
      for (const name of ["Write your story", "Tell it in audio", "Tell it on video"]) {
        await page.getByRole("button", { name, exact: true }).click();
        await assertAccessible(page, `${width}-story-${name}`);
      }
      expect(await page.evaluate(() => (window as any).__a11yDeviceRequests)).toBe(0);
    } finally { await context.close(); }
  }, 120_000);
}

test("axe harness detects seeded label/contrast failures and rejects writes, HTTP errors and browser errors", async () => {
  const context = await accessibilityContext(browser, 390);
  const page = await context.newPage();
  try {
    await page.setContent('<main><input type="text"><button></button><p style="font-size:14px;color:#aaa;background:#fff">Synthetic low-contrast test text</p></main>');
    const detected = await scanAccessibility(page);
    expect(detected.violations.map(item => item.rule)).toEqual(expect.arrayContaining(["label", "button-name", "color-contrast"]));
    await openAccessibilityPage(page, base, "/contact");
    const write = await page.evaluate(async () => {
      try { await fetch("/__accessibility_blocked_probe", { method: "POST", body: "synthetic-only" }); return "unexpectedly allowed"; }
      catch { return "blocked"; }
    });
    expect(write).toBe("blocked");
    await expect(openAccessibilityPage(page, base, "/__accessibility_nonexistent_probe")).rejects.toThrow(/HTTP 404/);
    await page.evaluate(() => { setTimeout(() => { throw new Error("Synthetic accessibility harness error"); }, 0); });
    await page.waitForTimeout(100);
    await expect(scanAccessibility(page)).rejects.toThrow(/Browser errors:.*Synthetic accessibility harness error/);
  } finally { await context.close(); }
}, 90_000);
