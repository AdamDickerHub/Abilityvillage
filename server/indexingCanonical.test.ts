import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { CANONICAL_SITE_ORIGIN, getCanonicalUrl } from "../shared/canonicalUrl";
import { getRobotsPolicy } from "../shared/publicIndexingPolicy";
import { getHubPageTitles } from "../shared/hubTitles";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { getHubWebsiteSummaryForRoot } from "../shared/hubWebsiteIndex";
import { SEO_KEYWORD_OVERRIDES } from "../shared/seoKeywordTitles";
import { getHubShareCard } from "../shared/hubShareCards";

const root = resolve(import.meta.dirname, "..");
const source = (path: string) => readFileSync(resolve(root, path), "utf8");
const aliases = [
  ["parents", "/parents"], ["caregivers", "/caregivers"],
  ["neurodiversity", "/self-advocates"], ["fostering", "/foster-care"],
  ["veterans", "/veterans"], ["education", "/education"],
  ["benefits", "/funding"], ["advocacy", "/advocates"], ["dental", "/dentistry"],
  ["womenshealth", "/womens-health"], ["menshealth", "/mens-health"],
  ["travel", "/medical-tourism"], ["housing", "/housing"],
  ["assistivetech", "/technology"], ["volunteer", "/volunteers"],
  ["stories", "/history"], ["newcomers", "/new-roots"],
] as const;

// An isolated head-only document is sufficient for these real metadata effects.
// No shared browser, application server, backend, or data mutations are involved.
class HeadElement {
  attributes: Record<string, string> = {};
  textContent = "";
  constructor(readonly tagName: string, private owner: HeadDocument) {}
  setAttribute(name: string, value: string) { this.attributes[name] = value; }
  getAttribute(name: string) { return this.attributes[name] ?? null; }
  set id(value: string) { this.setAttribute("id", value); }
  get id() { return this.attributes.id; }
  set rel(value: string) { this.setAttribute("rel", value); }
  set href(value: string) { this.setAttribute("href", value); }
  get href() { return this.attributes.href; }
  set type(value: string) { this.setAttribute("type", value); }
  remove() { this.owner.elements = this.owner.elements.filter(element => element !== this); }
}
class HeadDocument {
  title = "";
  elements: HeadElement[] = [];
  head = { appendChild: (element: HeadElement) => { this.elements.push(element); return element; } };
  createElement(tag: string) { return new HeadElement(tag, this); }
  querySelectorAll(selector: string) {
    const match = /^(\w+)\[([\w-]+)(?:="([^"]*)")?\]$/.exec(selector);
    if (!match) throw new Error(`Unsupported test selector: ${selector}`);
    const elements = this.elements.filter(element => element.tagName === match[1]
      && element.getAttribute(match[2]) !== null
      && (match[3] === undefined || element.getAttribute(match[2]) === match[3]));
    return Object.assign(elements, { item: (index: number) => elements[index] ?? null });
  }
  querySelector(selector: string) { return this.querySelectorAll(selector).item(0); }
  getElementById(id: string) { return this.elements.find(element => element.id === id) ?? null; }
}

