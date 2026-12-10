import { readFileSync } from "node:fs";
import type { Request } from "express";
import { describe, expect, it } from "vitest";
import { HUB_SUBDOMAIN_PREFIXES } from "../shared/hubWebsite";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { getHubShareMetadataHostname } from "./hubShareMetadataHost";
import { injectRouteCanonical } from "./_core/vite";

const template = readFileSync("client/index.html", "utf8");
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const req = (hostname: string, original?: string | string[], forwarded?: string | string[]) => ({
  hostname,
  headers: { "x-original-host": original, "x-forwarded-host": forwarded },
}) as Pick<Request, "hostname" | "headers">;

function htmlFor(request: Pick<Request, "hostname" | "headers">, path = "/?utm_source=share") {
  return injectRouteCanonical(template, path, getHubShareMetadataHostname(request));
}

function assertHubCard(html: string, key: keyof typeof HUB_SUBDOMAIN_PREFIXES) {
  const hub = hubWebsiteContent[key];
  const image = `https://abilityvillage.com${hub.image}`;
  expect(html).toContain(`<title>${escape(hub.seoTitle)}</title>`);
  for (const [name, value] of Object.entries({
    "og:title": hub.seoTitle, "og:description": hub.description,
    "og:site_name": `Ability Village · ${hub.name}`, "og:image": image,
    "og:image:alt": hub.imageAlt, "og:image:width": "1440", "og:image:height": "960",
    "og:url": `https://abilityvillage.com${hub.rootPath}`,
  })) {
    expect(html).toContain(`<meta property="${name}" content="${escape(value)}" />`);
    expect(html.match(new RegExp(`property="${name}"`, "g"))).toHaveLength(1);
  }
  for (const [name, value] of Object.entries({
    "twitter:card": "summary_large_image", "twitter:title": hub.seoTitle,
    "twitter:description": hub.description, "twitter:image": image, "twitter:image:alt": hub.imageAlt,
  })) expect(html).toContain(`<meta name="${name}" content="${escape(value)}" />`);
  expect(html.match(/<title>/g)).toHaveLength(1);
  expect(html.match(/rel="canonical"/g)).toHaveLength(1);
  expect(html).toContain(`<link rel="canonical" href="https://abilityvillage.com${hub.rootPath}" />`);
  expect(html).not.toContain('content="noindex');
}

describe("Hub-specific crawler cards through the verified gateway host pair", () => {
  for (const [key, prefix] of Object.entries(HUB_SUBDOMAIN_PREFIXES)) {
    const hubKey = key as keyof typeof HUB_SUBDOMAIN_PREFIXES;
    const host = `${prefix}.abilityvillage.com`;
    it(`${key} serves a unique image, exact title, description and brand through the gateway`, () => {
      const request = req("internal-origin.example", host, host);
      expect(getHubShareMetadataHostname(request)).toBe(host);
      assertHubCard(htmlFor(request), hubKey);
    });
    it(`${key} keeps direct-origin and canonical hub-path cards consistent`, () => {
      assertHubCard(htmlFor(req(host)), hubKey);
      assertHubCard(htmlFor(req("abilityvillage.com"), `/${key}`), hubKey);
      expect(getHubShareMetadataHostname(req("internal-origin.example", `${host.toUpperCase()}.:443`, `${host}:443`))).toBe(host);
    });
  }
  it("uses seventeen distinct existing managed images rather than the generic homepage image", () => {
    const images = Object.keys(HUB_SUBDOMAIN_PREFIXES).map(key => hubWebsiteContent[key].image);
    expect(new Set(images).size).toBe(17);
    expect(images.every(image => image.startsWith("/manus-storage/") && image.endsWith(".jpg"))).toBe(true);
    expect(images.every(image => !image.includes("ability-village-link-preview"))).toBe(true);
  });
});

