import { originalNovember20HomeCopy } from "./november20HomeCopyTestHelper";
import * as React from "react";
import { createElement } from "react";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { Router } from "wouter";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { PUBLIC_HUB_WEBSITE_KEYS, hubWebsiteContent } from "../shared/hubWebsiteContent";

// The newsletter belongs to the existing footer, not to this mascot change.
vi.mock("../client/src/components/NewsletterSignup", () => ({
  default: () => createElement("div", { "data-testid": "original-newsletter-preserved" }),
}));
beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

const root = fileURLToPath(new URL("../", import.meta.url));
const source = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
// Freeze the actual pre-mascot checkpoint so future saves cannot move the baseline.
const BASELINE_REVISION = "77f88329d5e8ff76c2fdb0e5372716a5a38995c7";
const original = (path: string) => execFileSync("git", ["show", `${BASELINE_REVISION}:${path}`], { cwd: root, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
const parsed = (text: string) => ts.createSourceFile("safeguard.tsx", text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
function nodes<T extends ts.Node>(text: string, predicate: (node: ts.Node) => node is T): T[] {
  const found: T[] = [];
  const visit = (node: ts.Node) => { if (predicate(node)) found.push(node); ts.forEachChild(node, visit); };
  visit(parsed(text));
  return found;
}
function section(text: string, marker: string) {
  const found = nodes(text, ts.isJsxElement).filter(node => node.openingElement.tagName.getText() === "section" && node.getText().includes(marker));
  expect(found.length, `Existing section containing ${marker}`).toBeGreaterThan(0);
  return found.sort((a, b) => a.getWidth() - b.getWidth())[0].getText();
}
function declaration(text: string, name: string) {
  const found = nodes(text, ts.isVariableDeclaration).find(node => node.name.getText() === name);
  expect(found, `Existing declaration ${name}`).toBeDefined();
  return found!.getText();
}
function logoLink(text: string) {
  const found = nodes(text, ts.isJsxElement).filter(node => node.openingElement.tagName.getText() === "Link" && /<AbilityVillageLogo\b/.test(node.getText()));
  expect(found).toHaveLength(1);
  return found[0].getText();
}
const render = (element: React.ReactElement, path = "/") => renderToStaticMarkup(createElement(Router, { ssrPath: path }, element));
const imgTag = (html: string, hook: string) => {
  const tag = [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]).find(tag => tag.includes(`data-testid="${hook}"`));
  expect(tag, `Image hook ${hook}`).toBeDefined();
  return tag!;
};
const managedWebP = (url: string) => {
  const parsedURL = new URL(url, "https://abilityvillage.com");
  expect(parsedURL.origin).toBe("https://abilityvillage.com");
  expect(parsedURL.pathname).toMatch(/^\/manus-storage\/[^/]+\.webp$/i);
  expect(parsedURL.search).toBe("");
  expect(parsedURL.hash).toBe("");
  expect(url).not.toMatch(/(?:data:|blob:|upload\/|pasted_file|\.png|\.svg)/i);
};

// Dynamic imports let unchanged-source safeguards report independently if the
// parent has not finished creating the two runtime mascot modules yet.
let mascot: typeof import("../shared/ollieMascot").OLLIE_MASCOT;
let Introduction: typeof import("../client/src/components/OllieMascot").default;
let Compact: typeof import("../client/src/components/OllieMascot").OllieMascotFooter;

describe("Ollie the Otter: supplied artwork, four restrained placements", () => {
  beforeAll(async () => {
    ({ OLLIE_MASCOT: mascot } = await import("../shared/ollieMascot"));
    ({ default: Introduction, OllieMascotFooter: Compact } = await import("../client/src/components/OllieMascot"));
  });

  it("uses distinct managed WebP assets and the supplied November20 800 × 966 proportional canvas", () => {
    expect(mascot.name).toBe("Ollie the Otter");
    expect(mascot.role).toBe("Ability Village mascot");
    expect(mascot.width).toBe(800);
    expect(mascot.height).toBe(966);
    managedWebP(mascot.src);
    managedWebP(mascot.compactSrc);
    expect(mascot.compactSrc).not.toBe(mascot.src);
    expect(mascot.alt).toMatch(/Ollie the Otter/i);
    expect(mascot.alt).toMatch(/Ability Village/i);
    expect(mascot.alt).toMatch(/mascot/i);
    expect(mascot.alt.length).toBeGreaterThan(25);
  });

  it("introduces Ollie with a descriptive, uncropped, dimension-reserved image and original inclusive welcome", () => {
    const html = render(createElement(Introduction));
    expect(html).toContain('id="meet-ollie"');
    expect(html).toContain('data-testid="ollie-introduction"');
    expect(html).toMatch(/<h[23]\b[^>]*>\s*Meet Ollie the Otter\s*<\/h[23]>/);
    expect(html).toContain("Ability Village mascot");
    const image = imgTag(html, "ollie-mascot-image");
    expect(image).toContain('width="800"');
    expect(image).toContain('height="966"');
    expect(image).toContain("object-contain");
    expect(image).toContain('loading="lazy"');
    expect(image).toContain('decoding="async"');
    expect(image).toContain(`src="${mascot.src}"`);
    expect(image).toContain(`alt="${mascot.alt.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`);
    expect(html).not.toMatch(/object-cover|<form\b|<input\b|<iframe\b|<video\b/i);
    const copy = [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(match => match[1].replace(/<[^>]*>/g, " ")).join(" ");
    expect(copy).toMatch(/welcome|belong|at your (?:own )?pace|next step|here for/i);
    expect(copy).toMatch(/adults?|self[- ]advocates?|veterans?|caregivers?|people of all ages|every age|all ages/i);
    expect(copy).not.toMatch(/(?:little ones only|just for kids|children only|magical cure|guaranteed|medical advice)/i);
    const existingCopy = [source("client/src/pages/Home.tsx"), source("client/src/pages/About.tsx")];
    const welcomeParagraphs = [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(match => match[1].replace(/<[^>]*>/g, "").trim()).filter(text => /welcome|belong|at your (?:own )?pace|next step|here for/i.test(text));
    expect(welcomeParagraphs.length).toBeGreaterThan(0);
    for (const paragraph of welcomeParagraphs) for (const existing of existingCopy) expect(existing).not.toContain(paragraph);
    expect(render(createElement(Introduction, { id: "home-ollie" }))).toContain('id="home-ollie"');
  });

  it("keeps the compact footer mark a normal accessible link, not a floating badge", () => {
    const html = render(createElement(Compact, { href: "/about#meet-ollie" }));
    expect(html).toMatch(/<a\b[^>]*data-testid="ollie-footer-link"/);
    expect(html).toContain('href="/about#meet-ollie"');
    expect(html).toContain("Meet Ollie the Otter");
    expect(html).toContain("Ability Village mascot");
    const image = imgTag(html, "ollie-footer-image");
    expect(image).toContain(`src="${mascot.compactSrc}"`);
    expect(image).toContain("object-contain");
    expect(image).toContain('alt="');
    // Repeated compact artwork may be decorative because adjacent link text
    // already supplies both Ollie's name and role to assistive technology.
    if (image.includes('alt=""')) expect(image).toContain('aria-hidden="true"');
    expect(html).not.toMatch(/object-cover|<svg\b|\bfixed\b|\bsticky\b|animate-|target="_blank"|role="button"/);
  });

  it("adds exactly Home, About, MainFooter and HubWebsiteFooter, in the requested content order", () => {
    const home = source("client/src/pages/Home.tsx");
    const about = source("client/src/pages/About.tsx");
    expect(home.match(/<OllieMascot\b/g)).toHaveLength(1);
    expect(about.match(/<OllieMascot\b/g)).toHaveLength(1);
    expect(home).toMatch(/<OllieMascot\s+id=["']home-ollie["']/);
    expect(about).toMatch(/<OllieMascot(?:\s+id=["']meet-ollie["'])?\s*\/>/);
    const homePlacement = home.indexOf("<OllieMascot");
    const primary = section(home, "home-primary-actions-heading");
    expect(homePlacement).toBeGreaterThan(home.indexOf(primary) + primary.length);
    expect(homePlacement).toBeLessThan(home.indexOf('id="featured-hubs-heading"'));
    const aboutPlacement = about.indexOf("<OllieMascot");
    expect(aboutPlacement).toBeGreaterThan(about.indexOf("One community. Many needs. A clearer path forward."));
    expect(aboutPlacement).toBeLessThan(about.indexOf("{/* Team photos */}"));
    const main = source("client/src/components/Footer.tsx");
    const hub = source("client/src/components/HubWebsiteFooter.tsx");
    expect(main.match(/<OllieMascotFooter\b/g)).toHaveLength(1);
    expect(hub.match(/<OllieMascotFooter\b/g)).toHaveLength(1);
    expect(main).toMatch(/<OllieMascotFooter\s+href=["']\/about#meet-ollie["']/);
    expect(hub).toMatch(/<OllieMascotFooter\s+href=["']https:\/\/abilityvillage\.com\/about#meet-ollie["']/);
  });

  it("retains original footer directories, urgent destinations, logo and policies", async () => {
    const { default: Footer } = await import("../client/src/components/Footer");
    const { default: HubFooter } = await import("../client/src/components/HubWebsiteFooter");
    const { ABILITY_VILLAGE_LOGO } = await import("../shared/abilityVillageBrand");
    const main = render(createElement(Footer));
    expect(main).toContain('href="/about#meet-ollie"');
    expect(main).toContain('href="/crisis-support"');
    expect(main).toContain('data-testid="original-newsletter-preserved"');
    expect(main).toContain(ABILITY_VILLAGE_LOGO.src);
    expect(main).toContain('aria-label="Ability Village home"');
    expect(FOOTER_HUBS).toHaveLength(30);
    for (const hub of FOOTER_HUBS) expect(main).toContain(`href="${hub.href}"`);
    for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
      const website = hubWebsiteContent[key];
      const html = render(createElement(HubFooter, { websiteKey: key }), website.rootPath);
      expect(html, key).toContain('href="https://abilityvillage.com/about#meet-ollie"');
      expect(html, key).toContain('data-testid="ollie-footer-link"');
      expect(html, key).toContain(ABILITY_VILLAGE_LOGO.src);
      expect(html, key).toContain(`href="${website.crisisHref}"`);
      for (const hub of FOOTER_HUBS) expect(html, `${key} retains ${hub.key}`).toContain(`href="${hub.key === key ? website.rootPath : hub.href}"`);
      for (const policy of ["Privacy", "Terms", "Accessibility"]) expect(html, key).toContain(policy);
    }
  });

  it("uses only a restrained, closed native disclosure for the original non-personalized tip", () => {
    const html = render(createElement(Introduction));
    const tip = html.match(/<details\b[^>]*data-testid="ollie-tip"[^>]*>[\s\S]*?<\/details>/)?.[0];
    expect(tip).toBeDefined();
    expect(tip!.split(">", 1)[0]).not.toMatch(/\bopen(?:=|\s|$)/);
    const summary = tip!.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/)?.[1].replace(/<svg\b[\s\S]*?<\/svg>/g, "").replace(/<[^>]*>/g, "").trim();
    expect(summary).toBe("A tip from Ollie");
    expect(tip).toMatch(/start here|start with your situation/i);
    expect(tip).not.toMatch(/based on your|we (?:know|tracked)|your diagnosis|personalized|guarantee/i);
    expect(html).not.toMatch(/role="(?:tooltip|dialog)"|aria-live=|autoFocus|autofocus/);
  });

  it("uses a separate managed dental image and source-neutral closed preparation disclosure", async () => {
    const { OLLIE_DENTAL_MASCOT } = await import("../shared/ollieMascot");
    const { OllieDentalTip } = await import("../client/src/components/OllieMascot");
    managedWebP(OLLIE_DENTAL_MASCOT.src);
    expect(OLLIE_DENTAL_MASCOT.src).not.toBe(mascot.src);
    expect(OLLIE_DENTAL_MASCOT).toMatchObject({ width: 320, height: 384 });
    expect(OLLIE_DENTAL_MASCOT.alt).toMatch(/Ollie the Otter.*toothbrush.*Dental/i);
    const html = render(createElement(OllieDentalTip));
    expect(html).toContain('id="ollie-dental-tip"');
    expect(html).toContain('data-testid="ollie-dental-tip"');
    const image = imgTag(html, "ollie-dental-image");
    expect(image).toContain(`src="${OLLIE_DENTAL_MASCOT.src}"`);
    expect(image).toContain('width="320"');
    expect(image).toContain('height="384"');
    expect(image).toContain("object-contain");
    expect(image).toContain("w-28");
    expect(image).toContain('loading="lazy"');
    expect(image).toContain('decoding="async"');
    const details = html.match(/<details\b[^>]*data-testid="ollie-dental-tip-disclosure"[^>]*>/)?.[0];
    expect(details).toBeDefined();
    expect(details).not.toMatch(/\bopen(?:=|\s|>)/);
    expect(html).toContain("A dental-visit tip from Ollie");
    expect(html).toMatch(/communication|sensory|mobility/);
    expect(html).toMatch(/availability, costs, and insurance directly/);
    expect(html).not.toMatch(/guarantee|cure|we recommend (?:sedation|treatment)|personalized|<form\b|object-cover/i);
  });

  it("uses high-resolution dental Ollie inside the real hero, with the registered badge and actions retained", async () => {
    const { OLLIE_DENTAL_MASCOT: dental } = await import("../shared/ollieMascot");
    const { OllieDentalHero } = await import("../client/src/components/OllieMascot");
    const { default: Hero } = await import("../client/src/components/HubWebsiteHero");
    const hub = Object.values(hubWebsiteContent).find(item => item.rootPath === "/dentistry")!;
    managedWebP(dental.heroSrc);
    const html = render(createElement(Hero, { title: hub.name, image: hub.image, imageAlt: hub.imageAlt, accentColor: hub.accentColor, crisisHref: "/dentistry/crisis-support#crisis-guide", actions: hub.actions, visual: createElement(OllieDentalHero), visualCaption: "Meet Ollie the Otter · Ability Village mascot" }));
    const image = imgTag(html, "ollie-dental-hero-image");
    expect(image).toContain(`src="${dental.heroSrc}"`);
    expect(image).toContain('width="800"');
    expect(image).toContain('height="960"');
    expect(image).toContain("object-contain");
    expect(image).toContain("w-[240px]");
    expect(image).toContain("lg:w-[360px]");
    expect(image).toContain('loading="eager"');
    expect(html).toContain('data-testid="hub-image-header"');
    expect(html).toContain('data-testid="hub-badge-dentistry"');
    for (const action of hub.actions) expect(html).toContain(action.href);
  });

  it("keeps ordinary hub photos and captions when no distinct Ollie is supplied", async () => {
    const { default: Hero } = await import("../client/src/components/HubWebsiteHero");
    const hub = hubWebsiteContent.technology;
    const html = render(createElement(Hero, { title: "An unrelated information page", image: hub.image, imageAlt: hub.imageAlt, accentColor: hub.accentColor, crisisHref: "/crisis-support", actions: hub.actions }));
    expect(html).toContain('data-testid="hub-header-image"');
    expect(html).toContain(`src="${hub.image}"`);
    expect(html).toContain("Illustrative image · A welcoming space to take your next step.");
    expect(html).not.toContain("ollie-dental-hero-image");
    expect(source("client/src/components/PageLayout.tsx")).toContain("visual={heroVisual} visualCaption={heroVisualCaption}");
  });

  it("permits only scoped hash-anchor focus and does not steal active control focus", () => {
    const text = source("client/src/components/OllieMascot.tsx");
    expect(text).toContain('window.location.hash !== `#${id}`');
    expect(text).toContain('active.matches("input, textarea, select, button, summary")');
    expect(text).toContain("target.focus({ preventScroll: true })");
    expect(text).toContain('window.addEventListener("hashchange", focusAnchor)');
    expect(text).toContain('window.removeEventListener("hashchange", focusAnchor)');
    expect(text).toContain("cancelAnimationFrame(frame)");
    expect(text).toContain("scroll-mt-40");
    expect(text).not.toMatch(/autofocus|autoFocus|role="(?:tooltip|dialog)"/);
  });

  it("adds no mascot forms, tracking, storage, animation, external badges or AI behavior", () => {
    const component = source("client/src/components/OllieMascot.tsx");
    const model = source("shared/ollieMascot.ts");
    for (const text of [component, model]) {
      expect(text).not.toMatch(/<\s*(?:form|input|textarea|select|iframe|svg|video|audio)\b/i);
      // requestAnimationFrame schedules the explicitly requested anchor focus;
      // it is not a visual animation loop and is separately scoped above.
      expect(text).not.toMatch(/\b(?:localStorage|sessionStorage|indexedDB|sendBeacon|fetch|XMLHttpRequest|WebSocket|gtag|dataLayer|analytics|setInterval)\b/);
      expect(text).not.toMatch(/(?:framer-motion|animate-|@keyframes|useMutation|trpc\.|dangerouslySetInnerHTML|onSubmit|onClick|AIChat|<motion\.)/);
      expect(text).not.toMatch(/\b(?:position:\s*["']?(?:fixed|sticky)|fixed|sticky)\b/);
      expect(text).not.toContain("object-cover");
    }
  });
});

describe("Ollie additive-change preservation safeguards (HEAD byte baseline)", () => {
  it("preserves the homepage hero/video/poster and original three primary paths byte for byte", () => {
    const path = "client/src/pages/Home.tsx", current = originalNovember20HomeCopy(source(path)), baseline = original(path);
    for (const marker of ["home-hero-video-heading", "home-primary-actions-heading"]) expect(section(current, marker), marker).toBe(section(baseline, marker));
    const featured = section(current, "featured-hubs-heading").replace(/^[ \t]*<div className="mb-12">\s*<OllieMascot id="home-ollie" \/>\s*<\/div>\n/m, "");
    expect(featured).toBe(section(baseline, "featured-hubs-heading"));
    for (const name of ["PRIMARY_PATHS", "FEATURED_HUB_IDS", "FEATURED_HUBS"]) expect(declaration(current, name), name).toBe(declaration(baseline, name));
    const heroImage = (text: string) => nodes(text, ts.isJsxSelfClosingElement).find(node => node.tagName.getText() === "img" && node.getText().includes("src={heroImage}"))?.getText();
    expect(heroImage(current)).toBeDefined();
    expect(heroImage(current)).toBe(heroImage(baseline));
  });

  it("preserves original footer logo links and navigation, allowing only the compact-row layout", () => {
    const comparable = (text: string) => text.replace(" min-w-0 max-w-[200px] flex-1", " max-w-[200px]").replace(/\s+/g, " ").trim();
    for (const path of ["client/src/components/Footer.tsx", "client/src/components/HubWebsiteFooter.tsx"]) expect(comparable(logoLink(source(path))), path).toBe(comparable(logoLink(original(path))));
    expect(declaration(source("client/src/components/Footer.tsx"), "footerGroups")).toBe(declaration(original("client/src/components/Footer.tsx"), "footerGroups"));
    expect(declaration(source("client/src/components/HubWebsiteFooter.tsx"), "mainSiteLinks")).toBe(declaration(original("client/src/components/HubWebsiteFooter.tsx"), "mainSiteLinks"));
  });

  it("adds only approved dental mascot hero/tip content, preserving original title/providers/workbook/filters", () => {
    const path = "client/src/pages/Dentistry.tsx", text = source(path);
    expect(text.match(/<OllieDentalTip\b/g)).toHaveLength(1);
    const planning = section(text, "sensory-dentist-start-heading");
    expect(planning.indexOf("<OllieDentalTip")).toBeGreaterThan(0);
    expect(planning.indexOf("<OllieDentalTip")).toBeLessThan(planning.indexOf('className="grid gap-0'));
    expect(text.match(/heroVisual=\{<OllieDentalHero \/>\}/g)).toHaveLength(1);
    const stripped = text.replace(/^import \{ OllieDentalTip, OllieDentalHero \} from "@\/components\/OllieMascot";\n/m, "")
      .replace(/^[ \t]*heroVisual=\{<OllieDentalHero \/>\}\n/m, "")
      .replace(/^[ \t]*heroVisualCaption="Meet Ollie the Otter · Ability Village’s mascot in the Dental Hub\."\n/m, "")
      .replace(/^[ \t]*<div className="p-5 pb-0 sm:p-7 sm:pb-0"><OllieDentalTip \/><\/div>\n/m, "");
    // Parent normalized indentation at the insertion boundary; all tokens and
    // all original non-whitespace content otherwise remain byte-identical.
    expect(stripped.replace(/\s+/g, " ").trim()).toBe(original(path).replace(/\s+/g, " ").trim());
  });

  it("preserves main-menu icon and wordmark, allowing the approved contrast and decorative-icon accessibility fixes", () => {
    const baseline = original("client/src/components/Header.tsx");
    const current = source("client/src/components/MainNavigation.tsx");
    const compact = (text: string) => text.replace(/>\s+</g, "><").replace(/\s+/g, " ").trim();
    const originalAccessibleArtwork = (text: string) => text.replace('<Accessibility aria-hidden="true"', '<Accessibility').replace('text-[#a94d00]', 'text-[oklch(0.72_0.15_55)]');
    for (const marker of ["<Accessibility", "<span className=\"text-[oklch(0.48_0.12_192)]\">Ability</span>"]) {
      const select = (text: string) => nodes(text, ts.isJsxElement).filter(node => node.openingElement.tagName.getText() === "span" && node.getText().includes(marker)).sort((a, b) => a.getWidth() - b.getWidth())[0]?.getText();
      expect(select(current), marker).toBeDefined();
      expect(compact(originalAccessibleArtwork(select(current)!))).toBe(compact(select(baseline)!));
    }
  });

  it("leaves logo, AI/accessibility icons, hub badges, routes, SEO, privacy and database modules untouched; stacked menu is separately verified", () => {
    const files = [
            "client/src/components/DashboardLayout.tsx", "client/src/components/AbilityVillageLogo.tsx",
      "shared/abilityVillageBrand.ts", "client/src/components/AIChatBox.tsx",
      "client/src/components/HubVisualMark.tsx", "client/src/components/SEO.tsx",
      "client/src/components/FooterHubDirectory.tsx", "shared/footerHubs.ts", "shared/hubNavigation.ts",
      "client/src/App.tsx", "shared/clientRouteRegistry.ts", "shared/canonicalUrl.ts",
      "shared/hubWebsite.ts", "shared/hubWebsiteContent.ts", "client/index.html",
      "server/routers.ts", "server/_core/storageProxy.ts", "server/storage.ts", "drizzle/schema.ts",
    ];
    for (const path of files) {
      expect(source(path), `${path}: original complete bytes must remain unchanged`).toBe(original(path));
      expect(source(path), `${path}: no mascot insertion`).not.toMatch(/OllieMascot|OLLIE_MASCOT|ollie-(?:mascot|footer|introduction)/);
    }
  });
});
