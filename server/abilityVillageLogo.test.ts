import * as React from "react";
import { createElement } from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { beforeAll, afterAll, describe, expect, it, vi } from "vitest";
import AbilityVillageLogo from "../client/src/components/AbilityVillageLogo";
import HubWebsiteFooter from "../client/src/components/HubWebsiteFooter";
import HubWebsiteHeader from "../client/src/components/HubWebsiteHeader";
import Footer from "../client/src/components/Footer";
import { ABILITY_VILLAGE_LOGO } from "../shared/abilityVillageBrand";
import { PUBLIC_HUB_WEBSITE_KEYS, hubWebsiteContent } from "../shared/hubWebsiteContent";

vi.mock("../client/src/components/NewsletterSignup", () => ({ default: () => createElement("div", { "data-testid": "newsletter-preserved" }) }));
beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());
const render = (node: React.ReactElement, path = "/") => renderToStaticMarkup(createElement(Router, { ssrPath: path }, node));
const source = (path:string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

describe("Supplied Ability Village emblem outside menu bars", () => {
  it("renders full responsive 3:2 artwork with descriptive alt and reserved dimensions", () => {
    const html = render(createElement(AbilityVillageLogo));
    expect(html).toContain(ABILITY_VILLAGE_LOGO.src);
    expect(html).toContain(ABILITY_VILLAGE_LOGO.smallSrc);
    expect(html).toContain('width="1200"');
    expect(html).toContain('height="800"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');
    expect(html).toContain(ABILITY_VILLAGE_LOGO.alt);
    expect(html).toContain("object-contain");
    expect(html).not.toContain("object-cover");
    expect(html).toContain("600w");
    expect(html).toContain("1200w");
  });
  it("retains the central footer's newsletter, policies and urgent support", () => {
    const html = render(createElement(Footer));
    expect(html).toContain(ABILITY_VILLAGE_LOGO.src);
    expect(html).toContain('aria-label="Ability Village home"');
    expect(html).toContain('href="/crisis-support"');
    expect(html).toContain('href="/about#legal"');
    expect(html).toContain('href="/hubs"');
    expect(html).toContain("newsletter-preserved");
    expect(html).toContain("not individualized medical, legal, or financial advice");
  });
  for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
    it(`${key} uses the new footer emblem but not in its unchanged masthead`, () => {
      const website = hubWebsiteContent[key];
      const footer = render(createElement(HubWebsiteFooter, { websiteKey: key }), website.rootPath);
      const header = render(createElement(HubWebsiteHeader, { websiteKey: key }), website.rootPath);
      expect(footer).toContain(ABILITY_VILLAGE_LOGO.src);
      expect(footer).toContain(`aria-label="${website.name.replace(/&/g, "&amp;")} website home"`);
      expect(footer).toContain(`href="${website.rootPath}"`);
      expect(footer).toContain(website.crisisHref);
      expect(footer).toContain("Shared Ability Village services");
      expect(footer).toContain("not endorsements or availability guarantees");
      expect(header).not.toContain(ABILITY_VILLAGE_LOGO.src);
      expect(header).not.toContain('data-testid="ability-village-logo"');
      expect(header).toContain('data-testid="hub-website-topbar"');
      expect(header).toContain('href="https://abilityvillage.com/"');
    });
  }
  it("does not import the new emblem into central, hub or dashboard menu components", () => {
    for (const path of ["client/src/components/Header.tsx", "client/src/components/HubWebsiteHeader.tsx", "client/src/components/DashboardLayout.tsx"]) {
      const text = source(path);
      expect(text).not.toContain("AbilityVillageLogo");
      expect(text).not.toContain("ability-village-emblem-");
    }
  });
  it("updates the organization logo without replacing page-specific sharing artwork", () => {
    const html = source("client/index.html");
    const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    const nodes = blocks.flatMap(x => x["@graph"] || [x]);
    const organization = nodes.find(x => x["@type"] === "Organization");
    expect(organization.logo).toMatchObject({ url: ABILITY_VILLAGE_LOGO.url, width: 1200, height: 800 });
    expect(html.match(/property="og:image"[^>]*>/)?.[0]).not.toContain("ability-village-emblem");
    expect(source("client/src/pages/education/SchoolOptionsGuide.tsx")).toContain(ABILITY_VILLAGE_LOGO.url);
  });
  it("adds the shared emblem in the intended body branding page components", () => {
    // The redesigned home page no longer carries a body emblem.
    for (const path of ["About", "AbilityVillageOnePager", "AudienceOnePager"]) expect(source(`client/src/pages/${path}.tsx`)).toContain("<AbilityVillageLogo");
  });
});
