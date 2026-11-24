import { originalNovember20HomeCopy } from "./november20HomeCopyTestHelper";
import { HUB_STANDARD_OLLIE } from "../shared/ollieMascotBase";
import * as React from "react";
import { createElement } from "react";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { Router } from "wouter";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { getHubBadge } from "../shared/hubBadges";
import { HUB_SUBDOMAIN_PREFIXES, getHubWebsite } from "../shared/hubWebsite";
import {
  PUBLIC_HUB_WEBSITE_KEYS,
  hubWebsiteContent,
  type HubWebsiteContentKey,
} from "../shared/hubWebsiteContent";
import { OLLIE_MASCOT } from "../shared/ollieMascot";
import {
  VETERAN_BUSINESS_ROOT,
  VETERAN_BUSINESS_TITLE,
} from "../shared/veteranEntrepreneurship";
import { VETERAN_AI_PROGRAM_PATH } from "../shared/veteransAIProgram";

// No network/browser calls: provenance is frozen from the parent's authorized
// uniqueOllies folder inventory. This is deliberately independent of HUB_OLLIES.
const APPROVED = {
  parents: [
    "1fJtyc8nbgupTuAxTCU51BPsY7sO4oHxw",
    "Ollie Otter Holding a Family Portrait-5.png",
  ],
  caregivers: [
    "1ikqbKM6DAxBcy-ape7v-LQ-ucsJ2oWRq",
    "Ollie Otter with Teal Comfort Cushion-13.png",
  ],
  "self-advocates": [
    "user-upload:pasted_file_CDJDyC_image.png",
    "pasted_file_CDJDyC_image.png",
  ],
  "foster-care": [
    "1Ne3CTXBUCkyRrN0cT4SBywFXM5Z0eAuj",
    "Ollie Otter with a Family Album-12.png",
  ],
  veterans: [
    "1EHI1V-mdkG86KvVVpfclgkqPRO9mQx2H",
    "Ollie Otter with Folded Flag-24.png",
  ],
  education: [
    "1Kp0Uh5xbiht5DGLBZTMMoQ75Q7m19ZJa",
    "Ollie Otter with Backpack and Pencil-16.png",
  ],
  funding: [
    "106EvpOA5mzcQgZdWZl7zfcmLEN2ON5fd",
    "Ollie otter funding and benefits mascot-7.png",
  ],
  advocates: [
    "1pbAWCXi8KmkMJqR9pMMbY2ODKM7ri6yp",
    "Ollie Otter with Scale and Badge-17.png",
  ],
  dentistry: [
    "1CQd8WKzRvCoua7C25Y8pzDPjEJL316-z",
    "Smiling Ollie the Otter with Toothbrush.png",
  ],
  "womens-health": [
    "1Zcf5EQWFryFt4fqQ_voWtfP3gapcqphM",
    "Ollie Otter with baby and journal-25.png",
  ],
  "mens-health": [
    "162qlaynuO59mX9-yWSr4rWGKIro_8Prs",
    "Ollie Otter with Health Checkup Calendar-14.png",
  ],
  "medical-tourism": [
    "1ToP3S_8bCpaeTBtATmGp5Kz9AiLs8fI9",
    "Ollie Otter’s Care Travel Checklist-11.png",
  ],
  housing: [
    "1pbDbLjrs7FE3HVJ1KUuhKGNO2bNFWszf",
    "Ollie Otter with Accessible House-10.png",
  ],
  volunteers: [
    "1DEBs1Dtj8bgR4svS6PpdEku3ZNi2h0XC",
    "Ollie Otter’s Heartfelt Donation Box-21.png",
  ],
  history: [
    "1TsVtpVXtmhZWHKARzHF5oru32jjBy_mz",
    "Ollie Otter with Storybook Crest-6.png",
  ],
  "new-roots": [
    "1m4rH7ZQ2sXNy6lTfQL5I4OkDxyiH0xop",
    "Ollie Otter’s New Roots Welcome-15.png",
  ],
  gardening: [
    "1QmTEC4UEDIpD1W9aUSdiWv9LGNDVKHdz",
    "Ollie Otter Gardening with a Seedling-8.png",
  ],
  "childrens-education": [
    "1OR60_0uLDwC3I8TsLj-jx4u-Rml8CUyM",
    "Ollie Otter’s Family Fun Cards-19.png",
  ],
  "autism-neurodiversity": [
    "1HCDuYXepFtxAmRHB7kixCHvt0rd24nyn",
    "Ollie Otter with Rainbow Infinity Card-18.png",
  ],
  "fitness-movement": [
    "18_AKYPO8RLgtLkvqnU1a5qVgDZzqa3bB",
    "Ollie Otter Stretching with Teal Band-4.png",
  ],
  "health-nutrition": [
    "1KPXAcSP8GIZ7KS0-NJBnXzG5HzVRKiOO",
    "Ollie Otter's Healthy Veggie Basket-9.png",
  ],
  "mental-health-trauma": [
    "181tZTz4AEk7cFujnwbR_vLOPw_W37XAZ",
    "Ollie Otter Holding a Heart Notebook-1.png",
  ],
  "santa-kindness": [
    "1N3Lb35GObl9qfZWDYlQNaxdu1PEYIlFW",
    "Ollie’s Christmas Card for Santa.png",
  ],
  "travel-recreation": [
    "14sB_WumUv48qzSfCA3HaDOOn6p1z8z8T",
    "Ollie Otter with Binoculars and Map-23.png",
  ],
  "wandering-safety": [
    "user-upload:pasted_file_tZ5B0P_image.png",
    "pasted_file_tZ5B0P_image.png",
  ],
  "communication-accessibility": [
    "1Mdubty2pc1dvKtRFlnCeICcT3L0Gj6Sr",
    "Ollie the Otter Communicates with His Board.png",
  ],
  "brain-health": [
    "11cV4Odl4c3b-zfwHc5lANcfI-8UOvMp0",
    "Ollie Otter with Brain Health Badge-3.png",
  ],
  "emotional-sensory-support": [
    "1OQmA0nHUWG5aQ_vPHNNDAiWRIiU07U0T",
    "Ollie Otter with Ear Defenders-2.png",
  ],
} as const satisfies Partial<
  Record<HubWebsiteContentKey, readonly [string, string]>
