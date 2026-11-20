import { mkdir, writeFile } from "node:fs/promises";
import { chromium, type Browser, type Locator, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import {
  hubWebsiteContent,
  type HubWebsiteContent,
  type HubWebsiteContentKey,
} from "../shared/hubWebsiteContent";
import { COMMUNICATION_INTERVIEW_LIBRARY_TITLE } from "../shared/communicationInterviews";

/**
 * Read-only acceptance journeys; authoring this file does not run a browser.
 * Against an ALREADY RUNNING local/preview server (no route generation/build):
 *   TEST_BASE_URL=http://localhost:3000 pnpm exec vitest run server/stackedHubMenusBrowser.test.ts --reporter=verbose
 *   TEST_BASE_URL=https://<approved-preview-origin> pnpm exec vitest run server/stackedHubMenusBrowser.test.ts --reporter=verbose
 * Real central/alias HTTPS journeys, with normal certificate validation:
 *   LIVE_STACKED_MENUS=1 pnpm exec vitest run server/stackedHubMenusBrowser.test.ts --reporter=verbose
 * Optional: CHROMIUM_EXECUTABLE_PATH=/path/to/chromium (default /usr/bin/chromium).
 * Screenshots and per-journey JSON logs go ONLY to OUTPUT, never the repository.
 *
 * Existing hooks: Header's hub-navigation-stack contains ability-main-menu then
 * hub-website-header. Standalone Header uses ability-main-header. Desktop uses
 * Primary navigation / Open Explore Our Hubs menu / #header-hubs-panel; mobile
 * uses Open main menu / Main menu dialog / Close main menu and the independently
 * hidden hub-website-menu. Public names, own links and crisis links come from the
 * existing website registry; the independent architecture catalog guards all 30
 * destinations. Communication's existing conditional library is untouched:
 * #interview-library is its focusable H2, inside communication-interview-library.
 *
 * Preview routing follows allHubSubdomainsBrowser.test.ts: keep real approved
 * alias AND central URLs in the address bar, fetch approved upstream HTML/modules
 * with its Host, forward the visible navigation host, and fulfill the response.
 * Live mode NEVER proxies and NEVER ignores HTTPS/certificate errors.
 */
const CENTRAL = "https://abilityvillage.com";
const live = process.env.LIVE_STACKED_MENUS === "1";
const baseURL = live ? CENTRAL : (process.env.TEST_BASE_URL || "http://localhost:3000");
const OUTPUT = "/home/ubuntu/reports/stacked-hub-menus-2026-11-20";
const HOME_H1 = "One community. Many needs. A clearer path forward.";
const HUBS_H1 = "One village. Many ways in.";
const approvedHosts = new Set([
  "abilityvillage.com",
  "veterans.abilityvillage.com",
  "caregivers.abilityvillage.com",
]);
const expectedHubPaths = HUB_ARCHITECTURE.map(hub => hub.rootPath);
let browser: Browser;

type Journey = {
  label: string;
  key: HubWebsiteContentKey;
  width: number;
  height: number;
  alias?: string;
  layoutOnly?: boolean;
};
const journeys: readonly Journey[] = [
  { label: "central-veterans-desktop", key: "veterans", width: 1280, height: 900 },
  { label: "central-communication-phone", key: "communication-accessibility", width: 390, height: 844 },
  { label: "alias-veterans-phone", key: "veterans", alias: "veterans.abilityvillage.com", width: 390, height: 844 },
  { label: "alias-caregivers-desktop", key: "caregivers", alias: "caregivers.abilityvillage.com", width: 1280, height: 900 },
  { label: "central-communication-narrow-phone", key: "communication-accessibility", width: 320, height: 844, layoutOnly: true },
  { label: "central-veterans-tablet", key: "veterans", width: 768, height: 1024, layoutOnly: true },
];

beforeAll(async () => {
  const upstream = new URL(baseURL);
  if (!live && (upstream.hostname === "abilityvillage.com" || upstream.hostname.endsWith(".abilityvillage.com"))) {
    throw new Error("Production requires LIVE_STACKED_MENUS=1; TEST_BASE_URL is only for an approved local/preview origin");
  }
  if (!live && (upstream.pathname !== "/" || upstream.search || upstream.hash || upstream.username || upstream.password)) {
    throw new Error("TEST_BASE_URL must be an origin, without a path, query, fragment or credentials");
  }
  expect(expectedHubPaths).toHaveLength(30);
  expect(new Set(expectedHubPaths).size).toBe(30);
  await mkdir(OUTPUT, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);

afterAll(async () => {
  await browser?.close();
}, 30_000);

function rootURL(journey: Journey) {
  return journey.alias
    ? `https://${journey.alias}/`
    : new URL(hubWebsiteContent[journey.key].rootPath, baseURL).href;
}

async function withJourney(journey: Journey, run: (page: Page, capture: (step: string) => Promise<void>) => Promise<void>) {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: journey.width, height: journey.height },
    reducedMotion: "reduce",
    serviceWorkers: "block",
    // Deliberately no ignoreHTTPSErrors: live tests must prove real HTTPS works.
  });
  const upstream = new URL(baseURL);
  const proxyFailures: string[] = [];
  const pageErrors: string[] = [];
  const consoleMessages: string[] = [];
  const requestFailures: string[] = [];
  const blockedRequests: string[] = [];
  const navigations: string[] = [];
  const screenshots: string[] = [];
  let closing = false;
  let passed = false;
  let failure: string | undefined;
  await context.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    // Prevent synthetic writes globally, including non-API POST/beacon requests.
    // Also block view/lead analytics sent as GET or in batched tRPC procedures.
    let decoded = `${url.pathname}${url.search}`;
    try { decoded = decodeURIComponent(decoded); } catch { /* retain original */ }
    const prohibited =
      !["GET", "HEAD"].includes(request.method()) ||
      request.resourceType() === "media" ||
      url.pathname.startsWith("/__manus__/") ||
      /(?:^|\/)(?:__debug__|_debug|debug)(?:\/|$)/.test(url.pathname) ||
      /(?:pageInterest\.(?:record|recordView)|overview\.track)/.test(decoded) ||
      /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net|segment\.io|segment\.com|amplitude\.com|hotjar\.com|clarity\.ms)$/.test(url.hostname) ||
      /(?:^|\/)(?:umami|collect|analytics)(?:\/|$)/.test(url.pathname);
    if (prohibited) {
      if (blockedRequests.length < 200) blockedRequests.push(`${request.method()} ${url.href}`);
      return route.abort("blockedbyclient");
    }
    if (!live && approvedHosts.has(url.hostname)) {
      const target = new URL(`${url.pathname}${url.search}`, upstream);
      const headers: Record<string, string> = { ...request.headers(), host: upstream.host };
      if (request.isNavigationRequest()) {
        headers["x-original-host"] = url.hostname;
        headers["x-forwarded-host"] = url.hostname;
      }
      if (headers.origin) headers.origin = upstream.origin;
      try {
        const response = await route.fetch({
          url: target.href,
          headers,
          maxRedirects: request.isNavigationRequest() ? 0 : 20,
          maxRetries: 2,
          timeout: 45_000,
        });
        return await route.fulfill({ response });
      } catch (error) {
        if (!closing) proxyFailures.push(`${url.href}: ${String(error)}`);
        await route.abort().catch(() => undefined);
        return;
      }
    }
    // A wrong production destination must not leak out of a preview journey.
    if (!live && url.hostname.endsWith(".abilityvillage.com")) return route.abort("blockedbyclient");
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(25_000);
  page.setDefaultNavigationTimeout(60_000);
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => {
    if (["warning", "error"].includes(message.type()) && consoleMessages.length < 200) {
      consoleMessages.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on("requestfailed", request => {
    if (requestFailures.length < 200) requestFailures.push(`${request.url()}: ${request.failure()?.errorText}`);
  });
  page.on("framenavigated", frame => {
    if (frame === page.mainFrame()) navigations.push(frame.url());
  });
  const prefix = `${live ? "live" : "preview"}-${journey.label}-${journey.width}`;
  const capture = async (step: string) => {
    const path = `${OUTPUT}/${prefix}-${step}.png`;
    await page.screenshot({ path, animations: "disabled" });
    screenshots.push(path);
  };
  try {
    await run(page, capture);
    expect(proxyFailures, "No genuine preview proxy failures").toEqual([]);
    expect(pageErrors, "No uncaught errors during menu/navigation journeys").toEqual([]);
    passed = true;
  } catch (error) {
    failure = error instanceof Error ? error.stack || error.message : String(error);
    await capture("failure").catch(() => undefined);
    throw error;
  } finally {
    closing = true;
    const finalURL = page.url();
    try {
      await context.unrouteAll({ behavior: "ignoreErrors" });
    } finally {
      await context.close();
      await writeFile(`${OUTPUT}/${prefix}.json`, `${JSON.stringify({
        mode: live ? "live-no-proxy-normal-https" : "approved-preview-proxy",
        baseURL, journey, passed, failure, finalURL, navigations, screenshots,
        proxyFailures, pageErrors, consoleMessages, requestFailures, blockedRequests,
        finishedAt: new Date().toISOString(),
      }, null, 2)}\n`);
    }
  }
}

async function expectNoOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    root: document.getElementById("root")?.scrollWidth ?? 0,
  }));
  for (const key of ["document", "body", "root"] as const) {
    expect(dimensions[key], `${key} must fit the viewport`).toBeLessThanOrEqual(dimensions.viewport);
  }
}

