import { readFileSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it, vi } from "vitest";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { STORY_STUDIO_SHARE } from "../shared/storyStudioMetadata";
import { injectRouteCanonical } from "./_core/vite";
import { createPublicPageResponseResolver } from "./publicPageResponse";

// These metadata tests must never connect to the real database or submit a story.
vi.mock("./db", () => ({ getDb: vi.fn(async () => null) }));

const template = readFileSync("client/index.html", "utf8");
const canonical = "https://abilityvillage.com/share-your-story";
const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function metaTags(html: string, attribute: "name" | "property", selector: string) {
  return (html.match(/<meta\b[^>]*>/g) ?? []).filter(tag => tag.includes(`${attribute}="${selector}"`));
}

function expectMeta(html: string, attribute: "name" | "property", selector: string, value: string) {
  const tags = metaTags(html, attribute, selector);
  expect(tags, `${attribute}=${selector} occurs exactly once`).toHaveLength(1);
  expect(tags[0]).toContain(`content="${escapeHtml(value)}"`);
}

function expectSingleTitleAndCanonical(html: string, title: string, url: string) {
  expect(html.match(/<title\b[^>]*>[\s\S]*?<\/title>/g)).toEqual([`<title>${escapeHtml(title)}</title>`]);
  const links = (html.match(/<link\b[^>]*>/g) ?? []).filter(tag => tag.includes('rel="canonical"'));
  expect(links).toHaveLength(1);
  expect(links[0]).toContain(`href="${url}"`);
  expectMeta(html, "property", "og:url", url);
}

function expectStudioCard(html: string) {
  expectSingleTitleAndCanonical(html, STORY_STUDIO_SHARE.title, canonical);
  expectMeta(html, "name", "description", STORY_STUDIO_SHARE.description);
  for (const [selector, value] of Object.entries({
    "og:title": STORY_STUDIO_SHARE.title,
    "og:description": STORY_STUDIO_SHARE.description,
    "og:site_name": "Ability Village",
    "og:image": STORY_STUDIO_SHARE.image,
    "og:image:alt": STORY_STUDIO_SHARE.imageAlt,
    "og:image:width": String(STORY_STUDIO_SHARE.imageWidth),
    "og:image:height": String(STORY_STUDIO_SHARE.imageHeight),
  })) expectMeta(html, "property", selector, value);
  for (const [selector, value] of Object.entries({
    "twitter:card": "summary_large_image",
    "twitter:title": STORY_STUDIO_SHARE.title,
    "twitter:description": STORY_STUDIO_SHARE.description,
    "twitter:image": STORY_STUDIO_SHARE.image,
    "twitter:image:alt": STORY_STUDIO_SHARE.imageAlt,
  })) expectMeta(html, "name", selector, value);
  const robots = metaTags(html, "name", "robots");
  expect(robots).toHaveLength(1);
  expect(robots[0]).toContain('content="index, follow');
  expect(robots[0]).not.toContain("noindex");
}

function noDatabaseResolver() {
  const getDb = vi.fn(async () => { throw new Error("Share metadata must not access the database"); });
  return { getDb, resolve: createPublicPageResponseResolver({ getDb }) };
}

function expectNoStudioCard(html: string) {
  expect(html).not.toContain(escapeHtml(STORY_STUDIO_SHARE.title));
  expect(html).not.toContain(escapeHtml(STORY_STUDIO_SHARE.image));
  expect(html).not.toContain(escapeHtml(STORY_STUDIO_SHARE.imageAlt));
}

