import { mkdir, writeFile } from "node:fs/promises";
import {
  chromium,
  type Browser,
  type BrowserContext,
  type Locator,
  type Page,
} from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OLLIE_MASCOT, HUB_STANDARD_OLLIE } from "../shared/ollieMascotBase";
import { getHubOllie, PROGRAM_OLLIES } from "../shared/hubOllies";
import { ABILITY_VILLAGE_LOGO } from "../shared/abilityVillageBrand";
import { getHubBadge } from "../shared/hubBadges";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import {
  VETERAN_BUSINESS_ROOT,
  VETERAN_BUSINESS_TITLE,
  VETERAN_BUSINESS_TAGLINE,
  VETERAN_BUSINESS_DOWNLOADS,
} from "../shared/veteranEntrepreneurship";

/**
 * Authored without launching browsers or running tests. Run only this file:
 * Preview: TEST_BASE_URL=http://localhost:3000 pnpm exec vitest run server/ollieReplacementsBrowser.test.ts --reporter=verbose
 * Public:  LIVE_OLLIE=1 TEST_BASE_URL=https://abilityvillage.com pnpm exec vitest run server/ollieReplacementsBrowser.test.ts --reporter=verbose
 * Optional: CHROMIUM_PATH=/usr/bin/chromium (the default).
 *
 * Five cases: Home 1280/390, About 390, business central 1280, business alias 390.
 * The central business case also visits only four preservation sentinels, not
 * all 32 roots: main-domain Kinship Care, Technology, Veterans, and Veterans AI.
 * LIVE_OLLIE=1 never proxies hosts or disables certificate validation. Preview
 * alias routing is exactly the forwarded-host helper in
 * veteranBusinessImagesBrowser.test.ts: upstream Host, and navigation-only
 * x-original-host / x-forwarded-host. It fetches real preview responses; no
 * synthetic DOM/image/API fixtures are injected. No forms, downloads, video,
 * worksheets, sign-in, or other write-producing controls are activated.
 *
 * Full replacement dimensions come from current shared assets, not yesterday's
 * 1199x1312 / 800x960 art. Compact regular art uses shared compactWidth/Height
 * when supplied, otherwise the existing 320px-wide, aspect-preserving contract.
 * All screenshots and request logs stay outside the project.
 */
const BASE = (process.env.TEST_BASE_URL || "http://localhost:3000").replace(
  /\/$/,
  ""
);
const LIVE = process.env.LIVE_OLLIE === "1";
const CENTRAL_HOST = "abilityvillage.com";
const ALIAS_HOST = "veterans.abilityvillage.com";
const OUTPUT = "/home/ubuntu/reports/ollie-replacements-2026-11-20";
const PREFIX = LIVE ? "production" : "preview";
const NETWORK_TIMEOUT = 90_000;
const ACTION_TIMEOUT = 30_000;
const SCREENSHOT_TIMEOUT = 30_000;
const CASE_TIMEOUT = 300_000;
const PRESERVATION_CASE_TIMEOUT = 720_000;
let browser: Browser;

type Artwork = {
  src: string;
  width: number;
  height: number;
  alt: string;
  compactSrc?: string;
  compactWidth?: number;
  compactHeight?: number;
};

// Pin pre-replacement sources, independently of shared-data expectations. A
// mistaken broad shared-data replacement must not make these tests pass.
const OLD_STANDARD = {
  src: "/manus-storage/ollie-the-otter_43ab5e1d.webp",
  compactSrc: "/manus-storage/ollie-the-otter-compact_54ec1aa1.webp",
  width: 1199,
  height: 1312,
};
const OLD_VETERANS = {
  src: "/manus-storage/ollie-veterans-hero_1180a9fb.webp",
  compactSrc: "/manus-storage/ollie-veterans-compact_6e0ed8af.webp",
  width: 800,
  height: 960,
};
const OLD_AI = {
  src: "/manus-storage/ollie-program-ai-next-chapter-hero_7bdf896e.webp",
  compactSrc:
    "/manus-storage/ollie-program-ai-next-chapter-compact_829f2d9f.webp",
  width: 800,
  height: 960,
};
const ORIGINAL_LOGO =
  "/manus-storage/ability-village-emblem-1200_1e841235.webp";
