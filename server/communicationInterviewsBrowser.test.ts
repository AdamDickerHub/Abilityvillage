import { chromium, type Browser } from "playwright-core";
import { beforeAll, afterAll, it, expect } from "vitest";
import { mkdir } from "node:fs/promises";
import { COMMUNICATION_COMPANY as company } from "../shared/communicationCompany";
import {
  COMMUNICATION_RECORDINGS as records,
  COMMUNICATION_INTERVIEW_LIBRARY_TITLE as title,
} from "../shared/communicationInterviews";
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const live = process.env.LIVE_COMMUNICATION === "1";
const output = "/home/ubuntu/reports/chase-interviews-2026-11-19/browser";
let browser: Browser;
beforeAll(async () => {
  await mkdir(output, { recursive: true });
  browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
    headless: true,
  });
}, 30000);
afterAll(async () => {
  await browser?.close();
}, 30000);
for (const width of [1280, 390])
  it(`Communication ${width}px: original external links, caption uncertainty and native companion guidance`, async () => {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 900 },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    const externalLoads: string[] = [];
    await context.route("**/*", route => {
      const req = route.request(),
        url = new URL(req.url());
      if (
        /youtube|youtu\.be|linkedin|carelab|coloradotechpeople|buzzsprout|podcasts\.apple|spotify/.test(
          url.hostname
        )
      )
        externalLoads.push(url.hostname);
      if (
        url.pathname.startsWith("/__manus__/") ||
        /google-analytics|googletagmanager|doubleclick|umami|collect/.test(
          url.href
        ) ||
        url.pathname.includes("pageInterest.record") ||
        (url.pathname.startsWith("/api/") &&
          !["GET", "HEAD"].includes(req.method()))
      )
        return route.abort();
      return route.continue();
    });
    const page = await context.newPage();
    try {
      const response = await page.goto(base + "/communication-accessibility", {
        waitUntil: "commit",
        timeout: 90000,
      });
      expect(response?.status()).toBe(200);
      await page
        .getByRole("heading", { name: title, exact: true })
        .waitFor({ timeout: 90000 });
      expect(
        await page.locator('link[rel="canonical"]').getAttribute("href")
      ).toBe("https://abilityvillage.com/communication-accessibility");
      const library = page.getByTestId("communication-interview-library");
      expect(await library.count()).toBe(1);
      expect(
        await library.locator("iframe,video,audio,form,input,textarea").count()
      ).toBe(0);
      for (const r of records) {
        expect(
          await library
            .getByRole("heading", { name: r.title, exact: true })
            .count()
        ).toBe(1);
        for (const link of r.links) {
          const matches = library.locator(`a[href="${link.url}"]`);
          expect(await matches.count()).toBeGreaterThan(0);
          const node = matches.first();
          expect(await node.getAttribute("rel")).toContain("noopener");
          expect(await node.getAttribute("rel")).toContain("noreferrer");
        }
        expect(await library.textContent()).toContain(r.publisher);
        expect(await library.textContent()).toContain(r.captionStatus);
        expect(await library.textContent()).toContain(r.commercialNote);
      }
      expect(await library.textContent()).toMatch(
        /not an endorsement|does not endorse|not.*recommendation/i
      );
      expect(await library.textContent()).toMatch(/testimonial/i);
      expect(
        await page.locator("#communication-recording-title-2").textContent()
      ).toBe("John & Chase Prieve, Founders of Hi There Solutions");
      const apps = page.getByTestId("communication-company-apps");
      const logoLink = apps.getByTestId("communication-company-logo-link");
      expect(await logoLink.getAttribute("href")).toBe(company.featuresUrl);
      expect(await logoLink.getAttribute("rel")).toContain("noreferrer");
      await logoLink.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => {
        const img = document.querySelector(
          '[data-testid="communication-company-logo"]'
        ) as HTMLImageElement | null;
        return (
          img?.complete && img.naturalWidth === 474 && img.naturalHeight === 580
        );
      });
      expect(
        await apps.getByTestId("communication-company-logo").getAttribute("src")
      ).toBe(company.logoSrc);
      expect(
        await apps
          .getByTestId("communication-company-logo")
          .evaluate(el => getComputedStyle(el).objectFit)
      ).toBe("contain");
      for (const app of company.apps)
        expect(await apps.locator(`a[href="${app.url}"]`).count()).toBe(1);
      expect(await apps.textContent()).toContain(
        "not independently accessibility-certified"
      );
      expect(await apps.locator("time").getAttribute("datetime")).toBe(
        "2026-11-20"
      );
      await logoLink.focus();
      await page.keyboard.press("Tab");
      expect(
        await page.evaluate(() => document.activeElement?.getAttribute("href"))
      ).toBe(company.featuresUrl);
      await apps.evaluate(el => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, top - 160), behavior: "instant" });
      });
      await apps.screenshot({
        path: `${output}/${live ? "production" : "preview"}-${width}-company-apps.png`,
        style: "header { visibility: hidden !important; }",
      });
      const navLink = page
        .locator('a[href$="#interview-library"]')
        .filter({ visible: true })
        .first();
      await navLink.focus();
      await page.keyboard.press("Enter");
      await page.waitForFunction(() => location.hash === "#interview-library");
      expect(
        await library.evaluate(
          el =>
            el.contains(document.activeElement) || el === document.activeElement
        )
      ).toBe(true);
      expect(
        await page.locator("#interview-library").evaluate(el => {
          const headers = [...document.querySelectorAll("header")].filter(
            h => getComputedStyle(h).position === "fixed"
          );
          const bottom = Math.max(
            0,
            ...headers.map(h => h.getBoundingClientRect().bottom)
          );
          return el.getBoundingClientRect().top >= bottom - 1;
        })
      ).toBe(true);
      await library.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `${output}/${live ? "production" : "preview"}-${width}-library.png`,
      });
      const summaries = library.locator(
        'section[aria-labelledby="communication-companion-guides"] details > summary'
      );
      expect(await summaries.count()).toBe(4);
      for (let i = 0; i < Math.min(await summaries.count(), 4); i++) {
        const summary = summaries.nth(i);
        await summary.focus();
        await page.keyboard.press("Enter");
        expect(
          await summary.evaluate(
            el => (el.parentElement as HTMLDetailsElement).open
          )
        ).toBe(true);
        expect((await summary.boundingBox())!.height).toBeGreaterThanOrEqual(
          43
        );
      }
      expect(await page.getByTestId("additional-hub-resources").count()).toBe(
        1
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1
        )
      ).toBe(true);
      expect(externalLoads).toEqual([]);
      await summaries.last().scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `${output}/${live ? "production" : "preview"}-${width}-guides.png`,
      });
    } finally {
      await context.close();
    }
  }, 240000);
