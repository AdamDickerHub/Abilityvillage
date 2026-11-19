import { chromium, type Browser } from "playwright-core";
import { beforeAll, afterAll, it, expect } from "vitest";
import { mkdir } from "node:fs/promises";
import {
  VETERAN_BUSINESS_ROOT as root,
  VETERAN_BUSINESS_TITLE as title,
} from "../shared/veteranEntrepreneurship";
import { PROGRAM_OLLIES } from "../shared/hubOllies";
const live = process.env.LIVE_VETERAN_BUSINESS === "1";
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const output =
  "/home/ubuntu/reports/veteran-entrepreneurship-2026-11-19/browser";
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
for (const alias of [false, true])
  for (const width of [1280, 390])
    it(`${alias ? "Veterans alias" : "Central"} ${width}px: actual unique business Ollie decodes`, async () => {
      const upstream = new URL(base),
        origin = alias
          ? "https://veterans.abilityvillage.com"
          : upstream.origin;
      if (live) expect(new URL(origin).protocol).toBe("https:");
      const context = await browser.newContext({
        viewport: { width, height: width === 390 ? 844 : 900 },
        reducedMotion: "reduce",
        serviceWorkers: "block",
      });
      let closing = false;
      await context.route("**/*", async route => {
        const req = route.request(),
          url = new URL(req.url());
        if (
          url.pathname.startsWith("/__manus__/") ||
          /google-analytics|googletagmanager|doubleclick|umami|collect/.test(
            url.href
          ) ||
          /pageInterest\.record|clientTelemetry\.record/.test(url.pathname) ||
          !["GET", "HEAD", "OPTIONS"].includes(req.method())
        )
          return route.abort();
        if (alias && !live && url.hostname === "veterans.abilityvillage.com") {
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
              timeout: 60000,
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
      try {
        const response = await page.goto(origin + root, {
          waitUntil: "commit",
          timeout: 90000,
        });
        expect(response?.status()).toBe(200);
        await page
          .getByRole("heading", { level: 1, name: title, exact: true })
          .waitFor({ timeout: 90000 });
        const img = page.getByTestId("veteran-business-ollie").first();
        await img.scrollIntoViewIfNeeded();
        await page.waitForFunction(
          src => {
            const image = [
              ...document.querySelectorAll<HTMLImageElement>("main img"),
            ].find(i => i.getAttribute("src") === src);
            return Boolean(
              image?.complete &&
                image.naturalWidth > 0 &&
                image.naturalHeight > 0
            );
          },
          PROGRAM_OLLIES.entrepreneurship.src,
          { timeout: 90000 }
        );
        expect(
          await img.evaluate(async el => {
            const image = el as HTMLImageElement;
            await image.decode();
            return image.naturalWidth > 0 && image.naturalHeight > 0;
          })
        ).toBe(true);
        expect(await img.getAttribute("alt")).toBe(
          PROGRAM_OLLIES.entrepreneurship.alt
        );
        expect(await img.getAttribute("width")).toBe("800");
        expect(await img.getAttribute("height")).toBe("960");
        expect(await img.evaluate(el => getComputedStyle(el).objectFit)).toBe(
          "contain"
        );
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1
          )
        ).toBe(true);
        await page.screenshot({
          path: `${output}/${live ? "production" : "preview"}-${alias ? "veterans-alias" : "central"}-${width}-landing-decoded.png`,
        });
      } finally {
        closing = true;
        await context.close();
      }
    }, 240000);