function effectHarness(requestUrl: string) {
  const document = new HeadDocument();
  const window = { location: new URL(requestUrl) };
  const effects: Array<() => void | (() => void)> = [];
  const react = {
    useEffect: (effect: () => void | (() => void)) => { effects.push(effect); },
    useMemo: (factory: () => unknown) => factory(),
  };
  const canonical = { CANONICAL_SITE_ORIGIN, getCanonicalUrl };
  const jsx = (component: unknown, props: unknown, ...children: unknown[]) => ({ component, props, children });
  function load(path: string, mocks: Record<string, unknown> = {}) {
    const code = ts.transpileModule(source(path), { compilerOptions: {
      module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, jsxFactory: "jsx", jsxFragmentFactory: "jsx", target: ts.ScriptTarget.ES2022,
    }, fileName: path }).outputText;
    const module = { exports: {} as Record<string, any> };
    const imports: Record<string, unknown> = {
      react, "@shared/canonicalUrl": canonical,
      "@shared/publicIndexingPolicy": { getRobotsPolicy },
      "@shared/hubTitles": { getHubPageTitles },
      "@shared/hubWebsiteIndex": { getHubWebsiteSummaryForRoot },
      "@shared/seoKeywordTitles": { SEO_KEYWORD_OVERRIDES },
      "@shared/hubShareCards": { getHubShareCard }, ...mocks,
    };
    const require = (name: string) => {
      if (!(name in imports)) throw new Error(`Missing isolated import ${name}`);
      return imports[name];
    };
    new Function("require", "exports", "module", "document", "window", "jsx", code)(require, module.exports, module, document, window, jsx);
    return module.exports;
  }
  const seoModule = load("client/src/components/SEO.tsx");
  const SEO = seoModule.default;
  const fitTitle = seoModule.fitTitle as (title: string) => string;
  function applySEO(props: Record<string, unknown> = {}) {
    SEO(props);
    effects.splice(0).forEach(effect => effect());
  }
  const meta = (name: string, attr = "property") => document.querySelector(`meta[${attr}="${name}"]`)?.getAttribute("content");
  const canonicals = () => document.querySelectorAll('link[rel="canonical"]');
  const seedCanonical = (href = "https://abilityvillage.com") => {
    const element = document.createElement("link"); element.rel = "canonical"; element.href = href; document.head.appendChild(element);
  };
  return { document, window, load, effects, applySEO, meta, canonicals, seedCanonical, fitTitle };
}

describe("shared canonical metadata policy", () => {
  it.each([
    ["/directory", "/directory"],
    ["/directory?type=Professional&region=usa&state=New+York&city=Utica", "/directory"],
    ["/directory?city=Utica&state=New+York&type=Professional&region=usa", "/directory"],
    ["/directory?utm_source=share&gclid=tracking", "/directory"],
    ["/directory?q=autism&profession=Dentist&insurance=Medicaid", "/directory"],
    ["/directory?sort=distance&nearby=1&radius=80&unknown=yes&page=2", "/directory"],
    ["/parents/", "/parents"], ["/parents/?utm_campaign=test#start", "/parents"],
    ["/conditions//adhd", "/conditions/adhd"], ["/conditions/adhd//", "/conditions/adhd"],
    ["//conditions//adhd", "/conditions/adhd"], ["/support-hubs/?source=menu", "/hubs"],
    ["/events", "/events"], ["/iep", "/iep"],
    ["https://parents.abilityvillage.com/blog/example?utm_source=test#section", "/blog/example"],
    ["http://other.example/education/safety/?q=one", "/education/safety"],
    ["javascript:alert(1)", "/javascript:alert(1)"],
  ])("normalizes %s to the approved metadata identity without changing the input", (input, expected) => {
    expect(getCanonicalUrl(input)).toBe(`${CANONICAL_SITE_ORIGIN}${expected}`);
  });

  it.each(aliases)("maps only the approved %s alias root to %s", (prefix, pathname) => {
    const request = `https://${prefix}.abilityvillage.com/?utm_source=share#start`;
    expect(getCanonicalUrl(undefined, request)).toBe(`${CANONICAL_SITE_ORIGIN}${pathname}`);
    expect(getCanonicalUrl("/", request)).toBe(`${CANONICAL_SITE_ORIGIN}${pathname}`);
    expect(getCanonicalUrl("/blog/example", request)).toBe(`${CANONICAL_SITE_ORIGIN}/blog/example`);
  });

  it.each(["gardening", "dentistry", "www.parents", "parents.abilityvillage.com.evil"])("does not invent an alias root for %s", prefix => {
    expect(getCanonicalUrl(undefined, `https://${prefix}.abilityvillage.com/`)).toBe(`${CANONICAL_SITE_ORIGIN}/`);
  });

  it("defaults a missing URL to the actual path, not the homepage", () => {
    expect(getCanonicalUrl(undefined, "https://dental.abilityvillage.com/editors/article?draft=1"))
      .toBe(`${CANONICAL_SITE_ORIGIN}/editors/article`);
    expect(getCanonicalUrl("not a valid URL\u0000", "https://abilityvillage.com/directory").startsWith(CANONICAL_SITE_ORIGIN)).toBe(true);
  });
});

