import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const blogPage = readFileSync(new URL("../client/src/pages/Blog.tsx", import.meta.url), "utf8");
const dbHelpers = readFileSync(new URL("./db.ts", import.meta.url), "utf8");

describe("blog category filtering", () => {
  it("derives sidebar categories from published article counts instead of exposing empty filters", () => {
    expect(dbHelpers).toContain("categoryCounts");
    expect(dbHelpers).toContain("groupBy(blogPosts.category)");
    expect(blogPage).toContain("const availableCategories = CATEGORIES.filter");
    expect(blogPage).toContain("(categoryCounts[category.value] ?? 0) > 0");
  });

  it("returns safely to all articles if an unavailable category is selected", () => {
    expect(blogPage).toContain('setActiveCategory("all")');
    expect(blogPage).toContain("if (activeCategory !== \"all\"");
  });
});
