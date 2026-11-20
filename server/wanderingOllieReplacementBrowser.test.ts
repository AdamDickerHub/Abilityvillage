import { mkdir, writeFile } from "node:fs/promises";
import {
  chromium,
  type Browser,
  type Locator,
  type Page,
} from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { getHubOllie } from "../shared/hubOllies";
import { getHubBadge } from "../shared/hubBadges";
import { ADDITIONAL_HUB_BY_ID } from "../shared/additionalHubContent";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";

/** Authored only: no browser/test/build execution, original upload never reopened.
 * Preview (already running): TEST_BASE_URL=http://localhost:3000 pnpm exec vitest run server/wanderingOllieReplacementBrowser.test.ts --reporter=verbose
 * Live: LIVE_WANDERING_OLLIE=1 TEST_BASE_URL=https://abilityvillage.com pnpm exec vitest run server/wanderingOllieReplacementBrowser.test.ts --reporter=verbose
 * Optional CHROMIUM_PATH=/usr/bin/chromium. Exactly two cases, 1280px and 390px.
 * No proxy, route fulfillment, synthetic fixtures, TLS bypass, forms, checklist
 * changes, downloads, sign-in or submissions. Existing absolute Home/hubs links
 * are followed to actual public HTTPS even in preview; own guides/urgent stay on
 * the original host. Other 29 hubs/program mascots are source-audited separately.
 * Screenshots/JSON are written only outside the project, to OUTPUT below.
 */
const CENTRAL = "https://abilityvillage.com";
const LIVE = process.env.LIVE_WANDERING_OLLIE === "1";
const BASE = (
  process.env.TEST_BASE_URL || (LIVE ? CENTRAL : "http://localhost:3000")
).replace(/\/$/, "");
const OUTPUT = "/home/ubuntu/reports/wandering-ollie-replacement-2026-11-20";
const NOTE =
  "The phone number, location and ID on Ollie’s sign are examples only—not real contact details.";
const TITLE = "Wandering & Elopement Safety";
const data = ADDITIONAL_HUB_BY_ID.get("wandering-safety")!;
const website = hubWebsiteContent["wandering-safety"];
const art = getHubOllie("wandering-safety")!;
const resourceURLs = [
  "https://www.nia.nih.gov/health/alzheimers-changes-behavior-and-communication/coping-alzheimers-behaviors-wandering-and",
  "https://www.alz.org/help-support/caregiving/stages-behaviors/wandering",
  "https://www.missingkids.org/theissues/autism",
];
let browser: Browser;

