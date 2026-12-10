import { readFileSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { getHubWebsite, getHubWebsiteCrisisHref } from "../shared/hubWebsite";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const app = read("../client/src/App.tsx");
const main = read("../client/src/main.tsx");
const html = read("../client/index.html");
const server = read("./_core/index.ts");
// Middleware and routes are registered in the shared app factory used by dev and Vercel.
const appFactory = read("./_core/app.ts");

// Independent acceptance map: aliases are explicitly authorized, never derived
// from the product hostname registry or guessed from canonical hub keys.
const expectedHubs = [
  { domain: "parents.abilityvillage.com", key: "parents", rootPath: "/parents", component: "ParentsPage" },
  { domain: "caregivers.abilityvillage.com", key: "caregivers", rootPath: "/caregivers", component: "CaregiversPage" },
  { domain: "neurodiversity.abilityvillage.com", key: "self-advocates", rootPath: "/self-advocates", component: "SelfAdvocatesPage" },
  { domain: "fostering.abilityvillage.com", key: "foster-care", rootPath: "/foster-care", component: "FosterCarePage" },
  { domain: "veterans.abilityvillage.com", key: "veterans", rootPath: "/veterans", component: "VeteransPage" },
  { domain: "education.abilityvillage.com", key: "education", rootPath: "/education", component: "EducationHub" },
  { domain: "benefits.abilityvillage.com", key: "funding", rootPath: "/funding", component: "FundingHub" },
  { domain: "advocacy.abilityvillage.com", key: "advocates", rootPath: "/advocates", component: "AdvocatesPage" },
  { domain: "dental.abilityvillage.com", key: "dentistry", rootPath: "/dentistry", component: "DentistryPage" },
  { domain: "womenshealth.abilityvillage.com", key: "womens-health", rootPath: "/womens-health", component: "WomensHealthHub" },
  { domain: "menshealth.abilityvillage.com", key: "mens-health", rootPath: "/mens-health", component: "MensHealthHub" },
  { domain: "travel.abilityvillage.com", key: "medical-tourism", rootPath: "/medical-tourism", component: "MedicalTourismPage" },
  { domain: "housing.abilityvillage.com", key: "housing", rootPath: "/housing", component: "HousingHub" },
  { domain: "assistivetech.abilityvillage.com", key: "technology", rootPath: "/technology", component: "TechnologyPage" },
  { domain: "volunteer.abilityvillage.com", key: "volunteers", rootPath: "/volunteers", component: "VolunteersPage" },
  { domain: "stories.abilityvillage.com", key: "history", rootPath: "/history", component: "HistoryHub" },
  { domain: "newcomers.abilityvillage.com", key: "new-roots", rootPath: "/new-roots", component: "NewRoots" },
] as const;
const hubs = expectedHubs.map(({ component: _component, ...hub }) => ({
  ...hub,
  title: hubWebsiteContent[hub.key].seoTitle,
  siteName: hubWebsiteContent[hub.key].name,
}));

describe("getHubWebsite", () => {
  it("covers exactly the 17 authorized aliases and existing hub identities", () => {
    expect(expectedHubs).toHaveLength(17);
    expect(new Set(hubs.map(hub => hub.domain)).size).toBe(17);
    expect(new Set(hubs.map(hub => hub.key)).size).toBe(17);
  });

  it("uses the actual dedicated Veterans hotline anchor", () => {
    expect(getHubWebsiteCrisisHref("veterans")).toBe("/veterans/crisis-situations#emergency-hotlines");
    expect(read("../client/src/pages/veterans/VeteransCrisisSituations.tsx")).toContain('id="emergency-hotlines"');
  });

  it("preserves the direct, header-free caregiver crisis guide", () => {
    expect(getHubWebsiteCrisisHref("caregivers")).toBe("/caregivers/crisis-support#crisis-guide");
    expect(read("../client/src/pages/HubCrisisSupport.tsx")).toContain('id="crisis-guide"');
  });

  for (const hub of hubs) {
    it.each([
      hub.domain,
      hub.domain.toUpperCase(),
      `${hub.domain}:443`,
      `${hub.domain.toUpperCase()}:3000`,
      `${hub.domain}.`,
      `${hub.domain.toUpperCase()}.:8080`,
      ` ${hub.domain} `,
    ])("classifies the exact owned hostname %s", hostname => {
      expect(getHubWebsite(hostname)).toEqual(hub);
    });

    it.each([
      `www.${hub.domain}`,
      `not${hub.domain}`,
      `${hub.domain}.evil.example`,
      `https://${hub.domain}`,
      `${hub.domain}/path`,
      `${hub.domain}:abc`,
      `${hub.domain}:443:8080`,
      `${hub.domain}..`,
      `${hub.domain}@evil.example`,
      `${hub.domain}, abilityvillage.com`,
    ])("rejects malformed or spoofed alias %s", hostname => {
      expect(getHubWebsite(hostname)).toBeNull();
    });
  }

  it.each([
    "",
    "abilityvillage.com",
    "www.abilityvillage.com",
    "localhost:3000",
    "127.0.0.1",
    "other.abilityvillage.com",
    "gardening.abilityvillage.com",
    "garden.abilityvillage.com",
    "gardens4us.abilityvillage.com",
    "www.veterans.abilityvillage.com",
    "www.caregivers.abilityvillage.com",
    "notveterans.abilityvillage.com",
    "notcaregivers.abilityvillage.com",
    "veterans.abilityvillage.com.evil.example",
    "caregivers.abilityvillage.com.evil.example",
    "https://veterans.abilityvillage.com",
    "veterans.abilityvillage.com/path",
    "veterans.abilityvillage.com:abc",
    "caregivers.abilityvillage.com:443:8080",
    "veterans.abilityvillage.com..",
    "caregivers.abilityvillage.com@evil.example",
    "veterans.abilityvillage.com, caregivers.abilityvillage.com",
  ])("does not classify a central, unrelated, or malformed hostname %s", hostname => {
    expect(getHubWebsite(hostname)).toBeNull();
  });
});

describe("standalone hub root integration", () => {
  it("selects the existing page component only for the root route using the browser hostname and a complete typed map", () => {
    expect(app).toMatch(/import\s*\{[^}]*\bgetHubWebsite\b[^}]*\}\s*from\s*"@shared\/hubWebsite"/);
    expect(app).toContain('getHubWebsite(typeof window === "undefined" ? "" : window.location.hostname)');
    expect(app).toMatch(/const RootPage\s*=\s*hubWebsite\s*\?\s*hubRootPages\[hubWebsite\.key\]\s*:\s*Home\s*;/);

    const file = ts.createSourceFile("App.tsx", app, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    let rootPages: ts.VariableDeclaration | undefined;
    let constantMap = false;
    const visit = (node: ts.Node) => {
      if (ts.isVariableDeclaration(node) && node.name.getText(file) === "hubRootPages") {
        rootPages = node;
        constantMap = ts.isVariableDeclarationList(node.parent) && Boolean(node.parent.flags & ts.NodeFlags.Const);
      }
      ts.forEachChild(node, visit);
    };
    visit(file);
    expect(rootPages, "App must declare hubRootPages").toBeDefined();
    expect(constantMap, "hubRootPages must be a const").toBe(true);
    let initializer = rootPages?.initializer;
    const mapType = rootPages?.type ?? (initializer && ts.isSatisfiesExpression(initializer) ? initializer.type : undefined);
    expect(mapType, "Use a typed map (type annotation or satisfies), not a legacy ternary").toBeDefined();
    if (initializer && ts.isSatisfiesExpression(initializer)) initializer = initializer.expression;
    expect(initializer && ts.isObjectLiteralExpression(initializer), "Map directly to the existing hub page components").toBe(true);
    if (!initializer || !ts.isObjectLiteralExpression(initializer)) throw new Error("Missing hubRootPages object");
    const entries = initializer.properties.map(property => {
      if (!ts.isPropertyAssignment(property)) throw new Error("Use explicit hubRootPages entries, not spreads");
      const key = ts.isStringLiteral(property.name) ? property.name.text : property.name.getText(file);
      return [key, property.initializer.getText(file)];
    });
    expect(entries).toHaveLength(32);
    expect(entries.filter(([key]) => key === "gardening")).toEqual([["gardening", "Gardening"]]);
    expect(Object.fromEntries(entries.filter(([key]) => expectedHubs.some(hub => hub.key === key)))).toEqual(Object.fromEntries(expectedHubs.map(hub => [hub.key, hub.component])));
    expect(app).toContain('<Route path="/" component={RootPage} />');
    expect(app).not.toContain("getHubSubdomainRedirect");
    expect(app).not.toContain("x-forwarded-host");
  });

  it("retains canonical hub pages, nested hub routes, and unrelated global routes", () => {
    for (const hub of expectedHubs) {
      expect(app).toContain(`<Route path="${hub.rootPath}" component={${hub.component}} />`);
    }
    for (const route of [
      '<Route path="/veterans" component={VeteransPage} />',
      '<Route path="/caregivers" component={CaregiversPage} />',
      '<Route path="/veterans/mental-health" component={VeteransMentalHealth} />',
      '<Route path="/veterans/benefits" component={VeteransBenefits} />',
      '<Route path="/caregivers/respite" component={CaregiversRespite} />',
      '<Route path="/caregivers/plan/shared/:token" component={SharedCaregiverPlan} />',
      '<Route path="/directory" component={DirectoryPage} />',
      '<Route path="/account" component={AccountPage} />',
      '<Route path="/admin" component={AdminDashboardPage} />',
    ]) {
      expect(app).toContain(route);
    }
  });

  it("keeps alias root metadata canonical to the original main-site hub URLs", () => {
    expect(app).toContain('getCanonicalUrl } from "@shared/canonicalUrl"');
    expect(app).toContain('const canonicalUrl = getCanonicalUrl(undefined, window.location.href);');
    expect(html).toContain('<link rel="canonical" href="https://abilityvillage.com" />');
  });

  it("has no early HTML or bootstrap hostname redirect or recovery screen", () => {
    expect(html).not.toContain("hub-subdomain-entry");
    expect(html).not.toContain("window.location.replace");
    expect(main).not.toContain("getHubSubdomainRedirect");
    expect(main).not.toContain("hubSubdomainDestination");
    expect(main).not.toContain("window.location.replace");
    expect(main).not.toContain("window.setTimeout");
    expect(main).not.toContain("Continue to your resource hub");
    // Bootstrap now hydrates server-rendered HTML when present and otherwise renders once.
    expect(main).toContain("const queryClient = new QueryClient();");
    expect(main).toContain("initializePerformanceMeasurement();");
    expect(main.indexOf("initializePerformanceMeasurement();")).toBeLessThan(main.indexOf("const rootElement"));
    expect(main.match(/createRoot\(/g)).toHaveLength(1);
    expect(main).toContain('const rootElement = document.getElementById("root")!;');
    expect(main).toMatch(/const tree = \(\s*<trpc\.Provider/);
    expect(main).toContain("if (rootElement.hasChildNodes()) hydrateRoot(rootElement, tree, { onRecoverableError: () => undefined });");
    expect(main).toContain("else createRoot(rootElement).render(tree);");
    expect(main).toContain("<App />");
  });

  it("does not register obsolete hostname middleware and preserves OAuth, API, and analytics", () => {
    for (const entry of [server, appFactory]) {
      expect(entry).not.toContain("hubSubdomainRedirectMiddleware");
      expect(entry).not.toContain("x-forwarded-host");
    }
    // Manus OAuth was replaced by first-party password auth after the Vercel migration.
    expect(appFactory).toContain("registerPasswordAuthRoutes(app);");
    expect(appFactory).toContain("createExpressMiddleware({");
    expect(main).toContain("if (!isUnauthorized || !isProtectedBrowserPath()) return;");
    expect(main).toContain('url: "/api/trpc"');
    expect(main).toContain("reportUnhandledClientCrash");
    expect(html).toContain("G-DYVCDHKSSE");
    // The Manus-hosted Umami analytics script was removed in the Vercel migration; GA4 remains.
    expect(html).toContain('src="/src/main.tsx"');
  });
});
