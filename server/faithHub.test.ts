import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import FaithHub from "../client/src/pages/FaithHub";
import {
  FAITH_HUB,
  FAITH_VIDEO,
  FAITH_CHECKLIST,
  FAITH_RESOURCES,
  FAITH_STARTING_POINTS,
} from "../shared/faithHub";
import {
  PUBLIC_HUB_WEBSITE_KEYS,
  hubWebsiteContent,
  getHubWebsiteContentForPath,
} from "../shared/hubWebsiteContent";
import {
  HUB_ARCHITECTURE,
  getGroupedPublishedHubs,
} from "../shared/hubArchitecture";
import { FOOTER_HUBS, FOOTER_TOPIC_GROUPS } from "../shared/footerHubs";
import { getHubPageTitles } from "../shared/hubTitles";
import { getHubWebsite, HUB_SUBDOMAIN_PREFIXES } from "../shared/hubWebsite";
import { injectRouteCanonical } from "./_core/vite";
import { getPublicPageResponse } from "./publicPageResponse";

vi.mock("../client/src/components/Header", () => ({
  default: () => createElement("header", null, "Shared header"),
}));
vi.mock("../client/src/components/Footer", () => ({
  default: () => createElement("footer", null, "Shared footer"),
}));
vi.mock("../client/src/components/SEO", () => ({ default: () => null }));
beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());
const render = () =>
  renderToStaticMarkup(
    createElement(Router, { ssrPath: "/faith" }, createElement(FaithHub))
  );
const source = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

describe("Faith Hub integration", () => {
  it("retains all thirty original public hub roots plus the authorized Faith and Finance additions in order", () => {
    const previous = execFileSync(
      "git",
      ["show", "c1c35ca:shared/hubWebsiteContent.ts"],
      { encoding: "utf8" }
    );
    const keys = [
      ...previous
        .split("export const PUBLIC_HUB_WEBSITE_KEYS = [")[1]
        .split("] as const")[0]
        .matchAll(/"([a-z-]+)"/g),
    ].map(match => match[1]);
    expect(keys).toHaveLength(30);
    expect(
      PUBLIC_HUB_WEBSITE_KEYS.filter(
        key => key !== "faith" && key !== "finance"
      )
    ).toEqual(keys);
    expect(PUBLIC_HUB_WEBSITE_KEYS).toHaveLength(32);
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    expect(new Set(HUB_ARCHITECTURE.map(hub => hub.rootPath)).size).toBe(32);
  });
  it("is discoverable under community participation and Community & Belonging", () => {
    const hub = getGroupedPublishedHubs()
      .find(group => group.id === "community-participation")
      ?.hubs.find(hub => hub.id === "faith");
    expect(hub).toMatchObject({ rootPath: "/faith", title: "Faith Hub" });
    expect(hub?.topics).toHaveLength(3);
    expect(FOOTER_HUBS.filter(hub => hub.key === "faith")).toEqual([
      expect.objectContaining({
        href: "https://abilityvillage.com/faith",
        groupId: "community-participation",
      }),
    ]);
    expect(
      FOOTER_TOPIC_GROUPS.find(
        group => group.id === "community-belonging"
      )?.hubs.some(hub => hub.key === "faith")
    ).toBe(true);
  });
  it("keeps approved aliases unchanged, without inventing a faith subdomain or matching unrelated prefixes", () => {
    expect(Object.keys(HUB_SUBDOMAIN_PREFIXES)).toHaveLength(17);
    expect(getHubWebsite("faith.abilityvillage.com")).toBeNull();
    expect(getHubWebsiteContentForPath("/faith")?.key).toBe("faith");
    expect(getHubWebsiteContentForPath("/faithful")).toBeUndefined();
    expect(getHubPageTitles("/faith")?.seoTitle).toBe(FAITH_HUB.seoTitle);
    expect(hubWebsiteContent.faith.imageWidth).toBe(1200);
  });
  it("registers a real public route and leaves unknown descendants as true not-found responses", async () => {
    expect(await getPublicPageResponse("/faith?from=menu")).toMatchObject({
      status: 200,
      kind: "static",
      pathname: "/faith",
    });
    expect(
      await getPublicPageResponse("/faith/not-a-guide", {
        getDb: async () => null,
      })
    ).toMatchObject({ status: 404, robots: "noindex, follow" });
    expect(source("server/sitemap.ts")).toContain(
      '{ url: "/faith", priority: "0.7"'
    );
  });
  it("serves Faith-specific initial title, description, share image and clean canonical metadata", () => {
    const html = injectRouteCanonical(
      source("client/index.html"),
      "/faith?utm_source=test"
    );
    expect(html).toContain(
      `<title>${FAITH_HUB.seoTitle.replaceAll("&", "&amp;")}</title>`
    );
    expect(html).toContain('href="https://abilityvillage.com/faith"');
    expect(html).toContain('content="1200"');
    expect(html).toContain('content="630"');
    expect(html).toContain(FAITH_HUB.shareImage);
    expect(html).not.toContain("utm_source=test");
  });
});

