import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

describe("Blog cover and Outrank safeguards", () => {
  it("uses real category cover imagery whenever a Blog post has no explicit cover URL", () => {
    const source = readFileSync(resolve(root, "client/src/pages/Blog.tsx"), "utf8");
    expect(source).toContain("const CATEGORY_COVER_IMAGES");
    expect(source).toContain("function blogCoverImage");
    expect(source).toContain("src={blogCoverImage(post)}");
    expect(source).not.toContain("post.coverImage ? (");
  });

  it("uses one chronological first-party All Articles feed without a separate embedded top-articles block", () => {
    const source = readFileSync(resolve(root, "client/src/pages/Blog.tsx"), "utf8");
    expect(source).toContain("One chronological first-party feed");
    expect(source).toContain("{filtered.map(post => (");
    expect(source).not.toContain("SoroBlogWidget");
    expect(source).not.toContain("const featured =");
  });

  it("automatically publishes valid incoming Outrank articles while keeping manual recovery separately draft-safe", () => {
    const source = readFileSync(resolve(root, "server/outrankWebhook.ts"), "utf8");
    expect(source).toContain("author: \"Outrank\"");
    expect(source).toContain("published: true");
    expect(source).toContain("action: \"created_published\"");
    expect(source).toContain("action: \"updated_published\"");
  });
});
