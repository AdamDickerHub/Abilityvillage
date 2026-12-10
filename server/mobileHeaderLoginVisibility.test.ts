import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const headerSource = readFileSync(new URL("../client/src/components/Header.tsx", import.meta.url), "utf8");
// The main menu (including the phone menu) moved from Header.tsx into MainNavigation.tsx.
const navigationSource = readFileSync(new URL("../client/src/components/MainNavigation.tsx", import.meta.url), "utf8");
const mobilePanel = navigationSource.slice(navigationSource.indexOf('id="mobile-primary-navigation"'));

describe("mobile header login visibility", () => {
  it("keeps sign-in and account access reachable from phone-sized headers", () => {
    expect(headerSource).toContain('import MainNavigation from "./MainNavigation";');
    expect(navigationSource).toContain('data-testid="mobile-menu-toggle"');
    expect(navigationSource).toContain('aria-controls="mobile-primary-navigation"');
    expect(navigationSource).toMatch(/className="[^"]*xl:hidden"\s+aria-expanded=\{mobileOpen\}/);
    expect(mobilePanel.length).toBeGreaterThan(0);
    expect(mobilePanel).toContain("Sign in");
    expect(mobilePanel).toContain("Account");
  });

  it("places simple signup and saved-resource sign-in in the navigation", () => {
    expect(mobilePanel).toContain('href="/signup"');
    expect(mobilePanel).toContain('<User className="h-4 w-4" /> Join');
    expect(navigationSource).toContain("Join Ability Village");
    expect(navigationSource).toContain("Sign in to saved resources");
  });
});
