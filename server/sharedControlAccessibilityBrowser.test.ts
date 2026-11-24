import { chromium, type Page } from "playwright-core";
import { expect, test } from "vitest";
import fs from "node:fs";

const base = process.env.ACCESSIBILITY_TEST_BASE || process.env.A11Y_BASE_URL || "http://localhost:3000";
const output = `/home/ubuntu/reports/november24-a11y${base === "https://abilityvillage.com" ? "/production" : ""}`;
fs.mkdirSync(output, { recursive: true });
const launch = { executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] };
const fixtures = [
  { id: "qa-a11y-org", type: "org", title: "QA organization", url: "https://example.org", savedAt: 1 },
  { id: "qa-a11y-guide", type: "guide", title: "QA guide", href: "/resources", savedAt: 1 },
  { id: "qa-a11y-podcast", type: "podcast", title: "QA podcast", href: "/podcasts", savedAt: 1 },
];
async function readableLogo(page: Page, width: number) {
  const logo = page.getByTestId("main-logo-link");
  await logo.waitFor();
  expect(await logo.getAttribute("aria-label")).toBeNull();
  const snapshot = await logo.ariaSnapshot();
  expect(snapshot).toMatch(/link "Ability\s*Village.*Home/);
  if (width >= 640 && !(await page.getByTestId("hub-navigation-stack").count())) expect(snapshot).toContain("Answers, resources & support");
  expect(await logo.locator("svg").getAttribute("aria-hidden")).toBe("true");
  const village = logo.locator("span").filter({ hasText: /^Village$/ }).last();
  const rgb = await village.evaluate(node => {
    const canvas = document.createElement("canvas"); canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d")!; ctx.fillStyle = getComputedStyle(node).color; ctx.fillRect(0, 0, 1, 1);
    return Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3);
  });
  const lum = (values: number[]) => values.map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((total, v, i) => total + v * [0.2126, 0.7152, 0.0722][i], 0);
  expect((lum([255, 255, 255]) + 0.05) / (lum(rgb) + 0.05)).toBeGreaterThanOrEqual(4.5);
  expect((lum([242, 242, 242]) + 0.05) / (lum(rgb) + 0.05)).toBeGreaterThanOrEqual(4.5);
  const bg = await page.locator("header").first().evaluate(node => {
    const canvas = document.createElement("canvas"); canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d")!; ctx.fillStyle = getComputedStyle(node).backgroundColor; ctx.fillRect(0, 0, 1, 1);
    return Array.from(ctx.getImageData(0, 0, 1, 1).data);
  });
  expect(bg[3] / 255).toBeGreaterThanOrEqual(0.94);
  expect((lum(bg.slice(0, 3).map(v => v * bg[3] / 255)) + 0.05) / (lum(rgb) + 0.05)).toBeGreaterThanOrEqual(4.5);
}
async function localSetup(page: Page) {
  await page.context().route("**/*", route => {
    if (!["GET", "HEAD"].includes(route.request().method()) || /pageInterest\.record|telemetry\.report|google-analytics|googletagmanager|\/umami/.test(route.request().url())) return route.abort();
    return route.fallback();
  });
  await page.context().route("https://ipapi.co/**", route => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ country_code: "US", country_name: "United States" }) }));
  await page.addInitScript(items => {
    localStorage.setItem("abilityhub_region", "usa");
    localStorage.removeItem("abilityhub_subregion");
    localStorage.setItem("abilityhub_bookmarks", JSON.stringify(items));
  }, fixtures);
  await page.context().route(/newsletter\.subscribe/, route => route.abort());
}
async function openSaved(page: Page, width: number) {
  if (width >= 640) {
    const trigger = page.getByRole("button", { name: "Open saved resources", exact: true });
    await trigger.focus(); await trigger.press("Enter");
  }
  else {
    await page.getByTestId("mobile-menu-toggle").focus();
    await page.getByTestId("mobile-menu-toggle").press("Enter");
    await page.getByRole("button", { name: "Saved Resources", exact: true }).focus();
    await page.getByRole("button", { name: "Saved Resources", exact: true }).press("Enter");
  }
  const close = page.getByRole("button", { name: "Close saved resources", exact: true });
  await close.waitFor();
  await page.waitForFunction(() => {
    const bounds = document.querySelector('[role="dialog"][aria-modal="true"]')?.getBoundingClientRect();
    return bounds && bounds.right <= innerWidth + 0.5 && Math.abs(bounds.left - Math.max(0, innerWidth - bounds.width)) <= 0.5;
  });
  return close;
}
for (const width of [1280, 390, 320]) {
  test(`shared controls ${width}px: named newsletter, saved icons, readable logo and location-label match`, async () => {
    const browser = await chromium.launch(launch); const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await localSetup(page);
      await page.goto(`${base}/`, { waitUntil: "domcontentloaded" });
      await readableLogo(page, width);
      const location = page.getByRole("button", { name: "USA — Select your location", exact: true });
      expect(await location.count()).toBe(1);
      if (width >= 640) expect(await location.innerText()).toContain("USA");
      await location.focus(); await location.press("Enter");
      expect(await location.getAttribute("aria-expanded")).toBe("true");
      await page.getByRole("textbox", { name: "Search regions", exact: true }).fill("Canada");
      await page.getByRole("button", { name: /Canada/, exact: false }).click();
      await page.getByRole("button", { name: "All of Canada", exact: false }).click();
      await page.getByRole("button", { name: "Canada — Select your location", exact: true }).waitFor();
      expect(page.url()).toContain("/directory");
      await page.goto(`${base}/`, { waitUntil: "domcontentloaded" });
      await page.getByTestId("main-logo-link").waitFor();
      const regions = page.getByRole("combobox", { name: "Newsletter region", exact: true });
      await regions.first().scrollIntoViewIfNeeded();
      const footer = page.locator("footer").last();
      await footer.getByText("Newsletter signup", { exact: true }).click();
      const activeRegions = page.getByRole("combobox", { name: "Newsletter region", exact: true });
      expect(await activeRegions.count()).toBe(2);
      const ids: string[] = [];
      for (const region of await activeRegions.all()) {
        ids.push((await region.getAttribute("id"))!);
        expect(await region.locator("option").count()).toBe(6);
        expect(await region.inputValue()).toBe("all");
        expect(await page.locator(`label[for="${await region.getAttribute("id")}"]`).isVisible()).toBe(true);
      }
      expect(new Set(ids).size).toBe(2);
      await activeRegions.first().focus();
      expect(await activeRegions.first().evaluate(el => el === document.activeElement)).toBe(true);
      await activeRegions.first().press("ArrowDown");
      expect(await activeRegions.first().inputValue()).toBe("usa");
      await activeRegions.first().selectOption("canada");
      expect(await activeRegions.first().inputValue()).toBe("canada");
      expect(await activeRegions.nth(1).inputValue()).toBe("all");
      await activeRegions.first().locator("xpath=../../..").screenshot({ path: `${output}/newsletter-${width}.png` });
      await page.evaluate(() => window.scrollTo(0, 350));
      await page.waitForFunction(() => document.querySelector("header")?.classList.contains("bg-white/95"));
      await readableLogo(page, width);
      await page.evaluate(() => window.scrollTo(0, 0));
      await readableLogo(page, width);
      await page.screenshot({ path: `${output}/header-${width}.png` });
      expect(await page.getByRole("button", { name: "Close saved resources", exact: true }).count()).toBe(0);
      const close = await openSaved(page, width);
      expect(await close.locator("svg").getAttribute("aria-hidden")).toBe("true");
      const drawer = close.locator("xpath=../..");
      expect(await drawer.getAttribute("role")).toBe("dialog");
      expect(await page.getByRole("dialog", { name: "Saved Resources", exact: true }).count()).toBe(1);
      for (const control of await drawer.locator("button, a").all()) expect(await control.ariaSnapshot()).not.toMatch(/^- (button|link):/);
      for (const name of ["QA organization", "QA guide", "QA podcast"]) expect(await drawer.getByRole("button", { name: new RegExp(name) }).count()).toBe(1);
      await close.focus();
      expect(await close.evaluate(el => el === document.activeElement)).toBe(true);
      await page.screenshot({ path: `${output}/saved-${width}.png` });
      await close.click();
      expect(await page.getByRole("dialog", { name: "Saved Resources", exact: true }).count()).toBe(0);
      const removed = await openSaved(page, width);
      const panel = removed.locator("xpath=../..");
      await removed.focus(); await removed.press("Shift+Tab");
      expect(await panel.getByRole("button", { name: "Clear all saved resources", exact: true }).evaluate(el => el === document.activeElement)).toBe(true);
      await page.keyboard.press("Tab");
      expect(await removed.evaluate(el => el === document.activeElement)).toBe(true);
      await panel.getByRole("button", { name: /QA guide/ }).click();
      expect(await panel.getByText("QA guide", { exact: true }).count()).toBe(0);
      expect(await panel.getByText("QA organization", { exact: true }).count()).toBe(1);
      await page.keyboard.press("Escape");
      expect(await page.getByRole("dialog", { name: "Saved Resources", exact: true }).count()).toBe(0);
      const returned = width >= 640 ? page.getByRole("button", { name: "Open saved resources", exact: true }) : page.getByTestId("mobile-menu-toggle");
      expect(await returned.evaluate(el => el === document.activeElement)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    } finally { await browser.close(); }
  }, 120_000);
}
for (const width of [1280, 390]) {
  test(`stacked hub ${width}px and Start Here shortcut retain visible-name matching`, async () => {
    const browser = await chromium.launch(launch); const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await localSetup(page);
      await page.goto(`${base}/veterans`, { waitUntil: "domcontentloaded" });
      await readableLogo(page, width);
      expect(await page.getByTestId("main-logo-link").getAttribute("href")).toBe("https://abilityvillage.com/");
      await page.goto(`${base}/start-with-your-situation`, { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "Update location", exact: true }).click();
      const trigger = page.getByRole("button", { name: "USA — Select your location", exact: true });
      await page.waitForFunction(() => document.querySelector('[data-testid="location-selector-trigger"]')?.getAttribute("aria-expanded") === "true");
      expect(await trigger.getAttribute("aria-expanded")).toBe("true");
      expect(await page.getByRole("textbox", { name: "Search regions", exact: true }).isVisible()).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    } finally { await browser.close(); }
  }, 90_000);
}

