import { beforeAll, afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import express from "express";
import type { Server } from "node:http";
import { readFileSync } from "node:fs";
const state = vi.hoisted(() => ({ resolve: vi.fn() }));
vi.mock("./publicPageResponse", () => ({ getPublicPageResponse: state.resolve }));
import { serveStatic, injectRouteCanonical } from "./_core/vite";

const template = readFileSync("client/index.html", "utf8");
let server: Server;
let origin = "";
beforeAll(async () => {
  const app = express();
  const old = process.env.NODE_ENV;
  process.env.NODE_ENV = "development";
  serveStatic(app);
  process.env.NODE_ENV = old;
  await new Promise<void>(resolve => { server = app.listen(0, "127.0.0.1", resolve); });
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Test HTTP listener unavailable");
  origin = `http://127.0.0.1:${address.port}`;
});
afterAll(async () => { await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve())); });
beforeEach(() => { state.resolve.mockReset(); });

describe("Authoritative HTML status and metadata delivery", () => {
  it.each(["GET", "HEAD"])("%s authoritative miss is a real404, not a successful empty shell", async method => {
    state.resolve.mockResolvedValue({ status: 404, kind: "not-found", pathname: "/unknown-test-page", robots: "noindex, follow" });
    const response = await fetch(`${origin}/unknown-test-page`, { method });
    expect(response.status).toBe(404);
    expect(response.headers.get("x-robots-tag")).toBe("noindex, follow");
    if (method === "GET") expect(await response.text()).toContain('data-public-http-status="404"');
  });
  it("temporary database failure is503 with retry, no-store and no permanent noindex", async () => {
    state.resolve.mockResolvedValue({ status: 503, kind: "temporary", pathname: "/events/51" });
    const response = await fetch(`${origin}/events/51`);
    expect(response.status).toBe(503);
    expect(response.headers.get("retry-after")).toBe("300");
    expect(response.headers.get("cache-control")).toBe("no-store");
    const html = await response.text();
    expect(html).toContain('data-public-http-status="503"');
    expect(html).not.toMatch(/name="robots" content="noindex/);
  });
  it("approved public page stays200 and private shell stays200+noindex without private data", async () => {
    state.resolve.mockResolvedValue({ status: 200, kind: "static", pathname: "/veterans" });
    expect((await fetch(`${origin}/veterans`)).status).toBe(200);
    state.resolve.mockResolvedValue({ status: 200, kind: "static", pathname: "/account", robots: "noindex, nofollow" });
    const response = await fetch(`${origin}/account`);
    expect(response.status).toBe(200);
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(await response.text()).toContain('name="robots" content="noindex, nofollow"');
  });
  it("missing assets no longer return successful HTML", async () => {
    state.resolve.mockResolvedValue({ status: 404, kind: "not-found", pathname: "/assets/nonexistent-indexing-test.js", robots: "noindex, follow" });
    expect((await fetch(`${origin}/assets/nonexistent-indexing-test.js`)).status).toBe(404);
  });
  it("public record metadata is escaped and dollar replacement text stays literal", () => {
    const title = 'Reviewed $& <script>alert(1)</script> "resource"';
    const html = injectRouteCanonical(template, "/blog/test", undefined, { status: 200, kind: "blog", pathname: "/blog/test", title, description: 'Safe "description" $1', blog: { id: 1, slug: "test", title, excerpt: "Safe", coverImage: 'https://example.com/image?x="danger"', author: "Editorial", publishedAt: new Date() } });
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html).toContain('$&amp; &lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).toContain('image?x=&quot;danger&quot;');
    expect(html).not.toContain('<script>alert(1)</script>');
  });
  it("query alternatives and exact alias roots keep main-site canonical identities", () => {
    expect(injectRouteCanonical(template, "/directory?condition=Epilepsy", "veterans.abilityvillage.com")).toContain('rel="canonical" href="https://abilityvillage.com/directory"');
    expect(injectRouteCanonical(template, "/", "veterans.abilityvillage.com")).toContain('rel="canonical" href="https://abilityvillage.com/veterans"');
  });
});
