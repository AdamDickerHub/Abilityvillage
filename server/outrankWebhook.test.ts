import { describe, expect, it } from "vitest";
import { getOutrankArticles, hasValidOutrankToken } from "./outrankWebhook";

const article = {
  id: "out_123",
  title: "Preparing for an IEP meeting",
  content_html: "<p>Draft content.</p>",
  meta_description: "A practical IEP meeting preparation guide.",
  image_url: "https://images.example.com/cover.webp",
  slug: "preparing-for-an-iep-meeting",
  tags: ["education", "IEP"],
};

describe("Outrank webhook safeguards", () => {
  it("accepts exact bearer-token authentication only", () => {
    expect(hasValidOutrankToken("Bearer secure-token", "secure-token")).toBe(true);
    expect(hasValidOutrankToken("Bearer wrong-token", "secure-token")).toBe(false);
    expect(hasValidOutrankToken(undefined, "secure-token")).toBe(false);
    expect(hasValidOutrankToken("Bearer secure-token", "")).toBe(false);
  });

  it("normalizes publish and update payloads into article batches", () => {
    expect(getOutrankArticles({ event_type: "publish_articles", data: { articles: [article] } })).toEqual({
      eventType: "publish_articles",
      articles: [article],
    });
    expect(getOutrankArticles({ event_type: "update_article", data: { article } })).toEqual({
      eventType: "update_article",
      articles: [article],
    });
  });

  it("rejects invalid slugs and missing article data", () => {
    expect(() => getOutrankArticles({ event_type: "publish_articles", data: { articles: [{ ...article, slug: "Invalid slug" }] } })).toThrow();
    expect(() => getOutrankArticles({ event_type: "update_article", data: {} })).toThrow();
  });
});
