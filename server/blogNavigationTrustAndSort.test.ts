import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const blogPage = fs.readFileSync(path.join(root, "client/src/pages/Blog.tsx"), "utf8");
const blogPostPage = fs.readFileSync(path.join(root, "client/src/pages/BlogPost.tsx"), "utf8");
const routers = fs.readFileSync(path.join(root, "server/routers.ts"), "utf8");
const db = fs.readFileSync(path.join(root, "server/db.ts"), "utf8");

describe("Blog navigation, trust, and sort controls", () => {
  it("offers newest, oldest, and title sort modes through the public Blog contract", () => {
    expect(routers).toContain('z.enum(["newest", "oldest", "title"])');
    expect(db).toContain('sort: "newest" | "oldest" | "title" = "newest"');
    expect(blogPage).toContain('id="blog-sort"');
  });

  it("keeps long-form navigation available on desktop and smaller screens", () => {
    expect(blogPostPage).toContain('xl:sticky xl:top-28');
    expect(blogPostPage).toContain('xl:hidden');
    expect(blogPostPage).toContain('In this article');
  });

  it("labels Outrank provenance without inventing personal credentials", () => {
    expect(blogPostPage).toContain('Outrank source article');
    expect(blogPostPage).toContain('Outrank content workflow');
    expect(blogPostPage).toContain('Report a correction');
    expect(blogPostPage).not.toContain('Board-certified Outrank reviewer');
  });
});
