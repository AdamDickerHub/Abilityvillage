import {
  chromium,
  type Browser,
  type BrowserContext,
  type Locator,
  type Page,
} from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import {
  VETERAN_BUSINESS_ROOT as root,
  VETERAN_BUSINESS_TITLE as title,
  VETERAN_BUSINESS_TAGLINE as tagline,
  VETERAN_BUSINESS_STAGES as stages,
  VETERAN_BUSINESS_RESOURCES as resources,
  VETERAN_BUSINESS_DOWNLOADS as downloads,
  getVeteranBusinessMetadata,
  veteranBusinessWorksheetText,
} from "../shared/veteranEntrepreneurship";

// Preview aliases use the existing host-header proxy pattern. In live mode the
// alias is actually visited: no proxy, fixture, response substitution or TLS bypass.
// Run explicitly: LIVE_VETERAN_BUSINESS=1 TEST_BASE_URL=https://abilityvillage.com
//   pnpm exec vitest run server/veteranEntrepreneurshipBrowser.test.ts
const live = process.env.LIVE_VETERAN_BUSINESS === "1";
const base =
  process.env.TEST_BASE_URL ||
  (live ? "https://abilityvillage.com" : "http://localhost:3000");
const aliasOrigin = "https://veterans.abilityvillage.com";
const output =
  "/home/ubuntu/reports/veteran-entrepreneurship-2026-11-19/browser";
const manifestPath =
  "/home/ubuntu/reports/veteran-entrepreneurship-2026-11-19/public-toolkit-manifest.json";
const sentinel = "VETERAN_BUSINESS_TEST_ONLY";
const canonical = `https://abilityvillage.com${root}`;
type ManifestEntry = {
  filename: string;
  local_path: string;
  type: string;
  description: string;
  size_bytes: number;
  sha256: string;
  href: string;
};
type Journey = {
  page: Page;
  context: BrowserContext;
  origin: string;
  prefix: string;
  assertPrivate: () => Promise<void>;
};
let browser: Browser;
let manifest: ManifestEntry[];

beforeAll(async () => {
  const url = new URL(base);
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password
  )
    throw new Error(
      "TEST_BASE_URL must be an HTTP(S) origin without credentials."
    );
  if (live && url.protocol !== "https:")
    throw new Error(
      "Live Veteran business checks require HTTPS; TLS verification is never bypassed."
    );
  // Fail clearly before launching if a parallel UI author has not finished.
  await readFile(
    new URL(
      "../client/src/components/VeteranBusinessWorksheet.tsx",
      import.meta.url
    ),
    "utf8"
  );
  await readFile(
    new URL(
      "../client/src/pages/veterans/VeteransEntrepreneurship.tsx",
      import.meta.url
    ),
    "utf8"
  );
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  expect(manifest).toHaveLength(6);
  await mkdir(output, { recursive: true });
  browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);
afterAll(async () => {
  await browser?.close();
}, 30_000);

function includesSentinel(text: string): boolean {
  if (text.includes(sentinel)) return true;
  try {
    return decodeURIComponent(text).includes(sentinel);
  } catch {
    return false;
  }
}

