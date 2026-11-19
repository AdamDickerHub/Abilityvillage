import {
  chromium,
  type Browser,
  type Locator,
  type Page,
} from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { hubWebsiteContent, type HubWebsiteContent } from "../shared/hubWebsiteContent";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const viewports = [
  { label: "desktop", width: 1280, height: 900 },
  { label: "phone", width: 390, height: 844 },
] as const;
// Explicit acceptance map, independent of getHubWebsite: a missing or wrongly
// registered alias must fail a real browser journey rather than be skipped.
const aliases = [
  { hostname: "parents.abilityvillage.com", key: "parents", rootPath: "/parents" },
  { hostname: "caregivers.abilityvillage.com", key: "caregivers", rootPath: "/caregivers" },
  { hostname: "neurodiversity.abilityvillage.com", key: "self-advocates", rootPath: "/self-advocates" },
  { hostname: "fostering.abilityvillage.com", key: "foster-care", rootPath: "/foster-care" },
  { hostname: "veterans.abilityvillage.com", key: "veterans", rootPath: "/veterans" },
  { hostname: "education.abilityvillage.com", key: "education", rootPath: "/education" },
  { hostname: "benefits.abilityvillage.com", key: "funding", rootPath: "/funding" },
  { hostname: "advocacy.abilityvillage.com", key: "advocates", rootPath: "/advocates" },
  { hostname: "dental.abilityvillage.com", key: "dentistry", rootPath: "/dentistry" },
  { hostname: "womenshealth.abilityvillage.com", key: "womens-health", rootPath: "/womens-health" },
  { hostname: "menshealth.abilityvillage.com", key: "mens-health", rootPath: "/mens-health" },
  { hostname: "travel.abilityvillage.com", key: "medical-tourism", rootPath: "/medical-tourism" },
  { hostname: "housing.abilityvillage.com", key: "housing", rootPath: "/housing" },
  { hostname: "assistivetech.abilityvillage.com", key: "technology", rootPath: "/technology" },
  { hostname: "volunteer.abilityvillage.com", key: "volunteers", rootPath: "/volunteers" },
  { hostname: "stories.abilityvillage.com", key: "history", rootPath: "/history" },
  { hostname: "newcomers.abilityvillage.com", key: "new-roots", rootPath: "/new-roots" },
] as const;
type Alias = (typeof aliases)[number];
let browser: Browser;

