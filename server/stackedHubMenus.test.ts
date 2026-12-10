import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { beforeAll, afterAll, describe, expect, it, vi } from "vitest";
import { PUBLIC_HUB_WEBSITE_KEYS, hubWebsiteContent } from "../shared/hubWebsiteContent";
import { getPrioritizedHubGroups } from "../shared/hubNavigation";
import { readFileSync } from "node:fs";
import { HubWebsiteHeader as LazyHubWebsiteHeader } from "../client/src/components/Header";
import { HubWebsiteFooter as LazyHubWebsiteFooter } from "../client/src/components/Footer";

// Hub-website header/footer load separately in the app; load them before synchronous rendering.
beforeAll(() => Promise.all([LazyHubWebsiteHeader.preload(), LazyHubWebsiteFooter.preload()]));

vi.mock("../client/src/components/CountrySelector", () => ({ default: () => null }));
vi.mock("../client/src/components/SavedResourcesPanel", () => ({ default: () => null }));
vi.mock("../client/src/contexts/BookmarksContext", () => ({ useBookmarksContext: () => ({ bookmarks: [] }) }));
vi.mock("../client/src/_core/hooks/useAuth", () => ({ useAuth: () => ({ user: null, isAuthenticated: false, logout: vi.fn() }) }));
beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());
const source = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

async function render(path: string) {
  const { default: Header } = await import("../client/src/components/Header");
  return renderToStaticMarkup(createElement(Router, { ssrPath: path }, createElement(Header)));
}

describe("Shared main menu above all existing hub menus", () => {
  for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
    it(`${key}: stacks the central menu before original hub navigation and urgent paths`, async () => {
      const website = hubWebsiteContent[key];
      const html = await render(website.rootPath);
      expect(html).toContain('data-testid="hub-navigation-stack"');
      const global = html.indexOf('data-testid="ability-main-menu"');
      const own = html.indexOf('data-testid="hub-website-header"');
      expect(global).toBeGreaterThan(0);
      expect(own).toBeGreaterThan(global);
      expect(html).toContain('top-14');
      expect(html).toContain(`data-hub-website="${key}"`);
      expect(html).toContain('data-testid="main-logo-link"');
      expect(html).toContain('href="https://abilityvillage.com/"');
      expect(html).toContain('href="https://abilityvillage.com/hubs"');
      expect(html).toContain('href="https://abilityvillage.com/start-with-your-situation"');
      expect(html).toContain(`href="${website.rootPath}"`);
      expect(html).toContain(`href="${website.crisisHref}"`);
      for (const item of website.navigation) expect(html).toContain(`href="${item.href}"`);
    });
  }
  for (const path of ["/", "/about"]) {
    it(`${path}: retains normal main navigation, without hub stacking`, async () => {
      const html = await render(path);
      expect(html).toContain('data-testid="ability-main-header"');
      expect(html).not.toContain('data-testid="hub-navigation-stack"');
      expect(html).not.toContain('data-testid="hub-website-header"');
      // "Hubs" is now a disclosure button; the /hubs link renders inside its panel when opened.
      expect(html).toContain('aria-controls="header-hubs-panel"');
      expect(html).toContain('href="/start-with-your-situation"');
    });
  }
  it("retains all thirty-two prioritized hubs and exact published destinations", () => {
    const hubs = getPrioritizedHubGroups().flatMap(group => group.hubs);
    expect(hubs).toHaveLength(32);
    expect(hubs[0].id).toBe("self-advocates");
    expect(new Set(hubs.map(hub => hub.rootPath)).size).toBe(32);
    const main = source("client/src/components/MainNavigation.tsx");
    expect(main).toContain('href={hub.rootPath}');
    expect(main).toContain('const NavLink = hubMode ? MainSiteLink : Link;');
    expect(main).toContain('`https://abilityvillage.com${href}`');
    expect(main).toContain('Browse all {totalHubCount} hubs');
  });
  it("scopes content, sticky section navigation and print offsets to actual hub stacks", () => {
    const header = source("client/src/components/Header.tsx");
    expect(header).toContain('document.documentElement.dataset.hubMenus = "stacked"');
    expect(header).toContain('delete document.documentElement.dataset.hubMenus');
    const css = source("client/src/index.css");
    expect(css).toContain('html[data-hub-menus="stacked"] main[class*="pt-"] { padding-top: 144px; }');
    expect(css).toContain('html[data-hub-menus="stacked"] h2.scroll-mt-32 { scroll-margin-top: 200px; }');
    expect(css).toContain('[data-testid="hub-navigation-stack"] { display: none !important; }');
  });
});
