import { afterAll, beforeAll, expect, test } from "vitest";
import { chromium, type Browser, type Page } from "playwright-core";
import { build } from "esbuild";
import { createServer, type Server } from "node:http";
import path from "node:path";

let server: Server;
let browser: Browser;
let base: string;
const project = path.resolve(import.meta.dirname, "..");
const harness = `
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import DirectoryMap from './client/src/components/DirectoryMap';
window.__requests = []; window.__markers = []; window.__circles = []; window.__geoCalls = 0;
window.__auto = false;
Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { getCurrentPosition(success, failure) { window.__geoCalls++; window.__geoFailure = failure; window.__geoSuccess = success; } } });
class MockMap { constructor(container) { this.container = container; window.__map = this; } setCenter(v) { this.center = v; } setZoom(v) { this.zoom = v; } fitBounds(v) { this.bounds = v; } }
class Marker {
  constructor(options) { this.content = options.content; this.position = options.position; this.title = options.title; this.map = options.map; window.__markers.push(this); }
  set map(value) { this._map = value; if (value) { this.content.dataset.mockMarker = 'true'; this.content.dataset.markerTitle = this.title || ''; value.container.appendChild(this.content); } else this.content?.remove(); }
  get map() { return this._map; }
  addListener() { return { remove() {} }; }
}
class Bounds { constructor() { this.points = []; } extend(p) { this.points.push(p); } getCenter() { return this.points[0] || { lat: 0, lng: 0 }; } }
class Circle { constructor(options) { this.options = options; this.map = options.map; window.__circles.push(this); } setMap(map) { this.map = map; } getBounds() { return new Bounds(); } }
class InfoWindow { setContent(content) { this.content = content; } open() { this.close(); this.container = document.createElement('div'); this.container.id = 'mock-popup'; this.container.appendChild(this.content); document.body.appendChild(this.container); } close() { document.querySelector('#mock-popup')?.remove(); } }
function answer(request, precision = 'street') { request.callback([{ geometry: { location: { lat: () => precision === 'street' ? 40 : 41, lng: () => -80 }, location_type: precision === 'street' ? 'ROOFTOP' : 'APPROXIMATE' }, types: [precision === 'street' ? 'street_address' : 'locality'] }], 'OK'); }
class Geocoder { geocode({ address }, callback) { const request = { address, callback }; window.__requests.push(request); if (window.__auto) setTimeout(() => answer(request, /Main|Street/.test(address) ? 'street' : 'locality'), 0); } }
window.__answer = (address, precision) => { const request = window.__requests.find(item => item.address === address); if (!request) throw Error('missing request: ' + address); answer(request, precision); };
window.__mockGoogle = { maps: { Map: MockMap, Geocoder, marker: { AdvancedMarkerElement: Marker }, LatLngBounds: Bounds, Circle, InfoWindow, event: { clearInstanceListeners() {} } } };
if (!location.search.includes('loader')) window.google = window.__mockGoogle;
const source = { sourceUrl: 'https://clinic.example/contact', website: 'https://clinic.example/', country: 'USA', state: 'PA', city: 'Pittsburgh', category: 'Dentist', specialties: ['Pediatric dentistry'], insurance: ['Recorded plan'], address: '120 Main Street' };
window.__source = source;
function Harness() {
  const [props, setProps] = useState({ listings: [], activeRegion: 'usa', currentPageLabel: 'Page 1', totalMatchedListings: 100 });
  window.__set = changes => setProps(previous => ({ ...previous, ...changes }));
  return <DirectoryMap {...props} onUserLocation={(lat, lng) => { window.__chosen = { lat, lng }; }} onSelectListing={listing => { window.__selected = listing.id; }} />;
}
const root = createRoot(document.getElementById('root')); root.render(<Harness />); window.__unmount = () => root.unmount();
`;

