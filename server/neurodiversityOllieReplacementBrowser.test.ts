import { mkdir, realpath, writeFile } from "node:fs/promises";
import { dirname, resolve, sep } from "node:path";
import {
  chromium,
  type Browser,
  type BrowserContext,
  type Locator,
  type Page,
} from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { getHubOllie } from "../shared/hubOllies";
import { getHubBadge } from "../shared/hubBadges";
import { getHubWebsite } from "../shared/hubWebsite";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { FOOTER_HUBS } from "../shared/footerHubs";
import {
  SELF_ADVOCACY_CHAPTERS,
  SELF_ADVOCACY_PRACTICAL_TOOLS,
  selfAdvocacyChapterHref,
} from "../shared/selfAdvocacyLearning";
import {
  getSelfAdvocacyChapterCopy,
  SELF_ADVOCACY_TODAY_CHOICES,
} from "../shared/selfAdvocacyHubCopy";
import {
  PRACTICAL_TOOL_CATEGORIES,
  practicalToolHref,
} from "../shared/selfAdvocacyToolSearch";

/**
 * Authoring does not execute Chromium. Parent runs this against an ALREADY RUNNING server.
 * Preview (only the exact alias uses the documented stackedHubMenusBrowser proxy):
 * RUN_NEURODIVERSITY_OLLIE_BROWSER=1 NEURODIVERSITY_OLLIE_BROWSER_BASE_URL=http://localhost:3000 pnpm exec vitest run server/neurodiversityOllieReplacementBrowser.test.ts --reporter=verbose
 * Production (direct trusted HTTPS, NO request interception or certificate bypass):
 * RUN_NEURODIVERSITY_OLLIE_BROWSER=1 NEURODIVERSITY_OLLIE_BROWSER_BASE_URL=https://abilityvillage.com pnpm exec vitest run server/neurodiversityOllieReplacementBrowser.test.ts --reporter=verbose
 * Optional NEURODIVERSITY_OLLIE_BROWSER_OUTPUT_DIR must be outside the project.
 * Source: user-upload:pasted_file_CDJDyC_image.png; original 1145x1374 transparent canvas.
 * Expected registry derivatives: lossless full-canvas 800x960 hero and 320x384 compact.
 * Only /self-advocates and neurodiversity.abilityvillage.com are visited. No learner
 * workflows, worksheet edits, downloads, persistence probes, or baseline-test edits.
 * No caption/sign note is required: this uploaded illustration contains neither.
 */
const ENABLED = process.env.RUN_NEURODIVERSITY_OLLIE_BROWSER === "1";
const BASE = (
  process.env.NEURODIVERSITY_OLLIE_BROWSER_BASE_URL || "http://localhost:3000"
).replace(/\/$/, "");
const CENTRAL = "https://abilityvillage.com";
const ALIAS = "neurodiversity.abilityvillage.com";
const LIVE = BASE === CENTRAL;
const OUTPUT = resolve(
  process.env.NEURODIVERSITY_OLLIE_BROWSER_OUTPUT_DIR ||
    "/home/ubuntu/reports/neurodiversity-ollie-replacement-2026-11-20/browser"
);
const TIMEOUT = 90_000;
const KEY = "self-advocates";
const TITLE = "Self-Advocacy for Autistic Adults";
const NAME = "Neurodivergent Adults & Self-Advocacy";
const CRISIS = "/self-advocates/crisis-support#crisis-guide";
const ORIGINAL_BADGE = "/manus-storage/self-advocates-hub-badge_2462612a.webp";
const ORIGINAL_BADGE_ALT =
  "Neurodivergent Adults & Self-Advocacy hub artwork supplied by Ability Village";