beforeAll(async () => {
  const origin = new URL(BASE);
  expect(origin.pathname).toBe("/");
  expect(origin.search + origin.hash + origin.username + origin.password).toBe(
    ""
  );
  if (LIVE)
    expect(
      origin.origin,
      "Live uses actual public HTTPS, never a preview"
    ).toBe(CENTRAL);
  else
    expect(
      origin.hostname === "abilityvillage.com" ||
        origin.hostname.endsWith(".abilityvillage.com"),
      "Public hosts require LIVE_WANDERING_OLLIE=1"
    ).toBe(false);
  expect(art.sourceId).toBe("user-upload:pasted_file_tZ5B0P_image.png");
  expect(art.sourceFilename).toBe("pasted_file_tZ5B0P_image.png");
  expect(art.src).not.toBe(
    "/manus-storage/ollie-wandering-safety-hero_026d7d42.webp"
  );
  expect(art.compactSrc).not.toBe(
    "/manus-storage/ollie-wandering-safety-compact_8728213c.webp"
  );
  expect(art.compactSrc).toBeTruthy();
  expect(art.compactSrc).not.toBe(art.src);
  expect([
    art.width,
    art.height,
    art.compactWidth ?? 320,
    art.compactHeight ?? 384,
  ]).toEqual([800, 960, 320, 384]);
  expect(data.name).toBe(TITLE);
  expect(data.resources.map(item => item.url)).toEqual(resourceURLs);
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

function prohibited(url: URL, method: string) {
  let path = url.pathname + url.search;
  try {
    path = decodeURIComponent(path);
  } catch {
    /* preserve malformed URL */
  }
  return (
    !["GET", "HEAD"].includes(method) ||
    /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net|facebook\.net|hotjar\.com|clarity\.ms|segment\.(?:com|io)|mixpanel\.com|amplitude\.com|plausible\.io)$/.test(
      url.hostname
    ) ||
    /(?:^|\/)(?:__manus__|__debug__|__test__|_debug|debug|synthetic|testing|test|seed|umami|collect|analytics|telemetry|pixel)(?:\/|[?]|$)/i.test(
      path
    ) ||
    /(?:pageInterest\.(?:record|recordView)|overview\.track|onePagerInsights\.(?:record|track)|clientTelemetry\.|hubTaskInsights\.(?:record|track))/i.test(
      path
    ) ||
    /\/api\/trpc\/.*(?:[.,/])(?:record\w*|track\w*|create|update|delete|remove|insert|upsert|mutate|save|write|submit|send|publish|seed|synthetic|debug)(?:[.,/?]|$)/i.test(
      path
    )
  );
}
async function noOverflow(page: Page) {
  const size = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    html: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    root: document.getElementById("root")?.scrollWidth ?? 0,
  }));
  for (const key of ["html", "body", "root"] as const)
    expect(size[key], `${key} fits viewport`).toBeLessThanOrEqual(
      size.viewport + 1
    );
}
async function imageEvidence(
  image: Locator,
  src: string,
  width: number,
  height: number,
  alt: string,
  renderedWidth: number
) {
  expect(await image.count()).toBe(1);
  await image.waitFor({ state: "visible" });
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(
      () =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0
        ),
      { timeout: 90_000 }
    )
    .toBe(true);
  await image.evaluate(async (el: HTMLImageElement) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        el.decode(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(
            () => reject(new Error("Image decode timed out")),
            90_000
          );
        }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  });
  expect(await image.getAttribute("src")).toBe(src);
  expect(await image.getAttribute("alt")).toBe(alt);
  expect(
    await image.getAttribute("width"),
    "Intrinsic width reserves full-pose layout space"
  ).toBe(String(width));
  expect(
    await image.getAttribute("height"),
    "Intrinsic height reserves full-pose layout space"
  ).toBe(String(height));
  const measured = await image.evaluate((el: HTMLImageElement) => {
    const rect = el.getBoundingClientRect(),
      css = getComputedStyle(el),
      clipping: string[] = [];
    for (
      let node: HTMLElement | null = el;
      node && node !== document.documentElement;
      node = node.parentElement
    ) {
      const box = node.getBoundingClientRect(),
        style = getComputedStyle(node);
      if (
        ["hidden", "clip", "auto", "scroll"].includes(style.overflowX) &&
        (rect.left < box.left - 1 || rect.right > box.right + 1)
      )
        clipping.push(`${node.tagName}:x`);
      if (
        ["hidden", "clip", "auto", "scroll"].includes(style.overflowY) &&
        (rect.top < box.top - 1 || rect.bottom > box.bottom + 1)
      )
        clipping.push(`${node.tagName}:y`);
      if (style.clipPath !== "none") clipping.push(`${node.tagName}:clip-path`);
    }
    return {
      naturalWidth: el.naturalWidth,
      naturalHeight: el.naturalHeight,
      currentSrc: el.currentSrc,
      width: rect.width,
      height: rect.height,
      left: rect.left,
      right: rect.right,
      fit: css.objectFit,
      position: css.position,
      clipping,
    };
  });
  expect([measured.naturalWidth, measured.naturalHeight]).toEqual([
    width,
    height,
  ]);
  expect(measured.currentSrc).toBe(new URL(src, image.page().url()).href);
  expect(measured.fit).toBe("contain");
  expect(measured.position).not.toMatch(/absolute|fixed|sticky/);
  if (renderedWidth === 110) expect(measured.width).toBeCloseTo(110, 0);
  else {
    expect(measured.width).toBeGreaterThanOrEqual(239);
    expect(measured.width).toBeLessThanOrEqual(renderedWidth + 1);
  }
  expect(measured.height).toBeGreaterThan(0);
  expect(measured.width / measured.height).toBeCloseTo(width / height, 3);
  expect(
    measured.clipping,
    "No cropping of ears, waving hand, sign, feet or tail"
  ).toEqual([]);
  expect(measured.left).toBeGreaterThanOrEqual(-1);
  expect(measured.right).toBeLessThanOrEqual(
    image.page().viewportSize()!.width + 1
  );
  await noOverflow(image.page());
  return measured;
}
async function stack(page: Page) {
  const main = page.getByTestId("ability-main-menu"),
    hub = page.getByTestId("hub-website-header");
  await main.waitFor({ state: "visible" });
  await hub.waitFor({ state: "visible" });
  await expect
    .poll(() =>
      page
        .locator("main")
        .evaluate(el => parseFloat(getComputedStyle(el).paddingTop))
    )
    .toBe(144);
  expect(
    await page
      .getByTestId("hub-navigation-stack")
      .locator("header")
      .evaluateAll(items => items.map(el => el.dataset.testid))
  ).toEqual(["ability-main-menu", "hub-website-header"]);
  expect(await page.locator("html").getAttribute("data-hub-menus")).toBe(
    "stacked"
  );
  for (const [header, top, height] of [
    [main, 0, 56],
    [hub, 56, 88],
  ] as const) {
    expect(await header.evaluate(el => getComputedStyle(el).position)).toBe(
      "fixed"
    );
    const box = (await header.boundingBox())!;
    expect(box.y).toBeCloseTo(top, 1);
    expect(box.height).toBeCloseTo(height, 1);
  }
  expect(
    (await page
      .getByRole("heading", { level: 1, name: TITLE, exact: true })
      .boundingBox())!.y
  ).toBeGreaterThanOrEqual(144);
  const logo = main.getByRole("link", {
    name: "Ability Village home",
    exact: true,
  });
  expect(await logo.getAttribute("href")).toBe(`${CENTRAL}/`);
  expect(await logo.locator("svg.lucide-accessibility").count()).toBe(1);
  expect(await logo.locator("img").count()).toBe(0);
  expect(
    await hub
      .getByRole("link", {
        name: `${TITLE} home — Ability Village`,
        exact: true,
      })
      .getAttribute("href")
  ).toBe(data.rootPath);
  expect(
    await page
      .locator(
        "header [data-testid*='ollie'], [role='dialog'] [data-testid*='ollie']"
      )
      .count()
  ).toBe(0);
  await noOverflow(page);
  return { main, hub };
}
async function destination(page: Page, url: string, heading: string) {
  await page.waitForURL(url, {
    waitUntil: "domcontentloaded",
    timeout: 90_000,
  });
  await page
    .getByRole("heading", { level: 1, name: heading, exact: true })
    .waitFor({ state: "visible", timeout: 90_000 });
  expect(page.url()).toBe(url);
  expect(await page.getByTestId("hub-navigation-stack").count()).toBe(0);
  await page.getByTestId("ability-main-header").waitFor({ state: "visible" });
  await noOverflow(page);
}