beforeAll(async () => {
  const bundled = await build({
    stdin: {
      contents: harness,
      resolveDir: project,
      sourcefile: "directory-map-harness.tsx",
      loader: "tsx",
    },
    bundle: true,
    write: false,
    platform: "browser",
    format: "iife",
    jsx: "automatic",
    alias: { "@": path.join(project, "client/src") },
    define: { "import.meta.env": "{}", "process.env.NODE_ENV": '"test"' },
    logLevel: "silent",
  });
  server = createServer((request, response) => {
    response.setHeader(
      "Content-Type",
      request.url === "/bundle.js" ? "text/javascript" : "text/html"
    );
    response.end(
      request.url === "/bundle.js"
        ? bundled.outputFiles[0].text
        : '<!doctype html><html><body><main id="root"></main><script src="/bundle.js"></script></body></html>'
    );
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address() as { port: number };
  base = `http://127.0.0.1:${address.port}`;
  browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);
afterAll(async () => {
  await browser?.close();
  await new Promise<void>(resolve => server?.close(() => resolve()));
});
async function open(query = ""): Promise<Page> {
  const page = await browser.newPage();
  await page.goto(base + query);
  await page.getByTestId("directory-map").waitFor();
  await page.waitForFunction(() => typeof (window as any).__set === "function");
  return page;
}

test("current-page replacements cancel old geocodes, remove stale pins/popups, and retain the chosen radius", async () => {
  const page = await open();
  try {
    await page.evaluate(() => {
      const w = window as any;
      w.__set({
        listings: [{ ...w.__source, id: "old", name: "Old clinic" }],
        userLocation: { lat: 42, lng: -81 },
        radiusKm: 10,
      });
    });
    await page.waitForFunction(() => (window as any).__requests.length === 1);
    await page.evaluate(() => {
      const w = window as any;
      w.__set({
        listings: [
          {
            ...w.__source,
            id: "new",
            name: "New clinic",
            address: "121 New Street",
          },
        ],
        currentPageLabel: "Page 2",
      });
    });
    await page.waitForFunction(() =>
      (window as any).__requests.some((r: any) =>
        r.address.includes("121 New Street")
      )
    );
    await page.evaluate(() => {
      const w = window as any;
      w.__answer("120 Main Street, Pittsburgh, PA, USA", "street");
      w.__answer("121 New Street, Pittsburgh, PA, USA", "street");
    });
    await page.waitForFunction(() =>
      [...document.querySelectorAll("[data-mock-marker]")].some(node =>
        node.getAttribute("aria-label")?.includes("New clinic")
      )
    );
    expect(
      await page.locator('[data-mock-marker][aria-label*="Old clinic"]').count()
    ).toBe(0);
    expect(
      await page.getByTestId("directory-map-page-label").innerText()
    ).toContain("Page 2: 1 records of 100 matched");
    await page.locator('[data-mock-marker][aria-label*="New clinic"]').click();
    expect(await page.locator("#mock-popup").innerText()).toContain(
      "New clinic"
    );
    await page.evaluate(() => (window as any).__set({ listings: [] }));
    await page.waitForFunction(
      () =>
        !document.querySelector("#mock-popup") &&
        !document.querySelector('[data-mock-marker][aria-label*="New clinic"]')
    );
    expect(
      await page.evaluate(
        () =>
          (window as any).__circles.filter(
            (circle: any) => circle.map && circle.options.radius === 10000
          ).length
      )
    ).toBe(1);
    expect(await page.evaluate(() => (window as any).__geoCalls)).toBe(0);
    await page.evaluate(() => (window as any).__unmount());
    expect(
      await page.evaluate(
        () =>
          (window as any).__markers.filter((marker: any) => marker.map).length
      )
    ).toBe(0);
    expect(
      await page.evaluate(
        () =>
          (window as any).__circles.filter((circle: any) => circle.map).length
      )
    ).toBe(0);
  } finally {
    await page.close();
  }
}, 20_000);

test("overlapping locality pins group records without jitter, unsafe popup values stay text, and no locality distance appears", async () => {
  const page = await open();
  try {
    await page.evaluate(() => {
      const w = window as any;
      w.__auto = true;
      w.__set({
        userLocation: { lat: 42, lng: -81 },
        listings: [
          {
            ...w.__source,
            id: "one",
            name: '<img src=x onerror="window.__xss=1">',
            sourceUrl: null,
            website: "javascript:alert(1)",
            distanceKm: 2,
          },
          {
            ...w.__source,
            id: "two",
            name: "Second locality record",
            sourceUrl: null,
            distanceKm: 2,
          },
        ],
      });
    });
    await page
      .getByRole("button", {
        name: "2 listings — approximate locality, not a street location",
        exact: true,
      })
      .waitFor();
    expect(await page.locator("[data-mock-marker][aria-label]").count()).toBe(
      1
    );
    await page
      .getByRole("button", {
        name: "2 listings — approximate locality, not a street location",
        exact: true,
      })
      .click();
    const popup = page.locator("#mock-popup");
    expect(await popup.innerText()).toContain(
      '<img src=x onerror="window.__xss=1">'
    );
    expect(await popup.locator("img, script").count()).toBe(0);
    expect(await popup.locator("a").count()).toBe(1);
    expect(
      await popup
        .getByRole("link", { name: "Recorded website" })
        .getAttribute("href")
    ).toBe("https://clinic.example/");
    expect(await popup.locator('a[href^="javascript:"]').count()).toBe(0);
    expect(await page.evaluate(() => (window as any).__xss)).toBeUndefined();
    expect(await popup.innerText()).toContain(
      "Provider distance is unavailable"
    );
    expect(await popup.innerText()).not.toContain("2 mi");
    expect(await popup.innerText()).toContain(
      "Recorded insurance: Recorded plan"
    );
    await popup
      .getByRole("button", { name: "View listing details" })
      .last()
      .click();
    expect(await page.evaluate(() => (window as any).__selected)).toBe("two");
    await page.evaluate(() => {
      const w = window as any;
      w.__set({
        listings: [
          {
            ...w.__source,
            id: "precise",
            name: "Precise clinic",
            distanceKm: 12.4,
          },
        ],
      });
    });
    await page
      .getByRole("button", {
        name: "Precise clinic — street-address location",
        exact: true,
      })
      .waitFor();
    await page
      .getByRole("button", {
        name: "Precise clinic — street-address location",
        exact: true,
      })
      .click();
    expect(
      await popup
        .getByRole("link", { name: "Recorded source" })
        .getAttribute("href")
    ).toBe("https://clinic.example/contact");
    expect(
      await popup
        .getByRole("link", { name: "Recorded website" })
        .getAttribute("rel")
    ).toBe("noopener noreferrer");
    expect(await popup.innerText()).toContain(
      "straight-line from the selected origin (not driving distance)"
    );
  } finally {
    await page.close();
  }
}, 20_000);

test("geolocation is explicit, denial offers anonymous manual origin, and callbacks stop after unmount", async () => {
  const page = await open();
  try {
    expect(await page.evaluate(() => (window as any).__geoCalls)).toBe(0);
    await page
      .getByRole("button", { name: "Use My Location", exact: true })
      .click();
    expect(await page.evaluate(() => (window as any).__geoCalls)).toBe(1);
    await page.evaluate(() => (window as any).__geoFailure({ code: 1 }));
    expect(await page.getByRole("alert").innerText()).toContain(
      "without signing in"
    );
    await page.evaluate(() => {
      (window as any).__auto = true;
    });
    await page.getByRole("textbox", { name: /Search origin/ }).fill("15201");
    await page.getByRole("button", { name: "Set origin", exact: true }).click();
    await page.waitForFunction(() => !!(window as any).__chosen);
    expect(await page.evaluate(() => (window as any).__chosen)).toEqual({
      lat: 41,
      lng: -80,
    });
    await page
      .getByRole("button", { name: "Use My Location", exact: true })
      .click();
    await page.evaluate(() => {
      const w = window as any;
      w.__unmount();
      w.__geoSuccess({ coords: { latitude: 10, longitude: 20 } });
    });
    expect(await page.evaluate(() => (window as any).__chosen)).toEqual({
      lat: 41,
      lng: -80,
    });
  } finally {
    await page.close();
  }
}, 20_000);

test("map loader failure is visible and retries successfully without unhandled rejections", async () => {
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  let calls = 0;
  await page.route("**/v1/maps/proxy/maps/api/js?**", route => {
    calls++;
    return calls === 1
      ? route.abort("failed")
      : route.fulfill({
          contentType: "text/javascript",
          body: "window.google = window.__mockGoogle;",
        });
  });
  try {
    await page.goto(base + "?loader");
    await page
      .getByRole("button", { name: "Retry map", exact: true })
      .waitFor();
    expect(await page.getByRole("alert").innerText()).toContain(
      "could not be loaded"
    );
    expect(await page.getByTestId("directory-map").innerText()).toContain(
      "directory list and current-page records below remain usable"
    );
    await page.getByRole("button", { name: "Retry map", exact: true }).click();
    await page.waitForFunction(() => !!(window as any).__map);
    expect(
      await page.getByRole("button", { name: "Retry map", exact: true }).count()
    ).toBe(0);
    expect(calls).toBe(2);
    expect(errors).toEqual([]);
  } finally {
    await page.close();
  }
}, 20_000);
