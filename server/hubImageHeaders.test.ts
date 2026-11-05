import { readFileSync, readdirSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE_BY_ROOT } from "../shared/hubArchitecture";
import { VETERAN_AI_PROGRAM_PATH } from "../shared/veteransAIProgram";
import { getHubWebsite } from "../shared/hubWebsite";

const readSource = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");
const parseSource = (path: string) =>
  ts.createSourceFile(
    path,
    readSource(path),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );

function findNodes<T extends ts.Node>(
  root: ts.Node,
  predicate: (node: ts.Node) => node is T
): T[] {
  const matches: T[] = [];
  const visit = (node: ts.Node) => {
    if (predicate(node)) matches.push(node);
    ts.forEachChild(node, visit);
  };
  visit(root);
  return matches;
}

function openingElements(file: ts.SourceFile, tag: string) {
  return findNodes(
    file,
    (node): node is ts.JsxOpeningElement | ts.JsxSelfClosingElement =>
      (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
      node.tagName.getText(file) === tag
  );
}

function attribute(
  element: ts.JsxOpeningElement | ts.JsxSelfClosingElement,
  name: string
) {
  return element.attributes.properties.find(
    (prop): prop is ts.JsxAttribute =>
      ts.isJsxAttribute(prop) && prop.name.getText() === name
  );
}

// Accept inline strings or local string constants; image filenames and editorial
// alt/eyebrow wording are intentionally not frozen by this regression contract.
function stringValue(
  node: ts.Node | undefined,
  file: ts.SourceFile
): string | undefined {
  if (!node) return undefined;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    return node.text;
  if (ts.isJsxExpression(node)) return stringValue(node.expression, file);
  if (ts.isIdentifier(node)) {
    const declaration = findNodes(file, ts.isVariableDeclaration).find(
      decl => ts.isIdentifier(decl.name) && decl.name.text === node.text
    );
    return stringValue(declaration?.initializer, file);
  }
  return undefined;
}

function hubHero(path: string) {
  const file = parseSource(path);
  const layouts = openingElements(file, "PageLayout");
  expect(layouts, `${path} should have one shared page layout`).toHaveLength(1);
  const props = Object.fromEntries(
    [
      "title",
      "section",
      "heroPresentation",
      "heroImage",
      "heroImageAlt",
      "heroEyebrow",
    ].map(name => [
      name,
      stringValue(attribute(layouts[0], name)?.initializer, file),
    ])
  );
  return { file, layout: layouts[0], props };
}

const hubs = [
  { page: "../client/src/pages/Veterans.tsx", root: "/veterans" },
  { page: "../client/src/pages/Caregivers.tsx", root: "/caregivers" },
] as const;

describe("Veterans and Caregivers image-header source contract", () => {
  it("classifies the two standalone website roots without turning unrelated hosts into hub sites", () => {
    expect(getHubWebsite("veterans.abilityvillage.com")).toMatchObject({
      key: "veterans",
      rootPath: "/veterans",
    });
    expect(getHubWebsite("caregivers.abilityvillage.com")).toMatchObject({
      key: "caregivers",
      rootPath: "/caregivers",
    });
    expect(getHubWebsite("abilityvillage.com")).toBeNull();
    expect(
      getHubWebsite("veterans.abilityvillage.com.evil.example")
    ).toBeNull();
  });

  it.each(hubs)(
    "opts $root into a managed, meaningfully described image header",
    ({ page, root }) => {
      const { layout, props } = hubHero(page);
      expect(props.section).toBe("community");
      expect(props.heroPresentation).toBe("image-header");
      expect(props.heroImage).toMatch(
        /^\/manus-storage\/[^?#\s]+\.(?:avif|webp|png|jpe?g)(?:[?#].*)?$/i
      );
      expect(
        props.heroImageAlt?.trim().split(/\s+/).length ?? 0
      ).toBeGreaterThanOrEqual(5);
      expect(props.heroImageAlt).not.toMatch(
        /^(?:image|photo|picture|hero|banner|placeholder)(?:\s+of\s+(?:veterans|caregivers))?$/i
      );
      expect(props.heroImageAlt).not.toBe(props.title);
      expect(props.heroEyebrow?.trim().length ?? 0).toBeGreaterThan(0);
      expect(attribute(layout, "breadcrumb")?.getText()).toContain(root);
      expect(HUB_ARCHITECTURE_BY_ROOT.has(root)).toBe(true);
    }
  );

  it("uses distinct managed photographs and descriptions for the two audiences", () => {
    const heroes = hubs.map(hub => hubHero(hub.page).props);
    expect(new Set(heroes.map(hero => hero.heroImage)).size).toBe(2);
    expect(new Set(heroes.map(hero => hero.heroImageAlt)).size).toBe(2);
  });

  it("keeps the image-header mode optional rather than replacing every shared hero", () => {
    const file = parseSource("../client/src/components/PageLayout.tsx");
    const props = findNodes(file, ts.isInterfaceDeclaration).find(
      node => node.name.text === "PageLayoutProps"
    );
    expect(props).toBeDefined();
    for (const name of ["heroPresentation", "heroImageAlt", "heroEyebrow"]) {
      const member = props?.members.find(
        (node): node is ts.PropertySignature =>
          ts.isPropertySignature(node) && node.name.getText(file) === name
      );
      expect(member?.questionToken, `${name} must remain opt-in`).toBeDefined();
    }
    const presentation = findNodes(file, ts.isBindingElement).find(
      node => node.name.getText(file) === "heroPresentation"
    );
    expect(presentation).toBeDefined();
    // Omission (with or without an explicit non-image default) must not select the new mode.
    expect(stringValue(presentation?.initializer, file)).not.toBe(
      "image-header"
    );
    expect(file.text).toContain("image-header");
    const websiteHeroes = openingElements(file, "HubWebsiteHero");
    expect(websiteHeroes).toHaveLength(1);
    expect(
      attribute(websiteHeroes[0], "image")?.initializer?.getText(file)
    ).toContain("heroImage");
    expect(
      attribute(websiteHeroes[0], "imageAlt")?.initializer?.getText(file)
    ).toContain("heroImageAlt");
    expect(
      attribute(websiteHeroes[0], "eyebrow")?.initializer?.getText(file)
    ).toContain("heroEyebrow");
    const images = openingElements(file, "img");
    expect(
      images.some(
        img => stringValue(attribute(img, "alt")?.initializer, file) === ""
      )
    ).toBe(true);
    const hero = parseSource("../client/src/components/HubWebsiteHero.tsx");
    expect(hero.text).toContain("hub-image-header");
    const websiteImages = openingElements(hero, "img").filter(
      img =>
        stringValue(attribute(img, "data-testid")?.initializer, hero) ===
        "hub-header-image"
    );
    expect(websiteImages).toHaveLength(1);
    expect(
      attribute(websiteImages[0], "alt")?.initializer?.getText(hero)
    ).toContain("imageAlt");
    expect(openingElements(hero, "h1")).toHaveLength(1);
  });

  it("does not silently opt unrelated PageLayout pages into the new photo treatment", () => {
    const pageDirectory = new URL("../client/src/pages/", import.meta.url);
    const optedIn = readdirSync(pageDirectory, { recursive: true })
      .map(String)
      .filter(path => path.endsWith(".tsx"))
      .filter(path => {
        const file = parseSource(`../client/src/pages/${path}`);
        return openingElements(file, "PageLayout").some(
          layout =>
            stringValue(
              attribute(layout, "heroPresentation")?.initializer,
              file
            ) === "image-header"
        );
      });
    expect(optedIn.sort()).toEqual(["Caregivers.tsx", "Veterans.tsx"]);
  });

  it("retains shared urgent information, independent pathways, secondary navigation, and the public Veterans program", () => {
    const layout = readSource("../client/src/components/PageLayout.tsx");
    expect(layout).toContain("directCrisisHref");
    expect(layout).toContain("/crisis-support#crisis-guide");
    expect(layout).toContain("HubTaskPathways");
    expect(layout).toContain("HubSecondaryNavigation");
    for (const { root } of hubs)
      expect(HUB_ARCHITECTURE_BY_ROOT.get(root)?.topics).toHaveLength(3);
    const veterans = readSource("../client/src/pages/Veterans.tsx");
    expect(veterans).toContain("VETERAN_AI_PROGRAM_PATH");
    expect(veterans).toContain("veterans-ai-program-entry");
    expect(veterans).toContain("veterans-transition-navigator");
    const caregivers = readSource("../client/src/pages/Caregivers.tsx");
    expect(caregivers).toContain("CaregiverStartGuide");
    expect(caregivers).toContain("CaregiverQuickActions");
    expect(VETERAN_AI_PROGRAM_PATH).toBe("/veterans/ai-transition");
    const app = parseSource("../client/src/App.tsx");
    expect(
      openingElements(app, "Route").some(
        route =>
          stringValue(attribute(route, "path")?.initializer, app) ===
          VETERAN_AI_PROGRAM_PATH
      )
    ).toBe(true);
  });
});
