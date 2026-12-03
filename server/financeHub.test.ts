import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import FinanceHub from "../client/src/pages/FinanceHub";
import {
  FINANCE_HUB,
  FINANCE_PROVIDERS,
  FINANCE_RESOURCES,
  FINANCE_STARTING_POINTS,
  FINANCE_CURRENCIES,
  FINANCE_PLANNER_FIELDS,
  FINANCE_IN_PERSON_EMAIL,
  createFinancePlanner,
  parseFinanceAmount,
  calculateFinancePlan,
  formatFinanceAmount,
  financePlannerText,
} from "../shared/financeHub";

vi.mock("../client/src/components/Header", () => ({
  default: ({ hubWebsiteKey }: { hubWebsiteKey: string }) =>
    createElement("header", { "data-hub-key": hubWebsiteKey }, "Shared header"),
}));
vi.mock("../client/src/components/Footer", () => ({
  default: ({ hubWebsiteKey }: { hubWebsiteKey: string }) =>
    createElement("footer", { "data-hub-key": hubWebsiteKey }, "Shared footer"),
}));
vi.mock("../client/src/components/SEO", () => ({ default: () => null }));
beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());
const render = () =>
  renderToStaticMarkup(
    createElement(Router, { ssrPath: "/finance" }, createElement(FinanceHub))
  );
const pageSource = () =>
  readFileSync(
    new URL("../client/src/pages/FinanceHub.tsx", import.meta.url),
    "utf8"
  );

