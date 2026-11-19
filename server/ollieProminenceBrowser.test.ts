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
import { ABILITY_VILLAGE_LOGO } from "../shared/abilityVillageBrand";
import { getCanonicalUrl } from "../shared/canonicalUrl";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { getHubBadge } from "../shared/hubBadges";
import { getHubWebsite, getHubWebsiteCrisisHref } from "../shared/hubWebsite";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { OLLIE_DENTAL_MASCOT, OLLIE_MASCOT } from "../shared/ollieMascot";

// Authored without executing this suite or launching Chromium. The parent runs it.
// Preview: TEST_BASE_URL=http://localhost:3000 pnpm exec vitest run server/ollieProminenceBrowser.test.ts
// Live: LIVE_OLLIE=1 TEST_BASE_URL=https://abilityvillage.com pnpm exec vitest run server/ollieProminenceBrowser.test.ts
// Live uses actual HTTPS hosts, normal certificate validation, and NO proxy.
const BASE = (process.env.TEST_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const LIVE = process.env.LIVE_OLLIE === "1";
const PREFIX = LIVE ? "production" : "preview";
const OUTPUT = "/home/ubuntu/reports/ollie-prominence-2026-11-19";
const IMAGE_TIMEOUT = 90_000;
const CASE_TIMEOUT = 240_000;
const VETERANS_HOST = "veterans.abilityvillage.com";
const DENTAL_HOST = "dental.abilityvillage.com";
const FOOTER_LABEL = "Meet Ollie the Otter, Ability Village mascot";
const DENTAL = hubWebsiteContent.dentistry;
let browser: Browser;

type Case = {
  id: string;
  width: number;
  url: string;
  hub?: "veterans" | "dentistry";
  alias?: boolean;
};
const CASES: readonly Case[] = [
  { id: "main-footer-320", width: 320, url: BASE + "/" },
  { id: "main-footer-1280", width: 1280, url: BASE + "/" },
  { id: "veterans-alias-footer-390", width: 390, url: `https://${VETERANS_HOST}/`, hub: "veterans", alias: true },
  { id: "dental-central-320", width: 320, url: BASE + "/dentistry", hub: "dentistry" },
  { id: "dental-central-1280", width: 1280, url: BASE + "/dentistry", hub: "dentistry" },
  { id: "dental-exact-alias-390", width: 390, url: `https://${DENTAL_HOST}/`, hub: "dentistry", alias: true },
];

beforeAll(async () => {
  const base = new URL(BASE);
  expect(["http:", "https:"]).toContain(base.protocol);
  expect(base.pathname).toBe("/");
  expect(base.search + base.hash).toBe("");
  if (LIVE) {
    expect(base.origin, "Live mode must use the actual central HTTPS origin").toBe("https://abilityvillage.com");
  } else {
    expect(/(?:^|\.)abilityvillage\.com$/.test(base.hostname), "Use LIVE_OLLIE=1 for public hosts; preview must target the preview server").toBe(false);
  }
  expect(getHubWebsite(VETERANS_HOST)?.key).toBe("veterans");
  expect(getHubWebsite(DENTAL_HOST)?.key).toBe("dentistry");
  expect(getHubWebsite("dentistry.abilityvillage.com")).toBeNull();
  await mkdir(OUTPUT, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);
afterAll(async () => { await browser?.close(); }, 30_000);

function trackingRequest(url: URL) {
  return (
    /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net|facebook\.net|facebook\.com|hotjar\.com|clarity\.ms|segment\.(?:com|io)|mixpanel\.com|amplitude\.com|plausible\.io)$/.test(url.hostname) ||
    /(?:^|\/)(?:umami|collect|analytics|telemetry|pixel)(?:\/|$)/i.test(url.pathname) ||
    /(?:pageInterest\.record|overview\.track|onePagerInsights\.(?:record|track)|clientTelemetry\.|hubTaskInsights\.(?:record|track))/i.test(decodeURIComponent(url.pathname))
  );
}
async function contextFor(width: number) {
  const blocked: string[] = [], proxied: string[] = [], allowedWrites: string[] = [];
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    hasTouch: width < 1024,
    reducedMotion: "reduce",
    serviceWorkers: "block",
    // Do not add ignoreHTTPSErrors: live checks must retain real TLS validation.
  });
  await context.route("**/*", async route => {
    const request = route.request(), url = new URL(request.url());
    if (!(["GET", "HEAD"].includes(request.method())) || trackingRequest(url) || url.pathname.startsWith("/__manus__/")) {
      blocked.push(`${request.method()} ${url.origin}${url.pathname}`);
      return route.abort();
    }
    // Only these exact approved hosts may be forwarded to the preview server.
    // Keep the visible browser URL on the alias, and supply its original host.
    if (!LIVE && [VETERANS_HOST, DENTAL_HOST, "abilityvillage.com"].includes(url.hostname)) {
      proxied.push(`${url.origin}${url.pathname}`);
      const response = await route.fetch({
        url: new URL(url.pathname + url.search, BASE).href,
        headers: { ...request.headers(), host: url.hostname, "x-forwarded-host": url.hostname, "x-original-host": url.hostname },
        timeout: IMAGE_TIMEOUT,
      });
      return route.fulfill({ response });
    }
    if (!["GET", "HEAD"].includes(request.method())) allowedWrites.push(request.method());
    return route.continue();
  });
  return { context, blocked, proxied, allowedWrites };
}
async function navigate(page: Page, url: string) {
  const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: IMAGE_TIMEOUT });
  expect(response?.ok(), `Document loads: ${url}`).toBe(true);
  await page.locator("main h1").first().waitFor({ state: "visible", timeout: IMAGE_TIMEOUT });
  expect(new URL(page.url()).origin + new URL(page.url()).pathname).toBe(new URL(url).origin + new URL(url).pathname);
  await expect.poll(() => page.locator('head link[rel="canonical"]').count(), { timeout: IMAGE_TIMEOUT }).toBe(1);
  await expect.poll(() => page.locator('head link[rel="canonical"]').getAttribute("href"), { timeout: IMAGE_TIMEOUT }).toBe(getCanonicalUrl(undefined, url));
}
async function noOverflow(page: Page) {
  const sizes = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, body: document.body.scrollWidth, viewport: document.documentElement.clientWidth }));
  expect(sizes.viewport).toBe(page.viewportSize()!.width);
  expect(sizes.document, "No horizontal document overflow").toBeLessThanOrEqual(sizes.viewport + 1);
  expect(sizes.body, "No horizontal body overflow").toBeLessThanOrEqual(sizes.viewport + 1);
}
async function control44(control: Locator) {
  expect(await control.isVisible()).toBe(true);
  const box = await control.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
}
async function keyboardFocus(page: Page, link: Locator) {
  await link.evaluate(el => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("a[href], button, summary, input, select, textarea, [tabindex]")).filter(node =>
      node.tabIndex >= 0 && !node.hasAttribute("disabled") && node.getClientRects().length > 0 && getComputedStyle(node).visibility !== "hidden"
    );
    const index = items.indexOf(el as HTMLElement);
    if (index < 1) throw new Error("Ollie footer link lacks a preceding tabbable control");
    items[index - 1].focus();
  });
  await page.keyboard.press("Tab");
  expect(await link.evaluate(el => el === document.activeElement), "Ollie is reachable in real keyboard tab order").toBe(true);
}
async function decodedImage(image: Locator, options: {
  src: string;
  responsiveSources?: readonly string[];
  alt: string;
  ratio: number;
  minWidth?: number;
  maxWidth?: number;
  dimensions?: { width: number; height: number };
  contain?: boolean;
}) {
  await image.waitFor({ state: "visible", timeout: IMAGE_TIMEOUT });
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0 && el.naturalHeight > 0), { timeout: IMAGE_TIMEOUT }).toBe(true);
  await image.evaluate(async (el: HTMLImageElement) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        el.decode(),
        new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("Image decode exceeded 90 seconds")), 90_000); }),
      ]);
    } finally { if (timer) clearTimeout(timer); }
  });
  expect(await image.getAttribute("src"), "The actual DOM source is the registered managed image").toBe(options.src);
  expect(await image.getAttribute("alt")).toBe(options.alt);
  const geometry = await image.evaluate((el: HTMLImageElement) => {
    const rect = el.getBoundingClientRect(), css = getComputedStyle(el);
    const clipping: string[] = [], floating: string[] = [];
    for (let node: HTMLElement | null = el; node && node !== document.body; node = node.parentElement) {
      const style = getComputedStyle(node), ancestor = node.getBoundingClientRect();
      if (["hidden", "clip", "scroll", "auto"].includes(style.overflowX) && (rect.left < ancestor.left - 1 || rect.right > ancestor.right + 1)) clipping.push(`${node.tagName}:x`);
      if (["hidden", "clip", "scroll", "auto"].includes(style.overflowY) && (rect.top < ancestor.top - 1 || rect.bottom > ancestor.bottom + 1)) clipping.push(`${node.tagName}:y`);
      if (style.clipPath !== "none") clipping.push(`${node.tagName}:clip-path`);
      if (/^(?:fixed|sticky)$/.test(style.position)) floating.push(`${node.tagName}:${style.position}`);
    }
    return {
      width: rect.width, height: rect.height, left: rect.left, right: rect.right,
      naturalWidth: el.naturalWidth, naturalHeight: el.naturalHeight,
      fit: css.objectFit, transform: css.transform, animation: css.animationName,
      source: el.currentSrc, clipping, floating,
    };
  });
  expect(geometry.width).toBeGreaterThanOrEqual(options.minWidth ?? 1);
  if (options.maxWidth !== undefined) expect(geometry.width).toBeLessThanOrEqual(options.maxWidth + 1);
  expect(geometry.width / geometry.height, "Rendered full-canvas aspect ratio").toBeCloseTo(options.ratio, 2);
  expect(geometry.naturalWidth / geometry.naturalHeight, "Decoded source aspect ratio").toBeCloseTo(options.ratio, 2);
  if (options.contain !== false) expect(geometry.fit).toBe("contain");
  expect(geometry.clipping, "Whole artwork remains inside all clipping ancestors").toEqual([]);
  expect(geometry.floating, "Mascot is in ordinary document flow, never floating").toEqual([]);
  expect(geometry.transform).toBe("none");
  expect(geometry.animation).toBe("none");
  expect(geometry.left).toBeGreaterThanOrEqual(-1);
  expect(geometry.right).toBeLessThanOrEqual(image.page().viewportSize()!.width + 1);
  expect([options.src, ...(options.responsiveSources ?? [])].map(src => new URL(src, "https://abilityvillage.com").pathname), "Decoded source is the registered image or its original responsive candidate").toContain(new URL(geometry.source).pathname);
  if (options.dimensions) {
    expect(await image.getAttribute("width")).toBe(String(options.dimensions.width));
    expect(await image.getAttribute("height")).toBe(String(options.dimensions.height));
    expect(geometry.naturalWidth).toBe(options.dimensions.width);
    expect(geometry.naturalHeight).toBe(options.dimensions.height);
  }
  return geometry;
}
async function unchangedNavigation(page: Page, item: Case) {
  expect(await page.locator("header [data-testid^='ollie-'], header img[src*='ollie-the-otter'], [role='dialog'] [data-testid^='ollie-']").count()).toBe(0);
  if (item.hub) {
    const website = hubWebsiteContent[item.hub], header = page.getByTestId("hub-website-header");
    expect(await header.getAttribute("data-hub-website")).toBe(item.hub);
    expect(await header.getByRole("link", { name: `${website.name} home — Ability Village`, exact: true }).getAttribute("href")).toBe(item.alias ? "/" : website.rootPath);
    expect(await header.getByRole("navigation", { name: "Ability Village navigation", exact: true }).getByRole("link", { name: "Home", exact: true }).getAttribute("href")).toBe("https://abilityvillage.com/");
    expect(await header.getByRole("navigation", { name: "Ability Village navigation", exact: true }).getByRole("link", { name: "All Ability Village hubs", exact: true }).getAttribute("href")).toBe("https://abilityvillage.com/hubs");
    const mobile = item.width < 1024;
    const nav = header.getByRole("navigation", { name: `${website.name} ${mobile ? "mobile" : "primary"} navigation`, exact: true });
    if (mobile) {
      const toggle = header.getByRole("button", { name: `Open ${website.name} navigation`, exact: true });
      await control44(toggle);
      await toggle.click();
      expect(await header.getByTestId("hub-website-menu").isVisible()).toBe(true);
    }
    for (const registered of website.navigation) {
      const link = nav.getByRole("link", { name: registered.label, exact: true });
      expect(await link.getAttribute("href")).toBe(registered.href);
      await control44(link);
    }
    if (mobile) {
      expect(await nav.getByRole("link", { name: "Urgent support", exact: true }).getAttribute("href")).toBe(getHubWebsiteCrisisHref(item.hub));
      await page.keyboard.press("Escape");
      expect(await header.getByTestId("hub-website-menu").isVisible()).toBe(false);
      expect(await header.getByRole("button", { name: `Open ${website.name} navigation`, exact: true }).evaluate(el => el === document.activeElement)).toBe(true);
    }
  } else {
    const header = page.locator("header").first();
    expect(await header.getByRole("link", { name: "Ability Village home", exact: true }).getAttribute("href")).toBe("/");
    expect(await header.getByRole("link", { name: "Urgent support", exact: true }).getAttribute("href")).toBe("/crisis-support");
    const mobile = item.width < 1024;
    if (mobile) await header.getByTestId("mobile-menu-toggle").click();
    const nav = mobile ? page.getByRole("navigation", { name: "Mobile primary navigation", exact: true }) : header.getByRole("navigation", { name: "Primary navigation", exact: true });
    for (const [name, href] of [["Start Here", "/start-with-your-situation"], ["Resources & Tools", "/resources"], ["Magazine", "/magazine"], ["Get Involved", "/get-involved"]]) {
      const link = nav.getByRole("link", { name, exact: true });
      expect(await link.getAttribute("href")).toBe(href);
      expect(await link.isVisible()).toBe(true);
    }
    if (mobile) await page.getByRole("button", { name: "Close main menu", exact: true }).click();
    expect(await page.getByTestId("ollie-dental-hero-image").count()).toBe(0);
  }
  await noOverflow(page);
}
async function prominentFooter(page: Page, item: Case) {
  const footer = page.locator("footer").last(), link = footer.getByTestId("ollie-footer-link"), image = footer.getByTestId("ollie-footer-image");
  expect(await link.count()).toBe(1);
  expect(await link.getAttribute("aria-label")).toBe(FOOTER_LABEL);
  expect(await footer.getByRole("link", { name: FOOTER_LABEL, exact: true }).count(), "Full accessible name, not merely Ollie").toBe(1);
  expect(await link.getAttribute("href")).toBe(item.hub ? "https://abilityvillage.com/about#meet-ollie" : "/about#meet-ollie");
  expect(await link.getByText("Ollie", { exact: true }).isVisible()).toBe(true);
  expect(await image.getAttribute("alt")).toBe("");
  expect(await image.getAttribute("aria-hidden")).toBe("true");
  const ownAsset = item.hub ? getHubOllie(item.hub) : undefined;
  const mascotGeometry = await decodedImage(image, { src: ownAsset?.compactSrc ?? OLLIE_MASCOT.compactSrc, alt: "", ratio: ownAsset ? ownAsset.width / ownAsset.height : OLLIE_MASCOT.width / OLLIE_MASCOT.height, minWidth: 100, maxWidth: 110 });
  await control44(link);
  expect((await link.boundingBox())!.width).toBeCloseTo(128, 0);
  await keyboardFocus(page, link);
  const nav = footer.getByTestId("footer-hub-navigation");
  expect(await nav.getAttribute("aria-label")).toBe("All Ability Village hubs");
  expect(FOOTER_HUBS).toHaveLength(30);
  expect(await nav.locator("a:visible").count()).toBe(30);
  for (const registered of FOOTER_HUBS) {
    const hubLink = nav.getByRole("link", { name: registered.name, exact: true });
    expect(await hubLink.count()).toBe(1);
    expect(await hubLink.getAttribute("href")).toBe(item.hub === registered.key ? (item.alias ? "/" : hubWebsiteContent[item.hub].rootPath) : registered.href);
    await control44(hubLink);
  }
  expect(await footer.getByRole("link", { name: "Urgent support", exact: true }).getAttribute("href")).toBe(item.hub ? getHubWebsiteCrisisHref(item.hub) : "/crisis-support");
  for (const name of ["Privacy", "Terms", "Accessibility"]) expect(await footer.getByRole("link", { name, exact: true }).count()).toBe(1);
  const logo = footer.getByTestId("ability-village-logo").locator("img");
  await decodedImage(logo, { src: ABILITY_VILLAGE_LOGO.src, responsiveSources: [ABILITY_VILLAGE_LOGO.smallSrc], alt: ABILITY_VILLAGE_LOGO.alt, ratio: ABILITY_VILLAGE_LOGO.width / ABILITY_VILLAGE_LOGO.height });
  expect(await logo.evaluate(el => el.closest("a")?.getAttribute("href"))).toBe(item.hub ? (item.alias ? "/" : hubWebsiteContent[item.hub].rootPath) : "/");
  expect(await logo.evaluate(el => el.closest("a")?.getAttribute("aria-label"))).toBe(item.hub ? `${hubWebsiteContent[item.hub].name} website home` : "Ability Village home");
  const row = await link.evaluate(el => {
    const parent = el.parentElement!, logo = parent.querySelector("[data-testid='ability-village-logo'] img"), image = el.querySelector("img");
    if (!logo || !image) throw new Error("The original logo and Ollie must share the same footer row");
    const original = logo.getBoundingClientRect(), mascot = image.getBoundingClientRect();
    return { display: getComputedStyle(parent).display, logoWidth: original.width, sameRow: Math.abs(original.top - mascot.top) < 2, separated: original.right <= mascot.left + 1 || mascot.right <= original.left + 1 };
  });
  expect(row.display).toBe("flex");
  expect(row.logoWidth, "Existing logo remains visible alongside the enlarged mascot").toBeGreaterThan(0);
  expect(row.sameRow).toBe(true);
  expect(row.separated, "Original logo and Ollie do not overlap").toBe(true);
  await noOverflow(page);
  // Full footer section, not a cropped mascot-only image: includes original logo,
  // larger Ollie, all thirty hub links, and the urgent/policy destinations.
  await footer.screenshot({ path: `${OUTPUT}/${PREFIX}-${item.id}-full-footer.png`, timeout: IMAGE_TIMEOUT, animations: "disabled" });
  return { mascotGeometry, row };
}
async function dentalHero(page: Page, item: Case) {
  const hero = page.getByTestId("hub-image-header"), image = hero.getByTestId("ollie-dental-hero-image");
  expect(await hero.count()).toBe(1);
  expect(await page.getByTestId("ollie-dental-hero-image").count()).toBe(1);
  expect(await image.count(), "Ollie is inside the actual registered Dental hero, not a later tip").toBe(1);
  expect(await image.evaluate(el => el.closest("[data-testid='hub-image-header']") !== null)).toBe(true);
  expect(await image.getAttribute("loading")).toBe("eager");
  expect(await image.getAttribute("fetchpriority")).toBe("high");
  expect(await image.getAttribute("decoding")).toBe("async");
  expect(OLLIE_DENTAL_MASCOT.heroWidth).toBe(800);
  expect(OLLIE_DENTAL_MASCOT.heroHeight).toBe(960);
  expect(OLLIE_DENTAL_MASCOT.heroSrc).not.toBe(OLLIE_DENTAL_MASCOT.src);
  expect(OLLIE_DENTAL_MASCOT.heroSrc).toMatch(/^\/manus-storage\/[^/]+\.webp$/);
  const geometry = await decodedImage(image, {
    src: OLLIE_DENTAL_MASCOT.heroSrc, alt: OLLIE_DENTAL_MASCOT.alt,
    ratio: OLLIE_DENTAL_MASCOT.heroWidth / OLLIE_DENTAL_MASCOT.heroHeight,
    minWidth: item.width >= 1024 ? 340 : 230,
    maxWidth: item.width >= 1024 ? 360 : 240,
    dimensions: { width: OLLIE_DENTAL_MASCOT.heroWidth, height: OLLIE_DENTAL_MASCOT.heroHeight },
  });
  expect(await page.locator("main h1").count()).toBe(1);
  expect((await hero.getByRole("heading", { level: 1 }).innerText()).trim()).toBe(DENTAL.name);
  expect(await hero.getByText(`Ability Village · ${DENTAL.name}`, { exact: true }).isVisible()).toBe(true);
  expect(await hero.getByText(DENTAL.tagline, { exact: true }).isVisible()).toBe(true);
  expect(await hero.getByText(DENTAL.description, { exact: true }).isVisible()).toBe(true);
  expect(await hero.getByText("Explore freely. No account is needed to read the guides.", { exact: true }).isVisible()).toBe(true);
  expect(await hero.getByRole("link").count()).toBe(DENTAL.actions.length + 1);
  for (const action of DENTAL.actions) {
    const link = hero.getByRole("link", { name: action.label, exact: true });
    expect(await link.getAttribute("href")).toBe(action.href);
    await control44(link);
  }
  const urgent = hero.getByRole("link", { name: "Need urgent support? Go straight to help", exact: true });
  expect(await urgent.getAttribute("href")).toBe(getHubWebsiteCrisisHref("dentistry"));
  await control44(urgent);
  const badge = getHubBadge("dentistry")!;
  expect(badge).toBeDefined();
  await decodedImage(hero.getByTestId("hub-badge-dentistry"), { src: badge.src, alt: badge.alt, ratio: badge.width / badge.height });
  const caption = hero.locator("figcaption");
  expect(await caption.count()).toBe(1);
  expect(await caption.isVisible()).toBe(true);
  expect(await caption.innerText()).toMatch(/Ollie the Otter/);
  expect(await caption.innerText()).toMatch(/Ability Village(?:[’']s)? mascot/);
  const overlap = await image.evaluate(el => {
    const root = el.closest("[data-testid='hub-image-header']")!, picture = el.getBoundingClientRect();
    const intersections: string[] = [];
    // Use real text-node range rectangles, not large parent boxes: checks every
    // visible title, badge caption, paragraph and action without false overlaps.
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent?.trim()) continue;
      const parent = node.parentElement!;
      if (["SCRIPT", "STYLE"].includes(parent.tagName) || getComputedStyle(parent).visibility === "hidden" || getComputedStyle(parent).display === "none") continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const rect of Array.from(range.getClientRects())) {
        if (rect.width > 0 && rect.height > 0 && Math.min(rect.right, picture.right) - Math.max(rect.left, picture.left) > 1 && Math.min(rect.bottom, picture.bottom) - Math.max(rect.top, picture.top) > 1) intersections.push(node.textContent.trim());
      }
      range.detach();
    }
    const heroBox = root.getBoundingClientRect();
    return { intersections, imageInsideHero: picture.left >= heroBox.left - 1 && picture.right <= heroBox.right + 1 && picture.top >= heroBox.top - 1 && picture.bottom <= heroBox.bottom + 1 };
  });
  expect(overlap.intersections, "Full Ollie artwork does not cover any live hero text/action/caption").toEqual([]);
  expect(overlap.imageInsideHero).toBe(true);
  expect(await page.locator('head link[rel="canonical"]').getAttribute("href")).toBe("https://abilityvillage.com/dentistry");
  await noOverflow(page);
  // Element capture spans the WHOLE real hero on phones as well as desktop,
  // so both the registered title/actions and the full Ollie canvas are present.
  await hero.screenshot({ path: `${OUTPUT}/${PREFIX}-${item.id}-full-dental-hero.png`, timeout: IMAGE_TIMEOUT, animations: "disabled" });
  return { geometry, overlap };
}
async function dentalTip(page: Page) {
  const tip = page.getByTestId("ollie-dental-tip"), disclosure = page.getByTestId("ollie-dental-tip-disclosure");
  expect(await tip.count()).toBe(1);
  expect(await disclosure.getAttribute("open")).toBeNull();
  const geometry = await decodedImage(tip.getByTestId("ollie-dental-image"), {
    src: OLLIE_DENTAL_MASCOT.src, alt: OLLIE_DENTAL_MASCOT.alt,
    ratio: OLLIE_DENTAL_MASCOT.width / OLLIE_DENTAL_MASCOT.height,
    minWidth: 111, maxWidth: 112,
    dimensions: { width: OLLIE_DENTAL_MASCOT.width, height: OLLIE_DENTAL_MASCOT.height },
  });
  const summary = disclosure.locator("summary");
  expect((await summary.innerText()).trim()).toBe("A dental-visit tip from Ollie");
  await control44(summary);
  await summary.focus();
  await page.keyboard.press("Enter");
  expect(await disclosure.getAttribute("open")).not.toBeNull();
  expect(await summary.evaluate(el => el === document.activeElement)).toBe(true);
  expect(await disclosure.innerText()).toMatch(/communication, sensory,|mobility/);
  expect(await disclosure.innerText()).toContain("Confirm availability, costs, and insurance directly with the practice.");
  expect(await disclosure.innerText()).not.toMatch(/guarantee|cure|personalized treatment|we recommend (?:sedation|treatment)/i);
  const action = disclosure.getByRole("link", { name: "Plan questions for your visit", exact: true });
  expect(await action.getAttribute("href")).toBe("/dentistry/sensory-friendly");
  await control44(action);
  await noOverflow(page);
  await page.keyboard.press("Enter");
  expect(await disclosure.getAttribute("open")).toBeNull();
  return geometry;
}
async function closeContext(context: BrowserContext) {
  await context.unrouteAll({ behavior: "ignoreErrors" });
  await context.close();
}

