import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";
import { conditions } from "../client/src/data/conditions";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

describe("values-aligned autism resource presentation", () => {
  it("does not retain Autism Speaks in active condition or directory recommendations", () => {
    const autism = conditions.find((condition) => condition.slug === "autism-spectrum-disorder");
    expect(autism).toBeDefined();
    expect(autism?.resources.some((resource) => /autism speaks/i.test(resource.name) || /autismspeaks\.org/i.test(resource.url))).toBe(false);
    expect(autism?.resources).toContainEqual(expect.objectContaining({ name: "Autistic Self Advocacy Network (ASAN)", url: "https://autisticadvocacy.org/" }));
  });

  it.skipIf(!RUN_BROWSER_TESTS)("renders the public policy, footer link, and autism resources without an Autism Speaks recommendation", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/resource-standards", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Resource Recommendation & Organizational Alignment Policy" }).waitFor();
      expect(await page.getByRole("heading", { name: "What we consider before a prominent recommendation" }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "A specific resource can be evaluated separately" }).count()).toBe(1);
      expect(await page.getByRole("link", { name: "Resource Alignment Policy" }).count()).toBe(1);
      expect(await page.getByText("Financial support or sponsorship never automatically guarantees editorial endorsement or preferred resource status.", { exact: true }).count()).toBe(1);

      await page.goto("/conditions/autism-spectrum-disorder", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Autism Spectrum Disorder (ASD)", exact: true }).waitFor();
      await page.getByRole("button", { name: /Treatment Options/i }).click();
      expect(await page.locator('a[href="https://autisticadvocacy.org/"]').count()).toBeGreaterThanOrEqual(1);
      expect(await page.getByRole("link", { name: "How Ability Village selects resources" }).count()).toBe(1);
      expect(await page.getByText("Autism Speaks", { exact: false }).count()).toBe(0);

      await page.goto("/crisis-playbook", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "50 Crisis Scenarios — Be Prepared", exact: true }).waitFor();
      expect(await page.getByText("Autism Speaks", { exact: false }).count()).toBe(0);
      await page.getByRole("button", { name: /Severe meltdown or shutdown/i }).click();
      expect(await page.locator('a[href="https://www.autism.org.uk/advice-and-guidance/behaviour/meltdowns/all-audiences"]').count()).toBeGreaterThanOrEqual(1);
      await page.getByRole("button", { name: /Police encounter or arrest/i }).click();
      expect(await page.locator('a[href="https://autismsociety.org/first-responder/"]').count()).toBeGreaterThanOrEqual(1);
    } finally {
      await browser.close();
    }
  }, 45_000);
});
