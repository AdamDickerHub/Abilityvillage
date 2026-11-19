import { mkdir, writeFile } from "node:fs/promises";
import {
  chromium,
  type Browser,
  type BrowserContext,
  type Locator,
  type Page,
} from "playwright-core";
import { ADDITIONAL_HUB_BY_ID } from "../shared/additionalHubContent";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { ABILITY_VILLAGE_LOGO } from "../shared/abilityVillageBrand";
import { getCanonicalUrl } from "../shared/canonicalUrl";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { getHubBadge } from "../shared/hubBadges";
import { HUB_OLLIES, getHubOllie } from "../shared/hubOllies";
import { getHubWebsite, getHubWebsiteCrisisHref } from "../shared/hubWebsite";
import {
  hubWebsiteContent,
  type HubWebsiteContentKey,
} from "../shared/hubWebsiteContent";

// Authoring this file does not launch a browser. Only the parent executes it.
// Preview: TEST_BASE_URL=http://localhost:3000 pnpm exec vitest run server/hubOlliesBrowser.test.ts
// Live: LIVE_OLLIE=1 TEST_BASE_URL=https://abilityvillage.com pnpm exec vitest run server/hubOlliesBrowser.test.ts
// All 28 mappings/30 footer lists are covered in hubOllies.test.ts, not 28 browser visits.
const BASE = (process.env.TEST_BASE_URL || "http://localhost:3000").replace(
  /\/$/,
  ""
);
const LIVE = process.env.LIVE_OLLIE === "1";
const PREFIX = LIVE ? "production" : "preview";
const OUTPUT =
  process.env.HUB_OLLIES_REPORT_DIR ||
  "/home/ubuntu/reports/hub-ollies-2026-11-19/browser";
const IMAGE_TIMEOUT = 90_000;
const VETERANS_HOST = "veterans.abilityvillage.com";
const CASES = [
  {
    id: "parents-desktop-1280",
    key: "parents",
    width: 1280,
    url: BASE + "/parents",
    alias: false,
  },
  {
    id: "communication-phone-390",
    key: "communication-accessibility",
    width: 390,
    url: BASE + "/communication-accessibility",
    alias: false,
  },
  {
    id: "mental-health-phone-390",
    key: "mental-health-trauma",
    width: 390,
    url: BASE + "/mental-health-trauma",
    alias: false,
  },
  {
    id: "veterans-exact-alias-phone-390",
    key: "veterans",
    width: 390,
    url: `https://${VETERANS_HOST}/`,
    alias: true,
  },
] as const satisfies readonly {
  id: string;
  key: HubWebsiteContentKey;
  width: number;
  url: string;
  alias: boolean;
}[];
type Case = (typeof CASES)[number];
let browser: Browser;

