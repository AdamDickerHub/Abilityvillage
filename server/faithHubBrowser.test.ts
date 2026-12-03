import { chromium, type Page } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "vitest";
import fs from "node:fs";
import { FAITH_HUB, FAITH_VIDEO, FAITH_RESOURCES } from "../shared/faithHub";

const base = process.env.FAITH_TEST_BASE || "http://localhost:3000";
const output = "/home/ubuntu/reports/faith-hub-video-2026-12-03/browser";
fs.mkdirSync(output, { recursive: true });
const launch = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};
async function setup(page: Page) {
  await page.context().route("**/*", route => {
    const request = route.request();
    if (
      !["GET", "HEAD"].includes(request.method()) ||
      /pageInterest\.record|telemetry\.report|google-analytics|googletagmanager|\/umami/.test(
        request.url()
      )
    )
      return route.abort();
    return route.fallback();
  });
  await page.context().route("https://ipapi.co/**", route =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: '{"country_code":"US","country_name":"United States"}',
    })
  );
  await page.addInitScript(() => {
    if (window !== window.top) return;
    localStorage.setItem("abilityhub_region", "usa");
    localStorage.removeItem("abilityhub_subregion");
  });
}
async function open(page: Page, path = "/faith") {
  const response = await page.goto(`${base}${path}`, {
    waitUntil: "networkidle",
  });
  expect(response?.status()).toBe(200);
  await page
    .getByRole("heading", { name: "Faith Hub", exact: true, level: 1 })
    .waitFor();
  await page.waitForFunction(
    () =>
      document.title ===
      "Faith, Disability Inclusion & Accessible Worship | Ability Village"
  );
}
async function expectTarget(page: Page, id: string) {
  await page.waitForFunction(id => document.activeElement?.id === id, id);
  const target = await page.locator(`#${id}`).boundingBox();
  const header = await page.getByTestId("hub-website-header").boundingBox();
  expect(target!.y).toBeGreaterThanOrEqual(header!.y + header!.height + 15);
  expect(target!.y).toBeLessThan(250);
}

for (const width of [1280, 390, 320]) {
  test(`Faith Hub ${width}px: initial privacy, real anchors, keyboard checklist and scoped axe scan`, async () => {
    const browser = await chromium.launch(launch);
    try {
      const context = await browser.newContext({
        viewport: { width, height: 960 },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      const errors: string[] = [];
      const youtubeRequests: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      page.on("request", request => {
        if (
          /youtube(?:-nocookie)?\.com|ytimg\.com|googlevideo\.com/.test(
            request.url()
          )
        )
          youtubeRequests.push(request.url());
      });
      await setup(page);
      await open(page);
      expect(
        await page.getByTestId("faith-featured-video").locator("iframe").count()
      ).toBe(0);
      expect(youtubeRequests).toEqual([]);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
      expect(
        await page.locator('link[rel="canonical"]').getAttribute("href")
      ).toBe("https://abilityvillage.com/faith");
      expect(
        await page.locator('meta[property="og:image"]').getAttribute("content")
      ).toBe(`https://abilityvillage.com${FAITH_HUB.shareImage}`);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth
        )
      ).toBe(true);
      await page
        .getByRole("img", { name: FAITH_VIDEO.posterAlt })
        .evaluate((image: HTMLImageElement) => image.decode());
      await page.screenshot({ path: `${output}/faith-${width}-hero.png` });
      const report = await new AxeBuilder({ page })
        .include("main")
        .withRules([
          "label",
          "button-name",
          "link-name",
          "color-contrast",
          "aria-valid-attr-value",
          "aria-required-attr",
        ])
        .analyze();
      fs.writeFileSync(
        `${output}/faith-${width}-axe.json`,
        JSON.stringify(
          { violations: report.violations, incomplete: report.incomplete },
          null,
          2
        )
      );
      expect(
        report.violations.map(item => ({
          id: item.id,
          nodes: item.nodes.map(node => node.target),
        }))
      ).toEqual([]);
      const go = page.getByRole("link", {
        name: "Open the access checklist",
        exact: true,
      });
      await go.focus();
      await go.press("Enter");
      await expectTarget(page, "access-checklist");
      const checkbox = page.getByRole("checkbox", {
        name: /^Listen and agree on support/,
      });
      await checkbox.focus();
      await checkbox.press("Space");
      expect(await checkbox.isChecked()).toBe(true);
      expect(await page.locator("main").getByRole("status").textContent()).toContain(
        "1 of 6 topics reviewed"
      );
      await page
        .getByRole("button", { name: "Clear checklist", exact: true })
        .click();
      expect(await checkbox.isChecked()).toBe(false);
      expect(await page.locator("main").getByRole("status").textContent()).toContain(
        "0 of 6 topics reviewed"
      );
      await page.screenshot({ path: `${output}/faith-${width}-checklist.png` });
      await page.reload({ waitUntil: "networkidle" });
      await expectTarget(page, "access-checklist");
      expect(await page.getByRole("checkbox").count()).toBe(6);
      for (const source of FAITH_RESOURCES)
        expect(
          await page
            .getByRole("link", { name: source.title, exact: true })
            .getAttribute("href")
        ).toBe(source.url);
      expect(errors).toEqual([]);
      expect(youtubeRequests).toEqual([]);
    } finally {
      await browser.close();
    }
  }, 90000);
}