async function bounds(locator: Locator) {
  const box = await locator.boundingBox();
  expect(box, "Visible navigation control has real bounds").not.toBeNull();
  if (!box) throw new Error("Navigation control has no bounds");
  return box;
}

async function expectWithinViewport(page: Page, locator: Locator) {
  expect(await locator.isVisible()).toBe(true);
  const box = await bounds(locator);
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width + 0.5);
}

async function expectLogo(header: Locator) {
  const logo = header.getByRole("link", { name: "Ability Village home", exact: true });
  expect(await logo.count()).toBe(1);
  expect(await logo.isVisible()).toBe(true);
  // Preserve the original menu icon/wordmark, not the newer body/footer emblem.
  expect(await logo.locator("svg.lucide-accessibility").count()).toBe(1);
  const ability = logo.locator("span").filter({ hasText: /^Ability$/ }).last();
  const village = logo.locator("span").filter({ hasText: /^Village$/ }).last();
  expect(await ability.count()).toBe(1);
  expect(await village.count()).toBe(1);
  expect(await ability.isVisible()).toBe(true);
  expect(await village.isVisible()).toBe(true);
  expect(await logo.locator("img").count()).toBe(0);
  expect(await header.getByTestId("ability-village-logo").count()).toBe(0);
  expect(await ability.evaluate(el => getComputedStyle(el).color)).not.toBe(
    await village.evaluate(el => getComputedStyle(el).color)
  );
  expect(await ability.evaluate(el => getComputedStyle(el).fontFamily)).toContain("Playfair Display");
  return logo;
}

