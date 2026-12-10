import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { afterEach, beforeEach, describe, expect, it, vi, beforeAll } from "vitest";
import Footer from "../client/src/components/Footer";
import HubWebsiteFooter from "../client/src/components/HubWebsiteFooter";
import { ABILITY_VILLAGE_LOGO } from "../shared/abilityVillageBrand";
import { FOOTER_HUB_GROUPS, FOOTER_HUBS } from "../shared/footerHubs";
import { HUB_ARCHITECTURE, HUB_GROUPS } from "../shared/hubArchitecture";
import {
  PUBLIC_HUB_WEBSITE_KEYS,
  hubWebsiteContent,
  type HubWebsiteContentKey,
} from "../shared/hubWebsiteContent";
import { HubWebsiteHeader as LazyHubWebsiteHeader } from "../client/src/components/Header";
import { HubWebsiteFooter as LazyHubWebsiteFooter } from "../client/src/components/Footer";

// Hub-website header/footer load separately in the app; load them before synchronous rendering.
beforeAll(() => Promise.all([LazyHubWebsiteHeader.preload(), LazyHubWebsiteFooter.preload()]));

vi.mock("../client/src/components/NewsletterSignup", () => ({
  default: () =>
    createElement("div", { "data-testid": "newsletter-preserved" }),
}));

beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

// Acceptance identities are independent of both the new registry and the old architecture.
const currentNames = {
  parents: "Parents & Families",
  caregivers: "Caregiver Support",
  "self-advocates": "Neurodivergent Adults & Self-Advocacy",
  "foster-care": "Foster & Adoptive Families",
  veterans: "Veterans & Military Families",
  education: "Special Education & School Support",
  funding: "Disability Funding & Benefits",
  advocates: "Disability Rights & Advocacy",
  dentistry: "Accessible Dental Care",
  "womens-health": "Women’s Health & Pregnancy",
  "mens-health": "Men’s Health",
  "medical-tourism": "Accessible Travel & Medical Travel",
  housing: "Housing & Independent Living",
  technology: "Assistive Technology & Communication",
  volunteers: "Volunteer & Contribute",
  history: "Disability History & Stories",
  "new-roots": "New Roots — Newcomer Support",
  gardening: "Gardening",
  "childrens-education": "Children’s Education & Resources",
  "autism-neurodiversity": "Autism & Neurodiversity",
  "fitness-movement": "Fitness & Movement",
  "health-nutrition": "Health & Nutrition",
  "mental-health-trauma": "Mental Health & Trauma",
  "santa-kindness": "Santa, Kindness & Inclusion",
  "travel-recreation": "Travel & Recreation",
  "wandering-safety": "Wandering & Elopement Safety",
  "communication-accessibility": "Communication & Accessibility",
  "brain-health": "Brain Health",
  "kinship-care": "Kinship Care",
  "emotional-sensory-support": "Emotional Regulation & Sensory Support",
  faith: "Faith Hub",
  finance: "Finance Hub",
} as const satisfies Record<HubWebsiteContentKey, string>;

const groupNames = [
  "Family & Everyday Support",
  "Learning, Rights & Future Planning",
  "Health & Wellbeing",
  "Access & Independent Living",
  "Community & Participation",
];

const render = (node: React.ReactElement, path = "/") =>
  renderToStaticMarkup(createElement(Router, { ssrPath: path }, node));

const decode = (text: string) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

function currentHubNavigation(html: string) {
  const matches = [
    ...html.matchAll(
      /<nav\b[^>]*data-testid="footer-hub-navigation"[^>]*>([\s\S]*?)<\/nav>/g
    ),
  ];
  expect(matches).toHaveLength(1);
  expect(matches[0][0]).toContain('aria-label="All Ability Village hubs"');
  return matches[0][1];
}

function anchors(html: string) {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(match => ({
    href: decode(match[1].match(/href="([^"]*)"/)?.[1] ?? ""),
    className: match[1].match(/class="([^"]*)"/)?.[1] ?? "",
    label: decode(match[2].replace(/<[^>]*>/g, "")).trim(),
  }));
}

