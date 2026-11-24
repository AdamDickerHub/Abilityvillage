import fs from "node:fs";
import path from "node:path";
import { chromium, type Page } from "playwright-core";
import { expect, test } from "vitest";
import { accessibilityBase, accessibilityContext, chromiumOptions, openAccessibilityPage, scanAccessibility } from "./accessibilityScan";

const base = accessibilityBase();
const output = path.resolve(process.env.A11Y_REPORT_DIR || "test-results/accessibility");
async function check(page: Page, name: string) {
  const result = await scanAccessibility(page);
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, `${name}.json`), JSON.stringify({ name, base, scannedAt: new Date().toISOString(), ...result }, null, 2) + "\n");
  expect(result.violations.flatMap(item => item.nodes.map(node => ({ rule: item.rule, target: node.target, message: node.message })))).toEqual([]);
}

for (const width of [1280, 390]) {
  test(`axe ${width}px practice basic/location/verification steps and keyboard-reachable crop fields`, async () => {
    const browser = await chromium.launch(chromiumOptions);
    const context = await accessibilityContext(browser, width);
    const page = await context.newPage();
    try {
      await openAccessibilityPage(page, base, "/list-your-practice");
      await page.getByRole("button", { name: /Individual Professional/ }).click();
      await page.getByRole("combobox", { name: "Practice / Service Type *", exact: true }).selectOption("therapist");
      await page.getByRole("button", { name: "Continue", exact: true }).click();
      await page.getByRole("textbox", { name: "First Name *", exact: true }).fill("QA");
      await page.getByRole("textbox", { name: "Last Name *", exact: true }).fill("Fixture");
      await page.getByRole("textbox", { name: "Email Address *", exact: true }).fill("qa@invalid.example");
      await page.getByRole("textbox", { name: "Phone Number *", exact: true }).fill("2025550100");
      await check(page, `${width}-practice-basic`);
      const file = page.locator("#listing-image");
      await file.focus();
      expect(await file.evaluate(node => node === document.activeElement)).toBe(true);
      const png = await page.evaluate(() => {
        const canvas = document.createElement("canvas"); canvas.width = canvas.height = 64;
        const ctx = canvas.getContext("2d")!; const image = ctx.createImageData(64, 64);
        for (let i = 0; i < image.data.length; i += 4) { image.data[i] = i % 251; image.data[i+1] = i % 199; image.data[i+2] = i % 127; image.data[i+3] = 255; }
        ctx.putImageData(image, 0, 0); return canvas.toDataURL("image/png").split(",")[1];
      });
      await file.setInputFiles({ name: "qa-pattern.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") });
      await page.getByRole("dialog", { name: "Crop Your Image", exact: true }).waitFor();
      expect(await page.getByRole("slider", { name: "Zoom", exact: true }).count()).toBe(1);
      expect(await page.getByRole("slider", { name: "Rotate", exact: true }).count()).toBe(1);
      await check(page, `${width}-practice-crop`);
      await page.keyboard.press("Escape"); // No Apply: nothing is uploaded.
      await page.getByRole("button", { name: "Continue", exact: true }).click();
      await page.getByRole("combobox", { name: "Region *", exact: true }).selectOption("usa");
      await page.locator("#listing-location").selectOption("New York");
      await page.getByRole("textbox", { name: "City *", exact: true }).fill("QA town");
      await page.getByRole("textbox", { name: "Description *", exact: true }).fill("Synthetic accessibility fixture, never submitted.");
      await page.getByRole("button", { name: "Speech-Language Therapy", exact: true }).click();
      await page.getByRole("button", { name: "Autism / ASD", exact: true }).click();
      await check(page, `${width}-practice-location-selected`);
      await page.getByRole("button", { name: "Continue", exact: true }).click();
      expect(await page.getByRole("checkbox").count()).toBe(3);
      for (const checkbox of await page.getByRole("checkbox").all()) expect(await checkbox.isChecked()).toBe(false);
      await check(page, `${width}-practice-verification`); // No Submit action.
    } finally { await browser.close(); }
  }, 150_000);

  test(`axe ${width}px paid event fields and directory filter/submission disclosures`, async () => {
    const browser = await chromium.launch(chromiumOptions);
    const context = await accessibilityContext(browser, width);
    const page = await context.newPage();
    try {
      await openAccessibilityPage(page, base, "/events/submit");
      await page.getByRole("checkbox", { name: "This event is free", exact: true }).uncheck();
      await page.getByRole("textbox", { name: "Price / Cost", exact: true }).fill("QA fixture only");
      await check(page, `${width}-event-paid`);
      await openAccessibilityPage(page, base, "/directory");
      const filter = page.getByRole("button", { name: "Toggle directory filters", exact: true });
      if (await filter.getAttribute("aria-expanded") !== "true") await filter.click();
      await check(page, `${width}-directory-filters`);
      await page.getByRole("button", { name: "Submit an Organization", exact: true }).click();
      await page.getByRole("button", { name: "Close", exact: true }).waitFor();
      const dialog = page.getByRole("dialog", { name: "Submit an Organization", exact: true });
      const close = dialog.getByRole("button", { name: "Close", exact: true });
      await close.focus(); await close.press("Shift+Tab");
      expect(await dialog.getByRole("button", { name: "Submit Organization", exact: true }).evaluate(node => node === document.activeElement)).toBe(true);
      await page.keyboard.press("Tab");
      expect(await close.evaluate(node => node === document.activeElement)).toBe(true);
      const organization = dialog.getByRole("textbox", { name: /Organization Name/ });
      await organization.focus(); await organization.pressSequentially("QA fixture");
      expect(await organization.inputValue()).toBe("QA fixture");
      expect(await organization.evaluate(node => node === document.activeElement)).toBe(true);
      await check(page, `${width}-directory-submit-modal`);
      await page.screenshot({ path: path.join(output, `${width}-organization-modal.png`) });
      await close.click(); // Actual pointer: no force-click workaround for header obstruction.
      expect(await page.getByRole("dialog", { name: "Submit an Organization", exact: true }).count()).toBe(0);
      expect(await page.getByRole("button", { name: "Submit an Organization", exact: true }).evaluate(node => node === document.activeElement)).toBe(true);
      await page.getByRole("button", { name: "Submit an Organization", exact: true }).click();
      await page.keyboard.press("Escape");
      expect(await page.getByRole("dialog", { name: "Submit an Organization", exact: true }).count()).toBe(0);
      await openAccessibilityPage(page, base, "/veterans/directory/submit");
      await check(page, `${width}-veterans-submission`);
    } finally { await browser.close(); }
  }, 150_000);
}

