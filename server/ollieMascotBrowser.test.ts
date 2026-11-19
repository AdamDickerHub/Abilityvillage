import { getHubOllie } from "../shared/hubOllies";
import { mkdir, writeFile } from "node:fs/promises";
import {
  chromium,
  type Browser,
  type BrowserContext,
  type Locator,
  type Page,
} from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OLLIE_MASCOT } from "../shared/ollieMascot";
import { ABILITY_VILLAGE_LOGO } from "../shared/abilityVillageBrand";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { getHubWebsiteCrisisHref } from "../shared/hubWebsite";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";

// This file is authored without launching Chromium; the parent runs the suite.
// LIVE_OLLIE=1 requires actual public HTTPS hosts: no proxy and no TLS bypass.
const BASE = (process.env.TEST_BASE_URL || "http://localhost:3000").replace(
  /\/$/,
  ""
);
const LIVE = process.env.LIVE_OLLIE === "1";
const OUTPUT = "/home/ubuntu/reports/ollie-mascot-2026-11-19";
const VETERANS_HOST = "veterans.abilityvillage.com";
const PREFIX = LIVE ? "production" : "preview";
const NETWORK_TIMEOUT = 90_000;
let browser: Browser;

beforeAll(async () => {
  if (LIVE)
    expect(
      new URL(BASE).origin,
      "Live mode must use the actual central HTTPS origin"
    ).toBe("https://abilityvillage.com");
  else
    expect(
      new URL(BASE).hostname,
      "Set LIVE_OLLIE=1 for production; do not accidentally proxy the public site"
    ).not.toBe("abilityvillage.com");
  await mkdir(OUTPUT, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);
afterAll(async () => {
  await browser?.close();
}, 30_000);

function trackingRequest(url: URL) {
  return (
    /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net|facebook\.net|connect\.facebook\.com|hotjar\.com|clarity\.ms|segment\.(?:com|io)|mixpanel\.com|amplitude\.com|plausible\.io)$/.test(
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
  const blocked: string[] = [];
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
    serviceWorkers: "block",
    hasTouch: width === 390,
    // Deliberately retain normal HTTPS certificate validation in all modes.
  });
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
    // Only preview uses the existing forwarded-host convention. Both the
    // alias root and the central About destination remain visibly real hosts.
    if (!LIVE && [VETERANS_HOST, "abilityvillage.com"].includes(url.hostname)) {
      const response = await route.fetch({
        url: new URL(url.pathname + url.search, BASE).href,
        headers: {
          ...request.headers(),
          host: url.hostname,
          "x-forwarded-host": url.hostname,
          "x-original-host": url.hostname,
        },
        timeout: NETWORK_TIMEOUT,
      });
      return route.fulfill({ response });
    }
    return route.continue();
  });
  return { context, blocked };
}
async function navigate(page: Page, url: string) {
  const response = await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: NETWORK_TIMEOUT,
  });
  expect(response?.ok(), `Document loads: ${url}`).toBe(true);
  await page
    .locator("main h1")
    .first()
    .waitFor({ state: "visible", timeout: NETWORK_TIMEOUT });
}
async function noOverflow(page: Page) {
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth + 1
    ),
    "No horizontal page overflow"
  ).toBe(true);
}
async function noMascotInMenus(page: Page) {
  expect(
    await page
      .locator(
        "header [data-testid^='ollie-'], header img[src*='ollie-the-otter'], [role='dialog'] [data-testid^='ollie-']"
      )
      .count()
  ).toBe(0);
  expect(
    await page
      .locator(
        "[data-testid='ollie-introduction'] form, [data-testid='ollie-dental-tip'] form, [data-testid='ollie-footer-link'] form"
      )
      .count()
  ).toBe(0);
}
async function loadedArtwork(
  image: Locator,
  options: {
    alt: string;
    ratio: number;
    maxWidth: number;
    src: string;
    originalDimensions?: boolean;
  }
) {
  await image.waitFor({ state: "visible", timeout: NETWORK_TIMEOUT });
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(
      () =>
        image.evaluate(
          (el: HTMLImageElement) =>
            el.complete && el.naturalWidth > 0 && el.naturalHeight > 0
        ),
      { timeout: NETWORK_TIMEOUT }
    )
    .toBe(true);
  // complete alone can mean a broken image. Actual decode must also succeed;
  // Promise.race caps the browser-side decode at the same network budget.
  await image.evaluate(async (el: HTMLImageElement) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        el.decode(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(
            () => reject(new Error("Mascot decode exceeded 90 seconds")),
            90_000
          );
        }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  });
  expect(await image.getAttribute("alt")).toBe(options.alt);
  const geometry = await image.evaluate((el: HTMLImageElement) => {
    const rect = el.getBoundingClientRect(),
      style = getComputedStyle(el);
    const clipping: string[] = [],
      animation: string[] = [];
    for (
      let node: HTMLElement | null = el;
      node && node !== document.body;
      node = node.parentElement
    ) {
      const css = getComputedStyle(node),
        ancestor = node.getBoundingClientRect();
      if (
        ["hidden", "clip", "scroll", "auto"].includes(css.overflowX) &&
        (rect.left < ancestor.left - 1 || rect.right > ancestor.right + 1)
      )
        clipping.push(`${node.tagName}:x`);
      if (
        ["hidden", "clip", "scroll", "auto"].includes(css.overflowY) &&
        (rect.top < ancestor.top - 1 || rect.bottom > ancestor.bottom + 1)
      )
        clipping.push(`${node.tagName}:y`);
      if (css.clipPath !== "none") clipping.push(`${node.tagName}:clip-path`);
      if (css.animationName !== "none") animation.push(css.animationName);
    }
    return {
      width: rect.width,
      height: rect.height,
      x: rect.x,
      right: rect.right,
      naturalWidth: el.naturalWidth,
      naturalHeight: el.naturalHeight,
      fit: style.objectFit,
      position: style.position,
      transform: style.transform,
      src: el.currentSrc,
      clipping,
      animation,
    };
  });
  expect(geometry.width).toBeGreaterThan(0);
  expect(geometry.height).toBeGreaterThan(0);
  expect(geometry.width).toBeLessThanOrEqual(options.maxWidth + 1);
  expect(geometry.width / geometry.height).toBeCloseTo(options.ratio, 2);
  expect(geometry.naturalWidth / geometry.naturalHeight).toBeCloseTo(
    options.ratio,
    2
  );
  expect(geometry.fit).toBe("contain");
  expect(geometry.position).not.toMatch(/fixed|sticky/);
  expect(geometry.transform).toBe("none");
  expect(
    geometry.clipping,
    "Whole artwork and tail remain inside every clipping ancestor"
  ).toEqual([]);
  expect(geometry.animation).toEqual([]);
  expect(geometry.x).toBeGreaterThanOrEqual(-1);
  expect(geometry.right).toBeLessThanOrEqual(
    (await image.page().evaluate(() => innerWidth)) + 1
  );
  expect(new URL(geometry.src).pathname).toBe(
    new URL(options.src, "https://abilityvillage.com").pathname
  );
  if (options.originalDimensions) {
    expect(await image.getAttribute("width")).toBe("1199");
    expect(await image.getAttribute("height")).toBe("1312");
    expect(geometry.naturalWidth).toBe(1199);
    expect(geometry.naturalHeight).toBe(1312);
  }
  return geometry;
}
async function accessibleControl(control: Locator) {
  const result = await control.evaluate(el => {
    const rect = el.getBoundingClientRect(),
      css = getComputedStyle(el);
    const textSizes = [el, ...Array.from(el.querySelectorAll("span"))]
      .filter(node => node.textContent?.trim())
      .map(node => parseFloat(getComputedStyle(node).fontSize));
    return {
      width: rect.width,
      height: rect.height,
      font: parseFloat(css.fontSize),
      textSizes,
    };
  });
  expect(result.width).toBeGreaterThanOrEqual(44);
  expect(result.height).toBeGreaterThanOrEqual(44);
  expect(result.font).toBeGreaterThanOrEqual(16);
  for (const size of result.textSizes) expect(size).toBeGreaterThanOrEqual(16);
}
async function disclosure(
  page: Page,
  hook: string,
  label: string,
  width: number
) {
  const tip = page.getByTestId(hook),
    summary = tip.locator("summary");
  expect(await tip.getAttribute("open")).toBeNull();
  expect((await summary.innerText()).trim()).toBe(label);
  await accessibleControl(summary);
  await summary.focus();
  expect(await summary.evaluate(el => el === document.activeElement)).toBe(
    true
  );
  await page.keyboard.press("Enter");
  expect(await tip.getAttribute("open")).not.toBeNull();
  expect(
    await summary.evaluate(el => el === document.activeElement),
    "Opening never steals focus"
  ).toBe(true);
  for (const link of await tip.locator("a:visible").all())
    await accessibleControl(link);
  await noOverflow(page);
  await page.keyboard.press("Enter");
  expect(await tip.getAttribute("open")).toBeNull();
  expect(await summary.evaluate(el => el === document.activeElement)).toBe(
    true
  );
  if (width === 390) {
    await summary.tap();
    expect(await tip.getAttribute("open")).not.toBeNull();
    await summary.tap();
    expect(await tip.getAttribute("open")).toBeNull();
  }
}
async function introduction(
  page: Page,
  id: string,
  width: number,
  screenshot: string
) {
  const intro = page.getByTestId("ollie-introduction");
  expect(await intro.count()).toBe(1);
  expect(await intro.getAttribute("id")).toBe(id);
  expect(
    await intro
      .getByRole("heading", { name: "Meet Ollie the Otter", exact: true })
      .count()
  ).toBe(1);
  expect(
    await intro.getByText("Ability Village mascot", { exact: true }).isVisible()
  ).toBe(true);
  expect(await intro.innerText()).toMatch(
    /people of all ages|adults|self[- ]advocates|veterans|caregivers/i
  );
  await loadedArtwork(intro.getByTestId("ollie-mascot-image"), {
    alt: OLLIE_MASCOT.alt,
    ratio: 1199 / 1312,
    maxWidth: width === 390 ? 170 : 220,
    src: OLLIE_MASCOT.src,
    originalDimensions: true,
  });
  expect(
    await page
      .locator("[role='tooltip'], [role='dialog'][data-testid*='ollie']")
      .count()
  ).toBe(0);
  await disclosure(page, "ollie-tip", "A tip from Ollie", width);
  await noOverflow(page);
  await intro.screenshot({
    path: `${OUTPUT}/${PREFIX}-${screenshot}-${width}-introduction.png`,
  });
}
async function footer(
  page: Page,
  width: number,
  alias: boolean,
  screenshot: string
) {
  const root = page.locator("footer").last(),
    link = root.getByTestId("ollie-footer-link"),
    image = root.getByTestId("ollie-footer-image");
  expect(await link.count()).toBe(1);
  expect(await link.getAttribute("href")).toBe(
    alias ? "https://abilityvillage.com/about#meet-ollie" : "/about#meet-ollie"
  );
  expect(await link.getAttribute("aria-label")).toBe(
    `Meet ${OLLIE_MASCOT.name}, ${OLLIE_MASCOT.role}`
  );
  expect(await link.innerText()).toContain("Ollie");
  const alt = await image.getAttribute("alt");
  if (alt === "") expect(await image.getAttribute("aria-hidden")).toBe("true");
  else expect(alt).toBe(OLLIE_MASCOT.alt);
  const ownAsset = getHubOllie((await root.getAttribute("data-hub-website")) ?? "");
  await loadedArtwork(image, {
    alt: alt ?? "",
    ratio: ownAsset ? ownAsset.width / ownAsset.height : 1199 / 1312,
    maxWidth: 110,
    src: ownAsset?.compactSrc ?? OLLIE_MASCOT.compactSrc,
  });
  expect(await image.evaluate(el => el.getBoundingClientRect().width)).toBeGreaterThanOrEqual(109);
  expect(await link.evaluate(el => getComputedStyle(el).position)).not.toMatch(
    /fixed|sticky/
  );
  await accessibleControl(link);
  const nav = root.getByTestId("footer-hub-navigation");
  expect(await nav.getAttribute("aria-label")).toBe("All Ability Village hubs");
  expect(await nav.locator("a:visible").count()).toBe(30);
  for (const hub of FOOTER_HUBS) {
    const hubLink = nav.getByRole("link", { name: hub.name, exact: true });
    expect(await hubLink.count()).toBe(1);
    expect(await hubLink.getAttribute("href")).toBe(
      alias && hub.key === "veterans" ? "/" : hub.href
    );
  }
  expect(
    await root
      .getByRole("link", { name: "Urgent support", exact: true })
      .getAttribute("href")
  ).toBe(alias ? getHubWebsiteCrisisHref("veterans") : "/crisis-support");
  for (const name of ["Privacy", "Terms", "Accessibility"])
    expect(await root.getByRole("link", { name, exact: true }).count()).toBe(1);
  const logo = root.getByTestId("ability-village-logo").locator("img");
  expect(await logo.getAttribute("src")).toBe(ABILITY_VILLAGE_LOGO.src);
  expect(await logo.getAttribute("alt")).toBe(ABILITY_VILLAGE_LOGO.alt);
  if (alias) {
    expect(
      await page
        .getByTestId("hub-website-header")
        .getByRole("link", {
          name: `${hubWebsiteContent.veterans.name} home — Ability Village`,
          exact: true,
        })
        .getAttribute("href")
    ).toBe("/");
    expect(await logo.locator("xpath=../..").getAttribute("href")).toBe("/");
    expect(new URL(page.url()).hostname).toBe(VETERANS_HOST);
  }
  await noOverflow(page);
  await link.screenshot({
    path: `${OUTPUT}/${PREFIX}-${screenshot}-${width}-compact-footer.png`,
  });
  return link;
}
async function tabToFooterLink(page: Page, link: Locator) {
  // Reach the actual link with Tab from its preceding visible tabbable item.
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
    if (index < 1)
      throw new Error(
        "No preceding tabbable element found for Ollie footer link"
      );
    tabbable[index - 1].focus();
  });
  await page.keyboard.press("Tab");
  expect(
    await link.evaluate(el => el === document.activeElement),
    "Ollie is reachable through real keyboard tab order"
  ).toBe(true);
}
async function followAboutAnchor(
  page: Page,
  link: Locator,
  fromAlias: boolean,
  width: number
) {
  await tabToFooterLink(page, link);
  await page.keyboard.press("Enter");
  await expect
    .poll(() => new URL(page.url()).pathname + new URL(page.url()).hash, {
      timeout: NETWORK_TIMEOUT,
    })
    .toBe("/about#meet-ollie");
  if (LIVE || fromAlias)
    expect(new URL(page.url()).hostname).toBe("abilityvillage.com");
  const target = page.locator("#meet-ollie");
  await target.waitFor({ state: "visible", timeout: NETWORK_TIMEOUT });
  await expect
    .poll(
      () =>
        target.evaluate(
          el =>
            el === document.activeElement || el.contains(document.activeElement)
        ),
      { timeout: 20_000 }
    )
    .toBe(true);
  const focus = await page.evaluate(() => {
    const active = document.activeElement as HTMLElement,
      box = active.getBoundingClientRect();
    const headerBottom = Math.max(
      0,
      ...Array.from(document.querySelectorAll("header")).map(
        header => header.getBoundingClientRect().bottom
      )
    );
    return { id: active.id, top: box.top, headerBottom, viewport: innerHeight };
  });
  expect(
    focus.top,
    "The focused About introduction is not covered by the fixed header"
  ).toBeGreaterThanOrEqual(focus.headerBottom - 1);
  expect(focus.top).toBeLessThan(focus.viewport);
  await introduction(
    page,
    "meet-ollie",
    width,
    fromAlias ? "veterans-to-about" : "about"
  );
}
async function homeOriginals(page: Page) {
  const video = page.locator(
    'video[aria-describedby="home-hero-video-summary"]'
  );
  expect(await video.count()).toBe(1);
  expect(await video.getAttribute("poster")).toBe(ABILITY_VILLAGE_LOGO.src);
  expect(await video.getAttribute("preload")).toBe("metadata");
  expect(await video.locator("source").getAttribute("src")).toBe(
    "/manus-storage/ability-village-community-overview-854w_fd03e9c4.mp4"
  );
  expect(
    await video.evaluate((el: HTMLVideoElement) => ({
      autoplay: el.autoplay,
      controls: el.controls,
      inline: el.playsInline,
      paused: el.paused,
      fit: getComputedStyle(el).objectFit,
    }))
  ).toEqual({
    autoplay: false,
    controls: true,
    inline: true,
    paused: true,
    fit: "contain",
  });
  const hero = page.locator("main > section").first();
  expect(
    await hero
      .getByRole("heading", {
        name: "A clear starting place for disability support.",
        exact: true,
      })
      .count()
  ).toBe(1);
  expect(await hero.locator("img").first().getAttribute("src")).not.toMatch(
    /ollie/i
  );
  expect(await hero.getByTestId("ollie-introduction").count()).toBe(0);
  const logo = page
    .locator("main [data-testid='ability-village-logo'] img")
    .first();
  expect(await logo.getAttribute("src")).toBe(ABILITY_VILLAGE_LOGO.src);
  expect(await logo.getAttribute("alt")).toBe(ABILITY_VILLAGE_LOGO.alt);
  expect(
    await page.locator("header [data-testid='ability-village-logo']").count()
  ).toBe(0);
  const order = await page.evaluate(() => {
    const primary = document
      .getElementById("home-primary-actions-heading")!
      .closest("section")!;
    const ollie = document.getElementById("home-ollie")!,
      featured = document.getElementById("featured-hubs-heading")!;
    return {
      afterPrimary: Boolean(
        primary.compareDocumentPosition(ollie) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ),
      beforeFeatured: Boolean(
        ollie.compareDocumentPosition(featured) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ),
      paths: Array.from(primary.querySelectorAll("a")).map(a =>
        a.getAttribute("href")
      ),
    };
  });
  expect(order).toEqual({
    afterPrimary: true,
    beforeFeatured: true,
    paths: ["/start-with-your-situation", "/find-help", "/hubs"],
  });
}
async function closeContext(context: BrowserContext) {
  await context.unrouteAll({ behavior: "ignoreErrors" });
  await context.close();
}

