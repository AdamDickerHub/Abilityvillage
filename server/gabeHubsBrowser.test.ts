import { chromium, type Page } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "vitest";
import fs from "node:fs";
import { FAITH_DIVISION, FAITH_VISIT_GUIDE } from "../shared/faithHub";
import {
  FINANCE_HUB,
  FINANCE_PROVIDERS,
  FINANCE_RESOURCES,
} from "../shared/financeHub";

const base = process.env.GABE_TEST_BASE || "http://localhost:3000";
const output = "/home/ubuntu/reports/gabe-hubs-2026-12-03/browser";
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
    (window as any).__qaClipboard = "";
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          (window as any).__qaClipboard = text;
        },
      },
    });
  });
}
async function open(page: Page, path: string, testid: string, title: string) {
  const response = await page.goto(`${base}${path}`, {
    waitUntil: "networkidle",
  });
  expect(response?.status()).toBe(200);
  await page.getByTestId(testid).waitFor();
  await page.waitForFunction(title => document.title === title, title);
}
async function target(page: Page, id: string) {
  await page.waitForFunction(id => document.activeElement?.id === id, id);
  const bounds = await page.locator(`#${id}`).boundingBox();
  const header = await page.getByTestId("hub-website-header").boundingBox();
  expect(bounds!.y).toBeGreaterThanOrEqual(header!.y + header!.height + 15);
  expect(bounds!.y).toBeLessThan(260);
}
async function scan(page: Page, name: string) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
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
    `${output}/${name}-axe.json`,
    JSON.stringify(
      { violations: report.violations, incomplete: report.incomplete },
      null,
      2
    )
  );
  expect(
    report.violations.map(v => ({
      id: v.id,
      nodes: v.nodes.map(n => n.target),
    }))
  ).toEqual([]);
}