async function expectStack(page: Page, website: HubWebsiteContent, landing = true) {
  const stack = page.getByTestId("hub-navigation-stack");
  const main = page.getByTestId("ability-main-menu");
  const hub = page.getByTestId("hub-website-header");
  await main.waitFor({ state: "visible" });
  await hub.waitFor({ state: "visible" });
  await page.locator("main h1").first().waitFor({ state: "visible" });
  await page.evaluate(async () => { await document.fonts.ready; });
  expect(await stack.count()).toBe(1);
  expect(await stack.locator("header").evaluateAll(headers => headers.map(header => header.dataset.testid))).toEqual([
    "ability-main-menu", "hub-website-header",
  ]);
  expect(await main.count()).toBe(1);
  expect(await hub.count()).toBe(1);
  expect(await hub.getAttribute("data-hub-website")).toBe(website.key);
  expect(await page.getByTestId("ability-main-header").count()).toBe(0);
  expect(await page.locator("html").getAttribute("data-hub-menus")).toBe("stacked");
  for (const header of [main, hub]) expect(await header.evaluate(el => getComputedStyle(el).position)).toBe("fixed");
  const mainBox = await bounds(main);
  const hubBox = await bounds(hub);
  expect(mainBox.y).toBeCloseTo(0, 1);
  expect(mainBox.height).toBeCloseTo(56, 1);
  expect(hubBox.y).toBeCloseTo(56, 1);
  expect(hubBox.height).toBeCloseTo(88, 1);
  expect(mainBox.y + mainBox.height, "Global menu is above, not over, its hub header").toBeLessThanOrEqual(hubBox.y + 0.5);
  expect(hubBox.y + hubBox.height).toBeCloseTo(144, 1);
  expect(await page.locator("main").count()).toBe(1);
  expect(await page.locator("main").evaluate(el => parseFloat(getComputedStyle(el).paddingTop))).toBe(144);
  if (landing) {
    const h1 = page.locator("main").getByRole("heading", { level: 1, name: website.landingTitle ?? website.name, exact: true });
    expect(await h1.count()).toBe(1);
    expect((await bounds(h1)).y, "Initial H1 clears both fixed menus").toBeGreaterThanOrEqual(144);
    expect(await page.locator("h1").count()).toBe(1);
  }
  const logo = await expectLogo(main);
  expect(await logo.getAttribute("href")).toBe(`${CENTRAL}/`);
  await expectWithinViewport(page, logo);
  await expectNoOverflow(page);
  return { main, hub };
}

