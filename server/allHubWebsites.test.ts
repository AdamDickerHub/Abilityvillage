import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { matchRoute } from "wouter";
import { describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { ADDITIONAL_HUBS } from "../shared/additionalHubContent";
import { getHubWebsite, getHubWebsiteCrisisHref } from "../shared/hubWebsite";
import { getHubPageTitles } from "../shared/hubTitles";
import {
  PUBLIC_HUB_WEBSITE_KEYS,
  getHubWebsiteContentForPath,
  getHubWebsiteContentForRoot,
  hubWebsiteContent,
} from "../shared/hubWebsiteContent";

const expectedKeys = [
  "parents",
  "caregivers",
  "self-advocates",
  "foster-care",
  "veterans",
  "education",
  "funding",
  "advocates",
  "dentistry",
  "womens-health",
  "mens-health",
  "medical-tourism",
  "housing",
  "technology",
  "volunteers",
  "history",
  "new-roots",
  "gardening",
] as const;
const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const localOrigin = "https://abilityvillage.com";

/** WCAG relative luminance: linearize each sRGB channel before weighting it. */
function contrastAgainstWhite(hex: string): number {
  if (!/^#[\da-f]{6}$/i.test(hex))
    throw new Error(`Invalid six-digit color: ${hex}`);
  const linear = [1, 3, 5].map(offset => {
    const channel = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance =
    0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  return 1.05 / (luminance + 0.05);
}

function nodes<T extends ts.Node>(
  root: ts.Node,
  predicate: (node: ts.Node) => node is T
): T[] {
  const found: T[] = [];
  const visit = (node: ts.Node) => {
    if (predicate(node)) found.push(node);
    ts.forEachChild(node, visit);
  };
  visit(root);
  return found;
}

const sourceCache = new Map<string, ts.SourceFile>();
function source(path: string) {
  let file = sourceCache.get(path);
  if (!file) {
    file = ts.createSourceFile(
      path,
      readFileSync(path, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    );
    sourceCache.set(path, file);
  }
  return file;
}

function localModule(specifier: string, importer: string): string | undefined {
  const stem = specifier.startsWith("@/")
    ? resolve(projectRoot, "client/src", specifier.slice(2))
    : specifier.startsWith("@shared/")
      ? resolve(projectRoot, "shared", specifier.slice(8))
      : specifier.startsWith(".")
        ? resolve(dirname(importer), specifier)
        : undefined;
  if (!stem) return undefined;
  return [
    stem,
    `${stem}.tsx`,
    `${stem}.ts`,
    `${stem}/index.tsx`,
    `${stem}/index.ts`,
  ].find(path => /\.tsx?$/.test(path) && existsSync(path));
}

const app = source(resolve(projectRoot, "client/src/App.tsx"));
const componentModules = new Map<string, string>();
for (const declaration of nodes(app, ts.isImportDeclaration)) {
  if (!ts.isStringLiteral(declaration.moduleSpecifier)) continue;
  const modulePath = localModule(
    declaration.moduleSpecifier.text,
    app.fileName
  );
  if (!modulePath) continue;
  const clause = declaration.importClause;
  if (clause?.name) componentModules.set(clause.name.text, modulePath);
  if (clause?.namedBindings && ts.isNamedImports(clause.namedBindings)) {
    for (const item of clause.namedBindings.elements)
      componentModules.set(item.name.text, modulePath);
  }
}

// Secondary pages are React.lazy imports after the indexing performance release.
// Resolve their actual modules too; a CMS fallback is still never route evidence.
for (const declaration of nodes(app, ts.isVariableDeclaration)) {
  if (!ts.isIdentifier(declaration.name) || !declaration.initializer) continue;
  if (
    !ts.isCallExpression(declaration.initializer) ||
    declaration.initializer.expression.getText() !== "lazy"
  )
    continue;
  const imports = nodes(declaration.initializer, ts.isCallExpression).filter(
    call => call.expression.kind === ts.SyntaxKind.ImportKeyword
  );
  if (imports.length !== 1 || !ts.isStringLiteral(imports[0].arguments[0]))
    continue;
  const modulePath = localModule(imports[0].arguments[0].text, app.fileName);
  if (modulePath) componentModules.set(declaration.name.text, modulePath);
}

function jsxAttribute(
  node: ts.JsxOpeningElement | ts.JsxSelfClosingElement,
  name: string
) {
  return node.attributes.properties.find(
    (attribute): attribute is ts.JsxAttribute =>
      ts.isJsxAttribute(attribute) && attribute.name.getText() === name
  );
}

// Extract real Route declarations, then exercise Wouter's own runtime matcher.
// The CMS catch-all cannot serve as proof that an invented path is published.
const publishedRoutes = nodes(
  app,
  (node): node is ts.JsxOpeningElement | ts.JsxSelfClosingElement =>
    (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
    node.tagName.getText() === "Route"
).flatMap(node => {
  const initializer = jsxAttribute(node, "path")?.initializer;
  const value =
    initializer && ts.isJsxExpression(initializer)
      ? initializer.expression
      : initializer;
  if (
    !value ||
    !ts.isStringLiteral(value) ||
    ["/:slug", "/404"].includes(value.text)
  )
    return [];
  const component = jsxAttribute(node, "component")?.initializer;
  const identifier =
    component && ts.isJsxExpression(component)
      ? component.expression?.getText()
      : undefined;
  return [
    {
      path: value.text,
      componentPath: identifier ? componentModules.get(identifier) : undefined,
    },
  ];
});
const require = createRequire(import.meta.url);
const wouterRequire = createRequire(require.resolve("wouter"));
const { parse } = wouterRequire("regexparam") as {
  parse: Parameters<typeof matchRoute>[0];
};

function publishedRoute(pathname: string) {
  return publishedRoutes.find(route => {
    const [matches] = matchRoute(parse, route.path, pathname);
    if (!matches) return false;
    if (route.path.startsWith("/:hub/")) {
      return expectedKeys.includes(
        pathname.split("/")[1] as (typeof expectedKeys)[number]
      );
    }
    return true;
  });
}

const anchorCache = new Map<string, Set<string>>();
/** Follow the routed page's local component imports, inspecting JSX IDs, not href text. */
function publishedAnchors(componentPath: string): Set<string> {
  const cached = anchorCache.get(componentPath);
  if (cached) return cached;
  const anchors = new Set<string>();
  const visited = new Set<string>();
  const pending = [componentPath];
  while (pending.length) {
    const path = pending.pop()!;
    if (visited.has(path)) continue;
    visited.add(path);
    const file = source(path);
    for (const element of nodes(
      file,
      (node): node is ts.JsxOpeningElement | ts.JsxSelfClosingElement =>
        ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)
    )) {
      const initializer = jsxAttribute(element, "id")?.initializer;
      const value =
        initializer && ts.isJsxExpression(initializer)
          ? initializer.expression
          : initializer;
      if (
        value &&
        (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value))
      )
        anchors.add(value.text);
    }
    for (const declaration of nodes(file, ts.isImportDeclaration)) {
      if (declaration.importClause?.isTypeOnly) continue;
      if (!ts.isStringLiteral(declaration.moduleSpecifier)) continue;
      const importedPath = localModule(declaration.moduleSpecifier.text, path);
      if (importedPath) pending.push(importedPath);
    }
  }
  anchorCache.set(componentPath, anchors);
  return anchors;
}

function expectPublishedLocalHref(href: string, rootPath: string) {
  expect(
    href,
    "Use a local route or meaningful fragment, not a fake #"
  ).toMatch(/^(?:\/(?!\/)|#[^\s#])/);
  expect(href).not.toMatch(/\s|javascript:|https?:/i);
  const destination = new URL(href, `${localOrigin}${rootPath}`);
  expect(destination.origin).toBe(localOrigin);
  const route = publishedRoute(destination.pathname);
  expect(route, `Published route required for ${href}`).toBeDefined();
  if (destination.hash) {
    expect(
      route?.componentPath,
      `Fragment ${href} must have an inspectable published page`
    ).toBeDefined();
    expect(
      publishedAnchors(route!.componentPath!).has(
        decodeURIComponent(destination.hash.slice(1))
      ),
      `Fragment ${href} must identify actual page content`
    ).toBe(true);
  }
}

describe("All existing hub website configurations", () => {
  it("registers the original 18 hubs, twelve badge-defined hubs, and the Faith and Finance hubs", () => {
    const allKeys = [
      ...expectedKeys,
      ...ADDITIONAL_HUBS.map(hub => hub.id),
      "faith",
      "finance",
    ].sort();
    expect(PUBLIC_HUB_WEBSITE_KEYS).toHaveLength(32);
    expect([...PUBLIC_HUB_WEBSITE_KEYS].sort()).toEqual(allKeys);
    expect(Object.keys(hubWebsiteContent).sort()).toEqual(allKeys);
    expect(HUB_ARCHITECTURE.map(hub => hub.id).sort()).toEqual(allKeys);
    expect(
      new Set(Object.values(hubWebsiteContent).map(website => website.rootPath))
        .size
    ).toBe(32);
  });

  it("gives every audience a different managed image URL", () => {
    const images = expectedKeys.map(key => hubWebsiteContent[key]?.image);
    expect(images.every(Boolean)).toBe(true);
    expect(new Set(images).size).toBe(18);
    // Query strings must not disguise reuse of the same underlying managed asset.
    expect(new Set(images.map(image => image?.split(/[?#]/)[0])).size).toBe(18);
  });

  it("computes white-text contrast from linearized sRGB, including the luminance endpoints", () => {
    expect(contrastAgainstWhite("#000000")).toBeCloseTo(21, 8);
    expect(contrastAgainstWhite("#ffffff")).toBeCloseTo(1, 8);
    expect(contrastAgainstWhite("#777777")).toBeLessThan(4.5);
    expect(contrastAgainstWhite("#767676")).toBeGreaterThanOrEqual(4.5);
    expect(() => contrastAgainstWhite("#fff")).toThrow();
  });

  for (const key of expectedKeys) {
    it(`${key} has complete, readable audience-specific identity and managed imagery`, () => {
      const website = hubWebsiteContent[key];
      expect(website, `${key} must be fully registered`).toBeDefined();
      expect(website.key).toBe(key);
      expect(website.rootPath).toBe(`/${key}`);
      expect(website.name).toBe(getHubPageTitles(website.rootPath)?.menuLabel);
      for (const field of [
        "name",
        "description",
        "tagline",
        "imageAlt",
      ] as const) {
        expect(website[field].trim().length, `${key}.${field}`).toBeGreaterThan(
          0
        );
      }
      expect(website.image).toMatch(
        /^\/manus-storage\/[^?#\s]+\.(?:avif|webp|png|jpe?g)(?:[?#].*)?$/i
      );
      expect(
        website.imageAlt.trim().split(/\s+/).length
      ).toBeGreaterThanOrEqual(5);
      expect(website.imageAlt).not.toBe(website.name);
      expect(website.imageAlt).not.toMatch(
        /^(?:image|photo|picture|hero|banner|placeholder)$/i
      );
      expect(website.accentColor).toMatch(/^#[\da-f]{6}$/i);
      expect(
        contrastAgainstWhite(website.accentColor),
        `${key} accent must support white normal text`
      ).toBeGreaterThanOrEqual(4.5);
    });

    it(`${key} exposes four tailored menu items and two actions on published local routes/anchors`, () => {
      const website = hubWebsiteContent[key];
      expect(website).toBeDefined();
      expect(website.navigation).toHaveLength(4);
      expect(website.actions).toHaveLength(2);
      expect(website.navigation[0].label).toBe("Start here");
      expect(new Set(website.navigation.map(item => item.label)).size).toBe(4);
      expect(new Set(website.actions.map(item => item.label)).size).toBe(2);
      for (const item of [...website.navigation, ...website.actions]) {
        expect(item.label.trim().length).toBeGreaterThan(0);
        expectPublishedLocalHref(item.href, website.rootPath);
      }
      expectPublishedLocalHref(website.crisisHref, website.rootPath);
      expect(getHubWebsiteCrisisHref(key)).toBe(website.crisisHref);
    });

    it(`${key} resolves only its exact root and proper descendants, including query/hash suffixes`, () => {
      const website = hubWebsiteContent[key];
      expect(website).toBeDefined();
      const root = `/${key}`;
      expect(getHubWebsiteContentForRoot(root)).toBe(website);
      expect(getHubWebsiteContentForRoot(`${root}/guide`)).toBeUndefined();
      for (const path of [
        root,
        `${root}/`,
        `${root}/guide`,
        `${root}/guide/step`,
        `${root}?country=ca`,
        `${root}#start-here`,
        `${root}/guide?country=ca#section`,
      ]) {
        expect(getHubWebsiteContentForPath(path), path).toBe(website);
      }
      for (const path of [
        `${root}-evil`,
        `${root}-extra/guide`,
        `/prefix${root}`,
        `/about?next=${root}`,
        `/about#${key}`,
      ]) {
        expect(getHubWebsiteContentForPath(path), path).toBeUndefined();
      }
    });
  }

  it("rejects deceptive prefixes explicitly and leaves unrelated pages outside hub websites", () => {
    for (const path of [
      "/parents-evil",
      "/parents-evil/guide",
      "/veterans-extra",
      "/veterans-extra/benefits",
      "/",
      "/about",
      "/directory",
      "/hubs",
    ]) {
      expect(getHubWebsiteContentForPath(path), path).toBeUndefined();
      expect(getHubWebsiteContentForRoot(path), path).toBeUndefined();
    }
  });

  it("does not use the dynamic CMS catch-all to certify fake published destinations", () => {
    expect(publishedRoute("/invented-hub-start-page")).toBeUndefined();
    expect(publishedRoute("/parents/not-a-published-guide")).toBeUndefined();
    expect(publishedRoute("/invented-hub/crisis-support")).toBeUndefined();
  });

  it("classifies exactly the 17 authorized dedicated domains without inventing key-named aliases", () => {
    // This acceptance map is independent of the product registry. Several
    // approved hostnames intentionally differ from their existing hub key.
    const expected17DomainMap = {
      "parents.abilityvillage.com": { key: "parents", rootPath: "/parents" },
      "caregivers.abilityvillage.com": {
        key: "caregivers",
        rootPath: "/caregivers",
      },
      "neurodiversity.abilityvillage.com": {
        key: "self-advocates",
        rootPath: "/self-advocates",
      },
      "fostering.abilityvillage.com": {
        key: "foster-care",
        rootPath: "/foster-care",
      },
      "veterans.abilityvillage.com": { key: "veterans", rootPath: "/veterans" },
      "education.abilityvillage.com": {
        key: "education",
        rootPath: "/education",
      },
      "benefits.abilityvillage.com": { key: "funding", rootPath: "/funding" },
      "advocacy.abilityvillage.com": {
        key: "advocates",
        rootPath: "/advocates",
      },
      "dental.abilityvillage.com": { key: "dentistry", rootPath: "/dentistry" },
      "womenshealth.abilityvillage.com": {
        key: "womens-health",
        rootPath: "/womens-health",
      },
      "menshealth.abilityvillage.com": {
        key: "mens-health",
        rootPath: "/mens-health",
      },
      "travel.abilityvillage.com": {
        key: "medical-tourism",
        rootPath: "/medical-tourism",
      },
      "housing.abilityvillage.com": { key: "housing", rootPath: "/housing" },
      "assistivetech.abilityvillage.com": {
        key: "technology",
        rootPath: "/technology",
      },
      "volunteer.abilityvillage.com": {
        key: "volunteers",
        rootPath: "/volunteers",
      },
      "stories.abilityvillage.com": { key: "history", rootPath: "/history" },
      "newcomers.abilityvillage.com": {
        key: "new-roots",
        rootPath: "/new-roots",
      },
    } as const;
    expect(Object.keys(expected17DomainMap)).toHaveLength(17);
    expect(
      Object.values(expected17DomainMap)
        .map(hub => hub.key)
        .sort()
    ).toEqual(expectedKeys.filter(key => key !== "gardening").sort());
    for (const [hostname, expected] of Object.entries(expected17DomainMap)) {
      const content = hubWebsiteContent[expected.key];
      const website = getHubWebsite(hostname);
      expect(website, `${hostname} must select its existing hub`).toEqual({
        ...expected,
        domain: hostname,
        title: content.seoTitle,
        siteName: content.name,
      });
      expect(getHubWebsite(`${hostname.toUpperCase()}:443`)).toEqual(website);
      for (const spoof of [
        `www.${hostname}`,
        `not${hostname}`,
        `${hostname}.evil.example`,
        `${hostname}/path`,
        `${hostname}@evil.example`,
      ])
        expect(getHubWebsite(spoof), spoof).toBeNull();
    }
    for (const key of expectedKeys) {
      const guessedHostname = `${key}.abilityvillage.com`;
      if (!(guessedHostname in expected17DomainMap)) {
        expect(
          getHubWebsite(guessedHostname),
          `Do not invent a domain for ${key}`
        ).toBeNull();
      }
    }
    for (const hostname of [
      "abilityvillage.com",
      "www.abilityvillage.com",
      "localhost:3000",
      "parents-evil.abilityvillage.com",
      "veterans-extra.abilityvillage.com",
      "veterans.abilityvillage.com.evil.example",
      "caregivers.abilityvillage.com.evil.example",
    ]) {
      expect(getHubWebsite(hostname), hostname).toBeNull();
    }
  });
});
