import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getPublishedBlogPosts, getBlogPostBySlug } from "./db";

const blogPostPage = readFileSync(new URL("../client/src/pages/BlogPost.tsx", import.meta.url), "utf8");

// The article checks read published posts from the live database; they are skipped
// when no DATABASE_URL is configured.
const hasDatabase = Boolean(process.env.DATABASE_URL);

describe("Research blog category", () => {
  it.skipIf(!hasDatabase)("contains the published research-literacy article with source links", async () => {
    const post = await getBlogPostBySlug("how-to-read-disability-research-without-overpromising");
    expect(post?.published).toBe(true);
    expect(post?.category).toBe("research");
    expect(post?.content).toContain("nih.gov");
    expect(post?.content).toContain("clinicaltrials.gov");
  });

  it.skipIf(!hasDatabase)("returns at least one public article when Research is selected", async () => {
    const result = await getPublishedBlogPosts("research");
    expect(result.total).toBeGreaterThan(0);
    expect(result.categoryCounts.research).toBeGreaterThan(0);
  });

  it.skipIf(!hasDatabase)("publishes the AAC communication evidence article with authoritative sources", async () => {
    const post = await getBlogPostBySlug("what-aac-evidence-says-about-communication-and-access");
    expect(post?.published).toBe(true);
    expect(post?.category).toBe("research");
    expect(post?.content).toContain("American Speech-Language-Hearing Association");
    expect(post?.content).toContain("grants.nih.gov");
  });

  it("offers the printable AAC checklist from the AAC article through the protected download path", () => {
    expect(blogPostPage).toContain("aac-conversation-checklist");
    expect(blogPostPage).toContain("Download & print checklist");
    expect(blogPostPage).toContain("ProtectedDownloadButton");
  });
});