// Launch an independent headless process, never the shared MCP/review browser.
// Requests are proxied to TEST_BASE_URL; no DNS or production changes are made.
beforeAll(async () => {
  const upstream = new URL(baseURL);
  if (upstream.hostname === "abilityvillage.com" || upstream.hostname.endsWith(".abilityvillage.com")) {
    throw new Error("TEST_BASE_URL must be a local or preview origin, never production");
  }
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);

afterAll(async () => {
  await browser?.close();
}, 30_000);

async function withAliasPage(
  alias: Alias,
  viewport: { width: number; height: number },
  run: (page: Page) => Promise<void>
) {
  const context = await browser.newContext({
    baseURL,
    viewport,
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });
  const upstream = new URL(baseURL);
  let closing = false;
  const proxyFailures: string[] = [];
  await context.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    // Read-only public journeys: suppress all API mutations, page-interest
    // writes (even if batched into GET), analytics and development replay.
    if (url.pathname.startsWith("/__manus__/")) return route.abort();
    if (url.pathname.startsWith("/api/") && !["GET", "HEAD"].includes(request.method())) return route.abort();
    if (url.pathname.startsWith("/api/trpc/") && /pageInterest\.record(?:View)?(?:,|$)/.test(url.pathname)) return route.abort();
    if (
      /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net)$/.test(url.hostname) ||
      /(?:^|\/)(?:umami|collect)(?:\/|$)/.test(url.pathname)
    ) return route.abort();
    if (url.hostname === alias.hostname) {
      // Keep https://<alias>/ in the browser while fetching real preview HTML,
      // Vite modules, APIs and managed images under the approved upstream Host.
      const target = new URL(`${url.pathname}${url.search}`, upstream);
      const headers: Record<string, string> = { ...request.headers(), host: upstream.host };
      if (request.isNavigationRequest()) {
        headers["x-original-host"] = alias.hostname;
        headers["x-forwarded-host"] = alias.hostname;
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
        if (!closing) proxyFailures.push(`${url.pathname}: ${String(error)}`);
        await route.abort().catch(() => undefined);
        return;
      }
    }
    // A broken cross-host starting link must not reach live production.
    if (url.hostname === "abilityvillage.com" || url.hostname.endsWith(".abilityvillage.com")) return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  page.setDefaultNavigationTimeout(45_000);
  try {
    await run(page);
    expect(proxyFailures, "No genuine alias-preview proxy failures").toEqual([]);
  } finally {
    closing = true;
    await context.close();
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

async function expectDirectRoot(page: Page, alias: Alias, website: HubWebsiteContent) {
  const currentURL = new URL(page.url());
  expect(currentURL.origin).toBe(`https://${alias.hostname}`);
  expect(currentURL.pathname).toBe("/");
  expect(currentURL.search).toBe("");
  expect(currentURL.hash).toBe("");
  expect(await page.locator("#hub-subdomain-entry").count()).toBe(0);
  expect(await page.getByText("Continue to your resource hub", { exact: true }).count()).toBe(0);
  expect(await page.getByRole("heading", { name: "A clear starting place for disability support.", exact: true }).count()).toBe(0);
  expect(await page.locator("#home-hero-video-heading").count()).toBe(0);

  const main = page.locator("main");
  expect(await main.count()).toBe(1);
  const hero = main.getByTestId("hub-image-header");
  await hero.waitFor({ state: "visible" });
  expect(await hero.count()).toBe(1);
  const heading = hero.getByRole("heading", { level: 1, name: website.landingTitle ?? website.name, exact: true });
  await heading.waitFor({ state: "visible" });
  expect(await page.locator("h1").count()).toBe(1);
  expect(await heading.innerText()).toBe(website.landingTitle ?? website.name);
  const image = hero.getByTestId("hub-header-image");
  await image.waitFor({ state: "visible" });
  expect(await image.count()).toBe(1);
  expect(await image.getAttribute("src")).toBe(website.image);
  expect(await image.getAttribute("alt")).toBe(website.imageAlt);
  await page.waitForFunction(() => {
    const image = document.querySelector<HTMLImageElement>('[data-testid="hub-header-image"]');
    return Boolean(image?.complete && image.naturalWidth > 0 && image.naturalHeight > 0);
  }, undefined, { timeout: 30_000 });

  const canonicalURL = `https://abilityvillage.com${alias.rootPath}`;
  await page.waitForFunction(({ title, canonical }) =>
    document.title === title && document.querySelector('link[rel="canonical"]')?.getAttribute("href") === canonical,
    { title: website.seoTitle, canonical: canonicalURL }
  );
  expect(await page.title()).toBe(website.seoTitle);
  expect(await page.locator('link[rel="canonical"]').count()).toBe(1);
  expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(canonicalURL);
  expect(await page.locator('meta[property="og:site_name"]').getAttribute("content")).toBe(`Ability Village · ${website.name}`);
  expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toBe(`https://abilityvillage.com${website.image}`);
  expect(await page.locator('meta[name="twitter:card"]').getAttribute("content")).toBe("summary_large_image");
  // Metadata updates must never navigate the browser to the central canonical.
  expect(page.url()).toBe(`https://${alias.hostname}/`);
  await expectNoOverflow(page);
}

async function expectOwnWebsite(page: Page, website: HubWebsiteContent) {
  const masthead = page.getByTestId("hub-website-header");
  const footer = page.getByTestId("hub-website-footer");
  for (const region of [masthead, footer]) {
    await region.waitFor({ state: "visible" });
    expect(await region.count()).toBe(1);
    expect(await region.getAttribute("data-hub-website")).toBe(website.key);
    expect(await region.innerText()).toContain(website.name);
  }
  expect(await page.getByRole("banner").count()).toBe(1);
  expect(await page.getByRole("contentinfo").count()).toBe(1);
  expect(await masthead.getByRole("button", { name: "Explore Our Hubs", exact: true }).count()).toBe(0);
  const home = masthead.getByRole("link", { name: `${website.name} home — Ability Village`, exact: true });
  expect(await home.count()).toBe(1);
  expect(await home.getAttribute("href")).toBe("/");
  const footerNavigation = footer.getByRole("navigation", { name: `${website.name} guide links`, exact: true });
  await footerNavigation.locator("summary").click();
  expect(await footerNavigation.getByRole("link", { name: "Website home", exact: true }).getAttribute("href")).toBe("/");
  for (const item of website.navigation) {
    expect(await footerNavigation.getByRole("link", { name: item.label, exact: true }).getAttribute("href")).toBe(item.href);
  }
  await footerNavigation.locator("summary").click();
  return { masthead, home };
}

async function followOwnStartingLink(page: Page, alias: Alias, website: HubWebsiteContent, masthead: Locator, home: Locator) {
  const isPhone = (page.viewportSize()?.width ?? 1280) < 1024;
  const navigation = masthead.getByRole("navigation", {
    name: `${website.name} ${isPhone ? "mobile" : "primary"} navigation`,
    exact: true,
  });
  if (isPhone) {
    await masthead.getByRole("button", { name: `Open ${website.name} navigation`, exact: true }).click();
    await masthead.getByTestId("hub-website-menu").waitFor({ state: "visible" });
    expect(await navigation.getByRole("link", { name: `${website.name} home`, exact: true }).getAttribute("href")).toBe("/");
  } else {
    expect(await home.isVisible()).toBe(true);
  }
  expect(await navigation.isVisible()).toBe(true);
  for (const item of website.navigation) {
    const link = navigation.getByRole("link", { name: item.label, exact: true });
    expect(await link.count()).toBe(1);
    expect(await link.isVisible()).toBe(true);
    expect(await link.getAttribute("href")).toBe(item.href);
  }
  const startItem = website.navigation[0];
  expect(startItem.label).toBe("Start here");
  expect(startItem.href, "Starting link must be a real published local route/fragment").toMatch(/^\/(?!\/)[^\s]*$/);
  const expectedURL = new URL(startItem.href, page.url());
  expect(expectedURL.hostname).toBe(alias.hostname);
  const start = navigation.getByRole("link", { name: "Start here", exact: true });
  await start.click();
  await page.waitForURL(url =>
    url.origin === expectedURL.origin && url.pathname === expectedURL.pathname &&
    url.search === expectedURL.search && url.hash === expectedURL.hash,
    { timeout: 30_000 }
  );
  expect(new URL(page.url()).hostname).toBe(alias.hostname);
  expect(new URL(page.url()).pathname).not.toBe("/404");
  await page.locator("main").getByRole("heading", { level: 1 }).first().waitFor({ state: "visible" });
  expect(await page.getByRole("heading", { name: /^(?:404|page not found|content not found)$/i }).count()).toBe(0);
  expect(await page.title()).not.toMatch(/page not found/i);
  if (expectedURL.hash) {
    const anchor = page.locator(`[id=${JSON.stringify(decodeURIComponent(expectedURL.hash.slice(1)))}]`);
    expect(await anchor.count(), "Start fragment must identify real page content").toBe(1);
    await anchor.waitFor({ state: "visible" });
  }
  await expectNoOverflow(page);
}

describe("All 17 same-host direct hub subdomains", () => {
  for (const alias of aliases) {
    for (const viewport of viewports) {
      it(`${alias.hostname}/ renders its own direct root website and follows a same-host ${viewport.label} starting link`, async () => {
        const website = hubWebsiteContent[alias.key];
        expect(website, "An authorized alias must select an existing hub").toBeDefined();
        expect(website.rootPath).toBe(alias.rootPath);
        await withAliasPage(alias, viewport, async page => {
          const response = await page.goto(`https://${alias.hostname}/`, { waitUntil: "domcontentloaded" });
          expect(response?.ok(), "Alias root must render successfully, not redirect").toBe(true);
          const initialHtml = await response!.text();
          const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
          expect(initialHtml).toContain(`<meta property="og:title" content="${escape(website.seoTitle)}" />`);
          expect(initialHtml).toContain(`<meta property="og:image" content="https://abilityvillage.com${website.image}" />`);
          expect(initialHtml).toContain(`<link rel="canonical" href="https://abilityvillage.com${alias.rootPath}" />`);
          const { masthead, home } = await expectOwnWebsite(page, website);
          await expectDirectRoot(page, alias, website);
          // Reload protects against root routing that only works after an in-memory
          // visit to the canonical hub; it must still remain the visible alias root.
          const reload = await page.reload({ waitUntil: "domcontentloaded" });
          expect(reload?.ok()).toBe(true);
          await expectOwnWebsite(page, website);
          await expectDirectRoot(page, alias, website);
          await followOwnStartingLink(page, alias, website, masthead, home);
        });
      }, 120_000);
    }
  }
});
