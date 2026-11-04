import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

// Proxy the preview shell through an alias, independently of public DNS and TLS.
describe("hub alias gateway navigation", () => {
  it.each(["early-head", "app-fallback"])("opens both canonical hubs through %s without alias homepage data", async mode => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      for (const [alias, path] of [["veterans", "/veterans"], ["caregivers", "/caregivers"]]) {
        const context = await browser.newContext();
        const page = await context.newPage();
        const dataRequests: string[] = [];
        await page.route("**/*", async route => {
          const url = new URL(route.request().url());
          if (url.hostname === `${alias}.abilityvillage.com`) {
            if (url.pathname.startsWith("/api/")) dataRequests.push(url.pathname);
            // Prove head navigation is independent of downloading the full app.
            if (mode === "early-head" && url.pathname === "/src/main.tsx") return route.abort();
            const upstream = await route.fetch({ url: `http://localhost:3000${url.pathname}${url.search}` });
            if (mode === "app-fallback" && url.pathname === "/") {
              const body = (await upstream.text()).replace(/<script id="hub-subdomain-entry">[\s\S]*?<\/script>/, "");
              await route.fulfill({ response: upstream, body });
            } else {
              await route.fulfill({ response: upstream });
            }
          } else if (url.hostname === "abilityvillage.com") {
            await route.fulfill({ contentType: "text/html", body: "<!doctype html><title>Canonical hub</title><h1>Canonical hub destination</h1>" });
          } else {
            await route.abort();
          }
        });
        await page.goto(`http://${alias}.abilityvillage.com/?next=https://example.invalid/`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForURL(`https://abilityvillage.com${path}`, { timeout: 30000, waitUntil: "domcontentloaded" });
        expect(page.url()).toBe(`https://abilityvillage.com${path}`);
        expect(dataRequests).toEqual([]);
        await context.close();
      }
    } finally {
      await browser.close();
    }
  }, 90000);
});