async function expectMainLinks(navigation: Locator) {
  for (const [name, path] of [
    ["Home", "/"],
    ["Explore Our Hubs", "/hubs"],
    ["Start Here", "/start-with-your-situation"],
    ["Resources & Tools", "/resources"],
    ["Magazine", "/magazine"],
    ["Get Involved", "/get-involved"],
  ] as const) {
    const link = navigation.getByRole("link", { name, exact: true });
    expect(await link.count(), name).toBe(1);
    expect(await link.isVisible(), name).toBe(true);
    expect(await link.getAttribute("href"), name).toBe(`${CENTRAL}${path}`);
    expect(await link.getAttribute("target"), "Central routes open in this tab").not.toBe("_blank");
  }
}

async function expectHubLinks(page: Page, journey: Journey, website: HubWebsiteContent) {
  const header = page.getByTestId("hub-website-header");
  const home = header.getByRole("link", { name: `${website.name} home — Ability Village`, exact: true });
  expect(await home.getAttribute("href")).toBe(journey.alias ? "/" : website.rootPath);
  await expectWithinViewport(page, home);
  const topbar = header.getByTestId("hub-website-topbar");
  const homeCentral = topbar.getByRole("link", { name: "Home", exact: true });
  const allHubs = topbar.getByRole("link", { name: "All Ability Village hubs", exact: true });
  const urgent = topbar.getByRole("link", { name: "Urgent support", exact: true });
  expect(await homeCentral.getAttribute("href")).toBe(`${CENTRAL}/`);
  expect(await allHubs.getAttribute("href")).toBe(`${CENTRAL}/hubs`);
  expect(await urgent.getAttribute("href")).toBe(website.crisisHref);
  const boxes = [];
  for (const link of [homeCentral, allHubs, urgent]) {
    await expectWithinViewport(page, link);
    boxes.push(await bounds(link));
  }
  expect(boxes[0].x + boxes[0].width).toBeLessThanOrEqual(boxes[1].x + 0.5);
  expect(boxes[1].x + boxes[1].width).toBeLessThanOrEqual(boxes[2].x + 0.5);
  if (journey.width >= 1024) {
    const navigation = header.getByRole("navigation", { name: `${website.name} primary navigation`, exact: true });
    await expectOwnNavigation(page, navigation, website);
  } else {
    expect(await header.getByTestId("hub-website-menu").isVisible()).toBe(false);
    await expectWithinViewport(page, header.getByRole("button", { name: `Open ${website.name} navigation`, exact: true }));
    await expectWithinViewport(page, page.getByTestId("ability-main-menu").getByRole("button", { name: "Open main menu", exact: true }));
  }
}

async function expectOwnNavigation(page: Page, navigation: Locator, website: HubWebsiteContent) {
  expect(await navigation.isVisible()).toBe(true);
  for (const item of website.navigation) {
    const link = navigation.getByRole("link", { name: item.label, exact: true });
    expect(await link.count()).toBe(1);
    expect(await link.getAttribute("href")).toBe(item.href);
    expect(new URL(item.href, page.url()).origin, "Own guide links retain the current host").toBe(new URL(page.url()).origin);
    await expectWithinViewport(page, link);
  }
}

