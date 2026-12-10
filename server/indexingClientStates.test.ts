import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getRobotsPolicy } from "../shared/publicIndexingPolicy";

const fixtures = vi.hoisted(() => ({
  params: {} as Record<string, string>,
  eventQuery: {} as Record<string, unknown>,
  cmsQuery: {} as Record<string, unknown>,
  previewQuery: {} as Record<string, unknown>,
  sectionsQuery: {} as Record<string, unknown>,
  eventReads: vi.fn(),
  refetch: vi.fn(),
}));

vi.mock("@/components/Header", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));
vi.mock("wouter", () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => createElement("a", { href, ...props }, children),
  useParams: () => fixtures.params,
  useRoute: () => [true, fixtures.params],
}));
vi.mock("@/components/SEO", () => ({
  // Expose the page's metadata contract without a browser or DOM mutation.
  default: ({ noindex = false, followLinks, url, title }: { noindex?: boolean; followLinks?: boolean; url?: string; title?: string }) => createElement("meta", {
    name: "robots",
    content: `${noindex ? "noindex" : "index"}, ${(followLinks ?? !noindex) ? "follow" : "nofollow"}`,
    "data-url": url,
    "data-title": title,
  }),
}));
vi.mock("@/lib/trpc", () => ({
  trpc: {
    events: {
      getById: { useQuery: (...args: unknown[]) => { fixtures.eventReads(...args); return fixtures.eventQuery; } },
      list: { useQuery: () => ({ data: [] }) },
    },
    cms: {
      publicPage: { useQuery: () => fixtures.cmsQuery },
      pages: { get: { useQuery: () => fixtures.previewQuery } },
      sections: { list: { useQuery: () => fixtures.sectionsQuery } },
    },
  },
}));

import { getPublicPageState, MissingPublicPage, parsePositivePublicId, TemporaryPublicPage } from "../client/src/components/PublicPageStatus";
import NotFound from "../client/src/pages/NotFound";
import CMSPublicPage, { CMSPreviewPage } from "../client/src/pages/CMSPublicPage";
import EventDetail from "../client/src/pages/EventDetail";
import VeteransCivilianTransitionGuide from "../client/src/pages/veterans/VeteransCivilianTransitionGuide";
import VeteransFamilyReintegrationGuide from "../client/src/pages/veterans/VeteransFamilyReintegrationGuide";
import { VETERANS_CIVILIAN_GUIDES } from "../client/src/data/veteransCivilianGuides";
import { VETERANS_FAMILY_REINTEGRATION_GUIDES } from "../client/src/data/veteransFamilyReintegrationGuides";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const render = (component: React.ElementType, props = {}) => renderToStaticMarkup(createElement(component, props));
const missing = (html: string) => {
  expect(html).toContain('data-public-page-state="missing"');
  expect(html).toContain('content="noindex, nofollow"');
  expect(html).toContain("<main");
  expect(html).toContain("<h1");
};
const temporary = (html: string) => {
  expect(html).toContain('data-public-page-state="temporary"');
  expect(html).toContain('content="index, follow"');
  expect(html).not.toContain("noindex");
  expect(html).not.toContain('data-public-page-state="missing"');
  expect(html).toContain("Try again");
};

beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());
beforeEach(() => {
  fixtures.params = { id: "42", slug: "example" };
  const query = { data: undefined, isLoading: false, error: null, isFetching: false, refetch: fixtures.refetch };
  fixtures.eventQuery = { ...query };
  fixtures.cmsQuery = { ...query };
  fixtures.previewQuery = { ...query };
  fixtures.sectionsQuery = { ...query, data: [] };
  vi.clearAllMocks();
});

describe("public query classification", () => {
  it("requires an authoritative successful null or explicit NOT_FOUND for missing", () => {
    expect(getPublicPageState({ isLoading: false, data: null })).toBe("missing");
    expect(getPublicPageState({ isLoading: false, data: undefined, error: { data: { code: "NOT_FOUND" } } })).toBe("missing");
    expect(getPublicPageState({ isLoading: false, data: undefined })).toBe("temporary");
    expect(getPublicPageState({ isLoading: true, data: null })).toBe("loading");
    expect(getPublicPageState({ isLoading: false, data: { title: "Available" } })).toBe("ready");
  });
  for (const error of [new Error("Network transport failed"), new Error("Request timed out"), { data: { code: "TIMEOUT" } }, { data: { code: "INTERNAL_SERVER_ERROR" } }, { data: { code: "SERVICE_UNAVAILABLE" } }, { data: { code: "BAD_REQUEST" } }, { message: "NOT_FOUND" }]) {
    it(`never treats ${JSON.stringify(error) || String(error)} as authoritative absence`, () => {
      expect(getPublicPageState({ isLoading: false, data: null, error })).toBe("temporary");
      expect(getPublicPageState({ isLoading: false, data: { title: "Cached" }, error })).toBe("temporary");
    });
  }
  it("handles known invalid identifiers before a disabled query's loading state", () => {
    expect(getPublicPageState({ invalid: true, isLoading: true, data: undefined })).toBe("missing");
  });
});

