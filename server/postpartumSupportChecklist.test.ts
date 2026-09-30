import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { injectRouteCanonical } from "./_core/vite";

const root = process.cwd();
const checklist = readFileSync(resolve(root, "client/src/pages/womens/PostpartumSupportChecklist.tsx"), "utf8");
const postpartumGuide = readFileSync(resolve(root, "client/src/pages/womens/PostpartumSupport.tsx"), "utf8");
const healthHub = readFileSync(resolve(root, "client/src/pages/HealthHubs.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const baseDocument = readFileSync(resolve(root, "client/index.html"), "utf8");

describe("Postpartum support and emergency contacts checklist", () => {
  it("keeps essential emergency and maternal mental-health contacts visible", () => {
    expect(checklist).toContain("call <strong>911</strong>");
    expect(checklist).toContain("call or text <strong>988</strong>");
    expect(checklist).toContain("1-833-TLC-MAMA (1-833-852-6262)");
    expect(checklist).toContain("Maternity-care team / after-hours line");
    expect(checklist).toContain("Baby’s clinician");
    expect(checklist).toContain("Trusted support person");
  });

  it("is explicitly private, print-ready, and built as one page", () => {
    expect(checklist).toContain("What you type stays only on this page");
    expect(checklist).toContain("onClick={() => window.print()}");
    expect(checklist).toContain("@page { size: letter; margin: 0.38in; }");
    expect(checklist).toContain("header, footer, .print\\\\:hidden, .fixed { display: none !important; }");
    expect(checklist).toContain("checklist-print-card { break-inside: avoid; padding: 10px !important; }");
    expect(checklist).not.toContain("localStorage");
    expect(checklist).not.toContain("sessionStorage");
  });

  it("routes and links the checklist from both Women’s Health entry points", () => {
    expect(app).toContain('path="/womens-health/postpartum-checklist"');
    expect(healthHub).toContain('href="/womens-health/postpartum-checklist"');
    expect(healthHub).toContain("Printable support checklist");
    expect(postpartumGuide).toContain('href="/womens-health/postpartum-checklist"');
    expect(postpartumGuide).toContain("Open printable checklist");
  });

  it("delivers a crawler-visible checklist title and canonical URL", () => {
    const html = injectRouteCanonical(baseDocument, "/womens-health/postpartum-checklist?utm_source=hub");
    expect(html).toContain("Postpartum Support &amp; Emergency Contacts Checklist | Ability Village");
    expect(html).toContain("one-page printable postpartum support and emergency-contact checklist");
    expect(html).toContain('<link rel="canonical" href="https://abilityvillage.com/womens-health/postpartum-checklist" />');
  });
});