describe("Ollie read-only desktop/mobile journeys", () => {
  for (const width of [1280, 390]) {
    it(`Home → About ${width}px: full art, subtle tip, compact footer and keyboard anchor focus`, async () => {
      const { context, blocked } = await contextFor(width),
        page = await context.newPage();
      page.setDefaultTimeout(30_000);
      try {
        await navigate(page, BASE + "/");
        await noMascotInMenus(page);
        await homeOriginals(page);
        await introduction(page, "home-ollie", width, "home");
        const link = await footer(page, width, false, "home");
        await followAboutAnchor(page, link, false, width);
        await noMascotInMenus(page);
        await footer(page, width, false, "about");
        const placement = await page.evaluate(() => {
          const headings = Array.from(document.querySelectorAll("h2"));
          const mission = headings.find(el =>
            el.textContent?.includes("Ability Village Mission Statement")
          );
          const team = headings.find(el =>
            el.textContent?.includes("Built from Personal Experience")
          );
          const ollie = document.getElementById("meet-ollie")!;
          return (
            !!mission &&
            !!team &&
            !!(
              mission.compareDocumentPosition(ollie) &
              Node.DOCUMENT_POSITION_FOLLOWING
            ) &&
            !!(
              ollie.compareDocumentPosition(team) &
              Node.DOCUMENT_POSITION_FOLLOWING
            )
          );
        });
        expect(placement).toBe(true);
      } finally {
        await writeFile(
          `${OUTPUT}/${PREFIX}-home-about-${width}-blocked-requests.json`,
          JSON.stringify(blocked, null, 2) + "\n"
        );
        await closeContext(context);
      }
    }, 300_000);

    it(`Veterans HTTPS alias ${width}px: same-host root retained and compact Ollie link reaches central About`, async () => {
      const { context, blocked } = await contextFor(width),
        page = await context.newPage();
      page.setDefaultTimeout(30_000);
      try {
        await navigate(page, `https://${VETERANS_HOST}/`);
        await noMascotInMenus(page);
        expect(await page.getByTestId("ollie-introduction").count()).toBe(0);
        const link = await footer(page, width, true, "veterans");
        await followAboutAnchor(page, link, true, width);
        await noMascotInMenus(page);
      } finally {
        await writeFile(
          `${OUTPUT}/${PREFIX}-veterans-${width}-blocked-requests.json`,
          JSON.stringify(blocked, null, 2) + "\n"
        );
        await closeContext(context);
      }
    }, 300_000);

    it(`Dental root ${width}px: decoded toothbrush artwork and optional keyboard/touch preparation tip`, async () => {
      const { OLLIE_DENTAL_MASCOT } = await import("../shared/ollieMascot");
      const { context, blocked } = await contextFor(width),
        page = await context.newPage();
      page.setDefaultTimeout(30_000);
      try {
        await navigate(page, BASE + "/dentistry");
        await noMascotInMenus(page);
        const tip = page.getByTestId("ollie-dental-tip");
        expect(await tip.count()).toBe(1);
        expect(await tip.getAttribute("id")).toBe("ollie-dental-tip");
        await loadedArtwork(tip.getByTestId("ollie-dental-image"), {
          alt: OLLIE_DENTAL_MASCOT.alt,
          ratio: 320 / 384,
          maxWidth: 112,
          src: OLLIE_DENTAL_MASCOT.src,
        });
        expect(await tip.innerText()).not.toMatch(
          /guarantee|cure|we recommend (?:sedation|treatment)|based on your diagnosis/i
        );
        await disclosure(
          page,
          "ollie-dental-tip-disclosure",
          "A dental-visit tip from Ollie",
          width
        );
        await noOverflow(page);
        await tip.screenshot({
          path: `${OUTPUT}/${PREFIX}-dental-${width}-tip.png`,
        });
        const summary = tip.locator("summary");
        await summary.focus();
        await page.keyboard.press("Enter");
        expect(await tip.innerText()).toMatch(
          /prepare|prepar|questions|communication|comfort|sensory|appointment/i
        );
        expect(await tip.innerText()).not.toMatch(
          /guarantee|cure|personalized treatment/i
        );
        await tip.screenshot({
          path: `${OUTPUT}/${PREFIX}-dental-${width}-tip-open.png`,
        });
        await page.keyboard.press("Enter");
        expect(
          await page
            .getByTestId("ollie-dental-tip-disclosure")
            .getAttribute("open")
        ).toBeNull();
      } finally {
        await writeFile(
          `${OUTPUT}/${PREFIX}-dental-${width}-blocked-requests.json`,
          JSON.stringify(blocked, null, 2) + "\n"
        );
        await closeContext(context);
      }
    }, 240_000);
  }
});