test("Faith video activation: explicit privacy-enhanced embed, keyboard focus, fallback and unload", async () => {
  const browser = await chromium.launch(launch);
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 960 },
    });
    await setup(page);
    const embeds: string[] = [];
    // Only the third-party frame is a fixture. No video streaming claim is made by this test.
    await page
      .context()
      .route("https://www.youtube-nocookie.com/embed/**", route => {
        embeds.push(route.request().url());
        return route.fulfill({
          status: 200,
          contentType: "text/html",
          body: "<html><head><title>External player fixture</title></head><body>Player fixture</body></html>",
        });
      });
    await open(page);
    expect(embeds).toEqual([]);
    const load = page.getByRole("button", { name: "Load Gabe Self’s video" });
    await load.focus();
    await load.press("Enter");
    const player = page.getByTestId("faith-youtube-player");
    await player.waitFor();
    expect(await player.getAttribute("src")).toBe(FAITH_VIDEO.embedUrl);
    expect(await player.getAttribute("title")).toContain("Gabe Self");
    expect(await player.getAttribute("allow")).not.toContain("autoplay");
    expect(await player.evaluate(node => node === document.activeElement)).toBe(
      true
    );
    await page.waitForFunction(
      () => document.querySelector("iframe")?.contentWindow !== null
    );
    expect(embeds).toHaveLength(1);
    expect(
      await page
        .getByRole("link", { name: "Watch on YouTube", exact: true })
        .getAttribute("href")
    ).toBe(FAITH_VIDEO.url);
    const bounds = await player.boundingBox();
    expect(bounds!.width / bounds!.height).toBeCloseTo(16 / 9, 1);
    await page
      .getByRole("button", { name: "Unload YouTube player", exact: true })
      .click();
    expect(await player.count()).toBe(0);
    await page.waitForFunction(() =>
      document.activeElement?.textContent?.includes("Load Gabe Self’s video")
    );
  } finally {
    await browser.close();
  }
}, 60000);

for (const width of [1280, 390]) {
  test(`Explore Our Hubs and directory discover Faith Hub at ${width}px and arrive at the top`, async () => {
    const browser = await chromium.launch(launch);
    try {
      const page = await browser.newPage({
        viewport: { width, height: 960 },
        reducedMotion: "reduce",
      });
      await setup(page);
      await page.goto(`${base}/hubs`, { waitUntil: "networkidle" });
      const directoryLink = page
        .locator('main a[href="/faith"]')
        .filter({ hasText: "Faith Hub" })
        .first();
      await directoryLink.waitFor();
      await directoryLink.click();
      await page.getByTestId("faith-hub").waitFor();
      await page.waitForFunction(() => scrollY === 0);
      expect(new URL(page.url()).pathname).toBe("/faith");
      await page.goto(`${base}/hubs`, { waitUntil: "networkidle" });
      if (width < 1024) {
        await page.getByTestId("mobile-menu-toggle").click();
        await page
          .getByText("Browse hubs by life area", { exact: true })
          .click();
      } else {
        await page
          .getByRole("button", {
            name: "Open Explore Our Hubs menu",
            exact: true,
          })
          .click();
      }
      const menu =
        width < 1024
          ? page.getByRole("dialog", { name: "Main menu" })
          : page.locator("#header-hubs-panel");
      const menuLink = menu
        .locator('a[href="/faith"]')
        .filter({ hasText: /^Faith Hub$/ });
      await menuLink.waitFor();
      expect(await menuLink.count()).toBe(1);
      await menuLink.focus();
      await menuLink.press("Enter");
      await page.waitForURL(`${base}/faith`);
      await page.getByTestId("faith-hub").waitFor();
      await page.waitForFunction(() => scrollY === 0);
      expect(new URL(page.url()).pathname).toBe("/faith");
      const footer = page.getByTestId("footer-hub-navigation");
      expect(await footer.locator('a[href="/faith"]').count()).toBe(1);
      expect(await footer.locator("a").count()).toBe(32);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth
        )
      ).toBe(true);
    } finally {
      await browser.close();
    }
  }, 90000);
}

test("Faith raw delivery: canonical, sitemap inclusion and retained private/unknown noindex", async () => {
  const browser = await chromium.launch(launch);
  try {
    const context = await browser.newContext();
    const response = await context.request.get(`${base}/faith?utm_source=qa`);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(FAITH_HUB.seoTitle.replaceAll("&", "&amp;"));
    expect(html).toContain('href="https://abilityvillage.com/faith"');
    expect(html).toMatch(/name="robots" content="index, follow(?:,|")/);
    const sitemap = await context.request.get(`${base}/sitemap-pages.xml`);
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain(
      "<loc>https://abilityvillage.com/faith</loc>"
    );
    const absent = await context.request.get(`${base}/faith/no-such-page`);
    expect(absent.status()).toBe(404);
    expect(await absent.text()).toContain('name="robots" content="noindex');
    const account = await context.request.get(`${base}/account`);
    expect(await account.text()).toContain('name="robots" content="noindex');
  } finally {
    await browser.close();
  }
}, 60000);