function expectFullHubList(
  html: string,
  ownKey?: HubWebsiteContentKey,
  ownHref?: string
) {
  const nav = currentHubNavigation(html);
  const links = anchors(nav);
  expect(links).toHaveLength(32);
  expect(new Set(links.map(link => link.label)).size).toBe(32);
  expect(new Set(links.map(link => link.href)).size).toBe(32);
  expect(links.map(link => link.label).sort()).toEqual(
    Object.values(currentNames).sort()
  );
  for (const [key, name] of Object.entries(currentNames)) {
    const link = links.find(item => item.label === name);
    expect(link?.href, name).toBe(
      key === ownKey ? ownHref : `https://abilityvillage.com/${key}`
    );
    expect(link?.className).toContain("text-base");
    expect(link?.className).toContain("focus-visible:ring-2");
  }
  expect([...nav.matchAll(/<h3\b/g)]).toHaveLength(6);
  expect(nav).toContain("Learning &amp; Neurodiversity");
  expect(nav).toContain("grid-cols-2");
  expect(nav).not.toMatch(/legal-rights-resources/i);
  expect(links.some(link => link.href.endsWith("/hubs"))).toBe(false);
}

function expectBrandAndSafety(
  html: string,
  crisisHref: string,
  policyHref: string
) {
  const links = anchors(html);
  expect(html).toContain(ABILITY_VILLAGE_LOGO.src);
  expect(html).toContain(ABILITY_VILLAGE_LOGO.smallSrc);
  expect(html).toContain(ABILITY_VILLAGE_LOGO.alt);
  expect(html).toContain('data-testid="ability-village-logo"');
  expect(html).toContain(
    "Need urgent help? Use the emergency number where you are"
  );
  expect(links.find(link => link.label === "Urgent support")?.href).toBe(
    crisisHref
  );
  for (const label of ["Privacy", "Terms", "Accessibility"]) {
    expect(links.find(link => link.label === label)?.href).toBe(policyHref);
  }
  expect(html).toContain(
    "not individualized medical, legal, or financial advice"
  );
  expect(html).toContain("not endorsements or availability guarantees");
}

describe("Complete published current-hub registry", () => {
  it("contains exactly 32 published hubs with no duplicate keys, names, roots or destinations", () => {
    expect(FOOTER_HUBS).toHaveLength(32);
    expect(FOOTER_HUBS.map(hub => hub.key).sort()).toEqual(
      Object.keys(currentNames).sort()
    );
    expect(FOOTER_HUBS.map(hub => hub.key)).toEqual([
      ...PUBLIC_HUB_WEBSITE_KEYS,
    ]);
    for (const property of ["key", "name", "rootPath", "href"] as const) {
      expect(new Set(FOOTER_HUBS.map(hub => hub[property])).size).toBe(32);
    }
  });

  it("uses exact latest published names and guaranteed canonical main-site hub roots", () => {
    for (const hub of FOOTER_HUBS) {
      expect(hub.name).toBe(currentNames[hub.key]);
      expect(hub.name).toBe(hubWebsiteContent[hub.key].name);
      expect(hub.rootPath).toBe(hubWebsiteContent[hub.key].rootPath);
      expect(hub.href).toBe(`https://abilityvillage.com/${hub.key}`);
      expect(new URL(hub.href).hostname).toBe("abilityvillage.com");
      expect(new URL(hub.href).pathname).toBe(hub.rootPath);
    }
  });

  it("retains all five groups with New Roots and Gardening placed by the shared architecture", () => {
    expect(FOOTER_HUB_GROUPS.map(group => group.title)).toEqual(groupNames);
    expect(FOOTER_HUB_GROUPS.map(({ id, title }) => ({ id, title }))).toEqual(
      HUB_GROUPS.map(({ id, title }) => ({ id, title }))
    );
    const groupedHubs = FOOTER_HUB_GROUPS.flatMap(group => group.hubs);
    expect(groupedHubs).toHaveLength(32);
    expect(new Set(groupedHubs.map(hub => hub.key)).size).toBe(32);
    expect(FOOTER_HUB_GROUPS.every(group => group.hubs.length > 0)).toBe(true);
    expect(
      FOOTER_HUB_GROUPS.find(group => group.id === "family-everyday")?.hubs
    ).toContainEqual(
      expect.objectContaining({
        key: "new-roots",
        name: currentNames["new-roots"],
        href: "https://abilityvillage.com/new-roots",
      })
    );
    expect(FOOTER_HUB_GROUPS.find(group => group.id === "community-participation")?.hubs).toContainEqual(
      expect.objectContaining({ key: "gardening", name: currentNames.gardening, href: "https://abilityvillage.com/gardening" })
    );
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    expect(HUB_ARCHITECTURE.some(hub => hub.id === "new-roots")).toBe(true);
    for (const existingHub of HUB_ARCHITECTURE) {
      expect(
        FOOTER_HUBS.find(hub => hub.rootPath === existingHub.rootPath)?.groupId
      ).toBe(existingHub.groupId);
    }
  });

  it("includes explicitly approved Gardening without inventing Legal Rights or another hub", () => {
    expect(FOOTER_HUBS.filter(hub => hub.key === "gardening")).toHaveLength(1);
    expect(JSON.stringify(FOOTER_HUBS)).not.toMatch(/legal-rights/i);
    expect(FOOTER_HUBS.every(hub => Object.hasOwn(currentNames, hub.key))).toBe(
      true
    );
  });
});

