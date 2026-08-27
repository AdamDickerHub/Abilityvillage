import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const headerSource = readFileSync(new URL("../client/src/components/Header.tsx", import.meta.url), "utf8");

describe("mobile header login visibility", () => {
  it("keeps sign-in and account access visible on phone-sized headers", () => {
    expect(headerSource).toContain('aria-label="Sign in to Ability Village"');
    expect(headerSource).toContain('aria-label="Open my account"');
    expect(headerSource).toContain("lg:hidden");
    expect(headerSource).toContain("Sign In");
    expect(headerSource).toContain("Account");
  });

  it("places account access inside the mobile navigation panel with distance-related benefits explained", () => {
    expect(headerSource).toContain('aria-label="Account access"');
    expect(headerSource).toContain("Sign in to save searches, favorite providers, and see distance from your ZIP or postal code.");
    expect(headerSource).toContain("My Account");
    expect(headerSource).toContain("Admin Dashboard");
    expect(headerSource).toContain('data-testid="mobile-menu-toggle"');
  });
});
