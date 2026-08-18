import { describe, expect, it } from "vitest";
import { getPublishedBlogPosts, getBlogPostBySlug } from "./db";

describe("Research blog category", () => {
  it("contains the published research-literacy article with source links", async () => {
    const post = await getBlogPostBySlug("how-to-read-disability-research-without-overpromising");
    expect(post?.published).toBe(true);
    expect(post?.category).toBe("research");
    expect(post?.content).toContain("nih.gov");
    expect(post?.content).toContain("clinicaltrials.gov");
  });

  it("returns at least one public article when Research is selected", async () => {
    const result = await getPublishedBlogPosts("research");
    expect(result.total).toBeGreaterThan(0);
    expect(result.categoryCounts.research).toBeGreaterThan(0);
  });

  it("publishes the AAC communication evidence article with authoritative sources", async () => {
    const post = await getBlogPostBySlug("what-aac-evidence-says-about-communication-and-access");
    expect(post?.published).toBe(true);
    expect(post?.category).toBe("research");
    expect(post?.content).toContain("American Speech-Language-Hearing Association");
    expect(post?.content).toContain("grants.nih.gov");
  });
});
