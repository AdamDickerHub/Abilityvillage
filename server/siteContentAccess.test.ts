import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type Role = "user" | "editor" | "admin";

function contextFor(role: Role): TrpcContext {
  return {
    user: { id: role === "editor" ? 8430001 : 1, openId: `${role}-site-content-test`, email: `${role}@example.com`, name: role, loginMethod: "manus", role, createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

// Editor scope checks and page-content blocks live in the database; those cases
// are skipped when no DATABASE_URL is configured.
const hasDatabase = Boolean(process.env.DATABASE_URL);

describe("editor site-content authorization", () => {
  it.skipIf(!hasDatabase)("allows an editor to load approved live page-content blocks", async () => {
    const blocks = await appRouter.createCaller(contextFor("editor")).siteContent.getAll();
    expect(blocks.some(block => block.contentKey === "home.hero.titlePrefix")).toBe(true);
  });

  it("does not allow a regular user to access the page-content editor API", async () => {
    await expect(appRouter.createCaller(contextFor("user")).siteContent.getAll()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it.skipIf(!hasDatabase)("allows an editor to save an existing page-content block", async () => {
    const caller = appRouter.createCaller(contextFor("editor"));
    const blocks = await caller.siteContent.getAll();
    const block = blocks.find(item => item.contentKey === "home.hero.titlePrefix");
    expect(block).toBeDefined();
    await expect(caller.siteContent.update({ contentKey: "home.hero.titlePrefix", value: block!.value })).resolves.toEqual({ success: true });
  });
});