async function expectThirtyDestinations(menu: Locator, mobile: boolean) {
  const links = menu.locator('a[href^="https://abilityvillage.com/"]');
  const paths = await links.evaluateAll(anchors => anchors
    .map(anchor => new URL((anchor as HTMLAnchorElement).href).pathname)
    .filter(path => path !== "/hubs"));
  const destinations = paths.filter(path => expectedHubPaths.includes(path));
  expect(destinations).toHaveLength(30);
  expect([...destinations].sort()).toEqual([...expectedHubPaths].sort());
  expect(new Set(destinations).size).toBe(30);
  expect(destinations[0], "Neurodiversity remains first and appears once").toBe("/self-advocates");
  const leading = menu.getByTestId(mobile ? "mobile-neurodiversity-feature" : "header-neurodiversity-feature");
  expect(await leading.getAttribute("href")).toBe(`${CENTRAL}/self-advocates`);
  expect(await leading.getAttribute("aria-label")).toBe("Neurodivergent Adults & Self-Advocacy");
  expect(await menu.locator('[data-testid*="new-roots-feature"]').count()).toBe(0);
  expect(await menu.locator(`li a[href="${CENTRAL}/new-roots"]`).count()).toBe(1);
  expect(await menu.getByRole("link", { name: "Browse all 30 hubs", exact: true }).getAttribute("href")).toBe(`${CENTRAL}/hubs`);
}

async function desktopMenu(page: Page, capture: (step: string) => Promise<void>) {
  const main = page.getByTestId("ability-main-menu");
  const navigation = main.getByRole("navigation", { name: "Primary navigation", exact: true });
  await expectMainLinks(navigation);
  for (const link of await navigation.getByRole("link").all()) await expectWithinViewport(page, link);
  const toggle = navigation.getByRole("button", { name: "Open Explore Our Hubs menu", exact: true });
  expect(await toggle.getAttribute("aria-controls")).toBe("header-hubs-panel");
  // Start with keyboard activation, not mouse hover, and traverse actual Tab order.
  await page.mouse.move(0, page.viewportSize()!.height - 1);
  await toggle.focus();
  await page.keyboard.press("Enter");
  const panel = page.locator("#header-hubs-panel");
  await panel.waitFor({ state: "visible" });
  expect(await toggle.getAttribute("aria-expanded")).toBe("true");
  await expectThirtyDestinations(panel, false);
  const reached = new Set<string>();
  for (let index = 0; index < 80 && reached.size < 30; index++) {
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => {
      const element = document.activeElement;
      if (!(element instanceof HTMLAnchorElement) || !element.closest("#header-hubs-panel")) return null;
      return { href: element.href, visible: element.getClientRects().length > 0 };
    });
    if (focused && expectedHubPaths.includes(new URL(focused.href).pathname)) {
      expect(focused.visible).toBe(true);
      expect(new URL(focused.href).origin).toBe(CENTRAL);
      reached.add(new URL(focused.href).pathname);
    }
  }
  expect([...reached].sort(), "All 30 destinations are reachable through real keyboard Tab navigation").toEqual([...expectedHubPaths].sort());
  await expectNoOverflow(page);
  await capture("desktop-explore-menu");
  await page.keyboard.press("Escape");
  await panel.waitFor({ state: "detached" });
  expect(await toggle.getAttribute("aria-expanded")).toBe("false");
  expect(await toggle.evaluate(el => el === document.activeElement)).toBe(true);
  // The separately labelled Explore link still navigates; the toggle is not a replacement.
  await navigation.getByRole("link", { name: "Explore Our Hubs", exact: true }).click();
}

