import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type Role = "user" | "author" | "editor" | "admin";

function contextFor(role: Role): TrpcContext {
  return {
    user: {
      id: role === "editor" ? 8430001 : role === "author" ? 8430002 : 1,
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

describe("CMS role boundaries", () => {
  it("blocks regular users from the CMS workspace APIs", async () => {
    await expect(appRouter.createCaller(contextFor("user")).cms.dashboard()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("allows authors to access their page workflow", async () => {
    await expect(appRouter.createCaller(contextFor("author")).cms.pages.list({ includeDeleted: false })).resolves.toBeInstanceOf(Array);
  });

  it("allows editors to access media and affiliate management", async () => {
    const caller = appRouter.createCaller(contextFor("editor"));
    await expect(caller.cms.media.list()).resolves.toBeInstanceOf(Array);
    await expect(caller.cms.affiliates.list()).resolves.toBeInstanceOf(Array);
  });

  it("blocks editors from administrator-only navigation and redirect management", async () => {
    const caller = appRouter.createCaller(contextFor("editor"));
    await expect(caller.cms.navigation.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.cms.redirects.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
