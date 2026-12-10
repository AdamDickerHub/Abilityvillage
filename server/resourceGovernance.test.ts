import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";
import { FEATURED_RESOURCE_SELECTION_REVIEW } from "../client/src/components/ResourceReviewMeta";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

describe("resource governance transparency", () => {
  it("uses the current editorial review date rather than an invented historical date", () => {
    expect(FEATURED_RESOURCE_SELECTION_REVIEW).toEqual({ dateTime: "2026-09-15", label: "September 15, 2026" });
  });

  it.skipIf(!RUN_BROWSER_TESTS)("renders review dates, private concern intake, editor protection, and sponsorship disclosure", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/resources/parent-library", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Most Popular Resources" }).waitFor();
      expect(await page.getByTestId("featured-resource-reviewed-date").count()).toBeGreaterThan(0);
      expect(await page.getByText("Featured selection last reviewed: September 15, 2026", { exact: true }).count()).toBeGreaterThan(0);

      await page.goto("/resource-concerns", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Report a resource concern" }).waitFor();
      expect(await page.getByText("Do not include account passwords, private medical details, or emergency information.", { exact: false }).count()).toBe(1);
      expect(await page.getByRole("button", { name: "Send private report" }).count()).toBe(1);
      await page.getByRole("button", { name: "Send private report" }).click();
      expect(await page.getByText("Enter the name of the resource or organization you want us to review.", { exact: true }).count()).toBe(1);
      expect(await page.getByText("Please share at least a short explanation so an editor can understand what needs review.", { exact: true }).count()).toBe(1);

      await page.goto("/editors/resource-concerns", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Editor access required" }).waitFor();

      await page.goto("/sponsors", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Choose the exact AbilityVillage pages you want to support." }).waitFor();
      expect(await page.getByText("Paid sponsorship disclosure", { exact: true }).count()).toBe(1);
      expect(await page.getByRole("link", { name: "Read our disclosure standard" }).count()).toBe(1);

      await page.goto("/resource-standards", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Support begins with the whole person" }).waitFor();
      expect(await page.getByText("No Wrong Door approach", { exact: true }).count()).toBe(1);
      expect(await page.getByRole("link", { name: "Report a resource concern" }).count()).toBe(1);
    } finally {
      await browser.close();
    }
  }, 45_000);

  it.skipIf(!RUN_BROWSER_TESTS)("renders the authenticated editor queue and updates a private note through reviewing and resolved states", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    const concern = {
      id: 707,
      resourceName: "Controlled accessibility concern",
      resourceReference: "https://abilityvillage.com/resources",
      concernType: "accessibility",
      message: "A controlled browser test confirms private editor notes and status transitions.",
      submitterName: "Test visitor",
      submitterEmail: null,
      status: "new",
      editorNotes: null as string | null,
      reviewedAt: null as string | null,
      resolvedAt: null as string | null,
      createdAt: "2026-09-15T16:00:00.000Z",
    };
    await page.route("**/api/trpc/**", async route => {
      const procedures = new URL(route.request().url()).pathname.split("/api/trpc/")[1]?.split(",") ?? [];
      if (!procedures.some(procedure => procedure === "auth.me" || procedure.startsWith("resourceConcerns."))) return route.continue();
      if (route.request().method() === "POST" && procedures.includes("resourceConcerns.review")) {
        const postData = route.request().postDataJSON() as Record<string, { json?: { status?: string; editorNotes?: string } }>;
        const input = postData["0"]?.json ?? {};
        concern.status = input.status === "resolved" ? "resolved" : "reviewing";
        concern.editorNotes = input.editorNotes ?? null;
        concern.reviewedAt = "2026-09-15T16:01:00.000Z";
        concern.resolvedAt = concern.status === "resolved" ? "2026-09-15T16:01:00.000Z" : null;
        return route.fulfill({ contentType: "application/json", body: JSON.stringify([{ result: { data: { json: { success: true, status: concern.status } } } }]) });
      }
      const body = procedures.map(procedure => {
        if (procedure === "auth.me") return { result: { data: { json: { id: 1, name: "Test Editor", email: "editor@example.com", role: "editor" } } } };
        if (procedure === "resourceConcerns.editorList") return { result: { data: { json: [concern] } } };
        return { result: { data: { json: [] } } };
      });
      return route.fulfill({ contentType: "application/json", body: JSON.stringify(body) });
    });
    try {
      await page.goto("/editors/resource-concerns", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Resource Concern Queue" }).waitFor();
      await page.getByRole("heading", { name: "Controlled accessibility concern" }).waitFor();
      await page.getByRole("button", { name: /All \(1\)/ }).click();
      const note = page.getByLabel("Private editor note");
      await note.fill("Checking the public page and keyboard path.");
      await page.getByRole("button", { name: "Mark reviewing" }).click();
      await expect.poll(() => page.getByText("Reviewing", { exact: true }).count()).toBe(1);
      await note.fill("Keyboard review completed; the linked resource was updated.");
      await page.getByRole("button", { name: "Mark resolved" }).click();
      await expect.poll(() => page.getByText("Resolved", { exact: true }).count()).toBe(1);
      expect(await page.getByText(/Last reviewed:.*Closed/, { exact: false }).count()).toBe(1);
      expect(await note.inputValue()).toBe("Keyboard review completed; the linked resource was updated.");
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/editors/resource-concerns?status=resolved", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Controlled accessibility concern" }).waitFor();
      expect(await page.getByRole("heading", { name: "Controlled accessibility concern" }).count()).toBe(1);
      expect(await page.locator("article").getByRole("button", { name: "No action" }).count()).toBe(1);
      expect(await page.locator("body").evaluate(body => body.scrollWidth <= body.clientWidth)).toBe(true);
    } finally {
      await browser.close();
    }
  }, 45_000);
});