const ORIGINAL_VIDEO =
  "/manus-storage/ability-village-community-overview-854w_fd03e9c4.mp4";
const ORIGINAL_BADGE = "/manus-storage/veterans-hub-badge_3e5aae9e.webp";
const BUSINESS_NAVIGATION = [
  ["Veterans Resource Hub", "/veterans"],
  ["Entrepreneurship & Business", VETERAN_BUSINESS_ROOT],
  ["AI & Next Chapter", "/veterans/ai-transition"],
  ["Mental Health", "/veterans/mental-health"],
  ["Benefits & Compensation", "/veterans/benefits"],
  ["Housing & Homelessness", "/veterans/housing"],
  ["Transportation", "/veterans/transportation"],
  ["Employment", "/veterans/employment"],
  ["Legal Rights", "/veterans/legal"],
  ["Women Veterans", "/veterans/women"],
  ["Caregiver Support", "/veterans/caregivers"],
  ["International Resources", "/veterans/international"],
  ["Urgent support", "/veterans/everyday-support/need-help-now"],
];
const ORIGINAL_DOWNLOAD_HREFS = [
  "/manus-storage/Veteran_Business_Plan_80ece168.docx",
  "/manus-storage/Veteran_Startup_Branding_Networking_Workbook_f9578122.docx",
  "/manus-storage/Veteran_Marketing_Calendar_5ed2fef3.xlsx",
  "/manus-storage/Veteran_Financial_Planning_f96adae4.xlsx",
  "/manus-storage/Veteran_Startup_Checklist_cfe39109.pdf",
  "/manus-storage/Veteran_Entrepreneurship_Toolkit_e4a7901b.zip",
];

beforeAll(async () => {
  const base = new URL(BASE);
  expect(
    base.pathname,
    "TEST_BASE_URL is an origin, not an alias-route prefix"
  ).toBe("/");
  expect(base.search).toBe("");
  expect(base.hash).toBe("");
  if (LIVE) {
    expect(
      base.origin,
      "Live checks require the real public central HTTPS origin"
    ).toBe("https://abilityvillage.com");
  } else {
    expect(
      [CENTRAL_HOST, ALIAS_HOST],
      "Public domains require LIVE_OLLIE=1, never preview proxying"
    ).not.toContain(base.hostname);
  }
  expect(
    OLLIE_MASCOT.src,
    "Main-site regular art is replaced, not the old red-scarf asset"
  ).not.toBe(OLD_STANDARD.src);
  expect(OLLIE_MASCOT.compactSrc).not.toBe(OLD_STANDARD.compactSrc);
  expect(PROGRAM_OLLIES.entrepreneurship.src).not.toBe(
    "/manus-storage/ollie-program-entrepreneurship-hero_fb72178e.webp"
  );
  expect(PROGRAM_OLLIES.entrepreneurship.src).not.toBe(OLLIE_MASCOT.src);
  expect(HUB_STANDARD_OLLIE).toMatchObject(OLD_STANDARD);
  await mkdir(OUTPUT, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
    timeout: ACTION_TIMEOUT,
  });
}, ACTION_TIMEOUT);

afterAll(async () => {
  await browser?.close();
}, ACTION_TIMEOUT);

function blockedRequest(url: URL, method: string) {
  const path = decodeURIComponent(url.pathname);
  return (
    !["GET", "HEAD"].includes(method) ||
    /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net|facebook\.net|hotjar\.com|clarity\.ms|segment\.(?:com|io)|mixpanel\.com|amplitude\.com|plausible\.io)$/.test(
      url.hostname
    ) ||
    /(?:^|\/)(?:umami|collect|analytics|telemetry|pixel)(?:\/|$)/i.test(path) ||
    /(?:pageInterest\.record|overview\.track|onePagerInsights\.(?:record|track)|clientTelemetry\.|hubTaskInsights\.(?:record|track))/i.test(
      path
    ) ||
    /(?:^|\/)(?:__manus__|__debug__|__test__|debug|synthetic|seed)(?:\/|$)/i.test(
      path
    ) ||
    /\/api\/(?:testing|test|debug)(?:\/|$)/i.test(path) ||
    /\/api\/trpc\/.*(?:^|[.,/])(?:record|track|create|update|delete|remove|insert|upsert|mutate|save|write|submit|send|publish|seed|synthetic|debug)(?:[.,/]|$)/i.test(
      path
    )
  );
}

