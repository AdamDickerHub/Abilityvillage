import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const headerSource = readFileSync(new URL("../client/src/components/Header.tsx", import.meta.url), "utf8");

describe("mobile header login visibility", () => {
  it("keeps sign-in and account access visible on phone-sized headers", () => {
    expect(headerSource).toContain("lg:hidden");
    expect(headerSource).toContain("Sign in");
    expect(headerSource).toContain("Account");
  });

  it("places simple signup and saved-resource sign-in inside the mobile navigation panel", () => {
    expect(headerSource).toContain('href="/signup"');
    expect(headerSource).toContain("Join Ability Village");
    expect(headerSource).toContain("Sign in to saved resources");
    expect(headerSource).toContain("> Join</Link>");
    expect(headerSource).toContain('data-testid="mobile-menu-toggle"');
  });
});