test.skipIf(base !== "http://localhost:3000")("axe preview-only Future Care profile, selected answer and results (synthetic data only)", async () => {
  if (base !== "http://localhost:3000") return; // Never fake a signed-in user on production.
  const browser = await chromium.launch(chromiumOptions);
  const context = await accessibilityContext(browser, 1280);
  const page = await context.newPage();
  const fakeQuestions = [
    { id: "qa-plan", category: "legal", text: "Is a support plan documented?", weight: 1 },
    { id: "qa-review", category: "review", text: "Is the plan reviewed?", weight: 1 },
  ];
  const calls: string[] = [];
  await context.route(/\/api\/trpc\//, async route => {
    const names = new URL(route.request().url()).pathname.split("/api/trpc/")[1].split(",");
    const mocked = ["auth.me", "fcp.getQuestions", "fcp.getProfiles", "fcp.createProfile", "fcp.startAssessment", "fcp.saveAnswer", "fcp.completeAssessment"];
    if (!names.some(name => mocked.includes(name))) return route.fallback();
    let existing: any[] = [];
    if (route.request().method() === "GET") { const response = await route.fetch(); existing = await response.json(); }
    const data = names.map((name, index) => {
      let json: unknown;
      if (name === "auth.me") json = { id: 999999, openId: "a11y-fixture-only", role: "user", name: "Adult QA fixture", email: "qa@invalid.example" };
      else if (name === "fcp.getQuestions") json = fakeQuestions;
      else if (name === "fcp.getProfiles") json = [];
      else if (name === "fcp.createProfile") { calls.push(name); json = { profileId: 999999 }; }
      else if (name === "fcp.startAssessment") { calls.push(name); json = { assessmentId: 999999 }; }
      else if (name === "fcp.saveAnswer") { calls.push(name); json = { success: true }; }
      else if (name === "fcp.completeAssessment") { calls.push(name); json = { score: 50, tier: "important_gaps", categoryScores: { legal: { score: 1, total: 2, pct: 50 } } }; }
      else return existing[index] ?? { result: { data: { json: null } } };
      return { result: { data: { json } } };
    });
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(data) });
  });
  try {
    await openAccessibilityPage(page, base, "/future-care-plan/assessment");
    await page.getByRole("button", { name: "Begin Assessment", exact: true }).click();
    await page.getByRole("textbox", { name: "Person's name (required)", exact: true }).fill("Adult QA fixture");
    expect(await page.getByRole("combobox", { name: "Country", exact: true }).count()).toBe(1);
    await check(page, "1280-future-care-profile-fixture");
    await page.getByRole("button", { name: "Start Assessment", exact: true }).click();
    await page.getByRole("button", { name: "Partially / In progress", exact: true }).click();
    await page.getByRole("heading", { name: "Is the plan reviewed?", exact: true }).waitFor();
    await page.getByRole("button", { name: "Previous", exact: true }).click();
    expect(await page.getByRole("button", { name: "Partially / In progress", exact: true }).getAttribute("aria-pressed")).toBe("true");
    await check(page, "1280-future-care-selected-fixture");
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Yes, this is in place", exact: true }).click();
    await page.getByText("Important Gaps to Address", { exact: true }).waitFor();
    await check(page, "1280-future-care-results-fixture");
    expect(calls).toEqual(["fcp.createProfile", "fcp.startAssessment", "fcp.saveAnswer", "fcp.saveAnswer", "fcp.completeAssessment"]);
  } finally { await browser.close(); }
}, 120_000);