async function mobileMenu(page: Page, website: HubWebsiteContent, capture: (step: string) => Promise<void>) {
  const main = page.getByTestId("ability-main-menu");
  const header = page.getByTestId("hub-website-header");
  const mainToggle = main.getByRole("button", { name: "Open main menu", exact: true });
  const hubToggle = header.getByRole("button", { name: new RegExp(`^(?:Open|Close) ${website.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} navigation$`) });
  const hubMenu = header.getByTestId("hub-website-menu");
  await hubToggle.click();
  await hubMenu.waitFor({ state: "visible" });
  await expectOwnNavigation(page, hubMenu.getByRole("navigation", { name: `${website.name} mobile navigation`, exact: true }), website);
  expect(await hubMenu.getByRole("link", { name: `${website.name} home`, exact: true }).getAttribute("href")).toBe(
    await header.getByRole("link", { name: `${website.name} home — Ability Village`, exact: true }).getAttribute("href")
  );
  expect(await hubMenu.getByRole("link", { name: "Urgent support", exact: true }).getAttribute("href")).toBe(website.crisisHref);
  await mainToggle.click();
  const dialog = page.getByRole("dialog", { name: "Main menu", exact: true });
  await dialog.waitFor({ state: "visible" });
  await expect.poll(() => hubMenu.isVisible()).toBe(false);
  expect(await hubMenu.getAttribute("hidden")).not.toBeNull();
  expect(await hubToggle.getAttribute("aria-expanded")).toBe("false");
  expect(await mainToggle.getAttribute("aria-expanded")).toBe("true");
  expect(await page.getByRole("dialog").count()).toBe(1);
  expect(await dialog.getAttribute("aria-modal")).toBe("true");
  await expectMainLinks(dialog.getByRole("navigation", { name: "Mobile primary navigation", exact: true }));
  // The full-screen modal covers the underlying hub opener; no leaked menu or
  // pointer interaction is permitted underneath it.
  expect(await hubToggle.evaluate(el => {
    const box = el.getBoundingClientRect();
    return !!document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)?.closest('[role="dialog"][aria-label="Main menu"]');
  })).toBe(true);
  const close = dialog.getByRole("button", { name: "Close main menu", exact: true });
  await expect.poll(() => close.evaluate(el => el === document.activeElement)).toBe(true);
  await capture("mobile-main-drawer");
  const summary = dialog.locator("summary").filter({ hasText: "Browse hubs by life area" });
  await summary.focus();
  await page.keyboard.press("Enter");
  expect(await summary.evaluate(el => (el.parentElement as HTMLDetailsElement).open)).toBe(true);
  await expectThirtyDestinations(dialog, true);
  const controls = dialog.locator("a[href], button:not([disabled]), summary").filter({ visible: true });
  const first = controls.first();
  const last = controls.last();
  await first.focus();
  await page.keyboard.press("Shift+Tab");
  expect(await last.evaluate(el => el === document.activeElement)).toBe(true);
  await page.keyboard.press("Tab");
  expect(await first.evaluate(el => el === document.activeElement)).toBe(true);
  await page.keyboard.press("Tab");
  expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
  await expectNoOverflow(page);
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "detached" });
  expect(await mainToggle.evaluate(el => el === document.activeElement)).toBe(true);
  expect(await mainToggle.getAttribute("aria-expanded")).toBe("false");
  expect(await hubMenu.isVisible()).toBe(false);

  // Independently verify close-button focus restoration, then reopen the own
  // menu only after the modal is gone. Never activate an obscured hub opener.
  await mainToggle.click();
  await dialog.waitFor({ state: "visible" });
  await close.click();
  await dialog.waitFor({ state: "detached" });
  expect(await mainToggle.evaluate(el => el === document.activeElement)).toBe(true);
  await hubToggle.click();
  await hubMenu.waitFor({ state: "visible" });
  expect(await dialog.count()).toBe(0);
  expect(await mainToggle.getAttribute("aria-expanded")).toBe("false");
  expect(await hubToggle.getAttribute("aria-expanded")).toBe("true");
  await capture("mobile-own-menu-main-closed");
  await page.keyboard.press("Escape");
  await hubMenu.waitFor({ state: "hidden" });
  expect(await hubToggle.evaluate(el => el === document.activeElement)).toBe(true);

  // Last, isolate the reverse event contract. The overlay intentionally blocks
  // clicking the other opener, so dispatch only the existing mutual-close event;
  // this is not presented as an end-user click journey or as opening a hub menu.
  await mainToggle.click();
  await dialog.waitFor({ state: "visible" });
  await page.evaluate(() => window.dispatchEvent(new Event("ability-hub-menu-open")));
  await dialog.waitFor({ state: "detached" });
  expect(await mainToggle.getAttribute("aria-expanded")).toBe("false");
  expect(await hubMenu.isVisible()).toBe(false);

  await mainToggle.click();
  await dialog.waitFor({ state: "visible" });
  await dialog.getByRole("navigation", { name: "Mobile primary navigation", exact: true })
    .getByRole("link", { name: "Explore Our Hubs", exact: true }).click();
}