async function journey(
  alias: boolean,
  width: number,
  run: (journey: Journey) => Promise<void>
) {
  const upstream = new URL(base);
  const origin = alias ? aliasOrigin : upstream.origin;
  const prefix = `${output}/${live ? "production" : "preview"}-${alias ? "veterans-alias" : "central"}-${width}`;
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 900 },
    reducedMotion: "reduce",
    serviceWorkers: "block",
    acceptDownloads: true,
  });
  const leaks: string[] = [];
  const pageErrors: string[] = [];
  let closing = false;
  await context.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    const outgoing = [
      url.href,
      request.postData() || "",
      JSON.stringify(request.headers()),
    ].join("\n");
    if (includesSentinel(outgoing)) {
      // Record attempted disclosure BEFORE blocking writes/analytics. Aborting a
      // leaked request protects real users but does NOT make the test pass.
      leaks.push(`${request.method()} ${url.origin}${url.pathname}`);
      return route.abort();
    }
    if (
      url.pathname.startsWith("/__manus__/") ||
      /google-analytics|googletagmanager|googlesyndication|doubleclick|umami|(?:^|\/)collect(?:\/|$)/i.test(
        url.href
      ) ||
      /pageInterest\.record|hubTaskInsights\.record|clientTelemetry\.record/.test(
        url.pathname
      ) ||
      !["GET", "HEAD", "OPTIONS"].includes(request.method())
    )
      return route.abort();
    if (alias && !live && url.hostname === "veterans.abilityvillage.com") {
      try {
        const headers = {
          ...request.headers(),
          host: upstream.host,
          ...(request.isNavigationRequest()
            ? {
                "x-original-host": url.hostname,
                "x-forwarded-host": url.hostname,
              }
            : {}),
        };
        const response = await route.fetch({
          url: new URL(url.pathname + url.search, upstream).href,
          headers,
          timeout: 60_000,
        });
        return await route.fulfill({ response });
      } catch (error) {
        if (!closing) throw error;
        return;
      }
    }
    return route.continue();
  });
  await context.addInitScript(
    ({ marker }) => {
      const state = window as typeof window & {
        __businessCopied?: string;
        __businessPrinted?: number;
        __businessStorageLeaks?: string[];
      };
      state.__businessStorageLeaks = [];
      const contains = (value: unknown) => {
        try {
          return JSON.stringify(value)?.includes(marker) || false;
        } catch {
          return String(value).includes(marker);
        }
      };
      // Observe actual persistence attempts, rather than suppressing storage writes
      // and thereby hiding a privacy regression. Also inspect current stores below.
      const setItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key: string, value: string) {
        if (contains([key, value]))
          state.__businessStorageLeaks!.push("Web Storage setItem");
        return setItem.call(this, key, value);
      };
      for (const method of ["add", "put"] as const) {
        const original = IDBObjectStore.prototype[method];
        IDBObjectStore.prototype[method] = function (
          ...args: Parameters<typeof original>
        ) {
          if (contains(args))
            state.__businessStorageLeaks!.push(`IndexedDB ${method}`);
          return original.apply(this, args);
        };
      }
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            state.__businessCopied = text;
          },
        },
      });
      window.print = () => {
        state.__businessPrinted = (state.__businessPrinted || 0) + 1;
      };
    },
    { marker: sentinel }
  );
  const page = await context.newPage();
  page.setDefaultTimeout(25_000);
  page.setDefaultNavigationTimeout(90_000);
  page.on("pageerror", error => pageErrors.push(error.message));
  const assertPrivate = async () => {
    expect(
      leaks,
      "No private-note sentinel in attempted outgoing URLs, headers, or bodies"
    ).toEqual([]);
    expect(
      await page.evaluate(marker => {
        const values = (store: Storage) =>
          Array.from({ length: store.length }, (_, index) => {
            const key = store.key(index)!;
            return `${key}=${store.getItem(key)}`;
          });
        return [
          ...values(localStorage),
          ...values(sessionStorage),
          document.cookie,
        ].filter(value => value.includes(marker));
      }, sentinel),
      "No private-note sentinel in keys, values, or cookies"
    ).toEqual([]);
    expect(
      await page.evaluate(() => (window as any).__businessStorageLeaks || []),
      "No attempted Web Storage/IndexedDB note persistence"
    ).toEqual([]);
    const cookies = await context.cookies();
    expect(
      cookies.filter(cookie =>
        includesSentinel(cookie.name + "=" + cookie.value)
      )
    ).toEqual([]);
  };
  try {
    await run({ page, context, origin, prefix, assertPrivate });
    await assertPrivate();
    expect(
      pageErrors,
      "Runtime errors must not be hidden by the protected test network"
    ).toEqual([]);
  } finally {
    closing = true;
    await context.unrouteAll({ behavior: "ignoreErrors" });
    await context.close();
  }
}

async function openBusiness(page: Page, origin: string) {
  const response = await page.goto(origin + root, { waitUntil: "commit" });
  expect(
    response?.status(),
    "Exact business route must return actual HTTP 200"
  ).toBe(200);
  await page.getByTestId("veteran-business-page").waitFor({ timeout: 90_000 });
  await page
    .getByRole("heading", { level: 1, name: title, exact: true })
    .waitFor({ timeout: 90_000 });
  expect(new URL(page.url()).origin).toBe(origin);
  expect(new URL(page.url()).pathname).toBe(root);
  expect(await page.locator("h1").count()).toBe(1);
  await expectCanonical(page);
}

async function expectCanonical(page: Page) {
  await page.waitForFunction(
    href =>
      document.querySelector('link[rel="canonical"]')?.getAttribute("href") ===
      href,
    canonical
  );
  expect(await page.locator('link[rel="canonical"]').count()).toBe(1);
  expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(
    canonical
  );
  expect(
    await page.locator('meta[property="og:url"]').getAttribute("content")
  ).toBe(canonical);
  expect(await page.title()).toBe(getVeteranBusinessMetadata(root)!.title);
  expect(
    await page.locator('meta[name="robots"]').getAttribute("content")
  ).not.toContain("noindex");
}