describe("strict public event identifiers", () => {
  for (const value of [undefined, "", "0", "-1", "+1", "01", "123abc", "1.5", "1e2", " 1", "1 ", "calendar", "Infinity", "9007199254740992"]) {
    it(`rejects ${String(value)} and disables event detail lookup`, () => {
      expect(parsePositivePublicId(value)).toBeNull();
      fixtures.params = value === undefined ? {} : { id: value };
      fixtures.eventQuery.isLoading = true;
      missing(render(EventDetail));
      expect(fixtures.eventReads).toHaveBeenCalledWith({ id: 0 }, { enabled: false });
    });
  }
  it("accepts only complete safe positive decimal IDs", () => {
    expect(parsePositivePublicId("42")).toBe(42);
    expect(parsePositivePublicId("9007199254740991")).toBe(Number.MAX_SAFE_INTEGER);
  });
});

describe("shared missing and temporary public views", () => {
  it("renders substantive missing content and preserves the requested canonical", () => {
    const html = render(MissingPublicPage);
    missing(html);
    expect(html).not.toContain('data-url="/404"');
    expect(html).toContain('href="/directory"');
    expect(html).toContain('href="/crisis-support"');
    expect(html).toContain("Stay on this page");
    missing(render(NotFound));
  });
  it("has retry without noindex or removed-page messaging on temporary failures", () => {
    temporary(render(TemporaryPublicPage, { onRetry: fixtures.refetch }));
    const html = render(TemporaryPublicPage, { onRetry: fixtures.refetch, isRetrying: true });
    expect(html).toContain("Trying again");
    expect(html).toContain("disabled");
    const source = read("client/src/components/PublicPageStatus.tsx");
    expect(source).toContain("void onRetry()");
    expect(source).not.toMatch(/useMutation|fetch\(|axios|sendBeacon|location\.replace/);
  });
});

describe("CMS public and preview branches", () => {
  it("renders successful CMS null as missing", () => {
    fixtures.cmsQuery.data = null;
    missing(render(CMSPublicPage));
  });
  for (const code of ["INTERNAL_SERVER_ERROR", "SERVICE_UNAVAILABLE", "TIMEOUT"]) {
    it(`shows CMS ${code} as retryable, even with null data`, () => {
      fixtures.cmsQuery.data = null;
      fixtures.cmsQuery.error = { data: { code } };
      temporary(render(CMSPublicPage));
    });
  }
  it("CMS NOT_FOUND is missing while loading does not impose noindex", () => {
    fixtures.cmsQuery.error = { data: { code: "NOT_FOUND" } };
    missing(render(CMSPublicPage));
    fixtures.cmsQuery.error = null;
    fixtures.cmsQuery.isLoading = true;
    expect(render(CMSPublicPage)).toContain('content="index, follow"');
  });
  for (const indexable of [true, false]) for (const followLinks of [true, false]) {
    it(`honors CMS indexable=${indexable}, followLinks=${followLinks} without losing content`, () => {
      fixtures.cmsQuery.data = {
        page: { id: 7, slug: "example", title: "Actual CMS page", seoTitle: "Stored title", metaDescription: "Stored description", socialImage: "/image.jpg", customSchema: null, indexable, followLinks, breadcrumbEnabled: true },
        sections: [{ id: 3, sectionType: "hero", data: JSON.stringify({ heading: "Meaningful published heading", body: "Preserved published body and source information." }) }],
      };
      const html = render(CMSPublicPage);
      expect(html).toContain(`content="${indexable ? "index" : "noindex"}, ${followLinks ? "follow" : "nofollow"}"`);
      expect(html).toContain("Meaningful published heading");
      expect(html).toContain("Preserved published body");
      expect(html).toContain('data-title="Stored title"');
      expect(html).not.toContain('data-public-page-state="missing"');
    });
  }
  for (const state of ["loading", "denied", "invalid", "success", "sections-error"]) {
    it(`keeps CMS preview ${state} noindex`, () => {
      if (state === "loading") fixtures.previewQuery.isLoading = true;
      if (state === "denied") fixtures.previewQuery.error = { data: { code: "FORBIDDEN" } };
      if (state === "invalid") fixtures.params.id = "invalid";
      if (state === "success" || state === "sections-error") fixtures.previewQuery.data = { id: 42, title: "Draft", metaDescription: "Private draft" };
      if (state === "sections-error") fixtures.sectionsQuery.error = new Error("Timeout");
      const html = render(CMSPreviewPage);
      expect(html).toContain('content="noindex, nofollow"');
      expect(getRobotsPolicy("/cms-preview/42")).toBe("noindex, nofollow");
    });
  }
});

describe("event detail branches", () => {
  it("uses definitive NOT_FOUND but not transport/internal failures as absence", () => {
    fixtures.eventQuery.error = { data: { code: "NOT_FOUND" } };
    missing(render(EventDetail));
    for (const error of [new Error("Timeout"), { data: { code: "INTERNAL_SERVER_ERROR" } }, { data: { code: "SERVICE_UNAVAILABLE" } }]) {
      fixtures.eventQuery.error = error;
      temporary(render(EventDetail));
    }
  });
  it("keeps actual available event content and restores public SEO", () => {
    fixtures.eventQuery.data = { id: 42, title: "Available webinar", description: "Real event description", eventType: "webinar", tags: null, conditions: null, dateStart: "2026-12-01", isVirtual: true, isFree: true, status: "upcoming" };
    const html = render(EventDetail);
    expect(html).toContain("Available webinar");
    expect(html).toContain("Real event description");
    expect(html).toContain('content="index, follow"');
    expect(html).not.toContain('data-public-page-state="missing"');
    expect(fixtures.eventReads).toHaveBeenCalledWith({ id: 42 }, { enabled: true });
  });
});

describe("unsupported static identifiers and actual guide preservation", () => {
  for (const component of [VeteransCivilianTransitionGuide, VeteransFamilyReintegrationGuide]) {
    it(`renders an unsupported ${component.name} slug as missing`, () => missing(render(component, { slug: "not-a-real-guide" })));
  }
  it("keeps actual civilian guide downloads, prompts, source links, and public SEO", () => {
    const guide = VETERANS_CIVILIAN_GUIDES[0];
    const html = render(VeteransCivilianTransitionGuide, { slug: guide.slug });
    expect(html).toContain(guide.title);
    expect(html).toContain(guide.downloadUrl);
    expect(html).toContain("Use it to organize your next conversation");
    expect(html).toContain('content="index, follow"');
    for (const link of guide.sourceLinks) expect(html).toContain(link.href);
  });
  it("keeps immediate-help family guides and their complete downloads", () => {
    const guide = VETERANS_FAMILY_REINTEGRATION_GUIDES.find(item => item.hasImmediateHelp)!;
    const html = render(VeteransFamilyReintegrationGuide, { slug: guide.slug });
    expect(html).toContain("family-guide-immediate-help");
    expect(html).toContain("988, then press 1");
    expect(html).toContain("838255");
    expect(html).toContain(guide.downloadUrl);
    expect(html).toContain('content="index, follow"');
  });
  for (const [path, identifier] of [
    ["client/src/pages/ConditionDetail.tsx", "condition"],
    ["client/src/pages/ConditionResourcePack.tsx", "condition"],
    ["client/src/pages/AudienceOnePager.tsx", "audience"],
    ["client/src/pages/HubCrisisSupport.tsx", "guide"],
  ]) {
    it(`${path} uses meaningful missing rather than null or coming-soon`, () => {
      const source = read(path);
      expect(source).toMatch(new RegExp(`if \\(!${identifier}\\)[\\s\\S]{0,45}return <MissingPublicPage`));
      expect(source).not.toMatch(new RegExp(`if \\(!${identifier}\\) return null`));
      expect(source).not.toContain("Condition Page Coming Soon");
    });
  }
  it("does not leave a prior missing noindex or old medical schema on actual condition navigation", () => {
    // Condition metadata now goes through the shared SEO component, which resets robots from
    // the indexing policy and replaces previously injected JSON-LD on every navigation.
    const source = read("client/src/pages/ConditionDetail.tsx");
    const seo = read("client/src/components/SEO.tsx");
    expect(source).not.toContain("noindex");
    expect(seo).toContain("const robotsPolicy = getRobotsPolicy(requestPath) ?? pageRobots;");
    expect(seo).toContain("setMeta('meta[name=\"robots\"]', 'name=robots', robotsPolicy);");
    expect(seo).toContain("document.querySelectorAll('script[data-av-jsonld]').forEach(el => el.remove());");
    expect(source).toContain("const condition = conditions.find(c => c.slug === slug)");
    expect(source).toContain("<ConditionSEO condition={condition} hub={hub} />");
  });
});