beforeAll(async () => {
  const base = new URL(BASE);
  expect(["http:", "https:"]).toContain(base.protocol);
  expect(base.pathname).toBe("/");
  expect(base.search + base.hash).toBe("");
  if (LIVE) expect(base.origin).toBe("https://abilityvillage.com");
  else
    expect(
      /(?:^|\.)abilityvillage\.com$/.test(base.hostname),
      "Public hosts require LIVE_OLLIE=1; preview must use the actual preview server"
    ).toBe(false);
  expect(Object.keys(HUB_OLLIES)).toHaveLength(28);
  expect(getHubWebsite(VETERANS_HOST)?.key).toBe("veterans");
  expect(CASES).toHaveLength(4);
  await mkdir(OUTPUT, { recursive: true });
  browser = await chromium.launch({
    executablePath:
      process.env.CHROMIUM_PATH ||
      process.env.CHROMIUM_EXECUTABLE_PATH ||
      "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);
afterAll(async () => {
  await browser?.close();
}, 30_000);

function trackingRequest(url: URL) {
  return (
    /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net|facebook\.net|facebook\.com|hotjar\.com|clarity\.ms|segment\.(?:com|io)|mixpanel\.com|amplitude\.com|plausible\.io)$/.test(
      url.hostname
    ) ||
    /(?:^|\/)(?:umami|collect|analytics|telemetry|pixel)(?:\/|$)/i.test(
      url.pathname
    ) ||
    /(?:pageInterest\.record|overview\.track|onePagerInsights\.(?:record|track)|clientTelemetry\.|hubTaskInsights\.(?:record|track))/i.test(
      decodeURIComponent(url.pathname)
    )
  );
}
async function contextFor(width: number) {
  const blocked: string[] = [],
    proxied: string[] = [],
    proxyFailures: string[] = [],
    allowedWrites: string[] = [];
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 900 },
    hasTouch: width === 390,
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });
  // Keep fresh-context public journeys physically read-only. Existing unrelated
  // theme/geo/recently-viewed attempts are recorded rather than persisted. A new
  // Ollie-origin write is a failure; unrelated legacy attempts remain evidence.
  await context.addInitScript(() => {
    const writes: { operation: string; key: string; stack: string }[] = [];
    Object.defineProperty(window, "__hubOllieStorageWrites", { value: writes });
    for (const operation of ["setItem", "removeItem", "clear"] as const) {
      Object.defineProperty(Storage.prototype, operation, {
        configurable: true,
        value: function (key?: string) {
          writes.push({
            operation,
            key: String(key ?? ""),
            stack: new Error().stack ?? "",
          });
          // Deliberately do not invoke the native storage mutation.
        },
      });
    }
  });
  let closing = false;
  await context.route("**/*", async route => {
    const request = route.request(),
      url = new URL(request.url());
    if (
      !["GET", "HEAD"].includes(request.method()) ||
      trackingRequest(url) ||
      url.pathname.startsWith("/__manus__/")
    ) {
      blocked.push(`${request.method()} ${url.origin}${url.pathname}`);
      return route.abort();
    }
    // Live never proxies or bypasses TLS. Preview only forwards these two exact
    // approved hosts; URL/hostname remain real in the browser, not a guessed alias.
    if (!LIVE && [VETERANS_HOST, "abilityvillage.com"].includes(url.hostname)) {
      proxied.push(`${url.origin}${url.pathname}`);
      try {
        const response = await route.fetch({
          url: new URL(url.pathname + url.search, BASE).href,
          headers: {
            ...request.headers(),
            host: url.hostname,
            "x-forwarded-host": url.hostname,
            "x-original-host": url.hostname,
          },
          timeout: IMAGE_TIMEOUT,
          maxRedirects: request.isNavigationRequest() ? 0 : 20,
        });
        return await route.fulfill({ response });
      } catch (error) {
        if (!closing) proxyFailures.push(`${url.pathname}: ${String(error)}`);
        return route.abort().catch(() => undefined);
      }
    }
    if (!["GET", "HEAD"].includes(request.method()))
      allowedWrites.push(request.method());
    return route.continue();
  });
  const close = async () => {
    closing = true;
    await context.unrouteAll({ behavior: "ignoreErrors" });
    await context.close();
  };
  return { context, blocked, proxied, proxyFailures, allowedWrites, close };
}
async function navigate(page: Page, item: Case) {
  const response = await page.goto(item.url, {
    waitUntil: "domcontentloaded",
    timeout: IMAGE_TIMEOUT,
  });
  expect(response?.ok(), `Public document loads: ${item.url}`).toBe(true);
  await page
    .locator("main h1")
    .first()
    .waitFor({ state: "visible", timeout: IMAGE_TIMEOUT });
  expect(new URL(page.url()).origin + new URL(page.url()).pathname).toBe(
    new URL(item.url).origin + new URL(item.url).pathname
  );
  await expect
    .poll(
      () => page.locator('head link[rel="canonical"]').getAttribute("href"),
      { timeout: IMAGE_TIMEOUT }
    )
    .toBe(getCanonicalUrl(undefined, item.url));
  expect(await page.locator("main h1").count()).toBe(1);
  const website = hubWebsiteContent[item.key];
  expect((await page.locator("main h1").innerText()).trim()).toBe(
    website.landingTitle || website.name
  );
  const header = page.getByTestId("hub-website-header");
  expect(await header.count()).toBe(1);
  expect(await header.getAttribute("data-hub-website")).toBe(item.key);
  expect(
    await header
      .getByRole("link", {
        name: `${website.name} home — Ability Village`,
        exact: true,
      })
      .getAttribute("href")
  ).toBe(item.alias ? "/" : website.rootPath);
  if (item.alias) {
    expect(new URL(page.url()).hostname).toBe(VETERANS_HOST);
    expect(new URL(page.url()).pathname).toBe("/");
  }
}
async function noOverflow(page: Page) {
  const sizes = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    root: document.getElementById("root")?.scrollWidth ?? 0,
    viewport: document.documentElement.clientWidth,
  }));
  for (const key of ["document", "body", "root"] as const)
    expect(sizes[key], `${key} has no horizontal overflow`).toBeLessThanOrEqual(
      sizes.viewport + 1
    );
}
async function touchControl(control: Locator) {
  expect(await control.isVisible()).toBe(true);
  const geometry = await control.evaluate(el => {
    const rect = el.getBoundingClientRect();
    return {
      width: rect.width,
      height: rect.height,
      font: parseFloat(getComputedStyle(el).fontSize),
    };
  });
  expect(geometry.width).toBeGreaterThanOrEqual(44);
  expect(geometry.height).toBeGreaterThanOrEqual(44);
  expect(geometry.font).toBeGreaterThanOrEqual(16);
  return geometry;
}
async function decodedArtwork(
  image: Locator,
  options: {
    src: string;
    alt: string;
    minWidth: number;
    maxWidth: number;
    full?: boolean;
  }
) {
  await image.waitFor({ state: "visible", timeout: IMAGE_TIMEOUT });
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(
      () =>
        image.evaluate(
          (el: HTMLImageElement) =>
            el.complete && el.naturalWidth > 0 && el.naturalHeight > 0
        ),
      { timeout: IMAGE_TIMEOUT }
    )
    .toBe(true);
  await image.evaluate(async (el: HTMLImageElement) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        el.decode(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(
            () =>
              reject(new Error("Full Ollie canvas decode exceeded 90 seconds")),
            90_000
          );
        }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  });
  expect(
    await image.getAttribute("src"),
    "Actual DOM URL, not only a registry assertion"
  ).toBe(options.src);
  expect(await image.getAttribute("alt")).toBe(options.alt);
  expect(await image.getAttribute("decoding")).toBe("async");
  const geometry = await image.evaluate((el: HTMLImageElement) => {
    const rect = el.getBoundingClientRect(),
      css = getComputedStyle(el);
    const clipping: string[] = [],
      floating: string[] = [],
      effects: string[] = [];
    for (
      let node: HTMLElement | null = el;
      node && node !== document.body;
      node = node.parentElement
    ) {
      const style = getComputedStyle(node),
        box = node.getBoundingClientRect();
      if (
        ["hidden", "clip", "scroll", "auto"].includes(style.overflowX) &&
        (rect.left < box.left - 1 || rect.right > box.right + 1)
      )
        clipping.push(`${node.tagName}:x`);
      if (
        ["hidden", "clip", "scroll", "auto"].includes(style.overflowY) &&
        (rect.top < box.top - 1 || rect.bottom > box.bottom + 1)
      )
        clipping.push(`${node.tagName}:y`);
      if (style.clipPath !== "none") clipping.push(`${node.tagName}:clip-path`);
      if (/^(?:fixed|sticky)$/.test(style.position))
        floating.push(`${node.tagName}:${style.position}`);
      if (
        style.animationName !== "none" ||
        Number(style.opacity) !== 1 ||
        style.filter !== "none"
      )
        effects.push(`${node.tagName}:visual-effect`);
    }
    return {
      width: rect.width,
      height: rect.height,
      left: rect.left,
      right: rect.right,
      naturalWidth: el.naturalWidth,
      naturalHeight: el.naturalHeight,
      fit: css.objectFit,
      transform: css.transform,
      currentSrc: el.currentSrc,
      clipping,
      floating,
      effects,
    };
  });
  expect(geometry.width).toBeGreaterThanOrEqual(options.minWidth);
  expect(geometry.width).toBeLessThanOrEqual(options.maxWidth + 1);
  expect(
    geometry.width / geometry.height,
    "Rendered full canvas has no cropped tail/body"
  ).toBeCloseTo(800 / 960, 2);
  expect(geometry.naturalWidth / geometry.naturalHeight).toBeCloseTo(
    800 / 960,
    2
  );
  expect(geometry.fit).toBe("contain");
  expect(
    geometry.clipping,
    "Whole canvas is inside every clipping ancestor"
  ).toEqual([]);
  expect(geometry.floating).toEqual([]);
  expect(geometry.effects).toEqual([]);
  expect(geometry.transform).toBe("none");
  expect(geometry.left).toBeGreaterThanOrEqual(-1);
  expect(geometry.right).toBeLessThanOrEqual(
    image.page().viewportSize()!.width + 1
  );
  expect(new URL(geometry.currentSrc).pathname).toBe(
    new URL(options.src, "https://abilityvillage.com").pathname
  );
  if (options.full) {
    expect(await image.getAttribute("width")).toBe("800");
    expect(await image.getAttribute("height")).toBe("960");
    expect(geometry.naturalWidth).toBe(800);
    expect(geometry.naturalHeight).toBe(960);
  }
  return geometry;
}
async function realHero(page: Page, item: Case) {
  const website = hubWebsiteContent[item.key],
    asset = getHubOllie(item.key)!;
  expect(asset).toBeDefined();
  const hero = page.getByTestId("hub-image-header"),
    image = hero.getByTestId("hub-ollie-image");
  expect(await hero.count()).toBe(1);
  expect(await image.count()).toBe(1);
  expect(await page.getByTestId("hub-ollie-image").count()).toBe(1);
  expect(await hero.getByTestId("hub-header-image").count()).toBe(0);
  expect(await image.getAttribute("loading")).toBe("eager");
  expect(asset.alt).toMatch(/Ollie(?: the)? Otter/i);
  expect(asset.alt).toMatch(/mascot/i);
  expect(
    await image.evaluate(el => Boolean(el.closest('[aria-hidden="true"]')))
  ).toBe(false);
  const desktop = item.width >= 1024;
  const geometry = await decodedArtwork(image, {
    src: asset.src,
    alt: asset.alt,
    minWidth: desktop ? 340 : 230,
    maxWidth: desktop ? 360 : 240,
    full: true,
  });
  const figure = image.locator("xpath=ancestor::figure[1]"),
    caption = figure.locator("figcaption");
  expect(await figure.count()).toBe(1);
  expect(await caption.count()).toBe(1);
  expect(await caption.isVisible()).toBe(true);
  const roleCopy = await caption.innerText();
  expect(roleCopy).toMatch(/Ollie(?: the Otter)?/i);
  expect(roleCopy).toMatch(/Ability Village(?:[’']s)? mascot/i);
  expect(roleCopy).not.toMatch(
    /medical professional|guaranteed cure|clinically proven|certified doctor/i
  );
  const badge = getHubBadge(item.key)!;
  expect(
    await caption.getByTestId(`hub-badge-${item.key}`).getAttribute("src")
  ).toBe(badge.src);
  expect(
    await caption.getByTestId(`hub-badge-${item.key}`).getAttribute("alt")
  ).toBe(badge.alt);
  await page.waitForFunction(
    hook => {
      const image = document.querySelector<HTMLImageElement>(
        `[data-testid="${hook}"]`
      );
      return (
        !!image?.complete && image.naturalWidth > 0 && image.naturalHeight > 0
      );
    },
    `hub-badge-${item.key}`,
    { timeout: IMAGE_TIMEOUT }
  );
  await caption.getByTestId(`hub-badge-${item.key}`).evaluate(async element => {
    await (element as HTMLImageElement).decode();
  });
  const customHub = ADDITIONAL_HUB_BY_ID.get(item.key);
  if (customHub) {
    for (const action of [
      {
        label: "Find your starting point",
        href: `${customHub.rootPath}#start-here`,
      },
      { label: "Make a small plan", href: `${customHub.rootPath}#checklist` },
    ]) {
      const link = hero.getByRole("link", { name: action.label, exact: true });
      expect(await link.getAttribute("href")).toBe(action.href);
      await touchControl(link);
    }
    expect(
      await hero.getByText(customHub.intro, { exact: true }).isVisible()
    ).toBe(true);
    const urgent = page
      .getByTestId("additional-hub-urgent-support")
      .getByRole("link", { name: "Urgent help: open Crisis Support" });
    expect(await urgent.getAttribute("href")).toBe("/crisis-support");
    await touchControl(urgent);
    expect(
      await hero
        .getByText(
          "No account needed. Read at your own pace; all planning tasks are optional.",
          { exact: true }
        )
        .isVisible()
    ).toBe(true);
  } else {
    for (const action of website.actions) {
      const link = hero.getByRole("link", { name: action.label, exact: true });
      expect(await link.getAttribute("href")).toBe(action.href);
      await touchControl(link);
    }
    const urgent = hero.getByRole("link", {
      name: "Need urgent support? Go straight to help",
      exact: true,
    });
    expect(await urgent.getAttribute("href")).toBe(
      getHubWebsiteCrisisHref(item.key)
    );
    await touchControl(urgent);
    expect(
      await hero
        .getByText("Explore freely. No account is needed to read the guides.", {
          exact: true,
        })
        .isVisible()
    ).toBe(true);
  }
  const intersections = await image.evaluate(el => {
    const root = el.closest('[data-testid="hub-image-header"]')!,
      picture = el.getBoundingClientRect(),
      overlaps: string[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (
        !node.textContent?.trim() ||
        ["SCRIPT", "STYLE"].includes(node.parentElement!.tagName)
      )
        continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const rect of Array.from(range.getClientRects()))
        if (
          rect.width > 0 &&
          rect.height > 0 &&
          Math.min(rect.right, picture.right) -
            Math.max(rect.left, picture.left) >
            1 &&
          Math.min(rect.bottom, picture.bottom) -
            Math.max(rect.top, picture.top) >
            1
        )
          overlaps.push(node.textContent.trim());
      range.detach();
    }
    return overlaps;
  });
  expect(
    intersections,
    "Mascot never overlaps live H1/caption/actions"
  ).toEqual([]);
  await noOverflow(page);
  await hero.screenshot({
    path: `${OUTPUT}/${PREFIX}-${item.id}-full-hero.png`,
    timeout: IMAGE_TIMEOUT,
    animations: "disabled",
  });
  return {
    geometry,
    roleCopy,
    src: asset.src,
    sourceId: asset.sourceId,
    sourceFilename: asset.sourceFilename,
  };
}
async function ownFooter(page: Page, item: Case) {
  const website = hubWebsiteContent[item.key],
    asset = getHubOllie(item.key)!;
  const footer = page.getByTestId("hub-website-footer"),
    link = footer.getByTestId("ollie-footer-link"),
    image = footer.getByTestId("ollie-footer-image");
  expect(await footer.count()).toBe(1);
  expect(await footer.getAttribute("data-hub-website")).toBe(item.key);
  expect(await link.count()).toBe(1);
  expect(await image.count()).toBe(1);
  await link.scrollIntoViewIfNeeded();
  expect(await link.isVisible()).toBe(true);
  expect(await link.getAttribute("href")).toBe(
    "https://abilityvillage.com/about#meet-ollie"
  );
  const accessibleName = await link.getAttribute("aria-label");
  expect(accessibleName).toMatch(/Ollie(?: the Otter)?/i);
  expect(accessibleName).toMatch(/Ability Village(?:[’']s)? mascot/i);
  expect(
    await footer
      .getByRole("link", { name: accessibleName!, exact: true })
      .count()
  ).toBe(1);
  expect(await link.innerText()).toMatch(/Ollie/);
  const alt = await image.getAttribute("alt");
  if (alt === "") expect(await image.getAttribute("aria-hidden")).toBe("true");
  else expect(alt).toBe(asset.alt);
  expect(await image.getAttribute("loading")).toBe("lazy");
  const geometry = await decodedArtwork(image, {
    src: asset.compactSrc || asset.src,
    alt: alt ?? "",
    minWidth: 109,
    maxWidth: 110,
  });
  const touch = await touchControl(link);
  expect(
    touch.width,
    "Compact footer touch/link wrapper stays 128px"
  ).toBeCloseTo(128, 0);
  expect(
    await footer
      .getByRole("heading", { name: website.name, exact: true })
      .isVisible()
  ).toBe(true);
  const ownHome = footer.getByRole("link", {
    name: `${website.name} website home`,
    exact: true,
  });
  expect(await ownHome.getAttribute("href")).toBe(
    item.alias ? "/" : website.rootPath
  );
  const logo = ownHome.getByTestId("ability-village-logo").locator("img");
  expect(await logo.getAttribute("src")).toBe(ABILITY_VILLAGE_LOGO.src);
  expect(await logo.getAttribute("alt")).toBe(ABILITY_VILLAGE_LOGO.alt);
  const row = await link.evaluate(el => {
    const image = el.querySelector("img")!,
      logo = el.parentElement!.querySelector(
        '[data-testid="ability-village-logo"] img'
      );
    if (!logo)
      throw new Error(
        "Hub-specific footer Ollie must stay alongside the original logo"
      );
    const a = image.getBoundingClientRect(),
      b = logo.getBoundingClientRect();
    return {
      display: getComputedStyle(el.parentElement!).display,
      logoWidth: b.width,
      sameRow: Math.abs(a.top - b.top) <= 2,
      separated: b.right <= a.left + 1 || a.right <= b.left + 1,
    };
  });
  expect(row.display).toBe("flex");
  expect(row.logoWidth).toBeGreaterThan(0);
  expect(row.sameRow).toBe(true);
  expect(row.separated).toBe(true);
  const nav = footer.getByTestId("footer-hub-navigation");
  expect(await nav.getAttribute("aria-label")).toBe("All Ability Village hubs");
  expect(await nav.locator("a:visible").count()).toBe(30);
  for (const hub of FOOTER_HUBS) {
    const hubLink = nav.getByRole("link", { name: hub.name, exact: true });
    expect(await hubLink.count()).toBe(1);
    expect(await hubLink.getAttribute("href")).toBe(
      hub.key === item.key ? (item.alias ? "/" : website.rootPath) : hub.href
    );
    await touchControl(hubLink);
  }
  expect(
    await footer
      .getByRole("link", { name: "Urgent support", exact: true })
      .getAttribute("href")
  ).toBe(getHubWebsiteCrisisHref(item.key));
  for (const policy of ["Privacy", "Terms", "Accessibility"])
    expect(
      await footer
        .getByRole("link", { name: policy, exact: true })
        .getAttribute("href")
    ).toBe("https://abilityvillage.com/about#legal");
  expect(await footer.innerText()).toContain(
    "not individualized medical, legal, or financial advice"
  );
  expect(await footer.innerText()).toContain(
    "not endorsements or availability guarantees"
  );
  // Real keyboard Tab reaches Ollie without click-triggering navigation/writes.
  await link.evaluate(el => {
    const tabbable = Array.from(
      document.querySelectorAll<HTMLElement>(
        "a[href], button, summary, input, select, textarea, [tabindex]"
      )
    ).filter(
      node =>
        node.tabIndex >= 0 &&
        !node.hasAttribute("disabled") &&
        node.getClientRects().length > 0 &&
        getComputedStyle(node).visibility !== "hidden"
    );
    const index = tabbable.indexOf(el as HTMLElement);
    if (index < 1) throw new Error("No preceding footer tab stop");
    tabbable[index - 1].focus();
  });
  await page.keyboard.press("Tab");
  expect(await link.evaluate(el => el === document.activeElement)).toBe(true);
  await noOverflow(page);
  await footer.screenshot({
    path: `${OUTPUT}/${PREFIX}-${item.id}-full-footer.png`,
    timeout: IMAGE_TIMEOUT,
    animations: "disabled",
  });
  return { geometry, touch, row, accessibleName };
}

describe("Hub-specific Ollies: four representative desktop/phone public-root cases", () => {
  for (const item of CASES) {
    it(`${item.id}: decoded own hero/footer, accessible role, original root/navigation and no mascot side effects`, async () => {
      console.log(`Checking hub Ollies: ${PREFIX} ${item.id}`);
      const harness = await contextFor(item.width),
        page = await harness.context.newPage();
      page.setDefaultTimeout(30_000);
      const pageErrors: string[] = [],
        popupUrls: string[] = [],
        dialogs: string[] = [];
      page.on("pageerror", error => pageErrors.push(error.message));
      page.on("popup", popup => {
        popupUrls.push(popup.url());
        void popup.close();
      });
      page.on("dialog", dialog => {
        dialogs.push(`${dialog.type()}: ${dialog.message()}`);
        void dialog.dismiss();
      });
      const evidence: Record<string, unknown> = {
        id: item.id,
        key: item.key,
        width: item.width,
        requestedUrl: item.url,
        live: LIVE,
      };
      try {
        await navigate(page, item);
        evidence.hero = await realHero(page, item);
        evidence.footer = await ownFooter(page, item);
        expect(
          await page
            .locator(
              "header [data-testid='hub-ollie-image'], header [data-testid^='ollie-'], [role='dialog'] [data-testid='hub-ollie-image'], [role='dialog'] [data-testid^='ollie-']"
            )
            .count()
        ).toBe(0);
        expect(
          await page
            .locator(
              "[data-testid='hub-ollie-image'] form, [data-testid='ollie-footer-link'] form, [data-testid='ollie-footer-link'] input, [data-testid='ollie-footer-link'] iframe"
            )
            .count()
        ).toBe(0);
        expect(
          await page
            .locator("[role='tooltip']:visible, [role='dialog']:visible")
            .count(),
          "No automatic popup/tooltip/dialog on a read-only root visit"
        ).toBe(0);
        expect(popupUrls).toEqual([]);
        expect(dialogs).toEqual([]);
        const storage = await page.evaluate(() => ({
          writes: (
            window as unknown as {
              __hubOllieStorageWrites: {
                operation: string;
                key: string;
                stack: string;
              }[];
            }
          ).__hubOllieStorageWrites,
          local: localStorage.length,
          session: sessionStorage.length,
        }));
        evidence.storageAttempts = storage.writes;
        expect(
          storage.writes.filter(write =>
            /ollie|mascot/i.test(write.key + " " + write.stack)
          ),
          "No Ollie storage mutation even attempted"
        ).toEqual([]);
        expect(
          storage.local + storage.session,
          "Read-only harness persisted no browser-storage writes"
        ).toBe(0);
        expect(harness.allowedWrites).toEqual([]);
        expect(harness.proxyFailures).toEqual([]);
        if (LIVE) expect(harness.proxied).toEqual([]);
        else if (item.alias)
          expect(
            harness.proxied.some(url =>
              url.startsWith(`https://${VETERANS_HOST}/`)
            )
          ).toBe(true);
        expect(pageErrors, "No uncaught application exceptions").toEqual([]);
        expect(new URL(page.url()).origin + new URL(page.url()).pathname).toBe(
          new URL(item.url).origin + new URL(item.url).pathname
        );
        await noOverflow(page);
        evidence.passed = true;
      } finally {
        evidence.finalUrl = page.url();
        evidence.blockedRequests = harness.blocked;
        evidence.proxiedRequests = harness.proxied;
        evidence.proxyFailures = harness.proxyFailures;
        evidence.pageErrors = pageErrors;
        evidence.popups = popupUrls;
        evidence.dialogs = dialogs;
        try {
          await writeFile(
            `${OUTPUT}/${PREFIX}-${item.id}-evidence.json`,
            JSON.stringify(evidence, null, 2) + "\n"
          );
        } finally {
          await harness.close();
        }
      }
    }, 240_000);
  }
});
