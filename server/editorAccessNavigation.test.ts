import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("editor navigation access", () => {
  // The redesigned main navigation only links to /account; the role-gated
  // Editor Workspace entry now lives on the signed-in Account page.
  const account = readFileSync(new URL("../client/src/pages/Account.tsx", import.meta.url), "utf8");

  it("shows Editor Workspace for editor and admin roles on the signed-in account page", () => {
    const roleGuards = account.match(/\(user\.role === "admin" \|\| user\.role === "editor"\) && \(\s*<Link href="\/editors"/g) ?? [];

    expect(roleGuards).toHaveLength(1);
    expect(account).toContain('href="/editors"');
    expect(account).toContain("Editor Workspace");
  });
});
