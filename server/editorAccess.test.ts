import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type Role = "user" | "editor" | "admin";

function createContext(role: Role): TrpcContext {
  return {
    user: {
      id: role === "editor" ? 84 : 85,
      openId: `${role}-test-user`,
      email: `${role}@example.com`,
      name: `${role} test user`,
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

describe("editor authorization", () => {
  it("permits an editor to load the content-management list", async () => {
    const caller = appRouter.createCaller(createContext("editor"));
    await expect(caller.blog.getAll()).resolves.toBeDefined();
  });

  it("does not give an editor administrator-only user-management access", async () => {
    const caller = appRouter.createCaller(createContext("editor"));
    await expect(caller.admin.getUsers()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("does not permit a regular user to load the editor content-management list", async () => {
    const caller = appRouter.createCaller(createContext("user"));
    await expect(caller.blog.getAll()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
