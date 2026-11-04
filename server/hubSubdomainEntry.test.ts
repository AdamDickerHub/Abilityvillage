import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { getHubSubdomainRedirect } from "../shared/hubSubdomainRedirects";

const html = readFileSync("client/index.html", "utf8");
const script = html.match(/<script id="hub-subdomain-entry">([\s\S]*?)<\/script>/)?.[1];

describe("early HTML hub redirect", () => {
  it.each([
    ["veterans.abilityvillage.com", "/"],
    ["caregivers.abilityvillage.com", "/"],
    ["VETERANS.ABILITYVILLAGE.COM.", "/"],
    ["abilityvillage.com", "/"],
    ["www.abilityvillage.com", "/"],
    ["localhost", "/"],
    ["veterans.abilityvillage.com.evil.example", "/"],
    ["veterans.abilityvillage.com", "/api/trpc/auth.me"],
    ["caregivers.abilityvillage.com", "/account"],
  ])("matches only the approved entry at %s%s", (hostname, pathname) => {
    expect(script).toBeTruthy();
    const targets: string[] = [];
    runInNewContext(script!, { window: { location: { hostname, pathname, search: "?next=https://evil.example", replace: (target: string) => targets.push(target) } } });
    const expected = getHubSubdomainRedirect(hostname, pathname);
    expect(targets).toEqual(expected ? [expected] : []);
  });

  it("runs before analytics, third-party widgets, and the app module", () => {
    const position = html.indexOf('id="hub-subdomain-entry"');
    expect(position).toBeGreaterThan(0);
    expect(position).toBeLessThan(html.indexOf("adsbygoogle"));
    expect(position).toBeLessThan(html.indexOf("accessibilitywebsite.com"));
    expect(position).toBeLessThan(html.indexOf('src="/src/main.tsx"'));
  });

  it("does not immediately render the app-level recovery screen", () => {
    const main = readFileSync("client/src/main.tsx", "utf8");
    expect(main).not.toContain("Opening your Ability Village resource hub…");
    expect(main).toContain("window.setTimeout(() => {");
    expect(main).toContain("}, 3000);");
  });
});
