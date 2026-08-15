import { chromium } from "playwright-core";
import { expect, test } from "vitest";

const guides = [
  { path: "/start-here", title: "Start Here: Your First Support Steps", related: "Search Professionals" },
  { path: "/how-to-use", title: "How to Use Ability Village", related: "Resource Library" },
  { path: "/legal-advocacy", title: "Legal & Advocacy Navigator", related: "ADA & Disability Rights" },
  { path: "/taxes", title: "Taxes, Credits & Records", related: "Financial Benefits" },
  { path: "/communication-choices", title: "Communication Choices Guide", related: "AAC & Communication Technology" },
  { path: "/behavioral-assessments", title: "Behavioral & Developmental Assessments", related: "Early Intervention" },
  { path: "/community-health-centers", title: "Community Health Centers & Low-Cost Care", related: "Search Professionals" },
  { path: "/readiness", title: "Readiness for Work, Career & Military Life", related: "Education: Vocational Pathways" },
];

test("verified original-site migration guides render, cite source context where needed, and cross-link into Ability Village", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  try {
    for (const guide of guides) {
      await page.goto(guide.path, { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: guide.title, exact: true }).waitFor();
      expect(await page.getByText("Continue with Ability Village", { exact: true }).count()).toBe(1);
      expect(await page.getByRole("button", { name: "Print Guide", exact: true }).count()).toBeGreaterThan(0);
      expect(await page.getByRole("link", { name: guide.related, exact: true }).count()).toBeGreaterThan(0);
      expect(await page.getByRole("link", { name: "Resource Library", exact: true }).count()).toBeGreaterThan(0);
    }

    await page.goto("/resources", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: /Start Here: Your First Support Steps/ }).count()).toBeGreaterThan(0);
    expect(await page.getByRole("link", { name: /Legal & Advocacy Navigator/ }).count()).toBeGreaterThan(0);
    expect(await page.getByRole("link", { name: /Communication Choices Guide/ }).count()).toBeGreaterThan(0);

    await page.goto("/resources/parent-library", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: /Community Health Centers & Low-Cost Care/ }).count()).toBeGreaterThan(0);
    expect(await page.getByRole("link", { name: /Readiness for Work, Career & Military Life/ }).count()).toBeGreaterThan(0);
  } finally {
    await browser.close();
  }
}, 90_000);