test("location name matches Global while detecting, USA after detection, and saved New York", async () => {
  const browser = await chromium.launch(launch);
  try {
    const auto = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    let completeGeo!: (route: import("playwright-core").Route) => void;
    const pendingGeo = new Promise<import("playwright-core").Route>(resolve => { completeGeo = resolve; });
    await auto.route("https://ipapi.co/**", route => completeGeo(route));
    await auto.goto(`${base}/`, { waitUntil: "domcontentloaded" });
    const global = auto.getByRole("button", { name: "Global — Select your location", exact: true });
    await global.waitFor();
    expect(await global.innerText()).toContain("Global");
    const geo = await pendingGeo;
    await geo.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ country_code: "US", country_name: "United States" }) });
    await auto.getByRole("button", { name: "USA — Select your location", exact: true }).waitFor();
    const saved = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await saved.route("https://ipapi.co/**", route => route.abort());
    await saved.addInitScript(() => {
      localStorage.setItem("abilityhub_region", "usa");
      localStorage.setItem("abilityhub_subregion", JSON.stringify({ region: "usa", level2: "ny", level2Label: "New York" }));
    });
    await saved.goto(`${base}/`, { waitUntil: "domcontentloaded" });
    const subregion = saved.getByRole("button", { name: "New York — Select your location", exact: true });
    await subregion.waitFor();
    expect(await subregion.innerText()).toContain("New York");
    await subregion.focus(); await subregion.press("Enter");
    await saved.getByRole("textbox", { name: "Search regions", exact: true }).waitFor();
    await saved.keyboard.press("Escape");
    expect(await subregion.getAttribute("aria-expanded")).toBe("false");
  } finally { await browser.close(); }
}, 60_000);