>;
const APPROVED_PROGRAMS = {
  entrepreneurship: [
    "user-upload:pasted_file_Wom6F5_image.png",
    "pasted_file_Wom6F5_image.png",
  ],
  aiNextChapter: [
    "1Gi_oHmwRsmlFxdE4I4VTCbIkANs0aAlT",
    "Ollie Otter with Planner and Veteran Crest-27.png",
  ],
} as const;
const STANDARD = ["technology", "kinship-care"] as const;
const MAPPED_KEYS = Object.keys(APPROVED) as (keyof typeof APPROVED)[];
const BASELINE = "f8b04773d2d2c69f37bbcab3f9a9fa32a3223a7f";
const root = fileURLToPath(new URL("../", import.meta.url));
const source = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const original = (path: string) =>
  execFileSync("git", ["show", `${BASELINE}:${path}`], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
  });
// Only the three user-authorized November 24 story routes are new. Freeze all
// remaining route/identity bytes against the unchanged original baseline.
function withoutNovember24StoryRoutes(text: string, path: string) {
  const additions = path === "client/src/App.tsx" ? [
    'const ShareYourStory = lazy(() => import("./pages/ShareYourStory"));',
    'const WithdrawStory = lazy(() => import("./pages/WithdrawStory"));',
    'const AdminStoryStudio = lazy(() => import("./pages/AdminStoryStudio"));',
    '      <Route path="/admin/story-studio" component={AdminStoryStudio} />',
    '      <Route path="/share-your-story/withdraw" component={WithdrawStory} />',
    '      <Route path="/share-your-story" component={ShareYourStory} />',
  ] : path === "shared/clientRouteRegistry.ts" ? [
    '  "/admin/story-studio",', '  "/share-your-story",', '  "/share-your-story/withdraw",',
  ] : [];
  return additions.reduce((value, line) => value.replace(`${line}\n`, ""), text);
}
const decode = (value: string) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const render = (element: React.ReactElement, path = "/") =>
  renderToStaticMarkup(createElement(Router, { ssrPath: path }, element));