describe("Faith Hub public content and media safeguards", () => {
  it("includes the exact requested video, verified title, speaker and publisher", () => {
    expect(FAITH_VIDEO.url).toBe("https://www.youtube.com/watch?v=6vrav3r4dO4");
    expect(FAITH_VIDEO.title).toBe(
      "What do I need as a church to host EVERYONE?"
    );
    expect(FAITH_VIDEO.speaker).toBe("Gabe Self");
    const html = render();
    for (const text of [
      "Faith Hub",
      "Gabe Self",
      "Give Back To Make A Difference",
      "church context",
      "Caption availability has not been verified",
      "not a verbatim transcript",
    ])
      expect(html).toContain(text);
  });
  it("does not render a YouTube iframe or remote poster until explicit activation", () => {
    const html = render();
    expect(html).not.toContain("<iframe");
    expect(html).not.toMatch(/src="https?:\/\/(?:i\.ytimg|www\.youtube)/);
    expect(html).toContain(FAITH_VIDEO.poster);
    expect(html).toContain("Load Gabe Self’s video");
    expect(FAITH_VIDEO.embedUrl).toMatch(
      /^https:\/\/www\.youtube-nocookie\.com\/embed\/6vrav3r4dO4\?/
    );
    expect(FAITH_VIDEO.embedUrl).not.toMatch(/autoplay=1|enablejsapi|origin=/);
  });
  it("gives all starting points and shared hub-nav anchors real focusable targets", () => {
    const html = render();
    const targets = [
      ...FAITH_STARTING_POINTS.map(item => item.href),
      ...hubWebsiteContent.faith.navigation.map(item => item.href),
      ...hubWebsiteContent.faith.actions.map(item => item.href),
    ];
    for (const href of targets) {
      if (href.includes("#"))
        expect(html).toContain(`id="${href.split("#")[1]}" tabindex="-1"`);
      else expect(href).toBe("/faith/before-you-visit");
    }
    expect(html).toContain('aria-label="On this page"');
    expect(html).toContain("All faith traditions");
  });
  it("keeps guidance distinct from the video and avoids claims of verified local venues or universal law", () => {
    const html = render();
    for (const text of [
      "Ability Village’s practical guidance below is separate",
      "There are no verified local faith-community listings here yet",
      "not a legal compliance check",
      "Laws, building requirements",
      "Ask permission",
    ])
      expect(html).toContain(text);
    expect(html).not.toMatch(
      /trackers|mixed-gender|100% accessible|certified accessible/
    );
    expect(FAITH_RESOURCES).toHaveLength(3);
    expect(
      FAITH_RESOURCES.find(resource => resource.id === "church-of-england")
        ?.scope
    ).toContain("England");
    expect(
      FAITH_RESOURCES.find(resource => resource.id === "can")?.note
    ).toContain("being withdrawn");
  });
  it("uses labeled, optional memory-only checklist controls without new persistence or submissions", () => {
    const html = render();
    expect(FAITH_CHECKLIST).toHaveLength(6);
    expect(new Set(FAITH_CHECKLIST.map(item => item.id)).size).toBe(6);
    expect(html.match(/type="checkbox"/g)).toHaveLength(6);
    expect(html).toContain("0 of 6 topics reviewed");
    expect(html).toContain("No answers are submitted");
    expect(source("client/src/pages/FaithHub.tsx")).not.toMatch(
      /localStorage|sessionStorage|useMutation|fetch\(|axios|\.post\(/
    );
  });
});