describe("Wandering Safety supplied Ollie replacement: narrow real-image/read-only journeys", () => {
  for (const width of [1280, 390])
    it(`${width}px: supplied full pose/compact, sample note, original content and menus`, async () => {
      const context = await browser.newContext({
        viewport: { width, height: width === 390 ? 844 : 900 },
        hasTouch: width === 390,
        reducedMotion: "reduce",
        serviceWorkers: "block",
      });
      const blocked: string[] = [],
        errors: string[] = [],
        navigations: string[] = [],
        screenshots: string[] = [];
      const measurements: Record<string, unknown> = {};
      let passed = false,
        failure: string | undefined;
      await context.route("**/*", route => {
        const req = route.request();
        if (prohibited(new URL(req.url()), req.method())) {
          blocked.push(`${req.method()} ${req.url()}`);
          return route.abort("blockedbyclient");
        }
        return route.continue(); // Genuine responses only; no proxy or TLS bypass.
      });
      const page = await context.newPage();
      page.setDefaultTimeout(30_000);
      page.setDefaultNavigationTimeout(90_000);
      page.on("pageerror", error => errors.push(error.message));
      page.on("framenavigated", frame => {
        if (frame === page.mainFrame()) navigations.push(frame.url());
      });
      const prefix = `${LIVE ? "live" : "preview"}-${width}`;
      const capture = async (name: string, target: Page | Locator = page) => {
        const path = `${OUTPUT}/${prefix}-${name}.png`;
        await target.screenshot({
          path,
          animations: "disabled",
          timeout: 30_000,
        });
        screenshots.push(path);
      };
      try {
        const response = await page.goto(`${BASE}${data.rootPath}`, {
          waitUntil: "domcontentloaded",
        });
        expect(response?.status()).toBe(200);
        await page
          .getByRole("heading", { level: 1, name: TITLE, exact: true })
          .waitFor({ state: "visible" });
        expect(page.url()).toBe(`${BASE}${data.rootPath}`);
        const { main, hub } = await stack(page);
        await capture("stacked-landing");
        const hero = page.getByTestId("hub-image-header");
        measurements.hero = await imageEvidence(
          hero.getByTestId("hub-ollie-image"),
          art.src,
          art.width,
          art.height,
          art.alt,
          width === 390 ? 240 : 360
        );
        const note = hero
          .locator("figcaption")
          .getByTestId("hub-ollie-artwork-note");
        expect(await note.count()).toBe(1);
        expect(await note.innerText()).toBe(NOTE);
        expect(
          await note.isVisible(),
          "Sample sign details are visibly disclosed, not alt-only"
        ).toBe(true);
        const badge = getHubBadge("wandering-safety")!;
        expect(
          await hero
            .getByTestId("hub-badge-wandering-safety")
            .getAttribute("src")
        ).toBe(badge.src);
        expect(await hero.getByText(data.intro, { exact: true }).count()).toBe(
          1
        );
        await capture("full-pose-and-example-note", hero);
        const urgent = page.getByTestId("additional-hub-urgent-support");
        expect(
          await urgent.getByText(data.urgentNote, { exact: true }).count()
        ).toBe(1);
        expect(await urgent.innerText()).toContain(
          "General information, not individual advice. This website does not monitor safety or provide emergency response."
        );
        expect(await urgent.getByRole("link").getAttribute("href")).toBe(
          "/crisis-support"
        );
        for (const text of [data.why, data.scopeNote])
          expect(await page.getByText(text, { exact: true }).count()).toBe(1);
        expect(
          await page.locator(`time[datetime='${data.reviewedAt}']`).count()
        ).toBe(1);
        const resources = page.getByTestId("additional-hub-resources");
        expect(await resources.locator("article").count()).toBe(3);
        expect(
          await resources
            .locator("article h3 a")
            .evaluateAll(items => items.map(el => el.getAttribute("href")))
        ).toEqual(resourceURLs);
        for (const resource of data.resources) {
          const article = resources
            .locator("article")
            .filter({
              has: page.getByRole("link", {
                name: resource.title,
                exact: true,
              }),
            });
          expect(
            await article
              .locator("a")
              .evaluateAll(items => items.map(el => el.getAttribute("href")))
          ).toEqual([resource.url, resource.url]);
          for (const text of [
            resource.description,
            resource.publisher,
            resource.scope,
            resource.costNote,
            resource.connection,
          ])
            expect(await article.getByText(text, { exact: true }).count()).toBe(
              1
            );
        }
        const checklist = page.getByTestId("additional-hub-checklist");
        expect(await checklist.getByRole("checkbox").count()).toBe(3);
        expect(
          await checklist
            .locator("textarea, input:not([type='checkbox'])")
            .count()
        ).toBe(0);
        expect(
          await checklist
            .locator("label")
            .evaluateAll(items => items.map(el => el.textContent?.trim()))
        ).toEqual(
          data.planningSteps.map((task, index) => `${index + 1}. ${task}`)
        );
        for (const checkbox of await checklist.getByRole("checkbox").all())
          expect(await checkbox.isChecked()).toBe(false);
        const footer = page.getByTestId("hub-website-footer");
        measurements.compact = await imageEvidence(
          footer.getByTestId("ollie-footer-image"),
          art.compactSrc!,
          art.compactWidth ?? 320,
          art.compactHeight ?? 384,
          "",
          110
        );
        expect(
          await footer
            .getByTestId("ollie-footer-image")
            .getAttribute("aria-hidden")
        ).toBe("true");
        expect(
          await footer.getByTestId("ollie-footer-link").getAttribute("href")
        ).toBe(`${CENTRAL}/about#meet-ollie`);
        const footerPaths = await footer
          .getByTestId("footer-hub-navigation")
          .locator("a")
          .evaluateAll(items =>
            items.map(el => new URL((el as HTMLAnchorElement).href).pathname)
          );
        expect(footerPaths).toHaveLength(30);
        expect([...footerPaths].sort()).toEqual(
          HUB_ARCHITECTURE.map(item => item.rootPath).sort()
        );
        await capture("compact-footer", footer);
        await page.evaluate(() =>
          window.scrollTo({ top: 0, behavior: "instant" })
        );
        const topbar = hub.getByTestId("hub-website-topbar");
        for (const [name, href] of [
          ["Home", `${CENTRAL}/`],
          ["All Ability Village hubs", `${CENTRAL}/hubs`],
          ["Urgent support", website.crisisHref],
        ])
          expect(
            await topbar
              .getByRole("link", { name, exact: true })
              .getAttribute("href")
          ).toBe(href);
        expect(new URL(website.crisisHref, page.url()).origin).toBe(
          new URL(BASE).origin
        );
        let navigation: Locator;
        if (width === 390) {
          await hub
            .getByRole("button", {
              name: `Open ${TITLE} navigation`,
              exact: true,
            })
            .click();
          navigation = hub.getByRole("navigation", {
            name: `${TITLE} mobile navigation`,
            exact: true,
          });
        } else
          navigation = hub.getByRole("navigation", {
            name: `${TITLE} primary navigation`,
            exact: true,
          });
        for (const item of website.navigation) {
          expect(
            await navigation
              .getByRole("link", { name: item.label, exact: true })
              .getAttribute("href")
          ).toBe(item.href);
          expect(new URL(item.href, page.url()).origin).toBe(
            new URL(BASE).origin
          );
        }
        await navigation
          .getByRole("link", { name: "Start here", exact: true })
          .click();
        await page.waitForURL(`${BASE}${data.rootPath}#start-here`);
        const anchor = page.locator("h2#start-here");
        await expect
          .poll(() => anchor.evaluate(el => el === document.activeElement))
          .toBe(true);
        await expect
          .poll(() => anchor.evaluate(el => el.getBoundingClientRect().top))
          .toBeGreaterThanOrEqual(144);
        await capture("start-here-anchor-clearance");
        await hub
          .getByRole("link", {
            name: `${TITLE} home — Ability Village`,
            exact: true,
          })
          .click();
        await page.waitForURL(`${BASE}${data.rootPath}`);
        await stack(page);
        if (width === 390) {
          const toggle = main.getByRole("button", {
            name: "Open main menu",
            exact: true,
          });
          await toggle.click();
          const drawer = page.getByRole("dialog", {
            name: "Main menu",
            exact: true,
          });
          await drawer.waitFor({ state: "visible" });
          expect(
            await drawer
              .getByRole("link", { name: "Home", exact: true })
              .getAttribute("href")
          ).toBe(`${CENTRAL}/`);
          expect(
            await drawer
              .getByRole("link", { name: "Explore Our Hubs", exact: true })
              .getAttribute("href")
          ).toBe(`${CENTRAL}/hubs`);
          await noOverflow(page);
          await capture("mobile-main-drawer");
          await page.keyboard.press("Escape");
          await drawer.waitFor({ state: "detached" });
          expect(
            await toggle.evaluate(el => el === document.activeElement)
          ).toBe(true);
          expect(await toggle.getAttribute("aria-expanded")).toBe("false");
        } else {
          const nav = main.getByRole("navigation", {
            name: "Primary navigation",
            exact: true,
          });
          for (const [name, path] of [
            ["Home", "/"],
            ["Explore Our Hubs", "/hubs"],
            ["Start Here", "/start-with-your-situation"],
            ["Resources & Tools", "/resources"],
            ["Magazine", "/magazine"],
            ["Get Involved", "/get-involved"],
          ])
            expect(
              await nav
                .getByRole("link", { name, exact: true })
                .getAttribute("href")
            ).toBe(`${CENTRAL}${path}`);
        }
        await topbar
          .getByRole("link", { name: "Urgent support", exact: true })
          .click();
        await page.waitForURL(`${BASE}${website.crisisHref}`);
        await page
          .getByRole("heading", {
            level: 1,
            name: "If there is immediate danger, call emergency services now.",
            exact: true,
          })
          .waitFor({ state: "visible" });
        expect(new URL(page.url()).origin).toBe(new URL(BASE).origin);
        await capture("actual-same-host-urgent");
        expect(
          (
            await page.goto(`${BASE}${data.rootPath}`, {
              waitUntil: "domcontentloaded",
            })
          )?.status()
        ).toBe(200);
        await stack(page);
        await topbar
          .getByRole("link", { name: "All Ability Village hubs", exact: true })
          .click();
        await destination(
          page,
          `${CENTRAL}/hubs`,
          "One village. Many ways in."
        );
        await capture("actual-central-hubs");
        expect(
          (
            await page.goto(`${BASE}${data.rootPath}`, {
              waitUntil: "domcontentloaded",
            })
          )?.status()
        ).toBe(200);
        await stack(page);
        await topbar.getByRole("link", { name: "Home", exact: true }).click();
        await destination(
          page,
          `${CENTRAL}/`,
          "One community. Many needs. A clearer path forward."
        );
        await capture("actual-central-home");
        expect(errors, "No uncaught page errors").toEqual([]);
        passed = true;
      } catch (error) {
        failure =
          error instanceof Error ? error.stack || error.message : String(error);
        await capture("failure").catch(() => undefined);
        throw error;
      } finally {
        const finalURL = page.url();
        await context.unrouteAll({ behavior: "ignoreErrors" });
        await context.close();
        await writeFile(
          `${OUTPUT}/${prefix}.json`,
          JSON.stringify(
            {
              mode: LIVE
                ? "live-real-https-no-proxy"
                : "preview-own-host-and-real-central-https-no-proxy",
              baseURL: BASE,
              width,
              passed,
              failure,
              sourceId: art.sourceId,
              art,
              measurements,
              finalURL,
              navigations,
              screenshots,
              blockedRequests: blocked,
              pageErrors: errors,
              finishedAt: new Date().toISOString(),
            },
            null,
            2
          ) + "\n"
        );
      }
    }, 300_000);
});