function image(html: string, testId: string) {
  const tags = [...html.matchAll(/<img\b[^>]*>/g)]
    .map(match => match[0])
    .filter(tag => tag.includes(`data-testid="${testId}"`));
  expect(tags, `Exactly one ${testId}`).toHaveLength(1);
  const attributes = Object.fromEntries(
    [...tags[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(match => [
      match[1],
      decode(match[2]),
    ])
  );
  return { tag: tags[0], attributes };
}
function managedWebP(url: string) {
  const parsed = new URL(url, "https://abilityvillage.com");
  expect(parsed.origin).toBe("https://abilityvillage.com");
  expect(parsed.pathname).toMatch(/^\/manus-storage\/[^/]+\.webp$/i);
  expect(parsed.search + parsed.hash).toBe("");
  expect(url).not.toMatch(
    /(?:data:|blob:|drive\.google|googleusercontent|pasted_file|\.png|\.svg)/i
  );
}
function anchors(html: string) {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(match => ({
    href: decode(match[1].match(/href="([^"]*)"/)?.[1] ?? ""),
    label: decode(match[2].replace(/<[^>]*>/g, " "))
      .replace(/\s+/g, " ")
      .trim(),
  }));
}
function expectDirectory(
  html: string,
  ownKey?: HubWebsiteContentKey,
  ownRoot?: string
) {
  const nav = [
    ...html.matchAll(
      /<nav\b[^>]*data-testid="footer-hub-navigation"[^>]*>[\s\S]*?<\/nav>/g
    ),
  ];
  expect(nav).toHaveLength(1);
  expect(nav[0][0]).toContain('aria-label="All Ability Village hubs"');
  const links = anchors(nav[0][0]);
  expect(links).toHaveLength(30);
  expect(new Set(links.map(link => link.href)).size).toBe(30);
  for (const hub of FOOTER_HUBS)
    expect(links).toContainEqual({
      label: hub.name,
      href: hub.key === ownKey ? ownRoot! : hub.href,
    });
}
function expectRole(html: string) {
  const text = decode(html.replace(/<[^>]*>/g, " "));
  expect(text).toMatch(/Ollie(?: the Otter)?/i);
  expect(text).toMatch(/Ability Village(?:[’']s)? mascot/i);
  expect(text).not.toMatch(
    /(?:guaranteed cure|medical professional|Ollie recommends treatment|certified (?:doctor|therapist)|clinically proven mascot)/i
  );
}

vi.mock("../client/src/components/NewsletterSignup", () => ({
  default: () =>
    createElement("div", { "data-testid": "newsletter-preserved" }),
}));
beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

// Dynamic imports isolate the runtime modules being authored by the parent.
let registry: typeof import("../shared/hubOllies");
let HubOllieImage: typeof import("../client/src/components/HubOllieImage").default;
let Hero: typeof import("../client/src/components/HubWebsiteHero").default;
let Footer: typeof import("../client/src/components/Footer").default;
let HubFooter: typeof import("../client/src/components/HubWebsiteFooter").default;
beforeAll(async () => {
  registry = await import("../shared/hubOllies");
  ({ default: HubOllieImage } = await import(
    "../client/src/components/HubOllieImage"
  ));
  ({ default: Hero } = await import("../client/src/components/HubWebsiteHero"));
  ({ default: Footer } = await import("../client/src/components/Footer"));
  ({ default: HubFooter } = await import(
    "../client/src/components/HubWebsiteFooter"
  ));
});

function expectAsset(
  asset: NonNullable<ReturnType<typeof registry.getHubOllie>>,
  approved: readonly [string, string]
) {
  expect(asset).toMatchObject({
    width: 800,
    height: 960,
    sourceId: approved[0],
    sourceFilename: approved[1],
  });
  managedWebP(asset.src);
  if (asset.compactSrc) managedWebP(asset.compactSrc);
  expect(asset.alt).toMatch(/Ollie(?: the)? Otter/i);
  expect(asset.alt).toMatch(/mascot/i);
  expect(asset.alt.trim().split(/\s+/).length).toBeGreaterThanOrEqual(8);
}
function heroFor(
  key: HubWebsiteContentKey,
  title = hubWebsiteContent[key].name
) {
  const hub = hubWebsiteContent[key];
  return render(
    createElement(Hero, {
      title,
      image: hub.image,
      imageAlt: hub.imageAlt,
      subtitle: hub.description,
      intro: hub.tagline,
      accentColor: hub.accentColor,
      crisisHref: hub.crisisHref,
      actions: hub.actions,
    }),
    hub.rootPath
  );
}

describe("Hub Ollies: 28 unique themed roots, two approved standard roots and two separate program images", () => {
  it("covers all30 public keys while retaining unique IDs/managed URLs for the28 themed variants", () => {
    expect(Object.keys(registry.HUB_OLLIES).sort()).toEqual(
      [...MAPPED_KEYS, ...STANDARD].sort()
    );
    expect(MAPPED_KEYS).toHaveLength(28);
    expect(
      PUBLIC_HUB_WEBSITE_KEYS.filter(
        key => !Object.hasOwn(APPROVED, key)
      ).sort()
    ).toEqual([...STANDARD].sort());
    const assets = MAPPED_KEYS.map(key => registry.getHubOllie(key)!);
    for (const field of ["src", "sourceId", "sourceFilename"] as const)
      expect(new Set(assets.map(asset => asset[field])).size, field).toBe(28);
    for (const key of MAPPED_KEYS) {
      expectAsset(registry.HUB_OLLIES[key]!, APPROVED[key]);
      expect(registry.getHubOllie(key)).toBe(registry.HUB_OLLIES[key]);
      expect(registry.HUB_OLLIES[key]!.src).not.toBe(OLLIE_MASCOT.src);
      expect(registry.HUB_OLLIES[key]!.alt).toContain(
        hubWebsiteContent[key].name
      );
    }
    const all = [...assets, ...Object.values(registry.PROGRAM_OLLIES)];
    expect(new Set(all.map(asset => asset.src)).size).toBe(30);
    expect(new Set(all.map(asset => asset.sourceId)).size).toBe(30);
    const urls = all.flatMap(asset =>
      asset.compactSrc ? [asset.src, asset.compactSrc] : [asset.src]
    );
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) managedWebP(url);
  });

  it("uses only the explicitly approved standard mascot for both formerly missing variants", () => {
    for (const key of STANDARD) {
      expect(Object.hasOwn(registry.HUB_OLLIES, key)).toBe(true);
      expect(registry.getHubOllie(key)).toMatchObject({
        src: HUB_STANDARD_OLLIE.src,
        compactSrc: HUB_STANDARD_OLLIE.compactSrc,
        width: HUB_STANDARD_OLLIE.width,
        height: HUB_STANDARD_OLLIE.height,
        compactWidth: 320,
        compactHeight: 350,
        alt: HUB_STANDARD_OLLIE.alt,
        variant: "standard",
      });
    }
    expect([...registry.HUB_OLLIE_STANDARD_KEYS].sort()).toEqual(
      [...STANDARD].sort()
    );
    expect(registry.HUB_OLLIE_MISSING_KEYS).toEqual([]);
    for (const key of [
      "",
      "unknown",
      "__proto__",
      "constructor",
      "toString",
      "prototype",
      "entrepreneurship",
      "aiNextChapter",
    ])
      expect(
        registry.getHubOllie(key),
        `${key}: no invented asset or inherited object`
      ).toBeUndefined();
    const mapped = JSON.stringify([
      registry.HUB_OLLIES,
      registry.PROGRAM_OLLIES,
    ]);
    for (const excluded of [
      "North-American-River-Otter.webp",
      "1nWuMIr01eZiUgnBKdLqME_u0jwu3y-mb",
      "Joyful Ollie the Otter Waving.png",
      "Kindness in Every Color.png",
    ])
      expect(mapped).not.toContain(excluded);
  });

  it("keeps program variants out of hub/alias registries and preserves original program content models", () => {
    expect(Object.keys(registry.PROGRAM_OLLIES).sort()).toEqual(
      Object.keys(APPROVED_PROGRAMS).sort()
    );
    for (const key of ["entrepreneurship", "aiNextChapter"] as const)
      expectAsset(registry.PROGRAM_OLLIES[key], APPROVED_PROGRAMS[key]);
    expect(VETERAN_BUSINESS_ROOT).toBe("/veterans/entrepreneurship");
    expect(VETERAN_BUSINESS_TITLE).toBe(
      "Veteran Entrepreneurship & Business Development"
    );
    expect(VETERAN_AI_PROGRAM_PATH).toBe("/veterans/ai-transition");
    for (const path of [
      "shared/veteranEntrepreneurship.ts",
      "shared/veteransAIProgram.ts",
    ])
      expect(
        path.endsWith("Home.tsx")
          ? originalNovember20HomeCopy(source(path))
          : source(path),
        path
      ).toBe(original(path));
    for (const [path, key] of [
      [
        "client/src/pages/veterans/VeteransEntrepreneurship.tsx",
        "entrepreneurship",
      ],
      ["client/src/pages/veterans/VeteransAITransition.tsx", "aiNextChapter"],
    ] as const) {
      const text = source(path);
      expect(text).toContain("HubOllieImage");
      expect(text).toMatch(
        new RegExp(`PROGRAM_OLLIES(?:\\.${key}|\\[["']${key}["']\\])`)
      );
    }
  });

  it("retains exactly 30 public roots and the original 17 exact approved aliases", () => {
    expect(PUBLIC_HUB_WEBSITE_KEYS).toHaveLength(30);
    expect(FOOTER_HUBS).toHaveLength(30);
    expect(Object.keys(HUB_SUBDOMAIN_PREFIXES)).toHaveLength(17);
    expect(getHubWebsite("veterans.abilityvillage.com")?.key).toBe("veterans");
    expect(getHubWebsite("communication.abilityvillage.com")).toBeNull();
    for (const path of [
      "shared/hubWebsiteContent.ts",
      "shared/hubWebsite.ts",
      "shared/footerHubs.ts",
      "shared/clientRouteRegistry.ts",
      "shared/canonicalUrl.ts",
      "client/src/App.tsx",
    ])
      expect(withoutNovember24StoryRoutes(source(path), path), `${path}: original routing/identity bytes`).toBe(
        original(path)
      );
  });
});

describe("HubOllieImage: reusable full-canvas DOM metadata", () => {
  it("defaults to the hero hook/eager loading, reserves 800 × 960, and supports compact lazy loading/custom hooks", () => {
    const asset = registry.getHubOllie("parents")!;
    const full = image(
      render(createElement(HubOllieImage, { asset })),
      "hub-ollie-image"
    );
    expect(full.attributes).toMatchObject({
      src: asset.src,
      alt: asset.alt,
      width: "800",
      height: "960",
      loading: "eager",
      decoding: "async",
    });
    expect(full.attributes.class).toContain("object-contain");
    expect(full.attributes.class).toContain("w-[240px]");
    expect(full.attributes.class).toContain("lg:w-[360px]");
    const compact = image(
      render(
        createElement(HubOllieImage, {
          asset,
          compact: true,
          testId: "custom-compact-ollie",
        })
      ),
      "custom-compact-ollie"
    );
    expect(compact.attributes).toMatchObject({
      src: asset.compactSrc || asset.src,
      loading: "lazy",
      decoding: "async",
    });
    expect(compact.attributes.class).toContain("object-contain");
    expect(compact.attributes.class).toContain("w-[110px]");
    expect(full.tag + compact.tag).not.toMatch(
      /object-cover|clip-path|animate-/
    );
  });

  for (const key of MAPPED_KEYS) {
    it(`${key}: automatic real hero uses its own folder asset, title, figure role, badge and original actions`, () => {
      const hub = hubWebsiteContent[key],
        asset = registry.getHubOllie(key)!;
      const html = heroFor(key),
        picture = image(html, "hub-ollie-image");
      expect(picture.attributes).toMatchObject({
        src: asset.src,
        alt: asset.alt,
        width: "800",
        height: "960",
        loading: "eager",
        decoding: "async",
      });
      expect(picture.attributes.class).toContain("object-contain");
      expect(html).toContain('data-testid="hub-image-header"');
      expect([...html.matchAll(/<h1\b/g)]).toHaveLength(1);
      expect(decode(html)).toContain(hub.name);
      const figure = html.match(/<figure\b[^>]*>[\s\S]*?<\/figure>/)?.[0];
      expect(figure).toContain('data-testid="hub-ollie-image"');
      expect(figure).toMatch(/<figcaption\b/);
      expectRole(figure!);
      const badge = getHubBadge(key);
      if (badge) {
        const badgeImage = image(figure!, `hub-badge-${key}`);
        expect(badgeImage.attributes.src).toBe(badge.src);
        expect(badgeImage.attributes.alt).toBe(badge.alt);
      } else {
        // History has no supplied registered badge; do not invent one.
        expect(figure).not.toContain(`data-testid="hub-badge-${key}"`);
      }
      expect(html).not.toContain('data-testid="hub-header-image"');
      for (const action of hub.actions)
        expect(anchors(html)).toContainEqual({
          label: action.label,
          href: action.href,
        });
      expect(anchors(html)).toContainEqual({
        label: "Need urgent support? Go straight to help",
        href: hub.crisisHref,
      });
      if (hub.landingTitle)
        expect(
          image(heroFor(key, hub.landingTitle), "hub-ollie-image").attributes
            .src
        ).toBe(asset.src);
    });
  }

  it("uses approved standard art for both gaps, preserves unrelated custom visuals and exact dental art", async () => {
    for (const key of STANDARD) {
      const html = heroFor(key);
      expect(image(html, "hub-ollie-image").attributes.src).toBe(
        HUB_STANDARD_OLLIE.src
      );
      expect(html).not.toContain('data-testid="hub-header-image"');
    }
    const custom = render(
      createElement(Hero, {
        title: "Unrelated public information",
        image: hubWebsiteContent.parents.image,
        accentColor: "#14532D",
        crisisHref: "/crisis-support",
        visual: createElement("div", {
          "data-testid": "custom-visual-preserved",
        }),
        visualCaption: "Original illustration",
      })
    );
    expect(custom).toContain('data-testid="custom-visual-preserved"');
    expect(custom).toContain("Original illustration");
    expect(custom).not.toContain('data-testid="hub-ollie-image"');
    const { OllieDentalHero } = await import(
      "../client/src/components/OllieMascot"
    );
    const dentalHTML = render(createElement(OllieDentalHero));
    const dental = image(
      dentalHTML,
      dentalHTML.includes('data-testid="ollie-dental-hero-image"')
        ? "ollie-dental-hero-image"
        : "hub-ollie-image"
    );
    expect(dental.attributes).toMatchObject({
      src: registry.getHubOllie("dentistry")!.src,
      width: "800",
      height: "960",
      loading: "eager",
    });
    expect(dental.attributes.class).toContain("w-[240px]");
    expect(dental.attributes.class).toContain("lg:w-[360px]");
    expect(dental.attributes.class).toContain("object-contain");
  });
});

describe("Hub footer variants preserve original global footer and all navigation", () => {
  for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
    it(`${key}: own compact or approved standard image, all30 links and urgent/policy destinations`, () => {
      const website = hubWebsiteContent[key],
        asset = registry.getHubOllie(key);
      const html = render(
        createElement(HubFooter, { websiteKey: key }),
        website.rootPath
      );
      const picture = image(html, "ollie-footer-image");
      expect(picture.attributes.src).toBe(
        asset ? asset.compactSrc || asset.src : OLLIE_MASCOT.compactSrc
      );
      expect(picture.attributes.loading).toBe("lazy");
      expect(picture.attributes.class).toContain("object-contain");
      expect(picture.attributes.class).toContain("w-[110px]");
      if (picture.attributes.alt === "")
        expect(picture.attributes["aria-hidden"]).toBe("true");
      else expect(picture.attributes.alt).toBe(asset?.alt ?? OLLIE_MASCOT.alt);
      const link = html.match(
        /<a\b[^>]*data-testid="ollie-footer-link"[^>]*>[\s\S]*?<\/a>/
      )?.[0];
      expect(link).toBeDefined();
      expect(decode(link!)).toMatch(
        /aria-label="[^"]*Ollie[^\"]*mascot[^\"]*"/i
      );
      expect(link).toContain(
        'href="https://abilityvillage.com/about#meet-ollie"'
      );
      expect(decode(html)).toContain(website.name);
      expectDirectory(html, key, website.rootPath);
      expect(anchors(html)).toContainEqual({
        label: "Urgent support",
        href: website.crisisHref,
      });
      for (const label of ["Privacy", "Terms", "Accessibility"])
        expect(anchors(html)).toContainEqual({
          label,
          href: "https://abilityvillage.com/about#legal",
        });
      expect(html).toContain(
        "not individualized medical, legal, or financial advice"
      );
      expect(html).toContain("not endorsements or availability");
      expect(html).not.toMatch(/object-cover|role="(?:tooltip|dialog)"/);
      expect(
        image(
          render(createElement(Footer), website.rootPath),
          "ollie-footer-image"
        ).attributes.src
      ).toBe(picture.attributes.src);
    });
  }

  it("keeps the exact veterans alias own-root links, while central footer/Home/About keep the one original global mascot", () => {
    vi.stubGlobal("window", {
      location: { hostname: "veterans.abilityvillage.com" },
    });
    const alias = render(createElement(HubFooter, { websiteKey: "veterans" }));
    expectDirectory(alias, "veterans", "/");
    expect(decode(alias)).toContain(
      'aria-label="Veterans & Military Families website home"'
    );
    expect(anchors(alias)).toContainEqual({ label: "Website home", href: "/" });
    vi.stubGlobal("window", undefined);
    for (const path of ["/", "/about", "/contact"]) {
      const html = render(createElement(Footer), path);
      expect(image(html, "ollie-footer-image").attributes.src).toBe(
        OLLIE_MASCOT.compactSrc
      );
      expectDirectory(html);
      expect(html).toContain('href="/about#meet-ollie"');
    }
    for (const path of [
      "client/src/pages/Home.tsx",
      "client/src/pages/About.tsx",
    ])
      expect(
        path.endsWith("Home.tsx")
          ? originalNovember20HomeCopy(source(path))
          : source(path),
        path
      ).toBe(original(path));
    expect(source("shared/ollieMascot.ts")).toContain(
      'export { OLLIE_MASCOT } from "./ollieMascotBase"'
    );
    const model = source("shared/ollieMascotBase.ts");
    const parsed = ts.createSourceFile(
      "mascot.ts",
      model,
      ts.ScriptTarget.Latest,
      true
    );
    const declarations: ts.VariableDeclaration[] = [];
    const visit = (node: ts.Node) => {
      if (
        ts.isVariableDeclaration(node) &&
        node.name.getText(parsed) === "OLLIE_MASCOT"
      )
        declarations.push(node);
      ts.forEachChild(node, visit);
    };
    visit(parsed);
    expect(declarations).toHaveLength(1);
    expect(declarations[0].getText(parsed)).toContain(OLLIE_MASCOT.src);
    expect(declarations[0].getText(parsed)).toContain(OLLIE_MASCOT.compactSrc);
  });

  it("adds no tracking, storage writes, popups, forms, generated artwork or invented hostnames to the new registry/image component", () => {
    for (const path of [
      "shared/hubOllies.ts",
      "client/src/components/HubOllieImage.tsx",
    ]) {
      const text = source(path);
      expect(text, path).not.toMatch(
        /\b(?:localStorage|sessionStorage|indexedDB|sendBeacon|fetch|XMLHttpRequest|WebSocket|gtag|dataLayer|setInterval|setTimeout)\b/
      );
      expect(text, path).not.toMatch(
        /<\s*(?:form|input|textarea|select|iframe|video|audio)\b|autoFocus|autofocus|role=["'](?:tooltip|dialog)|framer-motion|animate-|@keyframes|dangerouslySetInnerHTML|useMutation|trpc\.|onSubmit|onClick/
      );
      expect(text, path).not.toMatch(/object-cover|\b(?:fixed|sticky)\b/);
    }
  });
});
