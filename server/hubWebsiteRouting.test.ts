import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getHubWebsite, getHubWebsiteCrisisHref } from "../shared/hubWebsite";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const app = read("../client/src/App.tsx");
const main = read("../client/src/main.tsx");
const html = read("../client/index.html");
const server = read("./_core/index.ts");

const hubs = [
  {
    key: "veterans",
    rootPath: "/veterans",
    title: "Veterans Resource Hub — Ability Village",
    siteName: "Veterans Resource Hub",
    domain: "veterans.abilityvillage.com",
  },
  {
    key: "caregivers",
    rootPath: "/caregivers",
    title: "Caregivers Resource Hub — Ability Village",
    siteName: "Caregivers Resource Hub",
    domain: "caregivers.abilityvillage.com",
  },
] as const;

describe("getHubWebsite", () => {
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
  }

  it.each([
    "",
    "abilityvillage.com",
    "www.abilityvillage.com",
    "localhost:3000",
    "127.0.0.1",
    "other.abilityvillage.com",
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
  it("selects the existing page component only for the root route using the browser hostname", () => {
    expect(app).toContain('import { getHubWebsite } from "@shared/hubWebsite"');
    expect(app).toContain('getHubWebsite(typeof window === "undefined" ? "" : window.location.hostname)');
    expect(app).toMatch(/const RootPage = hubWebsite\?\.key === "veterans" \? VeteransPage : hubWebsite\?\.key === "caregivers" \? CaregiversPage : Home;/);
    expect(app).toContain('<Route path="/" component={RootPage} />');
    expect(app).not.toContain("getHubSubdomainRedirect");
    expect(app).not.toContain("x-forwarded-host");
  });

  it("retains canonical hub pages, nested hub routes, and unrelated global routes", () => {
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
    expect(app).toContain('const path = browserPath === "/" ? hubWebsite?.rootPath ?? browserPath : browserPath;');
    expect(app).toContain('const canonicalUrl = `https://abilityvillage.com${path}`;');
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
    expect(main).toMatch(/const queryClient = new QueryClient\(\);\s*initializePerformanceMeasurement\(\);/);
    expect(main.match(/createRoot\(/g)).toHaveLength(1);
    expect(main).toMatch(/createRoot\(document\.getElementById\("root"\)!\)\.render\(\s*<trpc\.Provider/);
    expect(main).toContain("<App />");
  });

  it("does not register obsolete hostname middleware and preserves OAuth, API, and analytics", () => {
    expect(server).not.toContain("hubSubdomainRedirectMiddleware");
    expect(server).not.toContain("x-forwarded-host");
    expect(server).toContain("registerOAuthRoutes(app);");
    expect(server).toContain("createExpressMiddleware({");
    expect(main).toContain("if (!isUnauthorized || !isProtectedBrowserPath()) return;");
    expect(main).toContain('url: "/api/trpc"');
    expect(main).toContain("reportUnhandledClientCrash");
    expect(html).toContain("G-DYVCDHKSSE");
    expect(html).toContain("%VITE_ANALYTICS_ENDPOINT%/umami");
    expect(html).toContain('src="/src/main.tsx"');
  });
});
