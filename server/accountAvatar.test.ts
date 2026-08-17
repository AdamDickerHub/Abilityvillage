import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("account avatar safeguards", () => {
  const source = readFileSync(resolve(process.cwd(), "server/routers.ts"), "utf8");

  it("keeps avatar updates authenticated, image-limited, and user-owned", () => {
    expect(source).toContain("uploadAccountAvatar: protectedProcedure");
    expect(source).toContain('z.enum(["image/jpeg", "image/png", "image/webp"])');
    expect(source).toContain("account-avatars/${ctx.user.id}/");
    expect(source).toContain("eq(users.id, ctx.user.id)");
  });

  it("allows the authenticated member to remove only their own avatar reference", () => {
    expect(source).toContain("removeAccountAvatar: protectedProcedure");
    expect(source).toContain("set({ avatarUrl: null }).where(eq(users.id, ctx.user.id))");
  });
});
