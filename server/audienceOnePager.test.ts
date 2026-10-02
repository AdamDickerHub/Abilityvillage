import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { injectRouteCanonical } from "./_core/vite";
import { ONE_PAGER_AUDIENCES, ONE_PAGER_AUDIENCE_KEYS } from "../shared/onePagerAudiences";

const root = process.cwd();
const audiencePage = readFileSync(resolve(root, "client/src/pages/AudienceOnePager.tsx"), "utf8");
const generalPage = readFileSync(resolve(root, "client/src/pages/AbilityVillageOnePager.tsx"), "utf8");
const shareTools = readFileSync(resolve(root, "client/src/components/OnePagerShareTools.tsx"), "utf8");
const tracking = readFileSync(resolve(root, "client/src/hooks/useOnePagerTracking.ts"), "utf8");
const router = readFileSync(resolve(root, "server/routers/onePagerInsights.ts"), "utf8");
const schema = readFileSync(resolve(root, "drizzle/schema.ts"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const template = readFileSync(resolve(root, "client/index.html"), "utf8");

describe("audience-specific Ability Village one-pagers", () => {
  it("defines complete, different pathways for families, veterans, and professionals", () => {
    expect(ONE_PAGER_AUDIENCE_KEYS).toEqual(["families", "veterans", "professionals"]);
    expect(ONE_PAGER_AUDIENCES.families.title).toContain("family");
    expect(ONE_PAGER_AUDIENCES.veterans.title).toContain("Veteran");
    expect(ONE_PAGER_AUDIENCES.professionals.title).toContain("Help people");
    expect(ONE_PAGER_AUDIENCES.families.featuredHubIds).not.toContain("veterans");
    expect(ONE_PAGER_AUDIENCES.veterans.featuredHubIds).toContain("veterans");
    expect(ONE_PAGER_AUDIENCES.professionals.primaryHref).toBe("/directory");
  });

  it("registers public audience routes, social sharing, and the hosted partner handout", () => {
    expect(app).toContain('<Route path="/about/one-pager/:audience" component={AudienceOnePager} />');
    expect(audiencePage).toContain("OnePagerShareTools");
    expect(audiencePage).toContain("/manus-storage/main_4d3c5585.pdf");
    expect(generalPage).toContain("/manus-storage/main_4d3c5585.pdf");
    expect(generalPage).toContain("Choose an audience-specific overview");
    expect(generalPage).toContain("ONE_PAGER_AUDIENCE_KEYS");
    expect(shareTools).toContain("Share on Facebook");
    expect(shareTools).toContain("Share on LinkedIn");
    expect(shareTools).toContain("Share on X");
    expect(shareTools).toContain("Copy share link");
  });

  it("uses campaign labels and aggregate event fields without visitor identifiers", () => {
    expect(tracking).toContain("utm_source");
    expect(tracking).toContain("sessionStorage");
    expect(router).toContain("publicProcedure");
    expect(router).toContain("adminSummary");
    expect(schema).toContain('one_pager_pathway_events');
    const eventTable = schema.slice(schema.indexOf('one_pager_pathway_events'), schema.indexOf('export type OnePagerPathwayEvent'));
    expect(eventTable).toContain('target');
    expect(eventTable).toContain('referral_source');
    expect(eventTable).not.toMatch(/user_id|email|ip_address|session_id|referrer_url/);
  });

  it("delivers audience-specific crawler metadata before client-side rendering", () => {
    const veterans = injectRouteCanonical(template, "/about/one-pager/veterans?utm_source=partner");
    const families = injectRouteCanonical(template, "/about/one-pager/families");
    expect(veterans).toContain("Veterans &amp; military families Overview — Ability Village");
    expect(veterans).toContain("benefit navigation, transition planning");
    expect(veterans).toContain('<link rel="canonical" href="https://abilityvillage.com/about/one-pager/veterans" />');
    expect(families).toContain("Families Overview — Ability Village");
    expect(families).toContain("families turn a new question");
  });
});