describe("actual shared SEO effects", () => {
  it("reuses one canonical, removes duplicates and preserves the visitor's filters", () => {
    const request = "https://parents.abilityvillage.com/directory?type=Organization&q=autism&state=NY&sort=distance&nearby=1";
    const h = effectHarness(request);
    h.seedCanonical(); h.seedCanonical("https://parents.abilityvillage.com/directory?q=old");
    h.applySEO({ title: "New York Organizations", url: "/directory?type=Organization&state=NY" });
    expect(h.canonicals()).toHaveLength(1);
    expect(h.canonicals()[0].href).toBe(`${CANONICAL_SITE_ORIGIN}/directory`);
    expect(h.meta("og:url")).toBe(`${CANONICAL_SITE_ORIGIN}/directory`);
    expect(h.window.location.href).toBe(request);
    h.applySEO({ title: "Utica Organizations", url: "/directory?type=Organization&city=Utica" });
    expect(h.canonicals()).toHaveLength(1);
    expect(h.canonicals()[0].href).toBe(`${CANONICAL_SITE_ORIGIN}/directory`);
    expect(h.window.location.href).toBe(request);
  });

  it.each([
    ["/admin", "noindex, nofollow"], ["/editors/article?draft=1", "noindex, nofollow"],
    ["/account", "noindex, nofollow"], ["/cms-preview/sample", "noindex, nofollow"],
    ["/my-listing", "noindex, nofollow"], ["/claim-listing/123", "noindex, nofollow"],
    ["/caregivers/plan/shared/private-token", "noindex, nofollow"],
    ["/tools/speech-progress-tracker/share/private-token", "noindex, nofollow"],
    ["/veterans/directory/submit", "noindex, follow"], ["/embed/dental-access-petition", "noindex, follow"],
  ])("keeps actual private route %s restricted despite caller public URL", (pathname, robots) => {
    const h = effectHarness(`https://abilityvillage.com${pathname}`);
    h.applySEO({ title: "Workspace", url: "/directory" });
    expect(h.meta("robots", "name")).toBe(robots);
    h.applySEO({ url: "/" });
    expect(h.meta("robots", "name")).toBe(robots);
  });

  it.each([
    [{}, "index, follow"], [{ noindex: true }, "noindex, nofollow"],
    [{ noindex: false, followLinks: true }, "index, follow"],
    [{ noindex: false, followLinks: false }, "index, nofollow"],
    [{ noindex: true, followLinks: true }, "noindex, follow"],
    [{ noindex: true, followLinks: false }, "noindex, nofollow"],
  ])("honors public CMS index and follow settings %j", (props, robots) => {
    const h = effectHarness("https://abilityvillage.com/public-cms-page");
    h.applySEO(props);
    expect(h.meta("robots", "name")).toBe(robots);
    h.window.location = new URL("https://abilityvillage.com/cms-preview/public-cms-page");
    h.applySEO(props);
    expect(h.meta("robots", "name")).toBe("noindex, nofollow");
  });

  it("preserves explicit noindex, resets public robots, and restores privacy after navigation", () => {
    const h = effectHarness("https://abilityvillage.com/admin/articles");
    h.applySEO({ url: "/directory" });
    expect(h.meta("robots", "name")).toBe("noindex, nofollow");
    h.window.location = new URL("https://abilityvillage.com/conditions/adhd");
    h.applySEO();
    expect(h.meta("robots", "name")).toBe("index, follow");
    expect(h.canonicals()[0].href).toBe(`${CANONICAL_SITE_ORIGIN}/conditions/adhd`);
    h.applySEO({ noindex: true });
    expect(h.meta("robots", "name")).toBe("noindex, nofollow");
    h.window.location = new URL("https://abilityvillage.com/editors");
    h.applySEO();
    expect(h.meta("robots", "name")).toBe("noindex, nofollow");
  });

  it.each(Object.values(hubWebsiteContent))("preserves $key hub titles, images, dimensions and branding", hub => {
    const h = effectHarness(`https://abilityvillage.com${hub.rootPath}/?utm_source=share`);
    h.applySEO({ title: "Caller title", image: "/unused.jpg", imageWidth: 1, imageHeight: 2 });
    // Keyword overrides win over the hub's own SEO title, and long titles are trimmed for search results.
    const expectedTitle = SEO_KEYWORD_OVERRIDES[hub.rootPath]?.title ?? getHubPageTitles(hub.rootPath)?.seoTitle;
    expect(h.document.title).toBe(h.fitTitle(expectedTitle!));
    // Hubs with an ad series share that series' 1200x628 card instead of their page artwork.
    const card = getHubShareCard(hub.rootPath);
    expect(h.meta("og:image")).toBe(`${CANONICAL_SITE_ORIGIN}${card?.src ?? hub.image}`);
    expect(h.meta("og:image:width")).toBe(String(card?.width ?? hub.imageWidth ?? 1440));
    expect(h.meta("og:image:height")).toBe(String(card?.height ?? hub.imageHeight ?? 960));
    expect(h.meta("og:site_name")).toBe(`Ability Village · ${hub.name}`);
  });

  it("preserves custom portrait dimensions, image alt, breadcrumbs and JSON-LD", () => {
    const h = effectHarness("https://abilityvillage.com/magazine");
    h.applySEO({ title: "Magazine", image: "/portrait.jpg", imageAlt: "Magazine cover", imageWidth: 800, imageHeight: 1200,
      breadcrumbs: [{ name: "Magazine", url: "/magazine" }], jsonLd: { "@type": "CreativeWork", name: "Village magazine" } });
    expect(h.meta("og:image:width")).toBe("800"); expect(h.meta("og:image:height")).toBe("1200");
    expect(h.meta("twitter:image:alt", "name")).toBe("Magazine cover");
    expect(h.document.querySelectorAll("script[data-av-jsonld]")).toHaveLength(2);
    // Every page now gets an automatic breadcrumb schema, so a preserving update adds one more script
    // instead of removing the page's existing structured data.
    h.applySEO({ title: "Magazine", preserveExistingJsonLd: true });
    expect(h.document.querySelectorAll("script[data-av-jsonld]")).toHaveLength(3);
  });
});

