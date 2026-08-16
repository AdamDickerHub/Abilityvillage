import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { sdk } from "./_core/sdk";

const PHIL_OPEN_ID = "T8GMrLxQSCbYFRL6v7wZRJ";
const ADMIN_OPEN_ID = process.env.OWNER_OPEN_ID;
function editorContext(): TrpcContext {
  return {
    user: { id: 8430001, openId: PHIL_OPEN_ID, email: "philvetrano13.1@gmail.com", name: "Phil Vetrano", loginMethod: "manus", role: "editor", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

describe("authenticated editor workspace", () => {
  it("saves text through the CMS Site Content workflow, reflects it on the homepage, and restores original content", async () => {
    const caller = appRouter.createCaller(editorContext());
    const blocks = await caller.siteContent.getAll();
    const description = blocks.find(block => block.contentKey === "home.hero.description");
    expect(description).toBeDefined();

    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const token = await sdk.createSessionToken(PHIL_OPEN_ID, { name: "Phil Vetrano" });
    await context.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
    const page = await context.newPage();
    const updatedDescription = `${description!.value} Editor browser verification.`;

    try {
      await page.goto("/editors", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Content & Administration" }).waitFor();
      const siteContentButton = page.getByRole("button", { name: "Site Content" });
      await siteContentButton.waitFor({ state: "visible", timeout: 45_000 });
      await siteContentButton.click();
      const descriptionCard = page.getByRole("heading", { name: description!.label }).locator("xpath=ancestor::section[1]");
      await descriptionCard.getByLabel("Content").fill(updatedDescription);
      await descriptionCard.getByRole("button", { name: "Save live change" }).click();
      await page.getByRole("status").getByText("Live content saved.", { exact: true }).waitFor();

      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.getByText(updatedDescription, { exact: true }).waitFor();

    } finally {
      await caller.siteContent.update({ contentKey: description!.contentKey, value: description!.value });
      await browser.close();
    }
  }, 90_000);

  it("shows the approval card and recurring online event-series controls to an administrator", async () => {
    if (!ADMIN_OPEN_ID) return;
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const token = await sdk.createSessionToken(ADMIN_OPEN_ID, { name: "Adam Dicker" });
    await context.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
    const page = await context.newPage();
    try {
      await page.goto("/admin/cms", { waitUntil: "domcontentloaded" });
      await page.getByText("Pending approvals", { exact: true }).waitFor();
      await page.getByRole("button", { name: "Event Series" }).click();
      await page.getByRole("heading", { name: "Recurring online event series" }).waitFor();
      await page.getByLabel("Series title").waitFor({ state: "visible" });
      await page.getByLabel("Online registration or join URL").waitFor({ state: "visible" });
      expect(await page.getByRole("button", { name: "Create online event series" }).isDisabled()).toBe(true);
    } finally {
      await browser.close();
    }
  }, 60_000);
});