async function runCase(
  width: number,
  name: string,
  work: (page: Page) => Promise<void>
) {
  const blocked: string[] = [];
  const context: BrowserContext = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 900 },
    reducedMotion: "reduce",
    hasTouch: width === 390,
    serviceWorkers: "block",
    // Normal HTTPS/TLS validation in preview and live; no bypass option.
  });
  let closing = false;
  await context.route("**/*", async route => {
    const req = route.request(),
      url = new URL(req.url());
    if (blockedRequest(url, req.method())) {
      blocked.push(`${req.method()} ${url.origin}${url.pathname}`);
      return route.abort();
    }
    if (!LIVE && url.hostname === ALIAS_HOST) {
      // Preserve the documented veteranBusinessImagesBrowser preview helper.
      const upstream = new URL(BASE);
      try {
        const response = await route.fetch({
          url: new URL(url.pathname + url.search, upstream).href,
          headers: {
            ...req.headers(),
            host: upstream.host,
            ...(req.isNavigationRequest()
              ? {
                  "x-original-host": url.hostname,
                  "x-forwarded-host": url.hostname,
                }
              : {}),
          },
          timeout: NETWORK_TIMEOUT,
        });
        return await route.fulfill({ response });
      } catch (error) {
        if (!closing) throw error;
        return;
      }
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(ACTION_TIMEOUT);
  page.setDefaultNavigationTimeout(NETWORK_TIMEOUT);
  try {
    await work(page);
  } catch (error) {
    await page
      .screenshot({
        path: `${OUTPUT}/${PREFIX}-${name}-${width}-failure.png`,
        timeout: SCREENSHOT_TIMEOUT,
        animations: "disabled",
      })
      .catch(() => undefined);
    throw error;
  } finally {
    closing = true;
    try {
      await writeFile(
        `${OUTPUT}/${PREFIX}-${name}-${width}-blocked-requests.json`,
        JSON.stringify(blocked, null, 2) + "\n"
      );
    } finally {
      await context.unrouteAll({ behavior: "ignoreErrors" });
      await context.close();
    }
  }
}

async function navigate(page: Page, url: string, heading?: string) {
  const response = await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: NETWORK_TIMEOUT,
  });
  expect(response?.status(), `Real document loads: ${url}`).toBe(200);
  const h1 = heading
    ? page.getByRole("heading", { level: 1, name: heading, exact: true })
    : page.locator("main h1").first();
  await h1.waitFor({ state: "visible", timeout: NETWORK_TIMEOUT });
  const actual = new URL(page.url()),
    intended = new URL(url);
  expect(
    actual.origin,
    "Do not silently redirect the requested main or alias host"
  ).toBe(intended.origin);
  expect(actual.pathname).toBe(intended.pathname);
}

async function noOverflow(page: Page) {
  expect(
    await page.evaluate(() => ({
      html:
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth + 1,
      body: document.body.scrollWidth <= innerWidth + 1,
    })),
    "No horizontal page overflow at the actual viewport"
  ).toEqual({ html: true, body: true });
}

async function screenshot(target: Page | Locator, name: string) {
  await target.screenshot({
    path: `${OUTPUT}/${PREFIX}-${name}.png`,
    timeout: SCREENSHOT_TIMEOUT,
    animations: "disabled",
  });
}

