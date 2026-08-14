import { chromium } from "playwright-core";
import { expect, test } from "vitest";
import { conditions } from "../client/src/data/conditions";

test("representative catalog conditions retain professional and nearby-provider links", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  try {
    const representativeSlugs = [
      "autism-spectrum-disorder",
      "fetal-alcohol-spectrum-disorder",
      "postural-orthostatic-tachycardia-syndrome",
      "mast-cell-activation-syndrome",
      "long-covid",
    ];
    expect(conditions).toHaveLength(120);

    for (const slug of representativeSlugs) {
      const condition = conditions.find(item => item.slug === slug);
      expect(condition, slug).toBeDefined();
      await page.goto(`/conditions/${slug}`, { waitUntil: "domcontentloaded" });
      const expectedRoute = `/directory?condition=${encodeURIComponent(condition!.name)}&type=Professional`;
      expect(await page.getByRole("link", { name: "Find Support", exact: true }).getAttribute("href")).toBe(expectedRoute);
      expect(await page.getByRole("link", { name: "Choose Providers Near You" }).getAttribute("href")).toBe(`${expectedRoute}&nearby=1`);
    }
  } finally {
    await browser.close();
  }
}, 60_000);

test("condition support actions open a persistent professional-first directory search", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const context = await browser.newContext({
    baseURL: "http://localhost:3000",
    viewport: { width: 1280, height: 720 },
  });
  const page = await context.newPage();

  try {
    await page.goto("/conditions/autism-spectrum-disorder", { waitUntil: "domcontentloaded" });
    const findSupport = page.getByRole("link", { name: "Find Support", exact: true });
    await findSupport.waitFor();

    const expectedHref = "/directory?condition=Autism%20Spectrum%20Disorder%20(ASD)&type=Professional";
    expect(await findSupport.getAttribute("href")).toBe(expectedHref);

    const nearbySupport = page.getByRole("link", { name: "Choose Providers Near You" });
    const expectedNearbyHref = `${expectedHref}&nearby=1`;
    expect(await nearbySupport.getAttribute("href")).toBe(expectedNearbyHref);

    await page.goto(expectedHref, { waitUntil: "domcontentloaded" });

    await page.getByRole("heading", { name: "Autism Spectrum Disorder (ASD) Professionals & Organizations" }).waitFor();
    expect(await page.getByRole("button", { name: "Condition: Autism Spectrum Disorder (ASD)" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Professional" }).count()).toBeGreaterThan(0);
    expect(await page.getByText("Professional matches for Autism Spectrum Disorder (ASD)", { exact: false }).count()).toBeGreaterThan(0);

    await page.getByRole("button", { name: "Toggle directory filters" }).click();
    await page.getByRole("button", { name: "All Results" }).click();
    expect(await page.getByRole("button", { name: "Professionals" }).count()).toBe(1);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("heading", { name: "Autism Spectrum Disorder (ASD) Professionals & Organizations" }).waitFor();
    expect(await page.getByRole("button", { name: "Condition: Autism Spectrum Disorder (ASD)" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Toggle directory filters" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Professionals" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Organizations" }).count()).toBe(1);

    await page.goto(expectedNearbyHref, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Autism Spectrum Disorder (ASD) Professionals & Organizations" }).waitFor();
    expect(await page.getByRole("region", { name: "Nearby provider search" }).count()).toBe(1);
    expect(await page.getByText("Ability Village does not request your device location automatically.", { exact: false }).count()).toBe(1);
  } finally {
    await browser.close();
  }
}, 60_000);

test("Long COVID Find Support retains professional filtering and nearby-provider context", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();
  const expectedRoute = "/directory?condition=Long%20COVID&type=Professional";

  try {
    await page.goto("/conditions/long-covid", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: "Find Support", exact: true }).getAttribute("href")).toBe(expectedRoute);
    expect(await page.getByRole("link", { name: "Choose Providers Near You" }).getAttribute("href")).toBe(`${expectedRoute}&nearby=1`);

    await page.goto(expectedRoute, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Long COVID Professionals & Organizations" }).waitFor();
    expect(await page.getByRole("button", { name: "Condition: Long COVID" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Professional" }).count()).toBeGreaterThan(0);
    expect(await page.getByText("Professional matches for Long COVID", { exact: false }).count()).toBeGreaterThan(0);

    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.getByRole("button", { name: "Toggle directory filters" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Condition: Long COVID" }).count()).toBe(1);

    await page.goto(`${expectedRoute}&nearby=1`, { waitUntil: "domcontentloaded" });
    await page.getByRole("region", { name: "Nearby provider search" }).waitFor();
    expect(await page.getByText("Ability Village does not request your device location automatically.", { exact: false }).count()).toBe(1);
  } finally {
    await browser.close();
  }
}, 60_000);

test("nearby professional discovery applies saved country and state selections without device geolocation", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const countryContext = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
    await countryContext.addInitScript(() => {
      localStorage.setItem("abilityhub_region", "middle-east");
      localStorage.setItem("abilityhub_subregion", JSON.stringify({ region: "middle-east", level2: "ae", level2Label: "United Arab Emirates" }));
    });
    const countryPage = await countryContext.newPage();
    await countryPage.goto("/directory?condition=Long%20COVID&type=Professional&nearby=1", { waitUntil: "domcontentloaded" });
    await countryPage.getByRole("region", { name: "Nearby provider search" }).waitFor();
    expect(await countryPage.getByText("Starting with United Arab Emirates", { exact: false }).count()).toBe(1);
    expect(await countryPage.getByRole("button", { name: "📍 United Arab Emirates" }).count()).toBe(1);
    await countryContext.close();

    const stateContext = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
    await stateContext.addInitScript(() => {
      localStorage.setItem("abilityhub_region", "usa");
      localStorage.setItem("abilityhub_subregion", JSON.stringify({ region: "usa", level2: "CA", level2Label: "California" }));
    });
    const statePage = await stateContext.newPage();
    await statePage.goto("/directory?condition=Autism%20Spectrum%20Disorder%20(ASD)&type=Professional&nearby=1", { waitUntil: "domcontentloaded" });
    await statePage.getByRole("region", { name: "Nearby provider search" }).waitFor();
    expect(await statePage.getByText("Starting with California", { exact: false }).count()).toBe(1);
    expect(await statePage.getByRole("button", { name: "📌 California" }).count()).toBe(1);
    await stateContext.close();
  } finally {
    await browser.close();
  }
}, 60_000);