const OWN_NAV = [
  { label: "Start here", href: "/self-advocates/learning" },
  { label: "Work & access", href: "/self-advocates/employment" },
  { label: "Plan adult life", href: "/tools/my-life-plan" },
  { label: "Crisis support", href: CRISIS },
] as const;
const CASES = [
  { id: "main-1280", width: 1280, alias: false },
  { id: "main-390", width: 390, alias: false },
  { id: "exact-alias-1280", width: 1280, alias: true },
  { id: "exact-alias-390", width: 390, alias: true },
] as const;
type Case = (typeof CASES)[number];
let browser: Browser | undefined;

function rootURL(item: Case) {
  return item.alias ? `https://${ALIAS}/` : `${BASE}/self-advocates`;
}
async function externalOutputDirectory() {
  const project = await realpath(resolve(import.meta.dirname, ".."));
  const inside = (path: string) =>
    path === project || path.startsWith(project + sep);
  expect(inside(OUTPUT), "Artifacts must be outside the project").toBe(false);
  // Reject existing symlink ancestors that redirect an external-looking path into the project.
  let ancestor = OUTPUT;
  while (true) {
    try {
      expect(
        inside(await realpath(ancestor)),
        "Artifact directory must not resolve into the project"
      ).toBe(false);
      break;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      const parent = dirname(ancestor);
      if (parent === ancestor) throw error;
      ancestor = parent;
    }
  }
  await mkdir(OUTPUT, { recursive: true });
}

/** Same trusted-host upstream flow documented in stackedHubMenusBrowser.test.ts.
 * Called ONLY for preview alias cases. Production never installs any route handler.
 */