async function expectStandalone(page: Page, heading: string) {
  await page.getByRole("heading", { level: 1, name: heading, exact: true }).waitFor({ state: "visible" });
  const standalone = page.getByTestId("ability-main-header");
  await standalone.waitFor({ state: "visible" });
  expect(await standalone.count()).toBe(1);
  expect(await page.getByTestId("hub-navigation-stack").count()).toBe(0);
  expect(await page.getByTestId("ability-main-menu").count()).toBe(0);
  expect(await page.getByTestId("hub-website-header").count()).toBe(0);
  expect(await page.getByRole("dialog", { name: "Main menu", exact: true }).count()).toBe(0);
  await expect.poll(() => page.locator("html").getAttribute("data-hub-menus")).toBeNull();
  expect(await page.locator("main").evaluate(el => parseFloat(getComputedStyle(el).paddingTop)), "Standalone pages must not inherit stale 144px stacked padding").toBe(88);
  await expectLogo(standalone);
  await expectNoOverflow(page);
}

async function expectFragmentClearance(heading: Locator) {
  await expect.poll(() => heading.evaluate(el => {
    const bottom = Math.max(144, ...Array.from(document.querySelectorAll("header, nav"))
      .filter(region => {
        const position = getComputedStyle(region).position;
        const box = region.getBoundingClientRect();
        return ["fixed", "sticky"].includes(position) && box.top >= 0 && box.bottom > 0 && box.bottom <= innerHeight;
      })
      .map(region => region.getBoundingClientRect().bottom));
    return el.getBoundingClientRect().top >= bottom;
  }), { timeout: 25_000 }).toBe(true);
}