async function noOverflow(page: Page) {
  const sizes = await page.evaluate(() => ({
    viewport: innerWidth,
    html: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(sizes.html, JSON.stringify(sizes)).toBeLessThanOrEqual(
    sizes.viewport + 1
  );
  expect(sizes.body, JSON.stringify(sizes)).toBeLessThanOrEqual(
    sizes.viewport + 1
  );
}

async function accessSizes(page: Page) {
  // The new business workspace, shell breadcrumb, stage/resource nav and hub menu
  // all count; unrelated global header/footer and pre-existing podcast players do not.
  const failures = await page
    .locator('[data-testid="veteran-business-page"] main')
    .evaluate(main => {
      const visible = (element: Element) => {
        const rect = element.getBoundingClientRect(),
          css = getComputedStyle(element);
        return (
          rect.width > 0 &&
          rect.height > 0 &&
          css.display !== "none" &&
          css.visibility !== "hidden" &&
          !element.closest(
            "details:not([open]) [data-testid='business-worksheet']"
          )
        );
      };
      const errors: string[] = [];
      for (const element of main.querySelectorAll(
        "a, button, summary, textarea, input, select"
      )) {
        if (
          !visible(element) ||
          element.closest("#podcasts") ||
          element.classList.contains("sr-only")
        )
          continue;
        const rect = element.getBoundingClientRect();
        const label = (
          element.getAttribute("aria-label") ||
          element.textContent ||
          element.getAttribute("data-testid") ||
          element.tagName
        )
          .trim()
          .slice(0, 100);
        if (rect.height < 43.5 || rect.width < 43.5)
          errors.push(
            `${label}: target ${rect.width.toFixed(1)}x${rect.height.toFixed(1)} <44px`
          );
        if (
          element.matches("textarea, input, select") &&
          Number.parseFloat(getComputedStyle(element).fontSize) < 16
        )
          errors.push(`${label}: editable text <16px`);
      }
      return errors;
    });
  expect(
    failures,
    "Visible business and local navigation targets must be at least 44x44px; editable text at least 16px"
  ).toEqual([]);
  await noOverflow(page);
}

async function activateAnchor(
  page: Page,
  link: Locator,
  destinationId: string
) {
  expect(await link.evaluate(element => element.tagName)).toBe("A");
  expect(await link.getAttribute("href")).toBe(`#${destinationId}`);
  await link.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    id => document.activeElement?.id === id && location.hash === `#${id}`,
    destinationId
  );
  await page.evaluate(
    () =>
      new Promise<void>(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      )
  );
  const target = page.locator(`[id="${destinationId}"]`);
  // Native CSS smooth scrolling can outlast the focus callback. Observe the
  // final clearance instead of assuming two animation frames complete a scroll.
  await page.waitForFunction(id => {
    const destination = document.getElementById(id);
    if (!destination) return false;
    const top = destination.getBoundingClientRect().top;
    let clearance = 0;
    for (const other of document.querySelectorAll("body *")) {
      const css = getComputedStyle(other),
        box = other.getBoundingClientRect();
      if (
        ["fixed", "sticky"].includes(css.position) &&
        css.visibility !== "hidden" &&
        css.display !== "none" &&
        box.width >= innerWidth / 2 &&
        box.height > 0 &&
        box.top >= -1 &&
        box.top < innerHeight / 2
      )
        clearance = Math.max(clearance, box.bottom);
    }
    return top >= clearance - 1 && top < innerHeight - 40;
  }, destinationId);
  const geometry = await target.evaluate(element => {
    const rect = element.getBoundingClientRect();
    let clearance = 0;
    for (const other of document.querySelectorAll("body *")) {
      const css = getComputedStyle(other),
        box = other.getBoundingClientRect();
      if (
        ["fixed", "sticky"].includes(css.position) &&
        css.visibility !== "hidden" &&
        css.display !== "none" &&
        box.width >= innerWidth / 2 &&
        box.height > 0 &&
        box.top >= -1 &&
        box.top < innerHeight / 2
      )
        clearance = Math.max(clearance, box.bottom);
    }
    const css = getComputedStyle(element);
    return {
      top: rect.top,
      bottom: rect.bottom,
      clearance,
      tabIndex: (element as HTMLElement).tabIndex,
      focused: document.activeElement === element,
      focusVisible: element.matches(":focus-visible"),
      outline: css.outlineStyle,
      shadow: css.boxShadow,
    };
  });
  expect(geometry.focused).toBe(true);
  expect(geometry.tabIndex).toBe(-1);
  expect(geometry.top, JSON.stringify(geometry)).toBeGreaterThanOrEqual(
    geometry.clearance - 1
  );
  expect(geometry.top).toBeLessThan((await page.viewportSize())!.height - 40);
  expect(geometry.focusVisible).toBe(true);
  expect(
    geometry.outline !== "none" || geometry.shadow !== "none",
    "Keyboard destination focus must be visibly indicated"
  ).toBe(true);
  await expectCanonical(page);
}

async function openWorksheet(page: Page, index: number) {
  const stage = stages[index];
  const article = page.getByTestId(`business-stage-${stage.id}`);
  const summary = article.locator("summary");
  expect((await summary.innerText()).trim()).toBe(
    `Open optional stage ${index + 1} worksheet`
  );
  if (!((await article.locator("details").getAttribute("open")) !== null)) {
    await summary.focus();
    await page.keyboard.press("Enter");
  }
  const worksheet = article.getByTestId("business-worksheet");
  await worksheet.waitFor({ state: "visible" });
  expect(await worksheet.getAttribute("data-stage-id")).toBe(stage.id);
  expect(await worksheet.getByRole("textbox").count()).toBe(
    stage.questions.length
  );
  for (const [fieldIndex, question] of stage.questions.entries()) {
    const field = worksheet.getByTestId(`business-field-${fieldIndex}`);
    expect(await field.getAttribute("maxlength")).toBe("2000");
    expect(await field.getAttribute("autocomplete")).toBe("off");
    expect(
      await field.evaluate(element => (element as HTMLTextAreaElement).required)
    ).toBe(false);
    expect(
      await worksheet
        .getByRole("textbox", { name: `${question} (optional)`, exact: true })
        .count()
    ).toBe(1);
    const describedBy = (await field.getAttribute("aria-describedby"))!.split(
      /\s+/
    );
    expect(describedBy).toHaveLength(2);
    for (const id of describedBy)
      expect(await page.locator(`[id="${id}"]`).count()).toBe(1);
  }
  expect(await worksheet.getByRole("status").getAttribute("aria-live")).toBe(
    "polite"
  );
  return worksheet;
}

async function binaryToolkit(journey: Journey, alias: boolean) {
  const { page, context, origin } = journey;
  const section = page.getByTestId("business-downloads");
  expect(await section.locator("a[download]").count()).toBe(6);
  for (const download of downloads) {
    const entry = manifest.find(item => item.href === download.href)!;
    expect(entry, download.href).toBeDefined();
    const link = section.getByRole("link", {
      name: `Download ${download.title} (${download.format})`,
      exact: true,
    });
    expect(await link.count()).toBe(1);
    expect(await link.getAttribute("href")).toBe(entry.href);
    expect(await link.getAttribute("download")).toBe(entry.filename);
    expect(await link.evaluate(element => element.tagName)).toBe("A");
    expect(await link.locator("xpath=ancestor::article").innerText()).toContain(
      download.description
    );
    // APIRequestContext is not subject to browser routes. Explicitly make only
    // these six public GETs, with no private answers, account/API requests or writes.
    // Preview alias GETs use the same upstream, never the production alias server.
    const target = new URL(
      entry.href,
      alias && !live ? new URL(base).origin : origin
    );
    const response = await context.request.get(target.href, {
      timeout: 60_000,
      headers:
        alias && !live
          ? {
              "x-original-host": "veterans.abilityvillage.com",
              "x-forwarded-host": "veterans.abilityvillage.com",
            }
          : {},
    });
    try {
      expect(
        response.status(),
        `${entry.filename}: actual file HTTP status`
      ).toBe(200);
      const bytes = await response.body();
      expect(bytes.length, entry.filename).toBe(entry.size_bytes);
      expect(
        createHash("sha256").update(bytes).digest("hex"),
        entry.filename
      ).toBe(entry.sha256);
      if (entry.filename.endsWith(".pdf")) {
        expect(bytes.subarray(0, 5).toString("ascii")).toBe("%PDF-");
        expect(bytes.subarray(-1024).toString("latin1")).toContain("%%EOF");
      } else
        expect(bytes.subarray(0, 4)).toEqual(
          Buffer.from([0x50, 0x4b, 0x03, 0x04])
        );
      expect(response.headers()["content-type"] || "").not.toMatch(
        /text\/html/i
      );
    } finally {
      await response.dispose();
    }
  }
  // Exercise an actual native binary download as well as verifying all six GETs.
  const bundle = downloads.find(download =>
    download.filename.endsWith(".zip")
  )!;
  const pending = page.waitForEvent("download");
  await section.locator(`a[href="${bundle.href}"]`).click();
  const downloaded = await pending;
  expect(await downloaded.failure()).toBeNull();
  const bytes = await readFile((await downloaded.path())!);
  expect(createHash("sha256").update(bytes).digest("hex")).toBe(
    manifest.find(entry => entry.href === bundle.href)!.sha256
  );
  expect(downloaded.suggestedFilename()).not.toContain(sentinel);
  expect(new URL(page.url()).origin).toBe(origin);
  expect(new URL(page.url()).pathname).toBe(root);
}

async function finishPrint(page: Page) {
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  await page.emulateMedia({ media: "screen" });
  await page.waitForFunction(
    () =>
      !document.body.classList.contains("av-business-printing") &&
      !document.body.dataset.avBusinessPrintOwner
  );
  expect(await page.locator(".av-business-print-sheet").count()).toBe(0);
  expect(await page.locator("#root").isVisible()).toBe(true);
}

async function checkPrint(
  page: Page,
  worksheet: Locator,
  index: number,
  expected: string,
  otherNote: string,
  screenshot?: string
) {
  const before = await page.evaluate(
    () => (window as any).__businessPrinted || 0
  );
  await worksheet
    .getByRole("button", { name: "Print this worksheet", exact: true })
    .click();
  await page.waitForFunction(
    previous => ((window as any).__businessPrinted || 0) > previous,
    before
  );
  // Emulate promptly, before the deliberately defensive 1.5s silent-print fallback.
  await page.emulateMedia({ media: "print" });
  const printSheet = page.locator(".av-business-print-sheet");
  expect(await printSheet.count()).toBe(1);
  expect(await printSheet.getAttribute("data-print-stage-id")).toBe(
    stages[index].id
  );
  expect(await printSheet.textContent()).toBe(expected);
  expect(await printSheet.textContent()).not.toContain(otherNote);
  expect(await printSheet.isVisible()).toBe(true);
  expect(await page.locator("#root").isVisible()).toBe(false);
  expect(await worksheet.isVisible()).toBe(false);
  if (screenshot) await page.screenshot({ path: screenshot });
  await finishPrint(page);
}

describe("Veteran entrepreneurship browser: exact route, access and no-submission planning", () => {
  for (const alias of [false, true])
    for (const width of [1280, 390]) {
      it(`${alias ? "existing veterans alias" : "central"} ${width}px: four stages, real toolkit, native focus, private exports and same-host exits`, async () => {
        await journey(alias, width, async current => {
          const { page, origin, prefix, assertPrivate } = current;
          await openBusiness(page, origin);
          const shell = page.getByTestId("veteran-business-page");
          const main = page.locator("main");
          expect(await shell.getAttribute("data-hub-id")).toBe("veterans");
          expect(await main.innerText()).toContain(tagline);
          expect(await main.innerText()).toContain(
            "Free educational tools. No account, enrollment, applications, or sales funnel."
          );
          expect(await main.innerText()).toContain(
            "Notes and progress are not saved, sent, scored, or tied to an account."
          );
          expect(await main.innerText()).toContain(
            "No loan, grant, certification, contract, income, or business outcome is guaranteed."
          );
          expect(await main.innerText()).toContain("U.S. guidance:");
          expect(await main.locator("form").count()).toBe(0);
          expect(
            await main
              .getByRole("heading", {
                name: "Four stages. Your own starting point.",
                exact: true,
              })
              .count()
          ).toBe(1);
          expect(
            await page
              .locator('article[data-testid^="business-stage-"]')
              .count()
          ).toBe(4);
          await accessSizes(page);
          await page.screenshot({ path: `${prefix}-landing.png` });

          await activateAnchor(
            page,
            main.getByRole("link", {
              name: "Explore the roadmap",
              exact: true,
            }),
            "business-roadmap"
          );
          await page.screenshot({ path: `${prefix}-roadmap.png` });
          const stageNav = page.getByRole("navigation", {
            name: "Choose a business development stage",
            exact: true,
          });
          expect(await stageNav.getByRole("link").count()).toBe(4);
          for (const stage of stages) {
            const article = page.getByTestId(`business-stage-${stage.id}`);
            expect(
              await article
                .getByRole("heading", {
                  level: 3,
                  name: stage.title,
                  exact: true,
                })
                .count()
            ).toBe(1);
            expect(await article.innerText()).toContain(stage.summary);
            for (const step of stage.steps)
              expect(await article.innerText()).toContain(step);
            await activateAnchor(
              page,
              stageNav.getByRole("link", { name: stage.title, exact: true }),
              `business-stage-${stage.id}`
            );
            for (const resourceId of stage.resourceIds)
              expect(
                await article
                  .locator(`a[href="#business-resource-${resourceId}"]`)
                  .count()
              ).toBe(1);
          }
          const sourceLink = page
            .getByTestId(`business-stage-${stages[0].id}`)
            .locator(
              `a[href="#business-resource-${stages[0].resourceIds[0]}"]`
            );
          await activateAnchor(
            page,
            sourceLink,
            `business-resource-${stages[0].resourceIds[0]}`
          );
          await activateAnchor(
            page,
            main.getByRole("link", {
              name: "Find trusted resources",
              exact: true,
            }),
            "business-resources"
          );
          expect(await page.getByTestId("business-resource").count()).toBe(
            resources.length
          );
          for (const resource of resources) {
            const article = page.locator(
              `[id="business-resource-${resource.id}"]`
            );
            expect(
              await article
                .getByRole("heading", { name: resource.title, exact: true })
                .count()
            ).toBe(1);
            const text = await article.innerText();
            for (const value of [
              resource.organization,
              resource.description,
              resource.jurisdiction,
              resource.cost,
              resource.checkedAt,
              resource.url,
            ])
              expect(text).toContain(value);
            for (const label of [
              "Scope:",
              "Cost:",
              "Last source check:",
              "Source URL",
            ])
              expect(text).toContain(label);
            expect(await article.locator("time").getAttribute("datetime")).toBe(
              resource.checkedAt
            );
            const external = article.locator(`a[href="${resource.url}"]`);
            expect(await external.getAttribute("target")).toBe("_blank");
            expect((await external.getAttribute("rel"))!.split(" ")).toEqual(
              expect.arrayContaining(["noopener", "noreferrer"])
            );
            expect(await external.innerText()).toContain(
              "external site, opens in a new tab"
            );
          }
          expect(
            await page.locator("#business-resources").innerText()
          ).toContain(
            "A source review is not an endorsement, partnership, or promise of funding, mentor placement, certification, or contracting success."
          );
          await page.screenshot({ path: `${prefix}-resources.png` });

          await activateAnchor(
            page,
            main.getByRole("link", {
              name: "Download the toolkit",
              exact: true,
            }),
            "business-downloads"
          );
          await binaryToolkit(current, alias);
          expect(
            await page.getByTestId("business-downloads").innerText()
          ).toContain("Your answers are never added automatically.");
          await page.screenshot({ path: `${prefix}-downloads.png` });
          const future = main.locator(
            'section[aria-labelledby="business-future-heading"]'
          );
          const futureText = await future.innerText();
          for (const text of [
            "Future development · Not activated",
            "No enrollment, matching request, or listing submission is open here.",
            "Veteran Business Builder Academy",
            "This business Academy is not live",
            "Ability Village business mentor matching is not active",
            "Veteran-owned business directory",
            "not an active listing service or procurement marketplace",
          ])
            expect(futureText).toContain(text);
          expect(
            await future
              .locator(
                "a, button, form, input, textarea, select, [role='button']"
              )
              .count()
          ).toBe(0);
          const collaboration = main.locator(
            'section[aria-labelledby="business-collaboration-heading"]'
          );
          expect(await collaboration.innerText()).toContain(
            "Lisa Benson — Co-Lead"
          );
          expect(await collaboration.innerText()).toContain(
            "Commercial affiliation disclosure:"
          );
          expect(await collaboration.innerText()).toContain(
            "not a paid-service recommendation, referral, or recruitment offer"
          );
          expect(await collaboration.locator("a, button, form").count()).toBe(
            0
          );

          // Populate another stage so every print/copy export has a contamination control.
          const other = await openWorksheet(page, 1);
          const otherNote = `${sentinel} other stage must stay separate`;
          await other.getByTestId("business-field-0").fill(otherNote);
          for (const [index, stage] of stages.entries()) {
            const worksheet = await openWorksheet(page, index);
            const field = worksheet.getByTestId("business-field-0");
            expect(await worksheet.innerText()).toContain(
              "Nothing is submitted or saved by Ability Village."
            );
            expect(await worksheet.innerText()).toContain(
              "clear when you leave or reload"
            );
            expect(await worksheet.innerText()).toContain(
              "Leave any field blank."
            );
            await field.fill(`${sentinel} obsolete edit ${index}`);
            const answer = `${sentinel} current edit ${index} <img src=x onerror=alert(1)>`;
            await field.fill(answer);
            expect(await field.inputValue()).toBe(answer);
            const answers = stage.questions.map((_, fieldIndex) =>
              fieldIndex === 0 ? answer : ""
            );
            const expected = veteranBusinessWorksheetText(stage, answers);
            await accessSizes(page);
            const copy = worksheet.getByRole("button", {
              name: "Copy worksheet",
              exact: true,
            });
            await copy.focus();
            await page.keyboard.press("Enter");
            await page.waitForFunction(
              text => (window as any).__businessCopied === text,
              expected
            );
            expect(await worksheet.getByRole("status").innerText()).toBe(
              "Worksheet copied to your device's clipboard. Share only what you choose."
            );
            expect(
              await worksheet.getByRole("status").innerText()
            ).not.toContain(sentinel);
            const pending = page.waitForEvent("download");
            await worksheet
              .getByRole("button", { name: "Download .txt", exact: true })
              .click();
            const downloaded = await pending;
            expect(await downloaded.failure()).toBeNull();
            expect(downloaded.suggestedFilename()).toBe(
              `ability-village-business-${stage.id}-worksheet.txt`
            );
            expect(downloaded.suggestedFilename()).not.toContain(sentinel);
            expect(await readFile((await downloaded.path())!, "utf8")).toBe(
              expected
            );
            expect(await worksheet.getByRole("status").innerText()).toBe(
              "Text download requested. Check your browser's downloads; the file stays on your device until you delete it."
            );
            await checkPrint(
              page,
              worksheet,
              index,
              expected,
              otherNote,
              index === 0 ? `${prefix}-stage-1-print.png` : undefined
            );
            expect(await field.inputValue()).toBe(answer);
            await field.scrollIntoViewIfNeeded();
            await page.screenshot({
              path: `${prefix}-stage-${index + 1}-notes.png`,
            });
            await assertPrivate();
            const reset = worksheet.getByRole("button", {
              name: "Reset worksheet",
              exact: true,
            });
            await reset.focus();
            await page.keyboard.press("Enter");
            for (
              let fieldIndex = 0;
              fieldIndex < stage.questions.length;
              fieldIndex++
            )
              expect(
                await worksheet
                  .getByTestId(`business-field-${fieldIndex}`)
                  .inputValue()
              ).toBe("");
            expect(await worksheet.getByRole("status").innerText()).toBe(
              "This worksheet is cleared. Reset does not erase clipboard copies, downloaded files, or printed pages."
            );
            // Reset really leaves the explicitly exported device clipboard alone.
            expect(
              await page.evaluate(() => (window as any).__businessCopied)
            ).toBe(expected);
            if (index === 1)
              await other.getByTestId("business-field-0").fill(otherNote);
            await assertPrivate();
          }

          // Native disclosure closure retains memory only until leaving/reloading.
          const first = await openWorksheet(page, 0);
          await first
            .getByTestId("business-field-0")
            .fill(`${sentinel} retained only while this page is open`);
          const summary = page
            .getByTestId(`business-stage-${stages[0].id}`)
            .locator("summary");
          await summary.focus();
          await page.keyboard.press("Enter");
          expect(await first.isVisible()).toBe(false);
          await summary.focus();
          await page.keyboard.press("Enter");
          expect(await first.getByTestId("business-field-0").inputValue()).toBe(
            `${sentinel} retained only while this page is open`
          );
          // A generic page print cannot expose the optional private fields.
          await page
            .getByRole("button", { name: "Print / Save as PDF", exact: true })
            .click();
          await page.emulateMedia({ media: "print" });
          expect(await first.isVisible()).toBe(false);
          expect(await page.locator(".av-business-print-sheet").count()).toBe(
            0
          );
          await page.emulateMedia({ media: "screen" });
          await assertPrivate();
          await page.reload({ waitUntil: "commit" });
          await page
            .getByTestId("veteran-business-page")
            .waitFor({ timeout: 90_000 });
          for (const [index, stage] of stages.entries()) {
            const worksheet = await openWorksheet(page, index);
            for (
              let fieldIndex = 0;
              fieldIndex < stage.questions.length;
              fieldIndex++
            )
              expect(
                await worksheet
                  .getByTestId(`business-field-${fieldIndex}`)
                  .inputValue()
              ).toBe("");
          }
          await accessSizes(page);
          if (width === 390) {
            const menu = main.getByRole("button", {
              name: "Navigate This Hub",
              exact: true,
            });
            await menu.click();
            await main
              .getByRole("button", { name: "Close Menu", exact: true })
              .waitFor();
            await accessSizes(page);
            await page.screenshot({ path: `${prefix}-hub-menu.png` });
            await main
              .getByRole("button", { name: "Close Menu", exact: true })
              .click();
          }
          const urgent = main.getByRole("link", {
            name: "Get help now",
            exact: true,
          });
          expect(await urgent.getAttribute("href")).toBe(
            "/veterans/everyday-support/need-help-now"
          );
          expect(
            await main
              .locator('aside[aria-labelledby="business-urgent-heading"]')
              .innerText()
          ).toContain(
            "These tools are not monitored and cannot provide crisis care."
          );
          await urgent.click();
          await page
            .getByRole("heading", {
              level: 1,
              name: "Need Help Now",
              exact: true,
            })
            .waitFor({ timeout: 90_000 });
          expect(new URL(page.url()).origin).toBe(origin);
          expect(new URL(page.url()).pathname).toBe(
            "/veterans/everyday-support/need-help-now"
          );
          await assertPrivate();
          await openBusiness(page, origin);
          await page
            .getByRole("link", {
              name: "Back to the Veterans Hub",
              exact: true,
            })
            .click();
          await page.waitForFunction(() => location.pathname === "/veterans");
          await page.locator("h1").first().waitFor({ timeout: 90_000 });
          expect(new URL(page.url()).origin).toBe(origin);
          const entry = page.locator(`main a[href="${root}"]`).first();
          await entry.waitFor({ timeout: 90_000 });
          await entry.click();
          await page
            .getByTestId("veteran-business-page")
            .waitFor({ timeout: 90_000 });
          expect(new URL(page.url()).origin).toBe(origin);
          expect(
            await (await openWorksheet(page, 0))
              .getByTestId("business-field-0")
              .inputValue()
          ).toBe("");
          await assertPrivate();

          const missing = `${root}/not-a-real-business-stage`;
          const response = await page.goto(origin + missing, {
            waitUntil: "commit",
          });
          expect(
            response?.status(),
            "Unknown sibling must return HTTP 404, not a soft 200"
          ).toBe(404);
          expect(response?.headers()["x-robots-tag"]).toContain("noindex");
          await page
            .getByRole("heading", {
              level: 1,
              name: "Page not found",
              exact: true,
            })
            .waitFor({ timeout: 90_000 });
          expect(
            await page.locator('meta[name="robots"]').getAttribute("content")
          ).toContain("noindex");
          expect(await page.getByTestId("veteran-business-page").count()).toBe(
            0
          );
          expect(new URL(page.url()).origin).toBe(origin);
          expect(new URL(page.url()).pathname).toBe(missing);
          await page.screenshot({ path: `${prefix}-true-404.png` });
          await assertPrivate();
        });
      }, 300_000);
    }

  it("clipboard/print failures retain honest statuses, accessible manual copy and current safe text", async () => {
    await journey(
      false,
      390,
      async ({ page, origin, prefix, assertPrivate }) => {
        await openBusiness(page, origin);
        const worksheet = await openWorksheet(page, 0);
        const answer = `${sentinel} manual copy <script>not executable</script>`;
        await worksheet.getByTestId("business-field-0").fill(answer);
        await page.evaluate(() =>
          Object.defineProperty(navigator, "clipboard", {
            configurable: true,
            value: {
              writeText: async () => {
                throw new Error("Deliberately unavailable test clipboard");
              },
            },
          })
        );
        const copy = worksheet.getByRole("button", {
          name: "Copy worksheet",
          exact: true,
        });
        await copy.focus();
        await page.keyboard.press("Enter");
        const manual = worksheet.getByRole("textbox", {
          name: "Worksheet text for manual copying",
          exact: true,
        });
        await manual.waitFor({ state: "visible" });
        const expected = veteranBusinessWorksheetText(stages[0], [answer]);
        expect(await manual.inputValue()).toBe(expected);
        expect(
          await manual.evaluate(
            element => (element as HTMLTextAreaElement).readOnly
          )
        ).toBe(true);
        expect(
          await manual.evaluate(element => document.activeElement === element)
        ).toBe(true);
        expect(
          await manual.evaluate(element => {
            const field = element as HTMLTextAreaElement;
            return [field.selectionStart, field.selectionEnd];
          })
        ).toEqual([0, expected.length]);
        expect(await worksheet.getByRole("status").innerText()).toBe(
          "Automatic copying is unavailable. Select the worksheet text below and use your device's Copy command (Ctrl+C or Command+C on a keyboard)."
        );
        expect(await worksheet.getByRole("status").innerText()).not.toContain(
          "Worksheet copied"
        );
        await worksheet
          .getByTestId("business-field-0")
          .fill(`${sentinel} latest manual edit`);
        expect(await manual.inputValue()).toContain("latest manual edit");
        expect(await manual.inputValue()).not.toContain("manual copy <script>");
        await page.evaluate(() => {
          window.print = () => {
            throw new Error("Deliberately unavailable test print");
          };
        });
        await worksheet
          .getByRole("button", { name: "Print this worksheet", exact: true })
          .click();
        await page.waitForFunction(
          () =>
            !document.body.classList.contains("av-business-printing") &&
            document.body.textContent?.includes(
              "Printing is unavailable here. Use Copy worksheet or Download .txt instead."
            )
        );
        expect(await worksheet.getByRole("status").innerText()).toBe(
          "Printing is unavailable here. Use Copy worksheet or Download .txt instead."
        );
        expect(await page.locator(".av-business-print-sheet").count()).toBe(0);
        expect(await page.locator("#root").isVisible()).toBe(true);
        await accessSizes(page);
        await page.screenshot({
          path: `${prefix}-manual-copy-print-fallback.png`,
        });
        await worksheet
          .getByRole("button", { name: "Reset worksheet", exact: true })
          .click();
        expect(
          await worksheet.getByTestId("business-field-0").inputValue()
        ).toBe("");
        expect(await manual.count()).toBe(0);
        await assertPrivate();
      }
    );
  }, 120_000);

  it("late copy rejection cannot steal typing focus or undo reset; closed worksheets and page transitions clean print/notes", async () => {
    await journey(false, 1280, async ({ page, origin, assertPrivate }) => {
      await openBusiness(page, origin);
      const first = await openWorksheet(page, 0);
      const second = await openWorksheet(page, 1);
      await first.getByTestId("business-field-0").fill(`${sentinel} copy race`);
      await second
        .getByTestId("business-field-0")
        .fill(`${sentinel} separate second stage`);
      await page.evaluate(() =>
        Object.defineProperty(navigator, "clipboard", {
          configurable: true,
          value: {
            writeText: () =>
              new Promise<void>((_resolve, reject) => {
                (window as any).__rejectBusinessCopy = reject;
              }),
          },
        })
      );
      await first
        .getByRole("button", { name: "Copy worksheet", exact: true })
        .click();
      const typing = first.getByTestId("business-field-1");
      await typing.focus();
      await typing.fill(`${sentinel} typing must retain focus`);
      await page.evaluate(() =>
        (window as any).__rejectBusinessCopy(
          new Error("Delayed deliberate clipboard rejection")
        )
      );
      const manual = first.getByRole("textbox", {
        name: "Worksheet text for manual copying",
        exact: true,
      });
      await manual.waitFor({ state: "visible" });
      expect(
        await typing.evaluate(element => document.activeElement === element)
      ).toBe(true);
      await first
        .getByRole("button", { name: "Copy worksheet", exact: true })
        .click();
      await first
        .getByRole("button", { name: "Reset worksheet", exact: true })
        .click();
      await page.evaluate(() =>
        (window as any).__rejectBusinessCopy(
          new Error("Stale rejection after reset")
        )
      );
      await page.evaluate(
        () =>
          new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
      );
      expect(await manual.count()).toBe(0);
      expect(await first.getByRole("status").innerText()).toBe(
        "This worksheet is cleared. Reset does not erase clipboard copies, downloaded files, or printed pages."
      );
      expect(await first.getByTestId("business-field-0").inputValue()).toBe("");

      await first
        .getByRole("button", { name: "Print this worksheet", exact: true })
        .click();
      await page.waitForFunction(() =>
        document.body.classList.contains("av-business-printing")
      );
      // Make print mode present before testing one-owner exclusion, avoiding the
      // intentionally defensive fallback for blocked/silent browser print calls.
      await page.emulateMedia({ media: "print" });
      await second
        .getByRole("button", {
          name: "Print this worksheet",
          exact: true,
          includeHidden: true,
        })
        .evaluate(element => (element as HTMLButtonElement).click());
      await page.waitForFunction(() =>
        document.body.textContent?.includes(
          "Another worksheet's print options are open. Close them before printing this worksheet."
        )
      );
      expect(await page.locator(".av-business-print-sheet").count()).toBe(1);
      expect(
        await page
          .locator(".av-business-print-sheet")
          .getAttribute("data-print-stage-id")
      ).toBe(stages[0].id);
      expect(
        await second.getByRole("status", { includeHidden: true }).textContent()
      ).toBe(
        "Another worksheet's print options are open. Close them before printing this worksheet."
      );
      // Closing the print-owning disclosure must clean its portal and body flags.
      await page
        .getByTestId(`business-stage-${stages[0].id}`)
        .locator("summary")
        .evaluate(element => (element as HTMLElement).click());
      await finishPrint(page);
      expect(await first.isVisible()).toBe(false);
      expect(
        await first
          .getByRole("button", {
            name: "Print this worksheet",
            exact: true,
            includeHidden: true,
          })
          .isDisabled()
      ).toBe(true);
      await openWorksheet(page, 0);
      expect(
        await first
          .getByRole("button", { name: "Print this worksheet", exact: true })
          .isDisabled()
      ).toBe(false);

      // A local anchor callback must not pull focus away from a field activated
      // synchronously after it, while still retaining native fragment navigation.
      await page.evaluate(stageId => {
        (
          document.querySelector(
            'a[href="#business-downloads"]'
          ) as HTMLAnchorElement
        ).click();
        (
          document.querySelector(
            `[data-stage-id="${stageId}"] [data-testid="business-field-0"]`
          ) as HTMLTextAreaElement
        ).focus();
      }, stages[0].id);
      await page.evaluate(
        () =>
          new Promise<void>(resolve =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
          )
      );
      expect(
        await first
          .getByTestId("business-field-0")
          .evaluate(element => document.activeElement === element)
      ).toBe(true);
      expect(new URL(page.url()).hash).toBe("#business-downloads");
      await first
        .getByTestId("business-field-0")
        .fill(`${sentinel} before pagehide`);
      await assertPrivate();
      await page.evaluate(() =>
        window.dispatchEvent(new PageTransitionEvent("pagehide"))
      );
      await page.waitForFunction(() =>
        Array.from(
          document.querySelectorAll(
            '[data-testid="business-worksheet"] textarea'
          )
        ).every(element => !(element as HTMLTextAreaElement).value)
      );
      await first
        .getByTestId("business-field-0")
        .fill(`${sentinel} before restored pageshow`);
      await page.evaluate(() =>
        window.dispatchEvent(
          new PageTransitionEvent("pageshow", { persisted: true })
        )
      );
      await page.waitForFunction(() =>
        Array.from(
          document.querySelectorAll(
            '[data-testid="business-worksheet"] textarea'
          )
        ).every(element => !(element as HTMLTextAreaElement).value)
      );
      expect(await first.getByTestId("business-field-0").inputValue()).toBe("");
      expect(await second.getByTestId("business-field-0").inputValue()).toBe(
        ""
      );
      await assertPrivate();
    });
  }, 120_000);
});
