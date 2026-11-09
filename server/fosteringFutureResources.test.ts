import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import FosteringFutureResources, { fosteringFutureLessons, FOSTERING_FUTURE_GUIDE, FOSTERING_FUTURE_REVIEWED } from "../client/src/components/FosteringFutureResources";
const read = (path: string) => readFileSync(resolve(import.meta.dirname, "..", path), "utf8");
beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());
const render = (compact: boolean) => renderToStaticMarkup(createElement(Router, { ssrPath: "/foster-care/transition" }, createElement(FosteringFutureResources, { compact })));

describe("Fostering the Future official foster-care resources", () => {
  for (const compact of [true, false]) {
    it(`${compact ? "hub entry" : "full guide"} renders truthful country, source, privacy and availability boundaries`, () => {
      const html = render(compact);
      expect(html).toContain("United States");
      expect(html).toContain("Administration for Children and Families");
      expect(html).toContain("free to use without an account");
      expect(html).toContain("not an approval or a guarantee");
      expect(html).toContain('href="https://fosteringthefuture.gov/resources"');
      expect(html).toContain('href="/tools/foster-care-transition-plan"');
      expect(html).toContain('href="/foster-care/international"');
      expect(html).toContain('href="/crisis-support"');
      expect(html).toContain('href="https://fosteringthefuture.gov/privacy"');
      expect(html).toContain("not directed to children under 13");
      expect(html).toContain("not your Ability Village account");
      expect(html).toContain("Social Security numbers, case files or detailed medical records");
      expect(html).toMatch(/<time\b[^>]*datetime="2026-11-09"/i);
      expect(html).not.toMatch(/<form|<iframe|<input|<textarea|<script/);
      for (const tag of html.match(/<a\b[^>]*href="https:[^>]*>/g) ?? []) {
        expect(tag).toContain('target="_blank"');
        expect(tag).toContain('rel="noopener noreferrer"');
        expect(tag).not.toMatch(/\?(?:.*)(?:zip|age|status|query|q)=/);
      }
    });
  }
  it("uses current FYI ages, 180-day window, local application and conditional time limits", () => {
    const html = render(false);
    for (const text of ["ages 18–24", "before their 25th birthday", "within 180 days", "age 16 or older", "36 months", "24 additional months", "not automatic", "not individual applicants", "not guarantee a voucher", "funding may be limited"]) expect(html).toContain(text);
    expect(html).not.toContain("90 days");
    expect(html).toContain('href="https://www.hud.gov/hud-partners/public-indian-housing-fyi"');
    expect(html).toContain('href="https://resources.hud.gov/"');
  });
  const expectedPaths = ["fyi-vouchers", "medicaid", "social-security", "photo-id", "job-search", "credit", "personal-information"];
  for (const path of expectedPaths) it(`retains the observed official ${path} lesson with no prefilled personal parameters`, () => {
    const lesson = fosteringFutureLessons.find(item => item.href.endsWith(`/learn/${path}`));
    expect(lesson).toBeDefined();
    expect(render(false)).toContain(`href="https://fosteringthefuture.gov/learn/${path}"`);
    expect(lesson!.description.length).toBeGreaterThan(20);
  });
  it("keeps recommended lesson ages separate from benefit eligibility and preserves the local planner", () => {
    const html = render(false);
    expect(html).toContain("describe the audience, not eligibility");
    expect(html).toContain("does not create, receive or synchronize plans");
    expect(html).toContain("communication, sensory, mobility");
    expect(FOSTERING_FUTURE_REVIEWED).toBe("2026-11-09");
    expect(FOSTERING_FUTURE_GUIDE).toBe("/foster-care/transition#fostering-future");
    expect(read("client/src/pages/FosterCareTransitionPlanner.tsx")).toContain("abilityvillage-foster-care-transition-plan-v1");
  });
  it("adds compact discovery before directory/products and fuller details in the existing guide without replacing routes", () => {
    const hub = read("client/src/pages/FosterCare.tsx");
    const guide = read("client/src/pages/foster-care/FosterCareTransition.tsx");
    expect(hub).toContain("<FosteringFutureResources compact />");
    expect(hub.indexOf("<FosteringFutureResources compact />")).toBeLessThan(hub.indexOf("<HubProductCollection"));
    expect(guide).toContain("<FosteringFutureResources />");
    for (const path of ["parents", "children-disabilities", "financial", "agencies", "legal", "transition", "adoption", "international"]) expect(hub).toContain(`/foster-care/${path}`);
    expect(render(true)).toContain('href="/foster-care/transition#fostering-future"');
    const component = read("client/src/components/FosteringFutureResources.tsx");
    expect(component).toContain('tabIndex={-1}');
    expect(component).toContain("preventScroll: true");
    expect(component).not.toMatch(/localStorage|sessionStorage|fetch\(|axios|useMutation|invokeLLM/);
  });
});