describe("Finance Hub educational content and safeguards", () => {
  it("is a distinct Finance page led by Gabe with the supplied badge and shared shell", () => {
    const html = render();
    expect(FINANCE_HUB.rootPath).toBe("/finance");
    expect(FINANCE_HUB.name).toBe("Finance Hub");
    expect(FINANCE_HUB.seoTitle).toBe(
      "Financial Education, Budgeting & Family Money Support | Ability Village"
    );
    expect(html).toContain('data-testid="finance-hub"');
    expect(html).toContain('<header data-hub-key="finance"');
    expect(html).toContain('<footer data-hub-key="finance"');
    expect(html).toContain("Gabe Self");
    expect(html).toContain(FINANCE_HUB.badge);
    expect(html).toContain(FINANCE_HUB.badgeAlt);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain("December 3, 2026");
  });

  it("gives real focusable targets to every Finance starting-point and shared-nav anchor", () => {
    const html = render();
    const anchors = [
      "start-here",
      "monthly-planner",
      "education-sessions",
      "resources",
    ];
    for (const target of anchors) {
      expect(html).toContain(`href="/finance#${target}"`);
      expect(html).toContain(`id="${target}" tabindex="-1"`);
    }
    for (const item of FINANCE_STARTING_POINTS.filter(item =>
      item.href.includes("#")
    ))
      expect(html).toContain(`id="${item.href.split("#")[1]}" tabindex="-1"`);
    expect(html).toContain('aria-label="On this page"');
    expect(pageSource()).toContain("target.focus({ preventScroll: true })");
    expect(pageSource()).toContain("setHeaderHeight");
    expect(pageSource()).toContain("getBoundingClientRect().bottom, 144");
  });

  it("preserves Funding as a separate benefits destination and makes faith optional", () => {
    const html = render();
    expect(html).toContain('href="/funding"');
    expect(html).toContain("does not determine eligibility");
    expect(html).toContain("does not require a faith affiliation");
    expect(html).toContain('href="/faith"');
    expect(html).not.toMatch(/SSI.*\$|estate exemption|457\(b\)/);
  });

  it("uses the confirmed education titles and supplied external provider links without an embed", () => {
    const html = render();
    expect(FINANCE_PROVIDERS.map(provider => provider.sessionTitle)).toEqual([
      "Fresh Perspective",
      "Wealth Accumulation Education",
    ]);
    expect(FINANCE_PROVIDERS.map(provider => provider.duration)).toEqual([
      "45 minutes",
      "1 hour",
    ]);
    expect(FINANCE_PROVIDERS[0].calendar).toBe(
      "https://calendly.com/gabeself-gfi/45min"
    );
    expect(FINANCE_PROVIDERS[1].calendar).toBe(
      "https://calendly.com/sarahcastillo-gfi/wealth-accumulation-education"
    );
    for (const provider of FINANCE_PROVIDERS) {
      expect(html).toContain(
        `href="${provider.calendar}" target="_blank" rel="noopener noreferrer"`
      );
      expect(html).toContain(
        `href="${provider.businessCard}" target="_blank" rel="noopener noreferrer"`
      );
    }
    expect(html).toContain(FINANCE_IN_PERSON_EMAIL);
    expect(html).toContain("Nothing is booked or sent from this page");
    expect(html).not.toMatch(/<iframe|<form|zoom\.us\/j\//);
  });

  it("attributes complimentary education and discloses unverified credentials, costs and compensation", () => {
    const html = render();
    for (const text of [
      "Complimentary education is provider-advertised",
      "not a verified promise that all services or products are free",
      "active licenses, state authorizations, product fees or commissions",
      "not an independently verified credential",
      "whether any product or sales discussion is involved",
      "rescheduling to once",
      "Confirm duration, accessibility, family arrangements",
    ])
      expect(html).toContain(text);
    expect(html).not.toMatch(
      /Dr\. Gabe|Dr\. Gabriel|licensed in all 50|all services are free|guaranteed growth|3–5 years|#1 reason|42%|19\.1 trillion/i
    );
  });

  it("links three reviewed official resources with clear U.S. jurisdiction and cost context", () => {
    const html = render();
    expect(FINANCE_RESOURCES).toHaveLength(3);
    expect(
      FINANCE_RESOURCES.map(resource => new URL(resource.url).hostname)
    ).toEqual(["www.consumerfinance.gov", "www.finra.org", "content.naic.org"]);
    for (const resource of FINANCE_RESOURCES) {
      expect(html).toContain(
        `href="${resource.url}" target="_blank" rel="noopener noreferrer"`
      );
      expect(resource.scope).toContain("no-cost");
    }
    expect(html).toContain("These public resources are U.S.-focused");
    expect(html).toContain("June 2020");
    expect(html).toContain(
      "Securities registration checks do not replace checking an insurance license"
    );
  });

  it("has optional labeled monthly planner inputs and a currency selector, not sensitive identity fields", () => {
    const html = render();
    for (const field of FINANCE_PLANNER_FIELDS) {
      for (const id of [
        `finance-amount-${field.id}`,
        `finance-notes-${field.id}`,
      ]) {
        expect(html).toContain(`for="${id}"`);
        expect(html).toContain(`id="${id}"`);
      }
    }
    for (const id of [
      "finance-month",
      "finance-currency",
      "finance-next-step",
      "finance-contact",
    ]) {
      expect(html).toContain(`for="${id}"`);
      expect(html).toContain(`id="${id}"`);
    }
    expect(html).toContain('type="month"');
    for (const currency of FINANCE_CURRENCIES)
      expect(html).toContain(`value="${currency}"`);
    expect(html).not.toMatch(/\srequired(?:=|\s|>)/);
    expect(html).toContain("Blank amounts count as 0");
    expect(html).toContain("5 of 5 optional amount fields are blank");
    expect(html).toContain("USD 0.00");
  });

  it("keeps planner state in memory without persistence, network, new accounts or bank connections", () => {
    const html = render();
    const source = pageSource();
    for (const text of [
      "only in this open page’s memory",
      "clear when you refresh",
      "No bank connection",
      "Social Security",
      "Clearing the planner",
      "does not delete those copies",
      "Copy planner text",
      "Download text",
      "Clear / reset planner",
    ])
      expect(html).toContain(text);
    expect(source).not.toMatch(
      /localStorage|sessionStorage|indexedDB|useMutation|useQuery|fetch\(|axios|sendBeacon|document\.cookie|trpc\./
    );
    expect(source).toContain('className="manus-no-record border-y');
    expect(source).toContain("URL.revokeObjectURL(url)");
    expect(source).toContain("navigator.clipboard.writeText");
    expect(source).toContain("disabled={hasErrors}");
  });
});

describe("Finance monthly planner arithmetic and export", () => {
  it("parses optional non-negative amounts exactly to cents, including zero", () => {
    expect(parseFinanceAmount("")).toEqual({ cents: 0, error: null });
    expect(parseFinanceAmount("   ")).toEqual({ cents: 0, error: null });
    expect(parseFinanceAmount("0")).toEqual({ cents: 0, error: null });
    expect(parseFinanceAmount(" 1250.09 ")).toEqual({
      cents: 125009,
      error: null,
    });
    expect(parseFinanceAmount("0.1")).toEqual({ cents: 10, error: null });
    expect(parseFinanceAmount("00025.01")).toEqual({
      cents: 2501,
      error: null,
    });
    expect(parseFinanceAmount("999999999.99").error).toBeNull();
  });

  it("rejects partial numbers, negative amounts, non-finite values and unsafe or oversized inputs", () => {
    for (const invalid of [
      "1,200",
      "$50",
      "-5",
      "+5",
      "1e3",
      "Infinity",
      "NaN",
      "12abc",
      "1.234",
      "1.",
      ".5",
      "1 000",
      "1000000000",
      "999999999999999999999999",
    ]) {
      expect(parseFinanceAmount(invalid).cents).toBeNull();
      expect(parseFinanceAmount(invalid).error).toBeTruthy();
    }
  });

  it("calculates inflow minus all four expense categories with cent-safe totals", () => {
    const plan = createFinancePlanner();
    plan.amounts = {
      inflow: "2000.30",
      fixed: "1000.10",
      flexible: "200.20",
      care: "300",
      occasional: "50",
    };
    expect(calculateFinancePlan(plan.amounts)).toEqual({
      errors: {},
      blankCount: 0,
      inflowCents: 200030,
      outflowCents: 155030,
      differenceCents: 45000,
    });
    const decimal = {
      ...createFinancePlanner().amounts,
      inflow: "0.30",
      fixed: "0.10",
      flexible: "0.20",
    };
    expect(calculateFinancePlan(decimal).differenceCents).toBe(0);
    expect(
      calculateFinancePlan({ ...decimal, care: "1" }).differenceCents
    ).toBe(-100);
  });

  it("counts empty fields explicitly and withholds all totals when any amount is invalid", () => {
    const plan = createFinancePlanner();
    expect(calculateFinancePlan(plan.amounts).blankCount).toBe(5);
    const invalid = calculateFinancePlan({ ...plan.amounts, care: "bad" });
    expect(invalid.errors.care).toBeTruthy();
    expect(invalid.blankCount).toBe(4);
    expect(invalid.inflowCents).toBeNull();
    expect(invalid.outflowCents).toBeNull();
    expect(invalid.differenceCents).toBeNull();
  });

  it("formats a chosen currency without conversion and exports notes with privacy and estimate limits", () => {
    const plan = createFinancePlanner();
    plan.month = "2026-12";
    plan.currency = "CAD";
    plan.amounts = {
      inflow: "100.50",
      fixed: "60",
      flexible: "",
      care: "20",
      occasional: "30",
    };
    plan.notes.care = "Accessible transport, due Dec 10";
    plan.nextStep = "Check the due date";
    plan.contact = "Program office";
    const text = financePlannerText(plan);
    expect(formatFinanceAmount(125050, "CAD")).toBe("CAD 1,250.50");
    expect(formatFinanceAmount(null, "USD")).toBe("Not calculated");
    for (const value of [
      "Month: 2026-12",
      "Currency: CAD",
      "no currency conversion",
      "Accessible transport",
      "CAD -9.50",
      "Not entered (counted as 0)",
      "Check the due date",
      "Program office",
      "Keep this copy private",
      "not submitted",
      "Notes do not change totals",
    ])
      expect(text).toContain(value);
    expect(text.endsWith("\n")).toBe(true);
  });

  it("creates independent blank planner objects and never mislabels invalid exports as numeric totals", () => {
    const first = createFinancePlanner();
    first.amounts.inflow = "120";
    first.notes.fixed = "Private notes";
    const second = createFinancePlanner();
    expect(second.amounts.inflow).toBe("");
    expect(second.notes.fixed).toBe("");
    expect(second.month).toBe("");
    expect(second.currency).toBe("USD");
    first.amounts.care = "1abc";
    expect(financePlannerText(first)).toContain(
      "Invalid amount — correct before calculating"
    );
    expect(financePlannerText(first)).toContain(
      "Estimated money in: Not calculated"
    );
  });
});
