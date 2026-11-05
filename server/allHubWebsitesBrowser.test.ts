import {
  chromium,
  type Browser,
  type Locator,
  type Page,
} from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  hubWebsiteContent,
  type HubWebsiteContent,
} from "../shared/hubWebsiteContent";
import { getHubPageTitles } from "../shared/hubTitles";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const remainingKeys = [
  "parents",
  "self-advocates",
  "foster-care",
  "education",
  "funding",
  "advocates",
  "dentistry",
  "womens-health",
  "mens-health",
  "medical-tourism",
  "housing",
  "technology",
  "volunteers",
  "history",
  "new-roots",
] as const;
const viewports = [
  { label: "desktop", width: 1280, height: 900 },
  { label: "phone", width: 390, height: 844 },
] as const;
let browser: Browser;

// These canonical-root journeys deliberately remain separate from the existing
// Veterans/Caregivers browser alias tests. Never attach to a review browser.
beforeAll(async () => {
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);

afterAll(async () => {
  await browser?.close();
}, 30_000);

async function withPage(
  viewport: { width: number; height: number },
  run: (page: Page) => Promise<void>
) {
  const context = await browser.newContext({
    baseURL,
    viewport,
    reducedMotion: "reduce",
  });
  await context.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    // Explicitly catch pageInterest.recordView even if batched with a GET.
    // No artificial visits, form submissions, account creation, or replay writes.
    if (
      url.pathname.startsWith("/api/trpc/") &&
      url.pathname.includes("pageInterest.recordView")
    )
      return route.abort();
    if (url.pathname.startsWith("/__manus__/")) return route.abort();
    if (
      url.pathname.startsWith("/api/") &&
      !["GET", "HEAD"].includes(request.method())
    )
      return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  page.setDefaultNavigationTimeout(30_000);
  try {
    await run(page);
  } finally {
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
    expect(
      dimensions[key],
      `${key} must not overflow the viewport`
    ).toBeLessThanOrEqual(dimensions.viewport);
  }
}

async function expectFocused(locator: Locator, message: string) {
  expect(
    await locator.evaluate(element => element === document.activeElement),
    message
  ).toBe(true);
}

async function expectOwnWebsite(page: Page, website: HubWebsiteContent) {
  const masthead = page.getByTestId("hub-website-header");
  const footer = page.getByTestId("hub-website-footer");
  await masthead.waitFor({ state: "visible" });
  await footer.waitFor({ state: "visible" });
  expect(await masthead.count()).toBe(1);
  expect(await footer.count()).toBe(1);
  expect(await masthead.getAttribute("data-hub-website")).toBe(website.key);
  expect(await footer.getAttribute("data-hub-website")).toBe(website.key);
  expect(await masthead.innerText()).toContain(website.name);
  expect(await footer.innerText()).toContain(website.name);
  expect(
    await masthead
      .getByRole("button", { name: "Explore Our Hubs", exact: true })
      .count()
  ).toBe(0);

  const home = masthead.getByRole("link", {
    name: `${website.name} home — Ability Village`,
    exact: true,
  });
  expect(await home.count()).toBe(1);
  expect(await home.getAttribute("href")).toBe(website.rootPath);
  const footerGuides = footer.getByRole("navigation", {
    name: `${website.name} guide links`,
    exact: true,
  });
  expect(await footerGuides.count()).toBe(1);
  expect(
    await footerGuides
      .getByRole("link", { name: "Website home", exact: true })
      .getAttribute("href")
  ).toBe(website.rootPath);
  for (const item of website.navigation) {
    const link = footerGuides.getByRole("link", {
      name: item.label,
      exact: true,
    });
    expect(await link.count()).toBe(1);
    expect(await link.getAttribute("href")).toBe(item.href);
  }
  expect(
    await footer
      .getByRole("navigation", {
        name: "Shared Ability Village services",
        exact: true,
      })
      .count()
  ).toBe(1);
  return { masthead, home };
}

async function expectImagePresentation(page: Page, website: HubWebsiteContent) {
  const main = page.locator("main");
  expect(await main.count()).toBe(1);
  const hero = main.getByTestId("hub-image-header");
  await hero.waitFor({ state: "visible" });
  expect(await page.getByTestId("hub-image-header").count()).toBe(1);
  const image = hero.getByTestId("hub-header-image");
  await image.waitFor({ state: "visible" });
  expect(await image.count()).toBe(1);
  expect(await image.getAttribute("src")).toBe(website.image);
  expect(await image.getAttribute("alt")).toBe(website.imageAlt);
  await page.waitForFunction(
    () => {
      const image = document.querySelector<HTMLImageElement>(
        '[data-testid="hub-header-image"]'
      );
      return Boolean(
        image?.complete && image.naturalWidth > 0 && image.naturalHeight > 0
      );
    },
    undefined,
    { timeout: 30_000 }
  );
  expect(
    await image.evaluate(element =>
      Boolean(element.closest('[aria-hidden="true"]'))
    )
  ).toBe(false);

  const heading = hero.getByRole("heading", { level: 1 });
  await heading.waitFor({ state: "visible" });
  expect(await page.locator("h1").count()).toBe(1);
  expect(await main.getByRole("heading", { level: 1 }).count()).toBe(1);
  expect(await heading.innerText()).toBe(website.name);
  expect(
    await heading.evaluate(
      element =>
        Boolean(element.closest("main")) &&
        !element.closest("figure, picture, svg, [aria-hidden='true']")
    )
  ).toBe(true);

  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const imageBox = await image.boundingBox();
  const titleBox = await heading.boundingBox();
  if (!imageBox || !titleBox)
    throw new Error("The image and live H1 must have visible layout bounds");
  expect(imageBox.width).toBeGreaterThan(0);
  expect(imageBox.height).toBeGreaterThan(0);
  expect(
    titleBox.x + titleBox.width <= imageBox.x ||
      imageBox.x + imageBox.width <= titleBox.x ||
      titleBox.y + titleBox.height <= imageBox.y ||
      imageBox.y + imageBox.height <= titleBox.y,
    "The live H1 must sit beside/below the image, never over it"
  ).toBe(true);

  // Prevent a return to the old muted, filtered background image treatment.
  const imageEffects = await image.evaluate(element => {
    const effects: { opacity: string; filter: string; blend: string }[] = [];
    for (let node: Element | null = element; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      effects.push({
        opacity: style.opacity,
        filter: style.filter,
        blend: style.mixBlendMode,
      });
    }
    return effects;
  });
  for (const effect of imageEffects) {
    expect(Number(effect.opacity)).toBe(1);
    expect(effect.filter).toBe("none");
    expect(effect.blend).toBe("normal");
  }

  expect(website.actions).toHaveLength(2);
  const actions = website.actions.map(item =>
    hero.getByRole("link", { name: item.label, exact: true })
  );
  for (let index = 0; index < actions.length; index += 1) {
    expect(await actions[index].count()).toBe(1);
    expect(await actions[index].isVisible()).toBe(true);
    expect(await actions[index].getAttribute("href")).toBe(
      website.actions[index].href
    );
  }
  const crisis = hero.getByRole("link", {
    name: "Need urgent support? Go straight to help",
    exact: true,
  });
  expect(await crisis.getAttribute("href")).toBe(website.crisisHref);
  expect(
    await hero.getByRole("link").count(),
    "Exactly two starting actions, plus the direct urgent-support link"
  ).toBe(3);
  await actions[0].focus();
  await page.keyboard.press("Tab");
  await expectFocused(
    actions[1],
    "Both hero actions must be consecutive keyboard stops"
  );
  await expectNoOverflow(page);
}

async function expectOwnNavigationAndFollowStart(
  page: Page,
  website: HubWebsiteContent,
  masthead: Locator,
  home: Locator
) {
  const isPhone = (page.viewportSize()?.width ?? 1280) < 1024;
  const navigation = masthead.getByRole("navigation", {
    // Concise website identity comes from the shared registry, not directory titles.
    name: `${website.name} ${isPhone ? "mobile" : "primary"} navigation`,
    exact: true,
  });
  const startItem = website.navigation[0];
  expect(startItem.label).toBe("Start here");
  const start = navigation.getByRole("link", {
    name: startItem.label,
    exact: true,
  });
  let toggle: Locator | undefined;
  if (isPhone) {
    // The accessible name changes to Close while expanded, so retain a stable
    // disclosure locator rather than an Open-only role query after activation.
    toggle = masthead.locator("button[aria-controls]");
    expect(await toggle.count()).toBe(1);
    expect(await toggle.getAttribute("aria-label")).toBe(
      `Open ${website.name} navigation`
    );
    expect(await toggle.getAttribute("aria-expanded")).toBe("false");
    const menu = masthead.getByTestId("hub-website-menu");
    expect(await menu.isVisible()).toBe(false);
    await toggle.focus();
    await page.keyboard.press("Enter");
    await menu.waitFor({ state: "visible" });
    expect(await toggle.getAttribute("aria-expanded")).toBe("true");
    expect(await toggle.getAttribute("aria-label")).toBe(
      `Close ${website.name} navigation`
    );
    expect(await toggle.getAttribute("aria-controls")).toBe(
      await menu.getAttribute("id")
    );
    await page.keyboard.press("Tab");
    const mobileHome = navigation.getByRole("link", {
      name: `${website.name} home`,
      exact: true,
    });
    expect(await mobileHome.getAttribute("href")).toBe(website.rootPath);
    await expectFocused(
      mobileHome,
      "Tab after opening the disclosure must reach its Home link"
    );
    await page.keyboard.press("Tab");
    await expectFocused(start, "The next Tab must reach Start here");
  } else {
    await home.focus();
    await page.keyboard.press("Tab");
    await expectFocused(
      start,
      "The first primary menu item must follow the website Home link"
    );
  }
  expect(await navigation.count()).toBe(1);
  expect(await navigation.isVisible()).toBe(true);
  expect(website.navigation).toHaveLength(4);
  for (const item of website.navigation) {
    const link = navigation.getByRole("link", {
      name: item.label,
      exact: true,
    });
    expect(await link.count()).toBe(1);
    expect(await link.isVisible()).toBe(true);
    expect(await link.getAttribute("href")).toBe(item.href);
  }
  expect(await navigation.getByRole("link").count()).toBe(isPhone ? 6 : 4);
  await expectNoOverflow(page);

  if (isPhone && toggle) {
    await page.keyboard.press("Escape");
    expect(await toggle.getAttribute("aria-expanded")).toBe("false");
    expect(await masthead.getByTestId("hub-website-menu").isVisible()).toBe(
      false
    );
    await expectFocused(
      toggle,
      "Escape must close the disclosure and return focus to its toggle"
    );
    await page.keyboard.press("Enter");
    await masthead
      .getByTestId("hub-website-menu")
      .waitFor({ state: "visible" });
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expectFocused(
      start,
      "Start here must remain reachable after closing/reopening"
    );
  }

  const expectedURL = new URL(startItem.href, page.url());
  const originalURL = new URL(page.url());
  // Click the actual published link once. Same-root fragment navigation is valid
  // and must set the expected hash rather than requiring a different pathname.
  await start.click();
  await page.waitForURL(
    url =>
      url.origin === originalURL.origin &&
      url.pathname === expectedURL.pathname &&
      url.search === expectedURL.search &&
      url.hash === expectedURL.hash,
    { timeout: 30_000 }
  );
  expect(new URL(page.url()).pathname).toBe(expectedURL.pathname);
  expect(new URL(page.url()).hash).toBe(expectedURL.hash);
  expect(new URL(page.url()).pathname).not.toBe("/404");
  await page
    .locator("main")
    .getByRole("heading", { level: 1 })
    .first()
    .waitFor({ state: "visible" });
  expect(
    await page
      .getByRole("heading", {
        name: /^(?:404|page not found|content not found)$/i,
      })
      .count()
  ).toBe(0);
  expect(await page.title()).not.toMatch(/page not found/i);
  if (expectedURL.hash) {
    const anchor = page.locator(
      `[id=${JSON.stringify(decodeURIComponent(expectedURL.hash.slice(1)))}]`
    );
    expect(
      await anchor.count(),
      "The Start fragment must point to existing content"
    ).toBe(1);
    await anchor.waitFor({ state: "visible" });
  }
  await expectNoOverflow(page);
}

async function expectNewRootsCountryChoice(page: Page) {
  // This adds lightweight in-browser country selection checks, without changing
  // country content or duplicating the existing detailed newRootsBrowser suite.
  const canada = page.getByRole("button", { name: /Canada.*CAD/i });
  const usa = page.getByRole("button", { name: /United States.*USD/i });
  await canada.waitFor({ state: "visible" });
  expect(await canada.getAttribute("aria-pressed")).toBe("false");
  expect(await usa.getAttribute("aria-pressed")).toBe("false");
  await canada.click();
  expect(await canada.getAttribute("aria-pressed")).toBe("true");
  await page.getByLabel("Province or territory").waitFor({ state: "visible" });
  expect(
    await page.getByLabel("State or territory", { exact: true }).count()
  ).toBe(0);
  expect(
    await page.evaluate(() =>
      localStorage.getItem("ability-village:new-roots:country")
    )
  ).toBe("canada");
  await usa.click();
  expect(await usa.getAttribute("aria-pressed")).toBe("true");
  expect(await canada.getAttribute("aria-pressed")).toBe("false");
  await page
    .getByLabel("State or territory", { exact: true })
    .waitFor({ state: "visible" });
  expect(await page.getByLabel("Province or territory").count()).toBe(0);
  expect(
    await page.evaluate(() =>
      localStorage.getItem("ability-village:new-roots:country")
    )
  ).toBe("usa");
  await expectNoOverflow(page);
}

describe("All remaining canonical hub websites", () => {
  for (const key of remainingKeys) {
    for (const viewport of viewports) {
      it(`/${key} has its own loaded image-header website and working ${viewport.label} menu`, async () => {
        const website = hubWebsiteContent[key];
        expect(
          website,
          `${key} must be configured, not silently skipped`
        ).toBeDefined();
        expect(website.rootPath).toBe(`/${key}`);
        await withPage(viewport, async page => {
          // One root visit per case covers the own UI and menu in the same journey.
          const response = await page.goto(website.rootPath, {
            waitUntil: "domcontentloaded",
          });
          expect(
            response?.ok(),
            "The canonical hub root must render successfully"
          ).toBe(true);
          const { masthead, home } = await expectOwnWebsite(page, website);
          await expectImagePresentation(page, website);
          const titles = getHubPageTitles(website.rootPath);
          expect(
            titles,
            "Every existing hub must have approved SEO titles"
          ).toBeDefined();
          await page.waitForFunction(
            title => document.title === title,
            titles!.seoTitle
          );
          expect(await page.title()).toBe(titles!.seoTitle);
          await expectOwnNavigationAndFollowStart(
            page,
            website,
            masthead,
            home
          );
          if (key === "new-roots") await expectNewRootsCountryChoice(page);
        });
      }, 90_000);
    }
  }
});
