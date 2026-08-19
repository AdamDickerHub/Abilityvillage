import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

describe("Blog cover and Outrank safeguards", () => {
  it("uses real category cover imagery whenever a Blog post has no explicit cover URL", () => {
    const source = readFileSync(resolve(root, "client/src/pages/Blog.tsx"), "utf8");
    expect(source).toContain("const CATEGORY_COVER_IMAGES");
    expect(source).toContain("function blogCoverImage");
    expect(source).toContain("src={blogCoverImage(featured)}");
    expect(source).toContain("src={blogCoverImage(post)}");
    expect(source).not.toContain("featured.coverImage ? (");
    expect(source).not.toContain("post.coverImage ? (");
  });

  it("keeps incoming Outrank articles as reviewable, unpublished drafts", () => {
    const source = readFileSync(resolve(root, "server/outrankWebhook.ts"), "utf8");
    expect(source).toContain("author: \"Outrank\"");
    expect(source).toContain("published: false");
    expect(source).toContain("action: \"created_draft\"");
    expect(source).toContain("action: \"updated_draft\"");
  });
});
