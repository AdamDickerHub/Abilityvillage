import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

const projectRoot = resolve(import.meta.dirname, "..");
const source = readFileSync(resolve(projectRoot, "server/routers/magazineEditorialIntake.ts"), "utf8");
const pageSource = readFileSync(resolve(projectRoot, "client/src/pages/EditorMagazineIntake.tsx"), "utf8");
const appSource = readFileSync(resolve(projectRoot, "client/src/App.tsx"), "utf8");

function contextWithRole(role: "user" | "author" | "editor" | "admin"): TrpcContext {
  return {
    user: {
      id: 11,
      openId: `magazine-${role}`,
      name: "Magazine test",
      email: "magazine-test@example.com",
      loginMethod: "test",
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Magazine editorial intake safeguards", () => {
  it("is an editor/admin-only router with no public write or read procedure", () => {
    expect(source).toContain("const editorProcedure = protectedProcedure.use");
    expect(source).toContain('ctx.user.role !== "admin" && ctx.user.role !== "editor"');
    expect(source).not.toContain("publicProcedure");
    expect(source).not.toContain("upload");
    expect(source).not.toContain("notifyOwner");
  });

  it("requires separate consent records and blocks final stages without them", () => {
    expect(source).toContain("magazineEditorialConsents");
    expect(source).toContain("guardian_editorial_review");
    expect(source).toContain("guardian_publication");
    expect(source).toContain("featured_subject_publication");
    expect(source).toContain("withdrawal_request");
    expect(source).toContain("Record the required publication consent");
    expect(source).toContain("Complete the required OPSEC review");
    expect(source).toContain("Complete the required safety review");
  });

  it("does not expose a public Magazine submission route", () => {
    expect(appSource).toContain('path="/editors/magazine-intake"');
    expect(appSource).not.toContain('path="/magazine/submit"');
    expect(pageSource).toContain("Magazine editor access required");
    expect(pageSource).toContain("This workspace has no public submission route");
    expect(pageSource).not.toContain("trpc.magazineEditorialIntake.submit");
    expect(pageSource).toContain("Do not add private-message exchanges");
  });

  it("rejects ordinary users and authors before querying private intake data", async () => {
    await expect(appRouter.createCaller(contextWithRole("user")).magazineEditorialIntake.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(appRouter.createCaller(contextWithRole("author")).magazineEditorialIntake.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
