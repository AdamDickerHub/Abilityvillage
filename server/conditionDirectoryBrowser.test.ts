import { chromium } from "playwright-core";
import { expect, test } from "vitest";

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

test("directory keeps combined country, city, service, condition, and professional filters visible", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();

  try {
    await page.goto("/directory?region=canada&country=Canada&city=Toronto&condition=Anxiety%20Disorders&type=Professional", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Anxiety Disorders Professionals & Organizations" }).waitFor();
    expect(await page.getByRole("button", { name: "📍 Canada" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "City: Toronto" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Condition: Anxiety Disorders" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Professional" }).count()).toBeGreaterThan(0);

    await page.goto("/directory?region=usa&state=FL&city=Miami&service=foster%20care&type=Professional", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Global Disability Directory" }).waitFor();
    expect(await page.getByRole("button", { name: "📌 Florida" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "City: Miami" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Service: foster care" }).count()).toBe(1);

    await page.goto("/directory?region=usa&state=NY&condition=Autism%20Spectrum%20Disorder%20(ASD)&type=Professional", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Autism Spectrum Disorder (ASD) Professionals & Organizations" }).waitFor();
    expect(await page.getByRole("button", { name: "📌 New York" }).count()).toBe(1);
    expect(await page.getByRole("button", { name: "Condition: Autism Spectrum Disorder (ASD)" }).count()).toBe(1);
  } finally {
    await browser.close();
  }
}, 60_000);