async function followOwnStartAndHome(page: Page, journey: Journey, website: HubWebsiteContent) {
  const origin = new URL(page.url()).origin;
  const header = page.getByTestId("hub-website-header");
  const mobile = journey.width < 1024;
  if (mobile) await header.getByRole("button", { name: `Open ${website.name} navigation`, exact: true }).click();
  const navigation = header.getByRole("navigation", { name: `${website.name} ${mobile ? "mobile" : "primary"} navigation`, exact: true });
  await expectOwnNavigation(page, navigation, website);
  const item = website.navigation[0];
  expect(item.label).toBe("Start here");
  const target = new URL(item.href, page.url());
  await navigation.getByRole("link", { name: item.label, exact: true }).click();
  await page.waitForURL(url => url.href === target.href);
  expect(new URL(page.url()).origin).toBe(origin);
  expect(new URL(page.url()).pathname).not.toBe("/404");
  await page.locator("main h1").first().waitFor({ state: "visible" });
  expect(await page.getByRole("heading", { name: /^(?:404|page not found|content not found)$/i }).count()).toBe(0);
  expect(await page.title()).not.toMatch(/page not found/i);
  if (target.hash) {
    const anchor = page.locator(`[id=${JSON.stringify(decodeURIComponent(target.hash.slice(1)))}]`);
    await anchor.waitFor({ state: "visible" });
    expect(await anchor.count()).toBe(1);
    await expect.poll(() => anchor.evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(144);
  }
  if (mobile) expect(await header.getByTestId("hub-website-menu").isVisible()).toBe(false);
  const homeHref = journey.alias ? "/" : website.rootPath;
  const homeURL = new URL(homeHref, origin);
  await header.getByRole("link", { name: `${website.name} home — Ability Village`, exact: true }).click();
  await page.waitForURL(url => url.href === homeURL.href);
  expect(new URL(page.url()).origin).toBe(origin);
  await expectStack(page, website);
}

async function centralHome(page: Page, journey: Journey, capture: (step: string) => Promise<void>) {
  const main = page.getByTestId("ability-main-menu");
  let navigation: Locator;
  if (journey.width < 1024) {
    await main.getByRole("button", { name: "Open main menu", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Main menu", exact: true });
    await dialog.waitFor({ state: "visible" });
    navigation = dialog.getByRole("navigation", { name: "Mobile primary navigation", exact: true });
  } else navigation = main.getByRole("navigation", { name: "Primary navigation", exact: true });
  const home = navigation.getByRole("link", { name: "Home", exact: true });
  expect(await home.getAttribute("href")).toBe(`${CENTRAL}/`);
  await home.focus();
  await page.keyboard.press("Enter");
  await page.waitForURL(`${CENTRAL}/`, { waitUntil: "domcontentloaded" });
  await expectStandalone(page, HOME_H1);
  await capture("central-home-no-stale-stack");
}

describe("Ability Village main navigation above each hub's own menu", () => {
  for (const journey of journeys) {
    it(`${journey.label}: ordered rows, preserved routes${journey.layoutOnly ? " and narrow-screen clearance" : ", keyboard menus and real central/own-host journeys"}`, async () => {
      const website = hubWebsiteContent[journey.key];
      await withJourney(journey, async (page, capture) => {
        const initialURL = rootURL(journey);
        const response = await page.goto(initialURL, { waitUntil: "domcontentloaded" });
        expect(response?.ok(), "Direct hub landing succeeds").toBe(true);
        expect(page.url()).toBe(initialURL);
        await expectStack(page, website);
        await expectHubLinks(page, journey, website);
        await capture("initial-stacked-rows");
        if (journey.layoutOnly) return;
        // Verify native own-host guide and brand-home navigation BEFORE leaving
        // an alias. The later central directory intentionally stays central.
        await followOwnStartAndHome(page, journey, website);
        if (journey.width >= 1024) await desktopMenu(page, capture);
        else await mobileMenu(page, website, capture);
        await page.waitForURL(`${CENTRAL}/hubs`, { waitUntil: "domcontentloaded" });
        await expectStandalone(page, HUBS_H1);
        const maps = page.locator('main [data-testid^="hub-route-map-"]');
        expect(await maps.locator("a").count()).toBe(30);
        expect(await maps.locator("a").first().getAttribute("href")).toBe("/self-advocates");
        await capture("actual-central-hubs-no-stale-stack");
        const hubRecord = HUB_ARCHITECTURE.find(hub => hub.rootPath === website.rootPath)!;
        const destination = maps.getByRole("link", { name: `Explore ${hubRecord.title}`, exact: true });
        expect(await destination.count()).toBe(1);
        expect(await destination.getAttribute("href")).toBe(website.rootPath);
        await destination.click();
        await page.waitForURL(`${CENTRAL}${website.rootPath}`);
        await expectStack(page, website);
        // This visit is now on central, not the alias we deliberately left.
        await followOwnStartAndHome(page, { ...journey, alias: undefined }, website);
        await capture("central-hub-restacked");
        await centralHome(page, journey, capture);
      });
    }, 240_000);
  }

  it("direct Communication #interview-library focuses real unchanged content below both menus", async () => {
    const journey: Journey = { label: "central-communication-direct-library", key: "communication-accessibility", width: 390, height: 844 };
    await withJourney(journey, async (page, capture) => {
      const url = `${rootURL(journey)}#interview-library`;
      expect((await page.goto(url, { waitUntil: "domcontentloaded" }))?.ok()).toBe(true);
      expect(page.url()).toBe(url);
      await expectStack(page, hubWebsiteContent[journey.key], false);
      const library = page.getByTestId("communication-interview-library");
      const heading = library.getByRole("heading", { level: 2, name: COMMUNICATION_INTERVIEW_LIBRARY_TITLE, exact: true });
      await heading.waitFor({ state: "visible" });
      expect(await library.count()).toBe(1);
      expect(await heading.getAttribute("id")).toBe("interview-library");
      expect(await heading.getAttribute("tabindex")).toBe("-1");
      expect(await library.locator("iframe,video,audio,form,input,textarea").count()).toBe(0);
      await expect.poll(() => heading.evaluate(el => el === document.activeElement)).toBe(true);
      await expectFragmentClearance(heading);
      expect(await heading.evaluate(el => parseFloat(getComputedStyle(el).scrollMarginTop))).toBeGreaterThanOrEqual(160);
      expect(await page.getByRole("dialog", { name: "Main menu", exact: true }).count()).toBe(0);
      expect(await page.getByTestId("hub-website-menu").isVisible()).toBe(false);
      await expectNoOverflow(page);
      // Do not scrollIntoView or manually focus: this captures the actual direct
      // fragment landing and cannot repair a broken anchor/layout implementation.
      await capture("direct-fragment-clearance-and-focus");
      await page.reload({ waitUntil: "domcontentloaded" });
      await heading.waitFor({ state: "visible" });
      await expect.poll(() => heading.evaluate(el => el === document.activeElement)).toBe(true);
      await expectFragmentClearance(heading);
      expect(page.url()).toBe(url);
      await expectNoOverflow(page);
      await capture("direct-fragment-reload");
    });
  }, 150_000);
});