async function decodedArtwork(
  image: Locator,
  asset: Artwork,
  maxWidth: number
) {
  expect(await image.count(), "One actual image at the scoped hook").toBe(1);
  await image.waitFor({ state: "visible", timeout: NETWORK_TIMEOUT });
  await image.scrollIntoViewIfNeeded({ timeout: ACTION_TIMEOUT });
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
  await image.evaluate(async (el: HTMLImageElement) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        el.decode(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(
            () => reject(new Error("Artwork decode exceeded 90 seconds")),
            90_000
          );
        }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  });
  expect(await image.getAttribute("src")).toBe(asset.src);
  expect(await image.getAttribute("alt")).toBe(asset.alt);
  expect(await image.getAttribute("width")).toBe(String(asset.width));
  expect(await image.getAttribute("height")).toBe(String(asset.height));
  const geometry = await image.evaluate((el: HTMLImageElement) => {
    const rect = el.getBoundingClientRect(),
      css = getComputedStyle(el);
    const clipping: string[] = [],
      motion: string[] = [];
    for (
      let node: HTMLElement | null = el;
      node && node !== document.documentElement;
      node = node.parentElement
    ) {
      const style = getComputedStyle(node),
        ancestor = node.getBoundingClientRect();
      if (
        ["hidden", "clip", "scroll", "auto"].includes(style.overflowX) &&
        (rect.left < ancestor.left - 1 || rect.right > ancestor.right + 1)
      )
        clipping.push(`${node.tagName}:x`);
      if (
        ["hidden", "clip", "scroll", "auto"].includes(style.overflowY) &&
        (rect.top < ancestor.top - 1 || rect.bottom > ancestor.bottom + 1)
      )
        clipping.push(`${node.tagName}:y`);
      if (style.clipPath !== "none") clipping.push(`${node.tagName}:clip-path`);
      if (style.animationName !== "none" || style.transform !== "none")
        motion.push(node.tagName);
    }
    return {
      width: rect.width,
      height: rect.height,
      left: rect.left,
      right: rect.right,
      naturalWidth: el.naturalWidth,
      naturalHeight: el.naturalHeight,
      fit: css.objectFit,
      position: css.position,
      src: el.currentSrc,
      clipping,
      motion,
    };
  });
  expect(
    geometry.naturalWidth,
    "Exact decoded natural width, not merely complete"
  ).toBe(asset.width);
  expect(geometry.naturalHeight, "Exact decoded natural height").toBe(
    asset.height
  );
  expect(new URL(geometry.src).href).toBe(
    new URL(asset.src, image.page().url()).href
  );
  expect(geometry.width).toBeGreaterThan(0);
  expect(geometry.height).toBeGreaterThan(0);
  expect(geometry.width).toBeLessThanOrEqual(maxWidth + 1);
  expect(geometry.width / geometry.height).toBeCloseTo(
    asset.width / asset.height,
    2
  );
  expect(geometry.fit).toBe("contain");
  expect(geometry.position).not.toMatch(/fixed|sticky/);
  expect(
    geometry.clipping,
    "Full pose, waving hand, props, feet and tail stay inside every clipping ancestor"
  ).toEqual([]);
  expect(
    geometry.motion,
    "Mascot is static, with no transformed/clipping ancestor"
  ).toEqual([]);
  expect(geometry.left).toBeGreaterThanOrEqual(-1);
  expect(geometry.right).toBeLessThanOrEqual(
    (await image.page().evaluate(() => innerWidth)) + 1
  );
  await noOverflow(image.page());
}

function compactArtwork(asset: Artwork, decorative = false): Artwork {
  const width = asset.compactWidth ?? 320;
  return {
    src: asset.compactSrc ?? asset.src,
    width: asset.compactSrc ? width : asset.width,
    height: asset.compactSrc
      ? (asset.compactHeight ??
        Math.round((width * asset.height) / asset.width))
      : asset.height,
    alt: decorative ? "" : asset.alt,
  };
}

async function noMenuMascots(page: Page) {
  expect(
    await page
      .locator(
        "header [data-testid*='ollie'], [role='dialog'] [data-testid*='ollie']"
      )
      .count()
  ).toBe(0);
  const sources = await page
    .locator("header img, [role='dialog'] img")
    .evaluateAll(images => images.map(el => el.getAttribute("src")));
  expect(sources).not.toContain(OLLIE_MASCOT.src);
  expect(sources).not.toContain(OLLIE_MASCOT.compactSrc);
  expect(sources).not.toContain(PROGRAM_OLLIES.entrepreneurship.src);
  expect(sources.filter(src => src && /ollie/i.test(src))).toEqual([]);
}

