import {
  chromium,
  type Browser,
  type BrowserContext,
  type Locator,
  type Page,
} from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE_BY_ROOT } from "../shared/hubArchitecture";
import { VETERAN_AI_PROGRAM_PATH } from "../shared/veteransAIProgram";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const viewports = [
  { label: "desktop", width: 1280, height: 900 },
  { label: "phone", width: 390, height: 844 },
] as const;
const hubs = [
  {
    id: "veterans",
    path: "/veterans",
    hostname: "veterans.abilityvillage.com",
    audience: /veterans|military/i,
  },
  {
    id: "caregivers",
    path: "/caregivers",
    hostname: "caregivers.abilityvillage.com",
    audience: /caregiver/i,
  },
] as const;
type Hub = (typeof hubs)[number];
let browser: Browser;

// Always launch our own headless process; never attach to the parent's review browser.
beforeAll(async () => {
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);

afterAll(async () => {
  await browser?.close();
});

async function withPage(
  viewport: { width: number; height: number },
  run: (page: Page) => Promise<void>,
  alias?: string
) {
  const context: BrowserContext = await browser.newContext({
    baseURL,
    viewport,
    reducedMotion: "reduce",
  });
  const upstream = new URL(baseURL);
  let closing = false;
  const proxyFailures: string[] = [];
  await context.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    // These are public, read-only journeys. Prevent artificial analytics writes,
    // application mutations, and development replay traffic from this test run.
    if (url.pathname.startsWith("/__manus__/")) return route.abort();
    if (
      url.pathname.startsWith("/api/") &&
      !["GET", "HEAD"].includes(request.method())
    )
      return route.abort();
    if (alias && url.hostname === alias) {
      // Preserve the browser's actual hostname/root URL while serving the real
      // preview application, modules, and managed photos. No DNS changes or mocks
      // of application HTML are needed; Vite receives its approved local Host.
      const target = new URL(`${url.pathname}${url.search}`, upstream);
      const headers = { ...request.headers(), host: upstream.host };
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
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  page.setDefaultNavigationTimeout(45_000);
  try {
    await run(page);
    expect(proxyFailures, "No genuine alias-proxy request failures").toEqual([]);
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
    expect(
      dimensions[key],
      `${key} must not overflow horizontally`
    ).toBeLessThanOrEqual(dimensions.viewport);
  }
}

async function expectImagePresentation(page: Page, hub: Hub) {
  const header = page.getByTestId("hub-image-header");
  await header.waitFor({ state: "visible" });
  expect(await header.count()).toBe(1);
  const image = header.locator('img[data-testid="hub-header-image"]');
  await image.waitFor({ state: "visible" });
  expect(await image.count()).toBe(1);
  await page.waitForFunction(
    () => {
      const element = document.querySelector<HTMLImageElement>(
        '[data-testid="hub-image-header"] img[data-testid="hub-header-image"]'
      );
      return Boolean(
        element?.complete &&
          element.naturalWidth > 0 &&
          element.naturalHeight > 0
      );
    },
    undefined,
    { timeout: 30_000 }
  );
  const alt = (await image.getAttribute("alt"))?.trim() ?? "";
  expect(alt.split(/\s+/).length).toBeGreaterThanOrEqual(5);
  expect(await image.getAttribute("src")).toMatch(/^\/manus-storage\//);
  expect(
    await image.evaluate(element =>
      Boolean(element.closest('[aria-hidden="true"]'))
    )
  ).toBe(false);
  const heading = header.getByRole("heading", { level: 1 });
  await heading.waitFor({ state: "visible" });
  expect(await page.getByRole("heading", { level: 1 }).count()).toBe(1);
  expect(await heading.innerText()).toBe(
    hubWebsiteContent[hub.id].name
  );

  // Opacity/filter effects on any ancestor also affect the rendered photograph.
  const effects = await image.evaluate(element => {
    const styles: {
      opacity: number;
      filter: string;
      blend: string;
      visibility: string;
      display: string;
    }[] = [];
    for (let node: Element | null = element; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      styles.push({
        opacity: Number(style.opacity),
        filter: style.filter,
        blend: style.mixBlendMode,
        visibility: style.visibility,
        display: style.display,
      });
    }
    return styles;
  });
  for (const effect of effects) {
    expect(effect.opacity, "header photo should remain fully opaque").toBe(1);
    expect(effect.filter, "header photo should keep its original color").toBe(
      "none"
    );
    expect(effect.blend).toBe("normal");
    expect(effect.visibility).toBe("visible");
    expect(effect.display).not.toBe("none");
  }

  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const imageBox = await image.boundingBox();
  const titleBox = await heading.boundingBox();
  expect(imageBox).not.toBeNull();
  expect(titleBox).not.toBeNull();
  if (!imageBox || !titleBox)
    throw new Error("Header image and H1 must have layout bounds");
  expect(imageBox.width).toBeGreaterThan(0);
  expect(imageBox.height).toBeGreaterThan(0);
  expect(
    titleBox.x + titleBox.width <= imageBox.x ||
      imageBox.x + imageBox.width <= titleBox.x ||
      titleBox.y + titleBox.height <= imageBox.y ||
      imageBox.y + imageBox.height <= titleBox.y,
    "H1 must sit beside/below the image, not overlap a photo overlay"
  ).toBe(true);

  // Find the actual painted surface behind the H1 rather than requiring a
  // particular Tailwind token, color literal, or arbitrary spacing value.
  const surface = await heading.evaluate(element => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d")!;
    const rgba = (color: string) => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      return Array.from(context.getImageData(0, 0, 1, 1).data);
    };
    for (let node: Element | null = element; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      const background = rgba(style.backgroundColor);
      if (background[3] > 0)
        return { background, backgroundImage: style.backgroundImage };
    }
    return null;
  });
  expect(surface, "H1 must have a solid painted background").not.toBeNull();
  expect(surface?.background[3]).toBe(255);
  expect(surface?.backgroundImage).toBe("none");
  for (const channel of surface?.background.slice(0, 3) ?? [])
    expect(channel).toBeGreaterThan(200);
  await expectNoOverflow(page);
  return { header, image, heading };
}

async function expectPathways(page: Page, hub: Hub) {
  const pathways = page.getByTestId(`hub-task-pathways-${hub.id}`);
  await pathways.waitFor({ state: "visible" });
  expect(await pathways.count()).toBe(1);
  expect(
    await pathways
      .getByRole("heading", { name: "What would help you today?", exact: true })
      .count()
  ).toBe(1);
  expect(await pathways.locator("article").count()).toBe(3);
  const registry = HUB_ARCHITECTURE_BY_ROOT.get(hub.path)!;
  for (let index = 0; index < registry.topics.length; index += 1) {
    const link = pathways.getByTestId(
      `hub-task-card-link-${hub.id}-${index + 1}`
    );
    expect(await link.getAttribute("href")).toBe(
      registry.topics[index].actionHref
    );
  }
}

async function expectWorkingCrisisLink(page: Page, header: Locator, hub: Hub) {
  const crisis = header.getByRole("link", {
    name: "Need urgent support? Go straight to help",
    exact: true,
  });
  expect(await crisis.count()).toBe(1);
  const destination = hub.id === "veterans"
    ? "/veterans/crisis-situations#emergency-hotlines"
    : "/caregivers/crisis-support#crisis-guide";
  expect(await crisis.getAttribute("href")).toBe(destination);
  await crisis.click();
  const expected = new URL(destination, "https://abilityvillage.com");
  await page.locator(`main ${expected.hash}`).waitFor({ state: "visible" });
  expect(new URL(page.url()).pathname).toBe(expected.pathname);
  expect(new URL(page.url()).hash).toBe(expected.hash);
  expect(await page.locator(`main ${expected.hash}`).getByRole("heading").first().isVisible()).toBe(true);
  expect(await page.locator(`main ${expected.hash}`).getByRole("link", { name: /Call/ }).count()).toBeGreaterThan(0);
}

async function expectOwnWebsiteHeader(page: Page, hub: Hub) {
  const masthead = page.getByTestId("hub-website-header");
  await masthead.waitFor({ state: "visible" });
  expect(await masthead.count()).toBe(1);
  expect(await masthead.innerText()).toMatch(hub.audience);
  expect(await masthead.getAttribute("data-hub-website")).toBe(hub.id);
  const home = masthead.getByRole("link", { name: / home — Ability Village$/ });
  expect(await home.count()).toBe(1);
  expect(await home.innerText()).toMatch(hub.audience);
  expect(await home.getAttribute("href")).toBe(
    new URL(page.url()).hostname === hub.hostname ? "/" : hub.path
  );
  const title = hubWebsiteContent[hub.id].name;
  const isPhone = (page.viewportSize()?.width ?? 1280) < 1024;
  if (isPhone) {
    await masthead
      .getByRole("button", { name: `Open ${title} navigation`, exact: true })
      .click();
    await masthead
      .getByTestId("hub-website-menu")
      .waitFor({ state: "visible" });
  }
  const navigation = masthead.getByRole("navigation", {
    name: `${title} ${isPhone ? "mobile" : "primary"} navigation`,
    exact: true,
  });
  expect(await navigation.count()).toBe(1);
  expect(await navigation.isVisible()).toBe(true);
  const expectedLinks =
    hub.id === "veterans"
      ? [
          ["Start here", "/veterans/before-discharge"],
          ["AI & careers", "/veterans/ai-transition"],
          ["Benefits", "/veterans/benefits"],
          ["Family", "/veterans/family-reintegration"],
        ]
      : [
          ["Start here", "/caregivers/family"],
          ["Respite", "/caregivers/respite"],
          ["Caregiver pay", "/caregivers/paid-programs"],
          ["Wellbeing", "/caregivers/burnout"],
        ];
  for (const [name, href] of expectedLinks) {
    const link = navigation.getByRole("link", { name, exact: true });
    expect(await link.isVisible()).toBe(true);
    expect(await link.getAttribute("href")).toBe(href);
  }
  // The own-site masthead must expose useful links, not just an inert logo.
  expect(await masthead.getByRole("link").count()).toBeGreaterThan(1);
  expect(
    await masthead.getByRole("link").evaluateAll(links =>
      links.every(link => {
        const href = link.getAttribute("href");
        return Boolean(href && href !== "#" && !href.startsWith("javascript:"));
      })
    )
  ).toBe(true);
  expect(
    await masthead
      .getByRole("button", { name: "Explore Our Hubs", exact: true })
      .count()
  ).toBe(0);
  await expectNoOverflow(page);
  if (isPhone) {
    await page.keyboard.press("Escape");
    expect(
      await masthead
        .getByRole("button", { name: `Open ${title} navigation`, exact: true })
        .getAttribute("aria-expanded")
    ).toBe("false");
  }
}

describe("Veterans and Caregivers public image headers", () => {
  for (const hub of hubs) {
    for (const viewport of viewports) {
      it(`${hub.hostname} supports keyboard-only masthead, starting actions, and same-host guide navigation at ${viewport.label} size`, async () => {
        await withPage(viewport, async page => {
          await page.goto(`https://${hub.hostname}/`, { waitUntil: "domcontentloaded" });
          const masthead = page.getByTestId("hub-website-header");
          await masthead.waitFor({ state: "visible" });
          const hero = page.getByTestId("hub-image-header");
          const actions = hero.getByRole("link", { name: /Find my|Explore AI|Explore respite/ });
          expect(await actions.count()).toBe(2);
          await actions.nth(0).focus();
          await page.keyboard.press("Tab");
          expect(await actions.nth(1).evaluate(element => element === document.activeElement)).toBe(true);

          const title = hubWebsiteContent[hub.id].name;
          const isPhone = viewport.width < 1024;
          const startHref = hub.id === "veterans" ? "/veterans/before-discharge" : "/caregivers/family";
          if (isPhone) {
            const toggle = masthead.getByRole("button", { name: `Open ${title} navigation`, exact: true });
            await toggle.focus();
            await page.keyboard.press("Enter");
            await masthead.getByTestId("hub-website-menu").waitFor({ state: "visible" });
            await page.keyboard.press("Tab");
            const mobileNavigation = masthead.getByRole("navigation", { name: `${title} mobile navigation`, exact: true });
            expect(await mobileNavigation.getByRole("link", { name: `${title} home`, exact: true }).evaluate(element => element === document.activeElement)).toBe(true);
            await page.keyboard.press("Tab");
            const start = mobileNavigation.getByRole("link", { name: "Start here", exact: true });
            expect(await start.evaluate(element => element === document.activeElement)).toBe(true);
            await page.keyboard.press("Escape");
            expect(await toggle.getAttribute("aria-expanded")).toBe("false");
            expect(await toggle.evaluate(element => element === document.activeElement)).toBe(true);
            await page.keyboard.press("Enter");
            await page.keyboard.press("Tab");
            await page.keyboard.press("Tab");
          } else {
            await masthead.getByRole("link", { name: / home — Ability Village$/ }).focus();
            await page.keyboard.press("Tab");
            const start = masthead.getByRole("navigation", { name: `${title} primary navigation`, exact: true }).getByRole("link", { name: "Start here", exact: true });
            expect(await start.evaluate(element => element === document.activeElement)).toBe(true);
          }
          await page.keyboard.press("Enter");
          await page.waitForURL(url => url.hostname === hub.hostname && url.pathname === startHref);
          await page.locator("main").getByRole("heading", { level: 1 }).first().waitFor({ state: "visible" });
          expect(new URL(page.url()).hostname).toBe(hub.hostname);
          await page.getByTestId("hub-website-header").waitFor({ state: "visible" });
          await expectNoOverflow(page);
        }, hub.hostname);
      }, 90_000);

      it(`${hub.path} shows a loaded full-color header, one non-overlaid H1, and retained support at ${viewport.label} size`, async () => {
        await withPage(viewport, async page => {
          const response = await page.goto(hub.path, {
            waitUntil: "domcontentloaded",
          });
          expect(response?.ok()).toBe(true);
          await expectOwnWebsiteHeader(page, hub);
          const { header } = await expectImagePresentation(page, hub);
          await expectPathways(page, hub);
          await expectNoOverflow(page);
          await expectWorkingCrisisLink(page, header, hub);
        });
      }, 75_000);

      it(`${hub.hostname}/ opens directly as its own branded website without changing root/hostname at ${viewport.label} size`, async () => {
        await withPage(
          viewport,
          async page => {
            const response = await page.goto(`https://${hub.hostname}/`, {
              waitUntil: "domcontentloaded",
            });
            expect(
              response?.ok(),
              "subdomain root must render, not return a redirect"
            ).toBe(true);
            await expectOwnWebsiteHeader(page, hub);
            await expectImagePresentation(page, hub);
            await expectPathways(page, hub);
            expect(new URL(page.url()).hostname).toBe(hub.hostname);
            expect(new URL(page.url()).pathname).toBe("/");
            await expectNoOverflow(page);
            // A reload also needs to resolve the root website rather than depending
            // on a one-time in-memory navigation into the canonical hub route.
            const reload = await page.reload({ waitUntil: "domcontentloaded" });
            expect(reload?.ok()).toBe(true);
            await page
              .getByTestId("hub-header-image")
              .waitFor({ state: "visible" });
            expect(new URL(page.url()).hostname).toBe(hub.hostname);
            expect(new URL(page.url()).pathname).toBe("/");
          },
          hub.hostname
        );
      }, 90_000);
    }
  }

  it("retains the real public Veterans AI & Next Chapter program link on the canonical hub", async () => {
    await withPage(viewports[0], async page => {
      await page.goto("/veterans", { waitUntil: "domcontentloaded" });
      const entry = page.getByTestId("veterans-ai-program-entry");
      const link = entry.getByRole("link", {
        name: "Explore AI & Next Chapter",
        exact: true,
      });
      await link.waitFor({ state: "visible" });
      expect(await link.getAttribute("href")).toBe(VETERAN_AI_PROGRAM_PATH);
      await link.click();
      await page
        .getByRole("heading", {
          level: 1,
          name: "Veterans AI & Next Chapter",
          exact: true,
        })
        .waitFor({ state: "visible" });
      expect(new URL(page.url()).pathname).toBe("/veterans/ai-transition");
      expect(await page.getByRole("heading", { level: 1 }).count()).toBe(1);
      expect(
        await page
          .getByRole("link", { name: "Back to Veterans Hub", exact: true })
          .getAttribute("href")
      ).toBe("/veterans");
      await expectNoOverflow(page);
    });
  }, 60_000);

  it("keeps the truly unrelated /about page on the default shared header treatment", async () => {
    await withPage(viewports[0], async page => {
      await page.goto("/about", { waitUntil: "domcontentloaded" });
      await page
        .getByRole("heading", { level: 1 })
        .waitFor({ state: "visible" });
      expect(await page.getByRole("heading", { level: 1 }).count()).toBe(1);
      expect(await page.getByTestId("hub-image-header").count()).toBe(0);
      expect(await page.getByTestId("hub-website-header").count()).toBe(0);
      expect(await page.getByTestId("hub-website-footer").count()).toBe(0);
      expect(await page.getByRole("banner").getByRole("link", { name: "Explore Our Hubs", exact: true }).first().isVisible()).toBe(true);
      await expectNoOverflow(page);
    });
  }, 45_000);
});
