import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createBlogPost, getAllBlogPosts, updateBlogPost } from "../db";
import { protectedProcedure, router } from "../_core/trpc";

const API_BASE = "https://api.babylovegrowth.ai/api/integrations";
const CATEGORIES = ["advocacy", "legislation", "research", "technology", "caregiving", "education", "health", "community", "veterans", "foster_care"] as const;

type ProviderArticle = {
  id?: string;
  title?: string;
  slug?: string;
  content_markdown?: string;
  meta_description?: string;
  hero_image_url?: string;
  jsonLd?: unknown;
  faqJsonLd?: unknown;
  languageCode?: string;
  publishedAt?: string;
  category?: string;
  tags?: string[] | string;
};

function categoryFor(article: ProviderArticle): (typeof CATEGORIES)[number] {
  const candidate = article.category?.toLowerCase().replace(/\s+/g, "_") as (typeof CATEGORIES)[number] | undefined;
  if (candidate && CATEGORIES.includes(candidate)) return candidate;
  const text = `${article.title ?? ""} ${article.slug ?? ""}`.toLowerCase();
  if (/veteran|va\b/.test(text)) return "veterans";
  if (/school|iep|education/.test(text)) return "education";
  if (/caregiv/.test(text)) return "caregiving";
  if (/health|medical|therapy/.test(text)) return "health";
  if (/tech|assistive|aac/.test(text)) return "technology";
  if (/foster/.test(text)) return "foster_care";
  return "community";
}

async function providerFetch(path: string) {
  const apiKey = process.env.BABYLOVEGROWTH_API_KEY;
  if (!apiKey) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "BabyLoveGrowth API key is not configured" });
  const response = await fetch(`${API_BASE}${path}`, { headers: { "X-API-Key": apiKey, "Content-Type": "application/json" } });
  if (!response.ok) throw new TRPCError({ code: "BAD_GATEWAY", message: `BabyLoveGrowth request failed (${response.status})` });
  return response.json();
}

export const babyLoveGrowthRouter = router({
  preview: protectedProcedure.use(({ ctx, next }) => {
    if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
    return next();
  }).query(async () => {
    const payload = await providerFetch("/v1/articles?limit=20&offset=0");
    const items = Array.isArray(payload) ? payload : payload.articles ?? payload.data ?? [];
    return items.map((article: ProviderArticle) => ({ id: article.id, slug: article.slug, title: article.title, publishedAt: article.publishedAt, languageCode: article.languageCode }));
  }),

  importDrafts: protectedProcedure.use(({ ctx, next }) => {
    if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
    return next();
  }).input(z.object({ limit: z.number().int().min(1).max(50).default(20) })).mutation(async ({ input }) => {
    const payload = await providerFetch(`/v1/articles?limit=${input.limit}&offset=0`);
    const summaries: ProviderArticle[] = Array.isArray(payload) ? payload : payload.articles ?? payload.data ?? [];
    const existing = await getAllBlogPosts();
    const existingBySlug = new Map(existing.map(post => [post.slug, post]));
    let imported = 0;
    let updated = 0;
    let skipped = 0;

    for (const summary of summaries) {
      if (!summary.id || !summary.slug) { skipped++; continue; }
      const slug = summary.slug;
      const article: ProviderArticle = await providerFetch(`/v1/articles/${encodeURIComponent(summary.id)}`);
      const markdown = article.content_markdown?.trim();
      if (!article.title?.trim() || !markdown || markdown.length < 200) { skipped++; continue; }
      const tags = Array.isArray(article.tags) ? article.tags.join(", ") : article.tags ?? "BabyLoveGrowth";
      const values = {
        title: article.title.trim(),
        excerpt: article.meta_description?.trim().slice(0, 500) || markdown.replace(/[#*_`]/g, "").replace(/\s+/g, " ").slice(0, 300),
        content: markdown,
        category: categoryFor(article),
        tags: String(tags).slice(0, 512),
        author: "BabyLoveGrowth import — awaiting Ability Village approval",
        coverImage: article.hero_image_url?.slice(0, 512) || null,
        externalSource: "BabyLoveGrowth",
        externalArticleId: String(article.id).slice(0, 255),
        languageCode: article.languageCode?.slice(0, 16) || "en",
        metaDescription: article.meta_description?.slice(0, 1000) || null,
        jsonLd: article.jsonLd ? JSON.stringify(article.jsonLd) : null,
        faqJsonLd: article.faqJsonLd ? JSON.stringify(article.faqJsonLd) : null,
        published: false,
        publishedAt: null,
        readingTime: Math.max(1, Math.ceil(markdown.split(/\s+/).length / 200)),
        country: "all" as const,
      };
      const existingPost = existingBySlug.get(slug);
      if (existingPost) { await updateBlogPost(existingPost.id, values); updated++; }
      else { await createBlogPost({ slug, ...values }); imported++; }
    }
    return { imported, updated, skipped, approvalRequired: true };
  }),
});