for (const width of [1280, 390]) {
  test(`Faith Christian Division and complete family guide ${width}px: selectable verse, source download, keyboard copy and page-top return`, async () => {
    const browser = await chromium.launch(launch);
    try {
      const context = await browser.newContext({
        viewport: { width, height: 960 },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      await setup(page);
      await open(
        page,
        "/faith",
        "faith-hub",
        "Faith, Disability Inclusion & Accessible Worship | Ability Village"
      );
      const link = page
        .getByRole("navigation", { name: "On this page" })
        .getByRole("link", { name: "Christian Division", exact: true });
      await link.focus();
      await link.press("Enter");
      await target(page, "christian-division");
      const division = page.locator(
        'section[aria-labelledby="christian-division"]'
      );
      expect(await division.textContent()).toContain(FAITH_DIVISION.verse);
      expect(await division.textContent()).toContain("Isaiah 6:8");
      expect(
        await division
          .getByRole("link", {
            name: "Contact Ability Village about leading a division",
            exact: true,
          })
          .getAttribute("href")
      ).toBe("/contact");
      expect(await division.locator("iframe").count()).toBe(0);
      await page.screenshot({ path: `${output}/faith-${width}-division.png` });
      const guideLink = page
        .locator('main a[href="/faith/before-you-visit"]')
        .first();
      await guideLink.click();
      await page.getByTestId("faith-before-you-visit").waitFor();
      await page.waitForFunction(() => scrollY === 0);
      await page.waitForFunction(
        title => document.title === title,
        FAITH_VISIT_GUIDE.seoTitle
      );
      expect(
        await page.locator('link[rel="canonical"]').getAttribute("href")
      ).toBe(`https://abilityvillage.com${FAITH_VISIT_GUIDE.path}`);
      expect(
        await page.locator('meta[property="og:title"]').getAttribute("content")
      ).toBe(FAITH_VISIT_GUIDE.seoTitle);
      for (const question of FAITH_VISIT_GUIDE.questions)
        expect(await page.locator("main").textContent()).toContain(question);
      const copy = page.getByRole("button", {
        name: "Copy the visit script",
        exact: true,
      });
      await copy.focus();
      await copy.press("Enter");
      await page.waitForFunction(() => !!(window as any).__qaClipboard);
      expect(await page.evaluate(() => (window as any).__qaClipboard)).toBe(
        FAITH_VISIT_GUIDE.script
      );
      expect(
        await page.locator("main").getByRole("status").textContent()
      ).toContain("nothing was sent");
      const word = page.getByRole("link", {
        name: "Download the original family guide (Word)",
        exact: true,
      });
      expect(await word.getAttribute("href")).toBe(
        FAITH_VISIT_GUIDE.downloadUrl
      );
      const download = await page
        .context()
        .request.get(`${base}${FAITH_VISIT_GUIDE.downloadUrl}`);
      expect(download.status()).toBe(200);
      expect(await download.body()).toEqual(
        fs.readFileSync(
          "/home/ubuntu/webdev-static-assets/gabe-hubs/before-you-visit-family-guide.docx"
        )
      );
      expect(await page.locator("main form").count()).toBe(0);
      await scan(page, `family-guide-${width}`);
      await page
        .getByRole("heading", {
          level: 1,
          name: "Before You Visit",
          exact: true,
        })
        .scrollIntoViewIfNeeded();
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({
        path: `${output}/family-guide-${width}-top.png`,
      });
      await page
        .getByRole("link", { name: "Back to the Faith Hub", exact: true })
        .click();
      await page.getByTestId("faith-hub").waitFor();
      await page.waitForFunction(() => scrollY === 0);
    } finally {
      await browser.close();
    }
  }, 90000);
}
for (const width of [1280, 390, 320]) {
  test(`Finance planner ${width}px: native controls, safe totals, copy/download/reset and no persistent or submitted entries`, async () => {
    const browser = await chromium.launch(launch);
    try {
      const context = await browser.newContext({
        viewport: { width, height: 960 },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      const privateMarker = "QA transport estimate only";
      const requests: string[] = [];
      page.on("request", request =>
        requests.push(`${request.url()} ${request.postData() || ""}`)
      );
      await setup(page);
      await open(page, "/finance", "finance-hub", FINANCE_HUB.seoTitle);
      expect(await page.evaluate(() => scrollY)).toBe(0);
      expect(
        await page.locator('link[rel="canonical"]').getAttribute("href")
      ).toBe("https://abilityvillage.com/finance");
      await page
        .getByRole("img", { name: FINANCE_HUB.badgeAlt, exact: true })
        .evaluate((image: HTMLImageElement) => image.decode());
      await page.screenshot({ path: `${output}/finance-${width}-hero.png` });
      await scan(page, `finance-${width}`);
      const nav = page.getByRole("navigation", { name: "On this page" });
      await nav
        .getByRole("link", { name: "Monthly planner", exact: true })
        .focus();
      await page.keyboard.press("Enter");
      await target(page, "monthly-planner");
      await page.getByLabel("Month", { exact: true }).fill("2026-12");
      const currency = page.getByLabel("Currency for every amount", {
        exact: true,
      });
      await currency.focus();
      await currency.press("ArrowDown");
      await currency.press("Enter");
      expect(await currency.inputValue()).toBe("CAD");
      for (const [id, value] of Object.entries({
        inflow: "2000.30",
        fixed: "1000.10",
        flexible: "200.20",
        care: "300",
        occasional: "50",
      }))
        await page.locator(`#finance-amount-${id}`).fill(value);
      await page.locator("#finance-notes-care").fill(privateMarker);
      await page
        .locator("#finance-next-step")
        .fill("Check next month’s transport estimate");
      const summary = page.locator('div[role="status"][aria-atomic="true"]');
      expect(await summary.textContent()).toContain("CAD 2,000.30");
      expect(await summary.textContent()).toContain("CAD 1,550.30");
      expect(await summary.textContent()).toContain("CAD 450.00");
      await page.locator("#finance-amount-care").fill("12abc");
      expect(
        await page.locator("#finance-amount-care").getAttribute("aria-invalid")
      ).toBe("true");
      expect(await summary.textContent()).toContain(
        "Totals are not calculated"
      );
      expect(
        await page
          .getByRole("button", { name: "Copy planner text", exact: true })
          .isDisabled()
      ).toBe(true);
      expect(
        await page
          .getByRole("button", { name: "Download text", exact: true })
          .isDisabled()
      ).toBe(true);
      await page.locator("#finance-amount-care").fill("300");
      const copy = page.getByRole("button", {
        name: "Copy planner text",
        exact: true,
      });
      await copy.focus();
      await copy.press("Enter");
      await page.waitForFunction(() => !!(window as any).__qaClipboard);
      const text = await page.evaluate(
        () => (window as any).__qaClipboard as string
      );
      expect(text).toContain("Month: 2026-12");
      expect(text).toContain("Currency: CAD");
      expect(text).toContain("Difference (in minus out): CAD 450.00");
      expect(text).toContain(privateMarker);
      const event = page.waitForEvent("download");
      await page
        .getByRole("button", { name: "Download text", exact: true })
        .click();
      const download = await event;
      expect(download.suggestedFilename()).toBe(
        "ability-village-monthly-plan.txt"
      );
      const filename = await download.path();
      expect(fs.readFileSync(filename!, "utf8")).toBe(text);
      await page.screenshot({ path: `${output}/finance-${width}-totals.png` });
      expect(
        requests.filter(request => request.includes(privateMarker))
      ).toEqual([]);
      expect(
        await page.evaluate(
          marker =>
            JSON.stringify({
              local: { ...localStorage },
              session: { ...sessionStorage },
            }).includes(marker),
          privateMarker
        )
      ).toBe(false);
      await page
        .getByRole("button", { name: "Clear / reset planner", exact: true })
        .click();
      await page.waitForFunction(
        () => document.activeElement?.id === "finance-month"
      );
      expect(await currency.inputValue()).toBe("USD");
      expect(await page.locator("#finance-notes-care").inputValue()).toBe("");
      await page.locator("#finance-amount-inflow").fill("123.45");
      await page.reload({ waitUntil: "networkidle" });
      await target(page, "monthly-planner");
      expect(await page.locator("#finance-amount-inflow").inputValue()).toBe(
        ""
      );
      for (const provider of FINANCE_PROVIDERS) {
        const a = page.locator(`a[href="${provider.calendar}"]`);
        expect(await a.getAttribute("target")).toBe("_blank");
        expect(await a.getAttribute("rel")).toBe("noopener noreferrer");
        expect(
          await page.locator(`a[href="${provider.businessCard}"]`).count()
        ).toBe(1);
      }
      for (const resource of FINANCE_RESOURCES)
        expect(await page.locator(`a[href="${resource.url}"]`).count()).toBe(1);
      expect(
        requests.filter(request =>
          /calendly\.com|digitalbusinesscards\.ai/.test(request)
        )
      ).toEqual([]);
      expect(await page.locator("main iframe,main form").count()).toBe(0);
      await scan(page, `finance-${width}-after-reset`);
    } finally {
      await browser.close();
    }
  }, 120000);
}
for (const width of [1280, 390]) {
  test(`Finance discovery at ${width}px: hub directory, Explore menu and full footer stay connected`, async () => {
    const browser = await chromium.launch(launch);
    try {
      const context = await browser.newContext({
        viewport: { width, height: 960 },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      await setup(page);
      await page.goto(`${base}/hubs`, { waitUntil: "networkidle" });
      await page
        .locator('main a[href="/finance"]')
        .filter({ hasText: "Finance Hub" })
        .first()
        .click();
      await page.getByTestId("finance-hub").waitFor();
      await page.waitForFunction(() => scrollY === 0);
      await page.goto(`${base}/hubs`, { waitUntil: "networkidle" });
      if (width < 1024) {
        await page.getByTestId("mobile-menu-toggle").click();
        await page
          .getByText("Browse hubs by life area", { exact: true })
          .click();
      } else
        await page
          .getByRole("button", {
            name: "Open Explore Our Hubs menu",
            exact: true,
          })
          .click();
      const menu =
        width < 1024
          ? page.getByRole("dialog", { name: "Main menu" })
          : page.locator("#header-hubs-panel");
      const link = menu
        .locator('a[href="/finance"]')
        .filter({ hasText: /^Finance Hub$/ });
      expect(await link.count()).toBe(1);
      await link.focus();
      await link.press("Enter");
      await page.waitForURL(`${base}/finance`);
      await page.getByTestId("finance-hub").waitFor();
      await page.waitForFunction(() => scrollY === 0);
      const footer = page.getByTestId("footer-hub-navigation");
      expect(await footer.locator("a").count()).toBe(32);
      expect(await footer.locator('a[href="/finance"]').count()).toBe(1);
      expect(
        await footer
          .locator('a[href="https://abilityvillage.com/funding"]')
          .count()
      ).toBe(1);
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

test("New Gabe hub routes: actual public metadata and sitemap with retained true404 privacy", async () => {
  const browser = await chromium.launch(launch);
  try {
    const context = await browser.newContext();
    for (const [path, title] of [
      [FINANCE_HUB.rootPath, FINANCE_HUB.seoTitle],
      [FAITH_VISIT_GUIDE.path, FAITH_VISIT_GUIDE.seoTitle],
    ]) {
      const response = await context.request.get(
        `${base}${path}?utm_source=qa`
      );
      expect(response.status()).toBe(200);
      const html = (await response.text()).replaceAll("&amp;", "&");
      expect(html).toContain(`<title>${title}</title>`);
      expect(html).toContain(`href="https://abilityvillage.com${path}"`);
      expect(html).toContain(`property="og:title" content="${title}"`);
      expect(html).toMatch(/name="robots" content="index, follow(?:,|")/);
    }
    const sitemap = await context.request.get(`${base}/sitemap-pages.xml`);
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    for (const path of [
      "/faith",
      "/finance",
      "/faith/before-you-visit",
      "/funding",
    ])
      expect(xml).toContain(`<loc>https://abilityvillage.com${path}</loc>`);
    for (const path of [
      "/finance/not-a-guide",
      "/faith/before-you-visit/extra",
    ]) {
      const absent = await context.request.get(`${base}${path}`);
      expect(absent.status()).toBe(404);
      expect(await absent.text()).toContain('name="robots" content="noindex');
    }
  } finally {
    await browser.close();
  }
}, 60000);