async function previewAliasProxy(
  context: BrowserContext,
  failures: string[],
  proxied: string[],
  isClosing: () => boolean
) {
  const upstream = new URL(BASE);
  await context.route("**/*", async route => {
    const request = route.request(),
      url = new URL(request.url());
    if (url.hostname !== ALIAS) return route.continue();
    if (!["GET", "HEAD"].includes(request.method()))
      return route.abort("blockedbyclient");
    const headers: Record<string, string> = {
      ...request.headers(),
      host: upstream.host,
    };
    if (request.isNavigationRequest()) {
      headers["x-original-host"] = url.hostname;
      headers["x-forwarded-host"] = url.hostname;
    }
    if (headers.origin) headers.origin = upstream.origin;
    try {
      const response = await route.fetch({
        url: new URL(url.pathname + url.search, upstream).href,
        headers,
        maxRedirects: request.isNavigationRequest() ? 0 : 20,
        maxRetries: 2,
        timeout: TIMEOUT,
      });
      proxied.push(url.href);
      return await route.fulfill({ response });
    } catch (error) {
      if (!isClosing()) failures.push(`${url.href}: ${String(error)}`);
      return route.abort().catch(() => undefined);
    }
  });
}
async function noOverflow(page: Page) {
  const size = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    root: document.getElementById("root")?.scrollWidth ?? 0,
  }));
  for (const key of ["document", "body", "root"] as const)
    expect(size[key], `${key} has no horizontal overflow`).toBeLessThanOrEqual(
      size.viewport + 1
    );
}
async function visibleLink(
  link: Locator,
  href: string,
  page: Page,
  sameHost = false
) {
  expect(await link.count()).toBe(1);
  expect(await link.isVisible()).toBe(true);
  expect(await link.getAttribute("href")).toBe(href);
  expect(await link.getAttribute("target")).not.toBe("_blank");
  if (sameHost)
    expect(
      await link.evaluate((el: HTMLAnchorElement) => new URL(el.href).origin)
    ).toBe(new URL(page.url()).origin);
}
async function decode(image: Locator) {
  await image.waitFor({ state: "visible", timeout: TIMEOUT });
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(
      () =>
        image.evaluate(
          (el: HTMLImageElement) =>
            el.complete && el.naturalWidth > 0 && el.naturalHeight > 0
        ),
      { timeout: TIMEOUT }
    )
    .toBe(true);
  await image.evaluate(async (el: HTMLImageElement) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        el.decode(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(
            () => reject(new Error("Artwork decode timed out")),
            90_000
          );
        }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  });
}
async function fullCanvas(
  image: Locator,
  src: string,
  width: number,
  height: number,
  displayWidth: number
) {
  expect(await image.count()).toBe(1);
  expect(await image.getAttribute("src")).toBe(src);
  expect(await image.getAttribute("width")).toBe(String(width));
  expect(await image.getAttribute("height")).toBe(String(height));
  expect(await image.getAttribute("decoding")).toBe("async");
  await decode(image);
  const geometry = await image.evaluate((el: HTMLImageElement) => {
    const rect = el.getBoundingClientRect(),
      css = getComputedStyle(el);
    const clipping: string[] = [];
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
    }
    return {
      naturalWidth: el.naturalWidth,
      naturalHeight: el.naturalHeight,
      width: rect.width,
      height: rect.height,
      left: rect.left,
      right: rect.right,
      fit: css.objectFit,
      transform: css.transform,
      currentSrc: el.currentSrc,
      clipping,
    };
  });
  expect(geometry.naturalWidth).toBe(width);
  expect(geometry.naturalHeight).toBe(height);
  expect(geometry.width).toBeCloseTo(displayWidth, 0);
  expect(
    geometry.width / geometry.height,
    "Entire original pose remains contained, not cropped"
  ).toBeCloseTo(width / height, 3);
  expect(geometry.fit).toBe("contain");
  expect(geometry.transform).toBe("none");
  expect(geometry.clipping).toEqual([]);
  expect(geometry.left).toBeGreaterThanOrEqual(-1);
  expect(geometry.right).toBeLessThanOrEqual(
    image.page().viewportSize()!.width + 1
  );
  expect(new URL(geometry.currentSrc).pathname).toBe(
    new URL(src, CENTRAL).pathname
  );
  return geometry;
}
async function originalMenus(page: Page, item: Case) {
  const stack = page.getByTestId("hub-navigation-stack"),
    main = page.getByTestId("ability-main-menu"),
    hub = page.getByTestId("hub-website-header");
  await main.waitFor({ state: "visible" });
  await hub.waitFor({ state: "visible" });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  expect(await stack.count()).toBe(1);
  expect(
    await stack
      .locator("header")
      .evaluateAll(headers => headers.map(el => el.dataset.testid))
  ).toEqual(["ability-main-menu", "hub-website-header"]);
  expect(await hub.getAttribute("data-hub-website")).toBe(KEY);
  expect(await page.locator("html").getAttribute("data-hub-menus")).toBe(
    "stacked"
  );
  for (const header of [main, hub])
    expect(await header.evaluate(el => getComputedStyle(el).position)).toBe(
      "fixed"
    );
  const a = (await main.boundingBox())!,
    b = (await hub.boundingBox())!;
  expect(a.y).toBeCloseTo(0, 1);
  expect(a.height).toBeCloseTo(56, 1);
  expect(b.y).toBeCloseTo(56, 1);
  expect(b.height).toBeCloseTo(88, 1);
  expect(a.y + a.height).toBeLessThanOrEqual(b.y + 0.5);
  expect(b.y + b.height).toBeCloseTo(144, 1);
  expect(
    await page
      .locator("main")
      .evaluate(el => parseFloat(getComputedStyle(el).paddingTop))
  ).toBe(144);
  expect(
    (await page.locator("main h1").boundingBox())!.y
  ).toBeGreaterThanOrEqual(144);
  await visibleLink(
    main.getByRole("link", { name: "Ability Village home", exact: true }),
    `${CENTRAL}/`,
    page
  );
  await visibleLink(
    hub.getByRole("link", {
      name: `${NAME} home — Ability Village`,
      exact: true,
    }),
    item.alias ? "/" : "/self-advocates",
    page,
    true
  );
  const topbar = hub.getByTestId("hub-website-topbar");
  await visibleLink(
    topbar.getByRole("link", { name: "Home", exact: true }),
    `${CENTRAL}/`,
    page
  );
  await visibleLink(
    topbar.getByRole("link", { name: "All Ability Village hubs", exact: true }),
    `${CENTRAL}/hubs`,
    page
  );
  await visibleLink(
    topbar.getByRole("link", { name: "Urgent support", exact: true }),
    CRISIS,
    page,
    true
  );
  // Open only navigation on phone; never follow a learner or other page route.
  const phone = item.width === 390;
  const toggle = hub.getByRole("button", {
    name: `Open ${NAME} navigation`,
    exact: true,
  });
  if (phone) await toggle.click();
  const nav = hub.getByRole("navigation", {
    name: `${NAME} ${phone ? "mobile" : "primary"} navigation`,
    exact: true,
  });
  await nav.waitFor({ state: "visible" });
  for (const link of OWN_NAV)
    await visibleLink(
      nav.getByRole("link", { name: link.label, exact: true }),
      link.href,
      page,
      true
    );
  if (phone) {
    await page.keyboard.press("Escape");
    await hub.getByTestId("hub-website-menu").waitFor({ state: "hidden" });
  }
  await noOverflow(page);
  return { main: a, hub: b, total: b.y + b.height };
}
async function retainedLandingContent(page: Page) {
  const main = page.locator("main"),
    entry = page.getByTestId("self-advocacy-learning-entry"),
    finder = page.getByTestId("practical-tool-finder");
  expect(await entry.count()).toBe(1);
  expect(await finder.count()).toBe(1);
  expect(await finder.getAttribute("data-variant")).toBe("links");
  expect(
    await finder
      .getByRole("searchbox", { name: "Search practical tools", exact: true })
      .isVisible()
  ).toBe(true);
  expect(await finder.getByRole("searchbox").inputValue()).toBe("");
  expect(
    await finder.getByTestId("practical-tool-result-count").innerText()
  ).toMatch(/5 of 5 practical tools match/);
  expect(await finder.getByTestId("practical-tool-result").count()).toBe(5);
  for (const tool of SELF_ADVOCACY_PRACTICAL_TOOLS)
    await visibleLink(
      finder.getByRole("link", { name: tool.title, exact: true }),
      practicalToolHref(tool.id),
      page,
      true
    );
  for (const category of PRACTICAL_TOOL_CATEGORIES)
    expect(
      await finder
        .getByRole("button", {
          name: new RegExp(
            `^${category.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\(`
          ),
        })
        .isVisible()
    ).toBe(true);
  const topics = entry.getByRole("navigation", {
    name: "Self-advocacy learning chapters",
    exact: true,
  });
  expect(await topics.locator("a").count()).toBe(12);
  for (const chapter of SELF_ADVOCACY_CHAPTERS) {
    const link = topics.locator(`a[data-chapter-id="${chapter.id}"]`);
    await visibleLink(link, selfAdvocacyChapterHref(chapter.id), page, true);
    expect(await link.innerText()).toContain(
      getSelfAdvocacyChapterCopy(chapter.id)!.label
    );
  }
  const choices = main.getByRole("navigation", {
    name: "What do you need today?",
    exact: true,
  });
  expect(await choices.locator("a").count()).toBe(6);
  for (const choice of SELF_ADVOCACY_TODAY_CHOICES) {
    const link = choices.locator(`a[href="${choice.href}"]`);
    await visibleLink(link, choice.href, page, true);
    expect(await link.innerText()).toContain(choice.label);
  }
  // The optional communication card lives on finding-my-voice, not on the root.
  // Retain its existing topic/choice entry and optional-use copy; do not visit or edit it.
  const communication = topics.locator('a[data-chapter-id="finding-my-voice"]');
  expect(await communication.getAttribute("href")).toBe(
    "/self-advocates/learning/finding-my-voice"
  );
  expect(await entry.innerText()).toContain(
    "Skip anything you don’t want to do."
  );
  expect(await entry.innerText()).toContain(
    "No required order or completion target."
  );
  for (const heading of [
    "Meet Sue Bayley",
    "In Our Own Words",
    "Find support near you",
  ])
    expect(
      await main
        .getByRole("heading", { name: heading, exact: true })
        .isVisible()
    ).toBe(true);
  await visibleLink(
    main.getByRole("link", {
      name: "Open My Life Plan Organizer",
      exact: true,
    }),
    "/tools/my-life-plan",
    page,
    true
  );
  await visibleLink(
    main.getByRole("link", {
      name: "Need urgent support? Go to the crisis guide",
      exact: true,
    }),
    CRISIS,
    page,
    true
  );
  await visibleLink(
    main.getByRole("link", {
      name: "Urgent support: go to the crisis guide",
      exact: true,
    }),
    CRISIS,
    page,
    true
  );
  await noOverflow(page);
  return {
    tools: 5,
    topicChoices: 12,
    todayChoices: 6,
    communicationCardEntry: await communication.getAttribute("href"),
  };
}

