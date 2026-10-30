import { chromium } from "playwright-core";
import { expect, test } from "vitest";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const presetPath = "/directory?region=usa&state=NY&type=Professional&profession=Dentist";

test("Dentistry hub sends visitors to verified New York dentist listings without an unsupported Medicaid default", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  try {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const hub = await desktop.newPage();
    await hub.goto(`${baseURL}/dentistry`, { waitUntil: "domcontentloaded" });
    const presetLink = hub.getByTestId("ny-dentist-directory-link");
    await presetLink.waitFor({ timeout: 20_000 });
    expect(await presetLink.getAttribute("href")).toBe(presetPath);
    expect((await presetLink.textContent()) ?? "").toMatch(/New York dentist (listing|listings|directory)/i);

    const localDentalLauncher = hub.getByRole("link", { name: "Browse local support" });
    const localLauncherUrl = new URL(await localDentalLauncher.getAttribute("href") ?? "", baseURL);
    expect(localLauncherUrl.pathname).toBe("/directory");
    expect(localLauncherUrl.searchParams.get("region")).toBe("usa");
    expect(localLauncherUrl.searchParams.get("state")).toBe("New York");
    expect(localLauncherUrl.searchParams.get("type")).toBe("Professional");
    expect(localLauncherUrl.searchParams.get("profession")).toBe("Dentist");
    expect(localLauncherUrl.searchParams.has("insurance")).toBe(false);

    const results = await desktop.newPage();
    await results.goto(`${baseURL}${presetPath}`, { waitUntil: "domcontentloaded" });
    await results.getByRole("button", { name: "Profession: Dentist" }).waitFor({ timeout: 25_000 });
    await results.getByRole("button", { name: "Professional" }).waitFor();
    await results.getByText("New York is your active directory scope", { exact: true }).waitFor();
    await results.getByRole("heading", { name: "New York Dentist Directory" }).waitFor();
    // Preview runs may use an isolated database seed. Production verification
    // asserts the two reviewed listings; this browser test locks the stable
    // New York/Dentist filter contract and prevents non-dentist medical cards.
    await results.waitForTimeout(500);
    expect(await results.getByText("AMARACHI ABARA, MD", { exact: true }).count()).toBe(0);
    expect(await results.getByRole("button", { name: "Insurance: Medicaid" }).count()).toBe(0);
    await results.getByRole("button", { name: "Toggle directory filters" }).click();
    await results.getByText("Healthcare Professional filters", { exact: true }).waitFor();
    expect(await results.locator("section[aria-labelledby='professional-filter-heading'] select").count()).toBeGreaterThanOrEqual(8);

    const legacyDentalRoute = await desktop.newPage();
    await legacyDentalRoute.goto(`${baseURL}/directory?type=Professional&category=Inclusive%20Dentistry`, { waitUntil: "domcontentloaded" });
    await legacyDentalRoute.getByRole("heading", { name: "New York Dentist Directory" }).waitFor({ timeout: 25_000 });
    await legacyDentalRoute.getByRole("button", { name: "Profession: Dentist" }).waitFor();
    expect(await legacyDentalRoute.getByRole("button", { name: "Insurance: Medicaid" }).count()).toBe(0);
    expect((await legacyDentalRoute.locator("h1").textContent()) ?? "").not.toContain("Ontario");
    await desktop.close();

    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const mobilePage = await mobile.newPage();
    await mobilePage.goto(`${baseURL}${presetPath}`, { waitUntil: "domcontentloaded" });
    await mobilePage.getByRole("button", { name: "Profession: Dentist" }).waitFor({ timeout: 25_000 });
    await mobilePage.getByRole("button", { name: "Toggle directory filters" }).click();
    await mobilePage.getByText("Insurance", { exact: true }).waitFor();
    expect(await mobilePage.locator("#root").evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    await mobile.close();
  } finally {
    await browser.close();
  }
}, 70_000);
