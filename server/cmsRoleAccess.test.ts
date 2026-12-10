import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type Role = "user" | "author" | "editor" | "admin";

function contextFor(role: Role): TrpcContext {
  return {
    user: {
      id: role === "editor" ? 8430003 : role === "author" ? 8430002 : 1,
      openId: `${role}-cms-role-test`,
      email: `${role}@example.com`,
      name: role,
      loginMethod: "manus",
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

function philEditorContext(): TrpcContext {
  return {
    ...contextFor("editor"),
    user: {
      ...contextFor("editor").user,
      id: 8430001,
      name: "Phil Vetrano",
      email: "philvetrano13.1@gmail.com",
      openId: "T8GMrLxQSCbYFRL6v7wZRJ",
    },
  };
}

describe("CMS role boundaries", () => {
  it("blocks regular users from the CMS workspace APIs", async () => {
    await expect(appRouter.createCaller(contextFor("user")).cms.dashboard()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("allows authors to access their page workflow", async () => {
    await expect(appRouter.createCaller(contextFor("author")).cms.pages.list({ includeDeleted: false })).resolves.toBeInstanceOf(Array);
  });

  // Editor scope checks read cms permission rows, so they need a live database.
  it.skipIf(!process.env.DATABASE_URL)("allows editors to access media and affiliate management", async () => {
    const caller = appRouter.createCaller(contextFor("editor"));
    await expect(caller.cms.media.list()).resolves.toBeInstanceOf(Array);
    await expect(caller.cms.affiliates.list()).resolves.toBeInstanceOf(Array);
  });

  it("blocks editors from administrator-only navigation and redirect management", async () => {
    const caller = appRouter.createCaller(contextFor("editor"));
    await expect(caller.cms.navigation.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.cms.redirects.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  // Needs a live database holding Phil's saved scope assignment.
  it.skipIf(!process.env.DATABASE_URL)("enforces Phil’s assigned editing areas while withholding unassigned affiliate controls", async () => {
    const caller = appRouter.createCaller(philEditorContext());
    await expect(caller.cms.permissions.mine()).resolves.toMatchObject({ scopes: expect.arrayContaining(["pages", "site_content", "media", "ai_drafts"]) });
    await expect(caller.cms.media.list()).resolves.toBeInstanceOf(Array);
    await expect(caller.cms.affiliates.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