(ENABLED ? describe : describe.skip)(
  "Neurodiversity Ollie replacement: only self-advocates main/exact alias at 1280/390",
  () => {
    beforeAll(async () => {
      const upstream = new URL(BASE);
      expect(["http:", "https:"]).toContain(upstream.protocol);
      expect(upstream.pathname + upstream.search + upstream.hash).toBe("/");
      expect(upstream.username + upstream.password).toBe("");
      if (!LIVE)
        expect(
          /(?:^|\.)abilityvillage\.com$/.test(upstream.hostname),
          "Use exact https://abilityvillage.com for production; otherwise an approved preview origin"
        ).toBe(false);
      expect(CASES).toHaveLength(4);
      expect(getHubWebsite(ALIAS)?.key).toBe(KEY);
      expect(hubWebsiteContent[KEY]).toMatchObject({
        name: NAME,
        landingTitle: TITLE,
        rootPath: "/self-advocates",
        crisisHref: CRISIS,
      });
      expect(hubWebsiteContent[KEY].navigation).toEqual(OWN_NAV);
      const asset = getHubOllie(KEY)!;
      expect(asset).toMatchObject({
        sourceId: "user-upload:pasted_file_CDJDyC_image.png",
        sourceFilename: "pasted_file_CDJDyC_image.png",
        width: 800,
        height: 960,
      });
      expect(asset.compactSrc).toBeTruthy();
      expect(asset.src).not.toBe(
        "/manus-storage/ollie-self-advocates-hero_dad72acc.webp"
      );
      expect(asset.compactSrc).not.toBe(
        "/manus-storage/ollie-self-advocates-compact_8100c8fb.webp"
      );
      expect(asset.alt).toMatch(/Ollie(?: the)? Otter/i);
      expect(asset.alt).toMatch(/mascot/i);
      expect(asset.variant).not.toBe("standard");
      // Non-target hub stays on its original asset; no fifth browser journey.
      expect(getHubOllie("autism-neurodiversity")).toMatchObject({
        src: "/manus-storage/ollie-autism-neurodiversity-hero_a8e46077.webp",
        compactSrc:
          "/manus-storage/ollie-autism-neurodiversity-compact_0e8ca187.webp",
        sourceId: "1HCDuYXepFtxAmRHB7kixCHvt0rd24nyn",
      });
      expect(getHubBadge(KEY)).toMatchObject({
        src: ORIGINAL_BADGE,
        alt: ORIGINAL_BADGE_ALT,
        width: 640,
        height: 640,
      });
      expect(SELF_ADVOCACY_CHAPTERS).toHaveLength(12);
      expect(SELF_ADVOCACY_PRACTICAL_TOOLS).toHaveLength(5);
      await externalOutputDirectory();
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

    for (const item of CASES)
      it(`${item.id}: decoded new hero/110px footer, full pose, original badge/navigation/content`, async () => {
        const context = await browser!.newContext({
          viewport: {
            width: item.width,
            height: item.width === 390 ? 844 : 900,
          },
          hasTouch: item.width === 390,
          reducedMotion: "reduce",
          serviceWorkers: "block",
        });
        // Deliberately no ignoreHTTPSErrors, certificate flags, storage overrides or production routes.
        const proxyFailures: string[] = [],
          proxied: string[] = [],
          pageErrors: string[] = [],
          consoleErrors: string[] = [],
          screenshots: string[] = [];
        let closing = false;
        if (!LIVE && item.alias)
          await previewAliasProxy(
            context,
            proxyFailures,
            proxied,
            () => closing
          );
        const page = await context.newPage();
        page.setDefaultTimeout(30_000);
        page.on("pageerror", error => pageErrors.push(error.message));
        page.on("console", message => {
          if (message.type() === "error") consoleErrors.push(message.text());
        });
        const prefix = `${LIVE ? "production" : "preview"}-${item.id}`;
        const evidence: Record<string, unknown> = {
          item,
          requestedUrl: rootURL(item),
          mode: LIVE
            ? "production-direct-trusted-https-no-interception"
            : item.alias
              ? "preview-exact-alias-documented-proxy"
              : "preview-direct",
          baseURL: BASE,
          sourceId: "user-upload:pasted_file_CDJDyC_image.png",
        };
        try {
          console.log(`Checking ${prefix}: ${rootURL(item)}`);
          const response = await page.goto(rootURL(item), {
            waitUntil: "domcontentloaded",
            timeout: TIMEOUT,
          });
          expect(response?.ok()).toBe(true);
          await page
            .getByRole("heading", { level: 1, name: TITLE, exact: true })
            .waitFor({ state: "visible", timeout: TIMEOUT });
          expect(await page.locator("h1").count()).toBe(1);
          expect(page.url()).toBe(rootURL(item));
          await expect.poll(() => page.title()).toBe(TITLE);
          await expect
            .poll(() =>
              page.locator('head link[rel="canonical"]').getAttribute("href")
            )
            .toBe(`${CENTRAL}/self-advocates`);
          evidence.navigation = await originalMenus(page, item);
          const asset = getHubOllie(KEY)!,
            hero = page.getByTestId("hub-image-header"),
            image = hero.getByTestId("hub-ollie-image");
          expect(await hero.count()).toBe(1);
          expect(await page.getByTestId("hub-ollie-image").count()).toBe(1);
          expect(await hero.getByTestId("hub-header-image").count()).toBe(0);
          expect(await image.getAttribute("alt")).toBe(asset.alt);
          expect(await image.getAttribute("loading")).toBe("eager");
          evidence.hero = await fullCanvas(
            image,
            asset.src,
            800,
            960,
            item.width === 1280 ? 360 : 240
          );
          const badge = hero.getByTestId("hub-badge-self-advocates");
          expect(await badge.count()).toBe(1);
          expect(await badge.getAttribute("src")).toBe(ORIGINAL_BADGE);
          expect(await badge.getAttribute("alt")).toBe(ORIGINAL_BADGE_ALT);
          await decode(badge);
          expect(
            await badge.evaluate((el: HTMLImageElement) => [
              el.naturalWidth,
              el.naturalHeight,
            ])
          ).toEqual([640, 640]);
          for (const action of hubWebsiteContent[KEY].actions)
            await visibleLink(
              hero.getByRole("link", { name: action.label, exact: true }),
              action.href,
              page,
              true
            );
          await visibleLink(
            hero.getByRole("link", {
              name: "Need urgent support? Go straight to help",
              exact: true,
            }),
            CRISIS,
            page,
            true
          );
          await noOverflow(page);
          const heroPath = `${OUTPUT}/${prefix}-full-hero.png`;
          await hero.screenshot({
            path: heroPath,
            animations: "disabled",
            timeout: TIMEOUT,
          });
          screenshots.push(heroPath);
          evidence.retainedContent = await retainedLandingContent(page);
          const footer = page.getByTestId("hub-website-footer"),
            compact = footer.getByTestId("ollie-footer-image"),
            footerLink = footer.getByTestId("ollie-footer-link");
          expect(await footer.count()).toBe(1);
          expect(await footer.getAttribute("data-hub-website")).toBe(KEY);
          expect(await compact.getAttribute("loading")).toBe("lazy");
          expect(await compact.getAttribute("alt")).toBe("");
          expect(await compact.getAttribute("aria-hidden")).toBe("true");
          evidence.footer = await fullCanvas(
            compact,
            asset.compactSrc!,
            320,
            384,
            110
          );
          await visibleLink(footerLink, `${CENTRAL}/about#meet-ollie`, page);
          expect(await footerLink.getAttribute("aria-label")).toMatch(
            /Ollie.*mascot/i
          );
          expect((await footerLink.boundingBox())!.width).toBeCloseTo(128, 0);
          await visibleLink(
            footer.getByRole("link", {
              name: `${NAME} website home`,
              exact: true,
            }),
            item.alias ? "/" : "/self-advocates",
            page,
            true
          );
          await visibleLink(
            footer.getByRole("link", { name: "Urgent support", exact: true }),
            CRISIS,
            page,
            true
          );
          const hubs = footer.getByTestId("footer-hub-navigation");
          expect(await hubs.getAttribute("aria-label")).toBe(
            "All Ability Village hubs"
          );
          expect(await hubs.locator("a").count()).toBe(30);
          for (const hub of FOOTER_HUBS)
            await visibleLink(
              hubs.getByRole("link", { name: hub.name, exact: true }),
              hub.key === KEY
                ? item.alias
                  ? "/"
                  : "/self-advocates"
                : hub.href,
              page
            );
          await noOverflow(page);
          const footerPath = `${OUTPUT}/${prefix}-full-footer.png`;
          await footer.screenshot({
            path: footerPath,
            animations: "disabled",
            timeout: TIMEOUT,
          });
          screenshots.push(footerPath);
          expect(proxyFailures).toEqual([]);
          if (LIVE || !item.alias) expect(proxied).toEqual([]);
          else expect(proxied).toContain(`https://${ALIAS}/`);
          expect(pageErrors, "No uncaught runtime errors").toEqual([]);
          expect(
            consoleErrors.filter(message =>
              /(?:TypeError|ReferenceError|SyntaxError|RangeError|Uncaught|Minified React error|Maximum update depth)/i.test(
                message
              )
            ),
            "No console-reported application runtime errors"
          ).toEqual([]);
          expect(page.url()).toBe(rootURL(item));
          expect(await page.locator('[role="dialog"]:visible').count()).toBe(0);
          evidence.passed = true;
        } catch (error) {
          evidence.passed = false;
          evidence.failure =
            error instanceof Error
              ? error.stack || error.message
              : String(error);
          const failurePath = `${OUTPUT}/${prefix}-failure.png`;
          await page
            .screenshot({
              path: failurePath,
              animations: "disabled",
              timeout: 15_000,
            })
            .then(() => screenshots.push(failurePath))
            .catch(() => undefined);
          throw error;
        } finally {
          closing = true;
          Object.assign(evidence, {
            finalUrl: page.url(),
            screenshots,
            proxyFailures,
            proxied,
            pageErrors,
            consoleErrors,
            finishedAt: new Date().toISOString(),
          });
          try {
            await writeFile(
              `${OUTPUT}/${prefix}-evidence.json`,
              JSON.stringify(evidence, null, 2) + "\n"
            );
          } finally {
            if (!LIVE && item.alias)
              await context.unrouteAll({ behavior: "ignoreErrors" });
            await context.close();
          }
        }
      }, 240_000);
  }
);