async function mainMenuOriginals(page: Page, width: number, name: string) {
  const header = page.locator("header"),
    home = header.getByRole("link", {
      name: "Ability Village home",
      exact: true,
    });
  expect(await home.getAttribute("href")).toBe("/");
  expect((await home.innerText()).replace(/\s/g, "")).toContain(
    "AbilityVillage"
  );
  // The original main menu logo is an Accessibility SVG + live wordmark,
  // not the emblem image or mascot. Do not invent an image-only logo hook.
  expect(await home.locator("svg.lucide-accessibility").count()).toBe(1);
  expect(await home.locator("img").count()).toBe(0);
  expect(await header.getByTestId("ability-village-logo").count()).toBe(0);
  await noMenuMascots(page);
  if (width === 390) {
    await page.getByTestId("mobile-menu-toggle").tap();
    const menu = page.getByRole("dialog", { name: "Main menu", exact: true });
    await menu.waitFor({ state: "visible" });
    expect(
      await menu
        .getByRole("link", { name: "Start Here", exact: true })
        .getAttribute("href")
    ).toBe("/start-with-your-situation");
    expect(
      await menu
        .getByRole("link", { name: "Explore Our Hubs", exact: true })
        .getAttribute("href")
    ).toBe("/hubs");
    await noMenuMascots(page);
    await noOverflow(page);
    await screenshot(page, `${name}-${width}-menu-original`);
    await menu
      .getByRole("button", { name: "Close main menu", exact: true })
      .tap();
    await menu.waitFor({ state: "hidden" });
  } else {
    await header
      .getByRole("button", { name: "Open Explore Our Hubs menu", exact: true })
      .click();
    const panel = page.locator("#header-hubs-panel");
    await panel.waitFor({ state: "visible" });
    expect(await panel.locator("a[href='/hubs']").count()).toBe(1);
    await noMenuMascots(page);
    await noOverflow(page);
    await screenshot(page, `${name}-${width}-menu-original`);
    // Leave the full-width panel via the header's top edge, never a point
    // that could still fall inside a tall expanded panel.
    await page.mouse.move(0, 0);
    await panel.waitFor({ state: "hidden" });
  }
}

async function regularIntroduction(
  page: Page,
  id: string,
  width: number,
  name: string
) {
  const intro = page.getByTestId("ollie-introduction");
  expect(await intro.count()).toBe(1);
  expect(await intro.getAttribute("id")).toBe(id);
  expect(
    await intro
      .getByRole("heading", { name: `Meet ${OLLIE_MASCOT.name}`, exact: true })
      .count()
  ).toBe(1);
  expect(
    await intro.getByText(OLLIE_MASCOT.role, { exact: true }).isVisible()
  ).toBe(true);
  expect(await page.getByTestId("ollie-tip").getAttribute("open")).toBeNull();
  expect(await intro.locator("form, input, textarea").count()).toBe(0);
  await decodedArtwork(
    intro.getByTestId("ollie-mascot-image"),
    OLLIE_MASCOT,
    width === 390 ? 170 : 220
  );
  await screenshot(intro, `${name}-${width}-new-regular-introduction`);
}

async function regularFooter(page: Page, width: number, name: string) {
  const footer = page.locator("footer").last(),
    link = footer.getByTestId("ollie-footer-link"),
    image = footer.getByTestId("ollie-footer-image");
  expect(await link.count()).toBe(1);
  expect(await link.getAttribute("href")).toBe("/about#meet-ollie");
  expect(await link.getAttribute("aria-label")).toBe(
    `Meet ${OLLIE_MASCOT.name}, ${OLLIE_MASCOT.role}`
  );
  expect(await image.getAttribute("aria-hidden")).toBe("true");
  await decodedArtwork(image, compactArtwork(OLLIE_MASCOT, true), 110);
  expect(
    await image.evaluate(el => el.getBoundingClientRect().width)
  ).toBeGreaterThanOrEqual(109);
  const logo = footer.getByTestId("ability-village-logo").locator("img");
  expect(ABILITY_VILLAGE_LOGO.src).toBe(ORIGINAL_LOGO);
  expect(await logo.getAttribute("src")).toBe(ORIGINAL_LOGO);
  expect(await logo.getAttribute("alt")).toBe(ABILITY_VILLAGE_LOGO.alt);
  expect(
    await footer.getByTestId("footer-hub-navigation").locator("a").count()
  ).toBe(30);
  await screenshot(link, `${name}-${width}-new-regular-footer`);
}