describe("Story Studio page-specific raw crawler metadata", () => {
  it("defines the exact requested shared copy and a dedicated absolute managed JPG", () => {
    expect(STORY_STUDIO_SHARE.pageTitle).toBe("Ability Village");
    expect(STORY_STUDIO_SHARE.titleSuffix).toBe("Tell Your Story");
    expect(STORY_STUDIO_SHARE.title).toBe("Ability Village | Tell Your Story");
    expect(STORY_STUDIO_SHARE.title).toBe(`${STORY_STUDIO_SHARE.pageTitle} | ${STORY_STUDIO_SHARE.titleSuffix}`);
    expect(STORY_STUDIO_SHARE.description).toBe("Write, record or upload your Ability Village story. Review it before sending. Private by default, with separate permission required for publication.");
    expect(STORY_STUDIO_SHARE.imageAlt).toBe("Ability Village — Tell Your Story. Your story. Your way. Record, upload or write.");
    expect(STORY_STUDIO_SHARE.imageWidth).toBe(1200);
    expect(STORY_STUDIO_SHARE.imageHeight).toBe(630);
    expect(STORY_STUDIO_SHARE.image).toMatch(/^https:\/\/abilityvillage\.com\/manus-storage\/[^/?#]+\.jpg$/i);
    const image = new URL(STORY_STUDIO_SHARE.image);
    expect(image.protocol).toBe("https:");
    expect(image.hostname).toBe("abilityvillage.com");
    expect(image.search).toBe("");
    expect(image.hash).toBe("");
    const homepage = injectRouteCanonical(template, "/");
    expect(metaTags(homepage, "property", "og:image")[0]).not.toContain(STORY_STUDIO_SHARE.image);
    const hubImages = Object.values(hubWebsiteContent).map(hub => new URL(hub.image, "https://abilityvillage.com").href);
    expect(hubImages).not.toContain(STORY_STUDIO_SHARE.image);
  });

  it.each([
    "/share-your-story",
    "/share-your-story?utm_source=facebook&utm_medium=social&utm_campaign=tell-your-story&fbclid=tracking-only",
  ])("serves one exact large-image card and query-free canonical for %s", async requestUrl => {
    // Assert both the raw injector and its real route-classification integration.
    expectStudioCard(injectRouteCanonical(template, requestUrl));
    const { getDb, resolve } = noDatabaseResolver();
    const response = await resolve(requestUrl);
    expect(response).toMatchObject({ status: 200, kind: "static", pathname: "/share-your-story" });
    expectStudioCard(injectRouteCanonical(template, requestUrl, undefined, response));
    expect(getDb).not.toHaveBeenCalled();
  });

  it("does not fall back to the homepage title, description or social image on the public studio", () => {
    const html = injectRouteCanonical(template, "/share-your-story");
    const homepage = injectRouteCanonical(template, "/");
    for (const selector of ["og:title", "og:description", "og:image", "og:image:alt"]) {
      expect(metaTags(html, "property", selector)[0]).not.toBe(metaTags(homepage, "property", selector)[0]);
    }
    expect(metaTags(html, "name", "description")[0]).not.toBe(metaTags(homepage, "name", "description")[0]);
    expectStudioCard(html);
  });
});

describe("Story Studio privacy and exact route boundaries", () => {
  it.each(["/share-your-story/withdraw", "/admin/story-studio"])("keeps %s generic, private and noindex", async pathname => {
    const { getDb, resolve } = noDatabaseResolver();
    const requestUrl = `${pathname}?utm_source=share`;
    const response = await resolve(requestUrl);
    expect(response).toMatchObject({ status: 200, kind: "static", robots: "noindex, nofollow" });
    const homepage = injectRouteCanonical(template, "/");
    for (const html of [
      injectRouteCanonical(template, requestUrl),
      injectRouteCanonical(template, requestUrl, undefined, response),
    ]) {
      expectSingleTitleAndCanonical(html, "Private Workspace | Ability Village", `https://abilityvillage.com${pathname}`);
      expectMeta(html, "name", "description", "A private Ability Village staff workspace.");
      expectMeta(html, "property", "og:title", "Private Workspace | Ability Village");
      expectMeta(html, "property", "og:description", "A private Ability Village staff workspace.");
      expectMeta(html, "name", "twitter:title", "Private Workspace | Ability Village");
      expectMeta(html, "name", "twitter:description", "A private Ability Village staff workspace.");
      expectMeta(html, "name", "robots", "noindex, nofollow");
      expect(metaTags(html, "property", "og:image")).toEqual(metaTags(homepage, "property", "og:image"));
      expect(metaTags(html, "name", "twitter:image")).toEqual(metaTags(homepage, "name", "twitter:image"));
      expectNoStudioCard(html);
    }
    expect(getDb).not.toHaveBeenCalled();
  });

  it("renders an unknown nested studio URL as genuine not-found/noindex, not a studio or homepage", async () => {
    const requestUrl = "/share-your-story/not-a-real-page?utm_source=share";
    const { getDb, resolve } = noDatabaseResolver();
    const response = await resolve(requestUrl);
    expect(response).toEqual({ status: 404, kind: "not-found", pathname: "/share-your-story/not-a-real-page", robots: "noindex, follow" });
    // The injector consumes a classified response; alone it is not a route resolver.
    const html = injectRouteCanonical(template, requestUrl, undefined, response);
    expectSingleTitleAndCanonical(html, "Page not found | Ability Village", `${canonical}/not-a-real-page`);
    expectMeta(html, "property", "og:title", "Page not found | Ability Village");
    expectMeta(html, "name", "twitter:title", "Page not found | Ability Village");
    expectMeta(html, "name", "robots", "noindex, follow");
    expect(html).toContain('data-public-http-status="404"');
    expect(html).toContain("<h1>Page not found</h1>");
    expectNoStudioCard(html);
    expect(getDb).not.toHaveBeenCalled();
  });

  it.each(["/share-your-story", "/share-your-story/withdraw", "/admin/story-studio", "/share-your-story/not-a-real-page"])("never interpolates contributor contact, codes or private data from a query on %s", async pathname => {
    const privateValues = {
      utm_source: "private-tracking-sentinel",
      contactEmail: "crawler-test-private@example.invalid",
      withdrawalCode: "private-withdrawal-code-sentinel",
      submissionId: "private-submission-id-sentinel",
      displayName: "private-contributor-name-sentinel",
      title: 'private-story-title-<script>alert("sentinel")</script>',
      content: "private-story-content-sentinel",
      adminNotes: "private-admin-notes-sentinel",
      image: "https://example.invalid/private-image-sentinel.jpg",
    };
    const query = new URLSearchParams(privateValues).toString();
    const { getDb, resolve } = noDatabaseResolver();
    const cleanResponse = await resolve(pathname);
    const requestUrl = `${pathname}?${query}#private-fragment-sentinel`;
    const response = await resolve(requestUrl);
    expect(response).toEqual(cleanResponse);
    const html = injectRouteCanonical(template, requestUrl, undefined, response);
    expect(html).toBe(injectRouteCanonical(template, pathname, undefined, cleanResponse));
    for (const value of Object.values(privateValues)) {
      expect(html).not.toContain(value);
      expect(html).not.toContain(escapeHtml(value));
      expect(html).not.toContain(encodeURIComponent(value));
    }
    expect(html).not.toContain("private-fragment-sentinel");
    expect(getDb).not.toHaveBeenCalled();
  });
});

describe("Story Studio client metadata integration without changing the held workflow", () => {
  it("imports shared metadata and passes every social field directly into its one page SEO", () => {
    const source = readFileSync("client/src/pages/ShareYourStory.tsx", "utf8");
    const ast = ts.createSourceFile("ShareYourStory.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const imports = ast.statements.filter(ts.isImportDeclaration).filter(node =>
      ts.isStringLiteral(node.moduleSpecifier) && /(?:^|\/)storyStudioMetadata$/.test(node.moduleSpecifier.text));
    expect(imports).toHaveLength(1);
    expect(imports[0].importClause?.isTypeOnly).toBe(false);
    const bindings = imports[0].importClause?.namedBindings;
    expect(bindings && ts.isNamedImports(bindings)).toBe(true);
    const sharedImport = bindings && ts.isNamedImports(bindings)
      ? bindings.elements.find(element => (element.propertyName?.text ?? element.name.text) === "STORY_STUDIO_SHARE")
      : undefined;
    expect(sharedImport).toBeDefined();
    expect(sharedImport?.isTypeOnly).toBe(false);
    const seoNodes: Array<ts.JsxSelfClosingElement | ts.JsxOpeningElement> = [];
    const visit = (node: ts.Node) => {
      if ((ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) && node.tagName.getText(ast) === "SEO") seoNodes.push(node);
      ts.forEachChild(node, visit);
    };
    visit(ast);
    expect(seoNodes).toHaveLength(1);
    for (const [prop, field] of Object.entries({
      title: "pageTitle", titleSuffix: "titleSuffix", description: "description", image: "image",
      imageAlt: "imageAlt", imageWidth: "imageWidth", imageHeight: "imageHeight",
    })) {
      const attributes = seoNodes[0].attributes.properties.filter(ts.isJsxAttribute).filter(attribute => attribute.name.getText(ast) === prop);
      expect(attributes, `SEO ${prop}`).toHaveLength(1);
      const initializer = attributes[0].initializer;
      const expression = initializer && ts.isJsxExpression(initializer) ? initializer.expression : undefined;
      expect(expression && ts.isPropertyAccessExpression(expression)).toBe(true);
      if (!expression || !ts.isPropertyAccessExpression(expression)) throw new Error(`SEO ${prop} must use shared metadata`);
      expect(expression.expression.getText(ast)).toBe(sharedImport?.name.text);
      expect(expression.name.text).toBe(field);
    }
    const url = seoNodes[0].attributes.properties.filter(ts.isJsxAttribute).find(attribute => attribute.name.getText(ast) === "url")?.initializer;
    const urlValue = url && ts.isJsxExpression(url) ? url.expression : url;
    expect(urlValue && ts.isStringLiteral(urlValue) ? urlValue.text : undefined).toBe("/share-your-story");
  });

  it("retains video default, device-busy review guards, opt-in consent and the private withdrawal receipt", () => {
    const source = readFileSync("client/src/pages/ShareYourStory.tsx", "utf8");
    expect(source).toMatch(/\[format,\s*setFormat\]\s*=\s*useState<Format>\(["']video["']\)/);
    expect(source).toMatch(/if\s*\(next\s*===\s*format\s*\|\|\s*deviceBusy\)\s*return/);
    expect(source).toMatch(/if\s*\(deviceBusy\)\s*\{[^}]*return;/);
    expect(source).toMatch(/<StoryRecorder\b[\s\S]*?onBusyChange=\{setDeviceBusy\}/);
    for (const state of ["adultConfirmed", "ownStoryConfirmed", "reviewConsent", "reviewedStory", "consideration"]) {
      expect(source).toMatch(new RegExp(`\\[${state},\\s*\\w+\\]\\s*=\\s*useState\\(false\\)`));
    }
    expect(source).toMatch(/if\s*\(!adultConfirmed\s*\|\|\s*!ownStoryConfirmed\s*\|\|\s*!reviewConsent\s*\|\|\s*!reviewedStory\)/);
    expect(source).toContain("trpc.storyStudio.submit.useMutation()");
    expect(source).toContain("submit.mutateAsync(");
    expect(source).toContain("setReceipt(result.receipt)");
    expect(source).toContain("receipt.withdrawalCode");
    expect(source).toMatch(/href=["']\/share-your-story\/withdraw["']/);
    expect(source).not.toMatch(/(?:localStorage|sessionStorage)\.setItem/);
  });
});
