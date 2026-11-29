import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

describe("Outrank rich article rendering", () => {
  it("uses a full Markdown parser and sanitizes external article markup", () => {
    const source = readFileSync(resolve(root, "client/src/pages/BlogPost.tsx"), "utf8");
    expect(source).toContain('import DOMPurify from "dompurify"');
    expect(source).toContain('import { marked } from "marked"');
    expect(source).toContain("marked.parse(content");
    expect(source).toContain("DOMPurify.sanitize(rendered");
  });

  it("preserves usable article structure while avoiding a duplicate page title", () => {
    const source = readFileSync(resolve(root, "client/src/pages/BlogPost.tsx"), "utf8");
    expect(source).toContain('parsed.body.querySelector("h1")');
    expect(source).toContain("initialHeading.remove()");
    expect(source).toContain('parsed.body.querySelectorAll("h2, h3")');
    expect(source).toContain("headingSlug");
    expect(source).toContain('parsed.body.querySelectorAll<HTMLImageElement>("img")');
  });

  it("styles preserved tables, figures, images, lists, and callouts for readable articles", () => {
    const source = readFileSync(resolve(root, "client/src/pages/BlogPost.tsx"), "utf8");
    expect(source).toContain("prose-table");
    expect(source).toContain("prose-img");
    expect(source).toContain("prose-figcaption");
    expect(source).toContain("prose-blockquote");
  });

  it("moves authored table-of-contents links into source-aware sticky navigation", () => {
    const source = readFileSync(resolve(root, "client/src/pages/BlogPost.tsx"), "utf8");
    expect(source).toContain('heading.textContent?.trim().toLowerCase() === "table of contents"');
    expect(source).toContain("sourceTocList?.matches");
    expect(source).toContain("sourceAnchor?.tagName === \"A\"");
    expect(source).toContain("xl:sticky xl:top-28");
    expect(source).toContain("!isOutrankPost");
  });

  it("uses sidebar columns only for articles with enough headings and centers short articles", () => {
    const source = readFileSync(resolve(root, "client/src/pages/BlogPost.tsx"), "utf8");
    expect(source).toContain('richArticle && richArticle.headings.length >= 3 ? "xl:grid-cols-[15rem_minmax(0,1fr)]" : "max-w-3xl mx-auto"');
    expect(source).not.toContain('className="grid items-start gap-10 xl:grid-cols-[15rem_minmax(0,1fr)]"');
  });
});
