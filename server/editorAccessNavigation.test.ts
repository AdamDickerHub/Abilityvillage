import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("editor navigation access", () => {
  const header = readFileSync(new URL("../client/src/components/Header.tsx", import.meta.url), "utf8");

  it("shows Editor Workspace for editor and admin roles in both signed-in menus", () => {
    const roleGuards = header.match(/\(user\?\.role === "admin" \|\| user\?\.role === "editor"\) && \(/g) ?? [];

    expect(roleGuards).toHaveLength(2);
    expect(header).toContain('href="/editors"');
    expect(header).toContain("Editor Workspace");
  });
});
