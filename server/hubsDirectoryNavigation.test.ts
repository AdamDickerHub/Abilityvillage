import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { getPrioritizedHubGroups } from "../shared/hubNavigation";
import { getHubWebsite, HUB_SUBDOMAIN_PREFIXES } from "../shared/hubWebsite";
import { PUBLIC_HUB_WEBSITE_KEYS, hubWebsiteContent } from "../shared/hubWebsiteContent";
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

async function render(path: string) {
  const { default: Header } = await import("../client/src/components/Header");
  return renderToStaticMarkup(createElement(Router, { ssrPath: path }, createElement(Header)));
}

function mainHeader(html: string) {
  return html.match(/<header\b[^>]*data-testid="ability-main-(?:header|menu)"[\s\S]*?<\/header>/)?.[0] ?? "";
}

function anchorFor(html: string, href: string) {
  return [...html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)]
    .map(match => match[0]).filter(anchor => anchor.includes(`href="${href}"`));
}

function text(html: string) {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function expectMainControls(html: string, prefix = "") {
  const main = mainHeader(html);
  const hubs = [...main.matchAll(/<button\b[^>]*>[\s\S]*?<\/button>/g)]
    .map(match => match[0]).filter(button => text(button) === "Hubs");
  expect(hubs).toHaveLength(1);
  expect(hubs[0]).toContain('aria-controls="header-hubs-panel"');
  expect(hubs[0]).toContain('aria-expanded="false"');
  expect(hubs[0]).not.toContain("aria-label=");
  expect(hubs[0]).toContain('aria-hidden="true"');
  const directory = anchorFor(main, `${prefix}/directory`);
  expect(directory).toHaveLength(1);
  expect(text(directory[0])).toBe("Directory");
  expect(directory[0]).toContain("whitespace-nowrap");
  expect(directory[0]).toContain("xl:inline-flex");
  expect(directory[0]).not.toMatch(/sr-only|aria-label=|title=|target=|aria-controls=/);
  expect(directory[0]).toContain('aria-hidden="true"');
  expect(anchorFor(main, `${prefix}/conditions`).map(text)).toEqual(["Conditions A–Z"]);
  for (const href of ["/", "/start-with-your-situation", "/resources", "/magazine", "/get-involved"]) {
    expect(anchorFor(main, `${prefix}${href}`).length).toBeGreaterThan(0);
  }
  expect(main).toContain('data-testid="main-logo-link"');
  expect(main).toContain("lucide-accessibility");
}

describe("Hubs and Directory shared navigation", () => {
  for (const path of ["/", "/directory", "/conditions"]) {
    it(`${path}: names one Hubs button and one direct text-labeled Directory link`, async () => {
      expectMainControls(await render(path));
    });
  }

  for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
    it(`${key}: preserves shared navigation plus original relative hub guides`, async () => {
      const website = hubWebsiteContent[key];
      const html = await render(website.rootPath);
      expectMainControls(html, "https://abilityvillage.com");
      const local = html.slice(html.indexOf('data-testid="hub-website-header"'));
      expect(anchorFor(local, website.rootPath).length).toBeGreaterThan(0);
      for (const item of website.navigation) {
        expect(anchorFor(local, item.href).length).toBeGreaterThan(0);
      }
      expect(anchorFor(local, website.crisisHref).length).toBeGreaterThan(0);
    });
  }

  it("keeps all 32 published hubs exactly once, with self-advocacy first", () => {
    const hubs = getPrioritizedHubGroups().flatMap(group => group.hubs);
    expect(hubs).toHaveLength(32);
    expect(new Set(hubs.map(hub => hub.id)).size).toBe(32);
    expect(hubs.map(hub => hub.rootPath).sort()).toEqual(HUB_ARCHITECTURE.map(hub => hub.rootPath).sort());
    expect(hubs[0].id).toBe("self-advocates");
    expect(hubs.filter(hub => hub.id === "new-roots")).toHaveLength(1);
    expect(hubs.some(hub => hub.id === "faith")).toBe(true);
    expect(hubs.some(hub => hub.id === "finance")).toBe(true);
  });

  it("retains all 17 approved aliases and rejects unapproved hosts", () => {
    const aliases = {
      parents: "parents", caregivers: "caregivers", "self-advocates": "neurodiversity",
      "foster-care": "fostering", veterans: "veterans", education: "education", funding: "benefits",
      advocates: "advocacy", dentistry: "dental", "womens-health": "womenshealth", "mens-health": "menshealth",
      "medical-tourism": "travel", housing: "housing", technology: "assistivetech", volunteers: "volunteer",
      history: "stories", "new-roots": "newcomers",
    };
    expect(HUB_SUBDOMAIN_PREFIXES).toEqual(aliases);
    for (const [key, prefix] of Object.entries(aliases)) {
      expect(getHubWebsite(`${prefix}.abilityvillage.com`)?.key).toBe(key);
    }
    expect(getHubWebsite("unapproved.abilityvillage.com")).toBeNull();
    expect(getHubWebsite("parents.abilityvillage.com.example.org")).toBeNull();
  });

  it("uses relative home paths on all 17 standalone aliases without changing canonical hub routes", async () => {
    const { getHubWebsiteHomeHref } = await import("../client/src/components/HubWebsiteHeader");
    try {
      for (const [key, prefix] of Object.entries(HUB_SUBDOMAIN_PREFIXES)) {
        const websiteKey = key as keyof typeof HUB_SUBDOMAIN_PREFIXES;
        vi.stubGlobal("window", { location: { hostname: `${prefix}.abilityvillage.com` } });
        expect(getHubWebsiteHomeHref(websiteKey)).toBe("/");
        vi.stubGlobal("window", { location: { hostname: "abilityvillage.com" } });
        expect(getHubWebsiteHomeHref(websiteKey)).toBe(hubWebsiteContent[websiteKey].rootPath);
      }
    } finally {
      vi.stubGlobal("window", undefined);
    }
  });
});
