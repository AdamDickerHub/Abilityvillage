import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function contextFor(role: "editor" | "admin", id: number): TrpcContext {
  return {
    user: {
      id,
      openId: `${role}-scope-test-${id}`,
      email: `${role}${id}@example.com`,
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

describe("CMS editor permission management", () => {
  // Reads the saved assignment from the production database, so it only runs when one is configured.
  it.skipIf(!process.env.DATABASE_URL)("makes Phil’s saved scope assignment visible to an administrator", async () => {
    const admin = appRouter.createCaller(contextFor("admin", 1));
    const rows = await admin.cms.permissions.list();
    const phil = rows.find(row => row.email === "philvetrano13.1@gmail.com");
    expect(phil).toMatchObject({ role: "editor", hasCustomPermissions: true });
    expect(phil?.scopes).toEqual(expect.arrayContaining(["pages", "site_content", "media", "ai_drafts"]));
  });

  it("keeps scope management unavailable to editors", async () => {
    const editor = appRouter.createCaller(contextFor("editor", 8430001));
    await expect(editor.cms.permissions.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(editor.cms.permissions.save({ userId: 8430001, scopes: ["pages"] })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("exposes an administrator-only Editor Access workspace panel", () => {
    const source = readFileSync(resolve(process.cwd(), "client/src/pages/CMSWorkspace.tsx"), "utf8");
    expect(source).toContain('label: "Editor Access"');
    expect(source).toContain("EditorAccessBlocks");
    expect(source).toContain("cms.permissions.save");
  });
});
