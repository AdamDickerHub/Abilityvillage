import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import {
  PUBLIC_HUB_WEBSITE_KEYS,
  hubWebsiteContent,
} from "../shared/hubWebsiteContent";
import { HubWebsiteHeader as LazyHubWebsiteHeader } from "../client/src/components/Header";
import { HubWebsiteFooter as LazyHubWebsiteFooter } from "../client/src/components/Footer";

// Hub-website header/footer load separately in the app; load them before synchronous rendering.
beforeAll(() => Promise.all([LazyHubWebsiteHeader.preload(), LazyHubWebsiteFooter.preload()]));

vi.mock("../client/src/components/CountrySelector", () => ({ default: () => null }));
vi.mock("../client/src/components/SavedResourcesPanel", () => ({ default: () => null }));
vi.mock("../client/src/contexts/BookmarksContext", () => ({
  useBookmarksContext: () => ({ bookmarks: [] }),
}));
vi.mock("../client/src/_core/hooks/useAuth", () => ({
  useAuth: () => ({ user: null, isAuthenticated: false, logout: vi.fn() }),
}));

beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

const source = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

async function render(path: string) {
  const { default: Header } = await import("../client/src/components/Header");
  return renderToStaticMarkup(
    createElement(
      Router,
      { ssrPath: path },
      createElement(Header),
    ),
  );
}

function countConditionLinks(html: string, href: string) {
  const escapedHref = href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return (
    html.match(
      new RegExp(
        `<a\\b[^>]*href="${escapedHref}"[^>]*>Conditions A–Z</a>`,
        "g",
      ),
    ) ?? []
  ).length;
}

describe("Conditions A–Z primary navigation", () => {
  it("renders the direct condition link in standalone primary navigation", async () => {
    for (const path of ["/", "/conditions", "/conditions/spina-bifida"]) {
      const html = await render(path);
      expect(countConditionLinks(html, "/conditions")).toBe(1);
      expect(html).not.toContain('target="_blank"');
      expect(html).not.toContain('rel="noopener"');

      expect(html).toMatch(/<button[^>]*aria-controls="header-hubs-panel"[^>]*>[\s\S]*?Hubs/);
      for (const href of [
        "/start-with-your-situation",
        "/resources",
        "/magazine",
        "/get-involved",
        "/directory",
      ]) {
        expect(html).toContain(`href="${href}"`);
      }
    }
  });

  for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
    it(`${key}: uses the centralized same-tab condition URL and preserves hub destinations`, async () => {
      const website = hubWebsiteContent[key];
      const html = await render(website.rootPath);
      const centralizedHref = "https://abilityvillage.com/conditions";

      expect(html).toContain('data-testid="hub-navigation-stack"');
      expect(countConditionLinks(html, centralizedHref)).toBe(1);
      expect(html).not.toContain('target="_blank"');
      expect(html).not.toContain('rel="noopener"');
      expect(html).toContain('href="https://abilityvillage.com/start-with-your-situation"');
      expect(html).toContain('href="https://abilityvillage.com/hubs"');
      for (const item of website.navigation) {
        expect(html).toContain(`href="${item.href}"`);
      }
      expect(html).toContain(`href="${website.crisisHref}"`);
    });
  }

  it("keeps the condition link in the shared registry-backed desktop and mobile renders", () => {
    const navigation = source("client/src/components/MainNavigation.tsx");
    const header = source("client/src/components/Header.tsx");
    const content = source("shared/hubWebsiteContent.ts");

    expect(navigation).toContain(
      '{ label: "Conditions A–Z", href: "/conditions", emphasized: false }',
    );
    expect(navigation).toContain("primaryLinks.slice(1).map");
    expect(navigation).toContain("primaryLinks.map");
    expect(navigation).toContain("const NavLink = hubMode ? MainSiteLink : Link;");
    expect(navigation).toContain("https://abilityvillage.com${href}");
    expect(header).toContain("getHubWebsiteContentForPath(location)?.key");
    expect(header).toContain("hubWebsiteContent[websiteKey]");
    expect(content).toContain("export const PUBLIC_HUB_WEBSITE_KEYS");
  });
});