function jsxSEOOwners(path: string) {
  const text = source(path);
  const file = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const owners: string[] = [];
  function visit(node: ts.Node, owner = "module") {
    if (ts.isFunctionDeclaration(node) && node.name) owner = node.name.text;
    if ((ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) && node.tagName.getText(file) === "SEO") owners.push(owner);
    ts.forEachChild(node, child => visit(child, owner));
  }
  visit(file);
  return owners;
}

describe("page canonical integration", () => {
  it("places exactly one calendar SEO at page scope, never in repeated badges", () => {
    expect(jsxSEOOwners("client/src/pages/EventsCalendar.tsx")).toEqual(["EventsCalendar"]);
    expect(source("client/src/pages/EventsCalendar.tsx")).toContain('url="/events"');
    expect(source("client/src/pages/EventsCalendar.tsx")).not.toContain('url="/events/calendar"');
  });
  it("uses the actual IEP route without editorial consolidation", () => {
    expect(source("client/src/pages/IEPGuide.tsx")).toContain('url="/iep"');
    expect(source("client/src/pages/IEPGuide.tsx")).not.toContain('url="/iep-guide"');
  });
  it("keeps Directory filter parsing, authentication-gated saved distance and filter-bearing history separate from SEO", () => {
    const directory = source("client/src/pages/Directory.tsx");
    expect(directory).toContain('const directoryCanonicalHref = "/directory"');
    expect(directory).toContain("const directorySearchHref = directoryHref()");
    expect(directory).toContain("url={directoryCanonicalHref}");
    expect(directory).toContain("href: directorySearchHref");
    expect(directory).toContain("excludeHref={directorySearchHref}");
    for (const filter of ["q", "condition", "profession", "insurance", "language", "ageGroup", "visitType", "availability", "country", "city", "sort", "nearby"]) {
      expect(directory).toContain(`params.get("${filter}")`);
    }
    expect(directory).toContain("trpc.accountLocation.get.useQuery(undefined, { enabled: isAuthenticated && inBrowser })");
    expect(directory).toContain("trpc.savedDirectorySearches.getAll.useQuery(undefined, { enabled: isAuthenticated && inBrowser })");
    expect(directory).not.toMatch(/(?:window\.location\.(?:href|search)|window\.location)\s*=/);
  });
  it("podcast declares one shared SEO and never appends a canonical itself", () => {
    const podcast = source("client/src/pages/PodcastEpisodePage.tsx");
    expect(jsxSEOOwners("client/src/pages/PodcastEpisodePage.tsx")).toEqual(["PodcastEpisodePage"]);
    expect(podcast).not.toContain('document.createElement("link")');
    expect(podcast).toContain('"@type": "PodcastEpisode"');
    expect(podcast).toContain('titleSuffix="AbilityVillage"');
  });
  it("podcast keeps one canonical before and after data arrival and retains its title and schema", () => {
    const request = "https://parents.abilityvillage.com/podcasts/test-show/episodes/test-episode?utm_source=share";
    const h = effectHarness(request);
    let data: any;
    let isLoading = true;
    const seoMarker = () => null;
    const PodcastEpisode = h.load("client/src/pages/PodcastEpisodePage.tsx", {
      wouter: { useRoute: () => [true, { showSlug: "test-show", episodeSlug: "test-episode" }], Link: () => null },
      "@/components/Header": () => null, "@/components/Footer": () => null,
      "@/components/PodcastAudioPlayer": () => null, "lucide-react": {},
      "@/components/SEO": { default: seoMarker },
      "@/lib/trpc": { trpc: {
        podcastEpisodes: { byPath: { useQuery: () => ({ data, isLoading }) } },
        podcasts: { recordEngagement: { useMutation: () => ({ mutate: () => { throw new Error("No engagement mutations allowed in this test"); } }) } },
      } },
    }).default;
    function applyRenderedMetadata(tree: any) {
      if (!tree || typeof tree !== "object") return;
      if (tree.component === seoMarker) h.applySEO(tree.props);
      for (const child of tree.children ?? []) {
        if (Array.isArray(child)) child.forEach(applyRenderedMetadata);
        else applyRenderedMetadata(child);
      }
    }
    h.seedCanonical(); h.seedCanonical("https://parents.abilityvillage.com/podcasts/test-show/episodes/test-episode");
    applyRenderedMetadata(PodcastEpisode());
    expect(h.canonicals()).toHaveLength(1);
    expect(h.canonicals()[0].href).toBe(`${CANONICAL_SITE_ORIGIN}/podcasts/test-show/episodes/test-episode`);
    data = {
      show: { slug: "test-show", title: "Test Show", id: 1 },
      episode: { slug: "test-episode", title: "Test Episode", id: 2, editorialSummary: "Episode summary", publisherSummary: "Publisher summary",
        publishedAt: new Date("2026-10-01"), episodeUrl: "https://publisher.example/episode", audioUrl: "https://publisher.example/audio.mp3", hubTags: [], topicTags: [] },
    };
    isLoading = false;
    applyRenderedMetadata(PodcastEpisode());
    expect(h.canonicals()).toHaveLength(1);
    expect(h.canonicals()[0].href).toBe(`${CANONICAL_SITE_ORIGIN}/podcasts/test-show/episodes/test-episode`);
    expect(h.document.title).toBe("Test Episode | Test Show | AbilityVillage");
    const schemas = h.document.querySelectorAll("script[data-av-jsonld]").map(script => JSON.parse(script.textContent));
    expect(schemas.map(item => item["@type"])).toEqual(["BreadcrumbList", "PodcastEpisode"]);
    const schema = schemas.find(item => item["@type"] === "PodcastEpisode");
    expect(schema["@type"]).toBe("PodcastEpisode");
    expect(schema.partOfSeries.url).toBe(`${CANONICAL_SITE_ORIGIN}/podcasts/test-show`);
    expect(schema.associatedMedia.contentUrl).toBe("https://publisher.example/audio.mp3");
    expect(h.window.location.href).toBe(request);
  });
  it("blog effect retains the main-site canonical and schema on an alias without moving the visitor", () => {
    const request = "https://parents.abilityvillage.com/blog/test-article?utm_source=share";
    const h = effectHarness(request);
    const post = { slug: "test-article", title: "Test article", content: "Public article", excerpt: "Article summary", category: "community", author: "Ability Village", publishedAt: new Date("2026-10-01"), coverImage: "/cover.jpg" };
    const seoMarker = () => null;
    // BlogPost now declares its head tags through the shared SEO component (so the server render includes them).
    const BlogPost = h.load("client/src/pages/BlogPost.tsx", {
      react: { useEffect: (effect: () => void) => h.effects.push(effect), useMemo: () => null, useState: (value: unknown) => [value, () => {}] },
      wouter: { useParams: () => ({ slug: post.slug }), Link: () => null },
      dompurify: { default: { sanitize: (html: string) => html } }, marked: { marked: { parse: (html: string) => html } },
      "@/lib/trpc": { trpc: { blog: { getPost: { useQuery: () => ({ data: post, isLoading: false }) }, getPosts: { useQuery: () => ({ data: { posts: [] } }) } } } },
      "@/components/Header": () => null, "@/components/Footer": () => null,
      sonner: { toast: { success: () => {} } }, "lucide-react": {},
      "@shared/directoryPages": { listingPath: () => "/directory" }, "@/components/SEO": { default: seoMarker },
      "@/components/ProtectedDownloadButton": () => null,
    }).default;
    function applyRenderedMetadata(tree: any) {
      if (!tree || typeof tree !== "object") return;
      if (tree.component === seoMarker) h.applySEO(tree.props);
      for (const child of tree.children ?? []) {
        if (Array.isArray(child)) child.forEach(applyRenderedMetadata);
        else applyRenderedMetadata(child);
      }
    }
    h.seedCanonical(); h.seedCanonical("https://parents.abilityvillage.com/blog/test-article");
    applyRenderedMetadata(BlogPost());
    expect(h.canonicals()).toHaveLength(1);
    expect(h.canonicals()[0].href).toBe(`${CANONICAL_SITE_ORIGIN}/blog/test-article`);
    expect(h.meta("og:url")).toBe(`${CANONICAL_SITE_ORIGIN}/blog/test-article`);
    expect(h.document.title).toBe("Test article | Ability Village");
    const schemas = h.document.querySelectorAll("script[data-av-jsonld]").map(script => JSON.parse(script.textContent));
    const schema = schemas.find(item => item["@type"] === "Article");
    expect(schema.publisher.url).toBe(CANONICAL_SITE_ORIGIN);
    expect(schema.mainEntityOfPage).toBe(`${CANONICAL_SITE_ORIGIN}/blog/test-article`);
    expect(h.window.location.href).toBe(request);
  });
});