describe("Ollie prominence: six read-only central/approved-alias desktop/phone cases", () => {
  for (const item of CASES) {
    it(`${item.id}: larger full footer artwork${item.hub === "dentistry" ? " and prominent Ollie inside the real Dental hero" : " with original identity/navigation"}`, async () => {
      console.log(`Checking Ollie prominence: ${PREFIX} ${item.id}`);
      const { context, blocked, proxied, allowedWrites } = await contextFor(item.width), page = await context.newPage();
      page.setDefaultTimeout(30_000);
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      const evidence: Record<string, unknown> = { id: item.id, width: item.width, requestedUrl: item.url, live: LIVE };
      try {
        await navigate(page, item.url);
        await unchangedNavigation(page, item);
        if (item.hub === "dentistry") {
          evidence.hero = await dentalHero(page, item);
          evidence.tip = await dentalTip(page);
        } else {
          expect(await page.getByTestId("ollie-dental-hero-image").count()).toBe(0);
        }
        evidence.footer = await prominentFooter(page, item);
        expect(await page.locator("[data-testid^='ollie-'] form, [data-testid^='ollie-'] input, [data-testid^='ollie-'] iframe").count()).toBe(0);
        expect(await page.locator("header [data-testid^='ollie-'], [role='dialog'] [data-testid^='ollie-']").count()).toBe(0);
        expect(allowedWrites, "No write request is allowed through the read-only interceptor").toEqual([]);
        if (LIVE) expect(proxied, "Live must never forward public-host traffic to preview").toEqual([]);
        else if (item.alias) expect(proxied.some(url => url.startsWith(new URL(item.url).origin + "/")), "Preview used only the exact approved alias host-header proxy").toBe(true);
        expect(errors, "No uncaught browser application errors").toEqual([]);
        evidence.passed = true;
      } finally {
        evidence.finalUrl = page.url();
        evidence.blockedRequests = blocked;
        evidence.proxiedRequests = proxied;
        evidence.allowedWrites = allowedWrites;
        evidence.pageErrors = errors;
        try { await writeFile(`${OUTPUT}/${PREFIX}-${item.id}-evidence.json`, JSON.stringify(evidence, null, 2) + "\n"); }
        finally { await closeContext(context); }
      }
    }, CASE_TIMEOUT);
  }
});