async function homeOriginals(page: Page) {
  const hero = page.locator("main > section").first(),
    video = hero.locator('video[aria-describedby="home-hero-video-summary"]');
  expect(await video.count()).toBe(1);
  expect(await video.getAttribute("poster")).toBe(ORIGINAL_LOGO);
  expect(await video.getAttribute("preload")).toBe("metadata");
  expect(await video.locator("source").getAttribute("src")).toBe(
    ORIGINAL_VIDEO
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
  expect(
    await hero
      .getByRole("heading", {
        name: "One community. Many needs. A clearer path forward.",
        exact: true,
      })
      .count()
  ).toBe(1);
  expect(await hero.getByTestId("ollie-introduction").count()).toBe(0);
  expect(await hero.locator("[data-testid*='ollie']").count()).toBe(0);
  const logo = page
    .locator("main [data-testid='ability-village-logo'] img")
    .first();
  expect(await logo.getAttribute("src")).toBe(ORIGINAL_LOGO);
  expect(await logo.getAttribute("alt")).toBe(ABILITY_VILLAGE_LOGO.alt);
  expect(
    await page.evaluate(() => {
      const primary = document
          .getElementById("home-primary-actions-heading")!
          .closest("section")!,
        ollie = document.getElementById("home-ollie")!,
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
    })
  ).toEqual({
    afterPrimary: true,
    beforeFeatured: true,
    paths: ["/start-with-your-situation", "/find-help", "/hubs"],
  });
}

async function businessOriginals(page: Page, width: number, alias: boolean) {
  const hero = page.locator("main > section").first(),
    shell = page.getByTestId("veteran-business-page");
  expect(await shell.getAttribute("data-hub-id")).toBe("veterans");
  expect(
    await hero
      .getByRole("heading", {
        level: 1,
        name: VETERAN_BUSINESS_TITLE,
        exact: true,
      })
      .count()
  ).toBe(1);
  expect(
    await hero.getByText(VETERAN_BUSINESS_TAGLINE, { exact: true }).isVisible()
  ).toBe(true);
  for (const [label, href] of [
    ["Explore the roadmap", "#business-roadmap"],
    ["Download the toolkit", "#business-downloads"],
    ["Find trusted resources", "#business-resources"],
  ]) {
    expect(
      await hero
        .getByRole("link", { name: label, exact: true })
        .getAttribute("href")
    ).toBe(href);
  }
  const header = page.getByTestId("hub-website-header"),
    website = hubWebsiteContent.veterans;
  expect(await header.getAttribute("data-hub-website")).toBe("veterans");
  expect(
    await header
      .getByRole("link", {
        name: `${website.name} home — Ability Village`,
        exact: true,
      })
      .getAttribute("href")
  ).toBe(alias ? "/" : "/veterans");
  let navigation: Locator;
  if (width === 390) {
    await page
      .getByRole("button", { name: "Navigate This Hub", exact: true })
      .click();
    navigation = page.locator("main > div.lg\\:hidden nav");
    await navigation.waitFor({ state: "visible" });
  } else {
    navigation = page.locator("main aside nav").first();
  }
  expect(
    await navigation
      .locator("a")
      .evaluateAll(links =>
        links.map(link => [link.textContent?.trim(), link.getAttribute("href")])
      )
  ).toEqual(BUSINESS_NAVIGATION);
  if (width === 390) {
    await noOverflow(page);
    await page.getByRole("button", { name: "Close Menu", exact: true }).click();
  }
  await noMenuMascots(page);
  const downloads = page.getByTestId("business-downloads");
  await downloads.scrollIntoViewIfNeeded();
  expect(VETERAN_BUSINESS_DOWNLOADS).toHaveLength(6);
  expect(VETERAN_BUSINESS_DOWNLOADS.map(item => item.href)).toEqual(
    ORIGINAL_DOWNLOAD_HREFS
  );
  expect(await downloads.locator("a[download]").count()).toBe(6);
  expect(
    await downloads
      .locator("a[download]")
      .evaluateAll(links => links.map(link => link.getAttribute("href")))
  ).toEqual(ORIGINAL_DOWNLOAD_HREFS);
  for (const item of VETERAN_BUSINESS_DOWNLOADS) {
    const link = downloads.getByRole("link", {
      name: `Download ${item.title} (${item.format})`,
      exact: true,
    });
    expect(await link.count()).toBe(1);
    expect(await link.getAttribute("href")).toBe(item.href);
    expect(await link.getAttribute("download")).toBe(item.filename);
  }
  await noOverflow(page);
  await screenshot(
    downloads,
    `${alias ? "veterans-alias-business" : "central-business"}-${width}-original-six-toolkit-links`
  );
  const badge = getHubBadge("veterans")!;
  expect(badge).toMatchObject({ src: ORIGINAL_BADGE, width: 217, height: 217 });
  // There can also be a header/footer identity badge; target the actual original
  // supporter badge inside business content, independently of the new hero.
  const supporter = page.locator("main").getByTestId("hub-badge-veterans");
  await decodedArtwork(supporter, badge, 128);
  expect(await supporter.locator("xpath=..").innerText()).toContain(
    "Existing Veterans Hub supporter badge"
  );
  await screenshot(
    supporter.locator("xpath=.."),
    `${alias ? "veterans-alias-business" : "central-business"}-${width}-original-supporter-badge`
  );
}

async function preservationSentinels(page: Page) {
  for (const key of ["kinship-care", "technology"] as const) {
    const asset = getHubOllie(key)!;
    expect(asset).toMatchObject({ ...OLD_STANDARD, variant: "standard" });
    expect(asset.src).toBe(HUB_STANDARD_OLLIE.src);
    expect(asset.src).not.toBe(OLLIE_MASCOT.src);
    await navigate(page, BASE + hubWebsiteContent[key].rootPath);
    // Main-domain path checks, never kinship/technology subdomain shortcuts.
    expect(new URL(page.url()).hostname).toBe(
      LIVE ? CENTRAL_HOST : new URL(BASE).hostname
    );
    const hero = page.getByTestId("hub-image-header");
    await decodedArtwork(hero.getByTestId("hub-ollie-image"), asset, 360);
    expect(await hero.getByTestId(`hub-badge-${key}`).getAttribute("src")).toBe(
      getHubBadge(key)!.src
    );
    await noMenuMascots(page);
    await screenshot(hero, `central-${key}-1280-unchanged-red-scarf-hero`);
  }
  const veterans = getHubOllie("veterans")!;
  expect(veterans).toMatchObject(OLD_VETERANS);
  expect(veterans.src).not.toBe(OLLIE_MASCOT.src);
  expect(veterans.src).not.toBe(PROGRAM_OLLIES.entrepreneurship.src);
  await navigate(page, BASE + "/veterans");
  const root = page.getByTestId("hub-image-header");
  await decodedArtwork(root.getByTestId("hub-ollie-image"), veterans, 360);
  expect(await root.getByTestId("hub-badge-veterans").getAttribute("src")).toBe(
    ORIGINAL_BADGE
  );
  expect(await page.getByTestId("veteran-business-ollie").count()).toBe(0);
  await screenshot(root, "central-veterans-1280-unchanged-themed-root");
  expect(PROGRAM_OLLIES.aiNextChapter).toMatchObject(OLD_AI);
  expect(PROGRAM_OLLIES.aiNextChapter.src).not.toBe(
    PROGRAM_OLLIES.entrepreneurship.src
  );
  await navigate(page, BASE + "/veterans/ai-transition");
  await decodedArtwork(
    page.getByTestId("veteran-ai-ollie"),
    PROGRAM_OLLIES.aiNextChapter,
    360
  );
  expect(await page.getByTestId("veteran-business-ollie").count()).toBe(0);
  await noMenuMascots(page);
  await screenshot(
    page.locator("main > section").first(),
    "central-veterans-ai-1280-unchanged-program"
  );
}

describe("November 20 Ollie replacements: narrow read-only real-image checks", () => {
  for (const width of [1280, 390]) {
    it(
      `Home central ${width}px: new regular intro/footer; original hero video/poster/menu logo`,
      async () => {
        await runCase(width, "home", async page => {
          await navigate(page, BASE + "/");
          await homeOriginals(page);
          await screenshot(page, `home-${width}-original-hero-video-poster`);
          await mainMenuOriginals(page, width, "home");
          await regularIntroduction(page, "home-ollie", width, "home");
          await regularFooter(page, width, "home");
          await noOverflow(page);
        });
      },
      CASE_TIMEOUT
    );
  }

  it(
    "About central 390px: new regular intro and footer, retained menu and placement",
    async () => {
      await runCase(390, "about", async page => {
        await navigate(page, BASE + "/about", "About Ability Village");
        await mainMenuOriginals(page, 390, "about");
        await regularIntroduction(page, "meet-ollie", 390, "about");
        expect(
          await page.evaluate(() => {
            const headings = Array.from(document.querySelectorAll("h2"));
            const mission = headings.find(el =>
              el.textContent?.includes("Ability Village Mission Statement")
            );
            const team = headings.find(el =>
              el.textContent?.includes("Built from Personal Experience")
            );
            const ollie = document.getElementById("meet-ollie")!;
            return Boolean(
              mission &&
                team &&
                mission.compareDocumentPosition(ollie) &
                  Node.DOCUMENT_POSITION_FOLLOWING &&
                ollie.compareDocumentPosition(team) &
                  Node.DOCUMENT_POSITION_FOLLOWING
            );
          })
        ).toBe(true);
        await regularFooter(page, 390, "about");
        await noOverflow(page);
      });
    },
    CASE_TIMEOUT
  );

  it(
    "Entrepreneurship central 1280px: new business full pose; original badge/title/navigation/six tools; protected main-domain hubs and AI",
    async () => {
      await runCase(1280, "central-business-and-preserved-hubs", async page => {
        await navigate(
          page,
          BASE + VETERAN_BUSINESS_ROOT,
          VETERAN_BUSINESS_TITLE
        );
        const hero = page.locator("main > section").first();
        await decodedArtwork(
          hero.getByTestId("veteran-business-ollie"),
          PROGRAM_OLLIES.entrepreneurship,
          360
        );
        await screenshot(hero, "central-business-1280-new-business-full-pose");
        await businessOriginals(page, 1280, false);
        await preservationSentinels(page);
      });
    },
    PRESERVATION_CASE_TIMEOUT
  );

  it(
    `Veterans HTTPS alias 390px (${LIVE ? "actual public HTTPS; no proxy/TLS bypass" : "documented preview forwarded-host helper"}): new business, preserved identity and distinct old themed root`,
    async () => {
      await runCase(390, "veterans-alias-business", async page => {
        const alias = `https://${ALIAS_HOST}`;
        await navigate(
          page,
          alias + VETERAN_BUSINESS_ROOT,
          VETERAN_BUSINESS_TITLE
        );
        expect(new URL(page.url()).origin).toBe(alias);
        const hero = page.locator("main > section").first();
        await decodedArtwork(
          hero.getByTestId("veteran-business-ollie"),
          PROGRAM_OLLIES.entrepreneurship,
          240
        );
        await screenshot(
          hero,
          "veterans-alias-business-390-new-business-full-pose"
        );
        await businessOriginals(page, 390, true);
        await navigate(page, alias + "/");
        const old = getHubOllie("veterans")!;
        expect(old).toMatchObject(OLD_VETERANS);
        await decodedArtwork(
          page.getByTestId("hub-image-header").getByTestId("hub-ollie-image"),
          old,
          240
        );
        expect(await page.getByTestId("veteran-business-ollie").count()).toBe(
          0
        );
        expect(await page.getByTestId("ollie-introduction").count()).toBe(0);
        const footer = page.locator("footer").last();
        expect(
          await footer.getByTestId("ollie-footer-link").getAttribute("href")
        ).toBe("https://abilityvillage.com/about#meet-ollie");
        // The alias is a hub, not a main-site regular-mascot footer.
        await decodedArtwork(
          footer.getByTestId("ollie-footer-image"),
          { ...compactArtwork(old, true), width: 320, height: 384 },
          110
        );
        expect(
          await page
            .getByTestId("hub-website-header")
            .getByRole("link", {
              name: `${hubWebsiteContent.veterans.name} home — Ability Village`,
              exact: true,
            })
            .getAttribute("href")
        ).toBe("/");
        await noMenuMascots(page);
        await noOverflow(page);
        await screenshot(
          page.getByTestId("hub-image-header"),
          "veterans-alias-root-390-unchanged-themed-art"
        );
        await screenshot(
          footer.getByTestId("ollie-footer-link"),
          "veterans-alias-root-390-unchanged-themed-footer"
        );
      });
    },
    CASE_TIMEOUT
  );
});