describe("Metadata-only gateway host guards", () => {
  for (const [label, original, forwarded] of [
    ["both absent", undefined, undefined],
    ["only original", "dental.abilityvillage.com", undefined],
    ["only forwarded", undefined, "dental.abilityvillage.com"],
    ["conflicting hubs", "dental.abilityvillage.com", "parents.abilityvillage.com"],
    ["comma original", "dental.abilityvillage.com, parents.abilityvillage.com", "dental.abilityvillage.com"],
    ["comma forwarded", "dental.abilityvillage.com", "dental.abilityvillage.com, parents.abilityvillage.com"],
    ["duplicate original", ["dental.abilityvillage.com", "dental.abilityvillage.com"], "dental.abilityvillage.com"],
    ["duplicate forwarded", "dental.abilityvillage.com", ["dental.abilityvillage.com", "dental.abilityvillage.com"]],
    ["lookalike", "dental.abilityvillage.com.evil.example", "dental.abilityvillage.com.evil.example"],
    ["unapproved dentistry alias", "dentistry.abilityvillage.com", "dentistry.abilityvillage.com"],
    ["URL shaped", "https://dental.abilityvillage.com", "https://dental.abilityvillage.com"],
    ["path shaped", "dental.abilityvillage.com/dentistry", "dental.abilityvillage.com/dentistry"],
    ["nonnumeric port", "dental.abilityvillage.com:abc", "dental.abilityvillage.com:abc"],
    ["double dot", "dental.abilityvillage.com..", "dental.abilityvillage.com.."],
    ["central gateway", "abilityvillage.com", "abilityvillage.com"],
    ["www gateway", "www.abilityvillage.com", "www.abilityvillage.com"],
  ] as const) {
    it(`rejects ${label} instead of manufacturing an alias card`, () => {
      const request = req("internal-origin.example", original as string | string[] | undefined, forwarded as string | string[] | undefined);
      expect(getHubShareMetadataHostname(request)).toBeUndefined();
      expect(htmlFor(request)).toContain("<title>Ability Village — Global Disability &amp; Special Needs Support</title>");
    });
  }
  it.each(["abilityvillage.com", "www.abilityvillage.com", "ABILITYVILLAGE.COM."])("direct central Host %s cannot be overridden", host => {
    expect(getHubShareMetadataHostname(req(host, "dental.abilityvillage.com", "dental.abilityvillage.com"))).toBeUndefined();
  });
  it("direct exact Host is authoritative, without mutating the request", () => {
    const request = req("dental.abilityvillage.com", "parents.abilityvillage.com", "parents.abilityvillage.com");
    const before = JSON.stringify(request);
    expect(getHubShareMetadataHostname(request)).toBe("dental.abilityvillage.com");
    expect(JSON.stringify(request)).toBe(before);
  });
  it("only the root uses alias metadata: nested guide and private workspace retain their own cards", () => {
    const request = req("internal-origin.example", "dental.abilityvillage.com", "dental.abilityvillage.com");
    expect(htmlFor(request, "/education/school-safety-emergency-guide")).toContain("School Safety &amp; Emergency Planning Guide | Ability Village");
    expect(htmlFor(request, "/admin/dental-candidates/new-york")).toContain('content="noindex, nofollow"');
    expect(htmlFor(request, "/editors")).toContain('content="noindex, nofollow"');
  });
  it("only the two HTML response call sites use the resolver; no redirects or diagnostics", () => {
    // Production HTML is served from vite.ts; the dev-server HTML path moved to viteDev.ts.
    const source = readFileSync("server/_core/vite.ts", "utf8");
    const devSource = readFileSync("server/_core/viteDev.ts", "utf8");
    expect(source.match(/getHubShareMetadataHostname\(req\)/g)).toHaveLength(1);
    expect(devSource.match(/getHubShareMetadataHostname\(req\)/g)).toHaveLength(1);
    for (const file of [source, devSource]) {
      expect(file).not.toContain("av_share_diagnostic");
      expect(file).not.toContain("x-av-share");
    }
    const entry = readFileSync("server/_core/index.ts", "utf8");
    const app = readFileSync("server/_core/app.ts", "utf8");
    expect(entry).not.toContain("getHubShareMetadataHostname");
    expect(app).not.toContain("getHubShareMetadataHostname");
    const helper = readFileSync("server/hubShareMetadataHost.ts", "utf8");
    expect(helper).not.toContain(".redirect(");
    expect(helper).not.toContain("req.hostname =");
  });

  it("trusts exactly one proxy hop (Vercel's edge), never an unbounded forwarded chain", () => {
    // The app factory (server/_core/app.ts) is the real entry for both dev and Vercel.
    const entry = readFileSync("server/_core/index.ts", "utf8");
    const app = readFileSync("server/_core/app.ts", "utf8");
    expect(entry).not.toMatch(/\.set\(["']trust proxy/);
    expect(app).toContain('app.set("trust proxy", 1);');
    expect(app).not.toMatch(/\.set\(["']trust proxy["'],\s*true/);
  });
});