describe("Rendered current-hub footer navigation", () => {
  it("renders all 32 central-footer links only once under Hubs with readable text and focus rings", () => {
    const html = render(createElement(Footer));
    expectFullHubList(html);
    expect(
      anchors(html).filter(link => link.label === currentNames["new-roots"])
    ).toHaveLength(1);
    expect(html).toContain("Resources &amp; Tools");
    expect(html).not.toMatch(/https:\/\/[^/]+\.abilityvillage\.com\//);
  });

  it("preserves the central footer's supplied logo, newsletter, policies, index, mail and safety copy", () => {
    const html = render(createElement(Footer));
    expectBrandAndSafety(html, "/crisis-support", "/about#legal");
    expect(html).toContain("newsletter-preserved");
    expect(html).toContain('aria-label="Ability Village home"');
    const links = anchors(html);
    expect(links.find(link => link.label === "Explore all hubs")?.href).toBe(
      "/hubs"
    );
    expect(
      links.find(link => link.label === "info@abilityvillage.com")?.href
    ).toBe("mailto:info@abilityvillage.com");
    expect(links.find(link => link.label === "Sitemap")?.href).toBe(
      "/sitemap.xml"
    );
  });

  for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
    it(`${key} renders the full hub list, own identity, guide links, services, policies and urgent support`, () => {
      const website = hubWebsiteContent[key];
      const html = render(
        createElement(HubWebsiteFooter, { websiteKey: key }),
        website.rootPath
      );
      expectFullHubList(html, key, website.rootPath);
      expectBrandAndSafety(
        html,
        website.crisisHref,
        "https://abilityvillage.com/about#legal"
      );
      expect(decode(html)).toContain(
        `aria-label="${currentNames[key]} website home"`
      );
      expect(decode(html)).toContain(
        `aria-label="${currentNames[key]} guide links"`
      );
      const links = anchors(html);
      expect(links.find(link => link.label === "Website home")?.href).toBe(
        website.rootPath
      );
      for (const guide of website.navigation) {
        expect(links).toContainEqual(
          expect.objectContaining({ label: guide.label, href: guide.href })
        );
      }
      expect(html).toContain('aria-label="Shared Ability Village services"');
      for (const href of [
        "hubs",
        "about",
        "contact",
        "resource-standards",
        "account",
      ]) {
        expect(
          links.some(link => link.href === `https://abilityvillage.com/${href}`)
        ).toBe(true);
      }
      expect(currentHubNavigation(html)).toContain("grid-cols-2");
      expect(currentHubNavigation(html)).toContain("md:grid-cols-3");
      expect(currentHubNavigation(html)).toContain("xl:grid-cols-6");
      expect(links.map(link => link.label)).not.toContain(
        "Veterans & Military Families website"
      );
      expect(links.map(link => link.label)).not.toContain("Caregivers website");
      expect(html).not.toMatch(/https:\/\/[^/]+\.abilityvillage\.com\//);
      expect(html).toContain("This website is not an emergency service.");
    });
  }

  for (const [key, hostname] of [
    ["veterans", "veterans.abilityvillage.com"],
    ["caregivers", "caregivers.abilityvillage.com"],
    ["new-roots", "newcomers.abilityvillage.com"],
  ] as const) {
    it(`${key} keeps only its own root same-host while sending other hubs to canonical main-site roots`, () => {
      vi.stubGlobal("window", { location: { hostname } });
      const html = render(createElement(HubWebsiteFooter, { websiteKey: key }));
      expectFullHubList(html, key, "/");
      expect(
        anchors(html).find(link => link.label === "Website home")?.href
      ).toBe("/");
    });
  }

  it("does not use an unregistered guessed alias for an own-hub home link", () => {
    vi.stubGlobal("window", {
      location: { hostname: "new-roots.abilityvillage.com" },
    });
    const html = render(
      createElement(HubWebsiteFooter, { websiteKey: "new-roots" })
    );
    expectFullHubList(html, "new-roots", "/new-roots");
    expect(
      anchors(html).find(link => link.label === "Website home")?.href
    ).toBe("/new-roots");
  });

  it("retains Footer's hub-aware routing without rendering a second full list", () => {
    const html = render(createElement(Footer), "/new-roots");
    expect(html).toContain('data-testid="hub-website-footer"');
    expectFullHubList(html, "new-roots", "/new-roots");
    expect(html).not.toContain("newsletter-preserved");
  });
});
