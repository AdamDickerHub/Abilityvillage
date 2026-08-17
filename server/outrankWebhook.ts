import type { Express, Request, Response } from "express";
import { z } from "zod";
import { ENV } from "./_core/env";
import { createBlogPost, getBlogPostBySlugAdmin, updateBlogPost } from "./db";

const articleSchema = z.object({
  id: z.union([z.string(), z.number()]).transform(String),
  title: z.string().min(1).max(512),
  content_markdown: z.string().optional(),
  content_html: z.string().optional(),
  meta_description: z.string().max(1000).optional(),
  created_at: z.string().optional(),
  image_url: z.string().url().max(2048).optional(),
  slug: z.string().min(1).max(256).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  tags: z.array(z.string().max(64)).max(20).default([]),
});

const payloadSchema = z.object({
  event_type: z.enum(["publish_articles", "update_article"]),
  timestamp: z.string().datetime().optional(),
  data: z.object({
    articles: z.array(articleSchema).min(1).max(20).optional(),
    article: articleSchema.optional(),
  }),
}).superRefine((value, ctx) => {
  const hasCorrectShape = value.event_type === "publish_articles"
    ? Boolean(value.data.articles?.length)
    : Boolean(value.data.article);
  if (!hasCorrectShape) {
    ctx.addIssue({ code: "custom", message: "Webhook event does not contain the expected article data." });
  }
});

export type OutrankArticle = z.infer<typeof articleSchema>;

const categoryKeywords: Array<[RegExp, "advocacy" | "legislation" | "research" | "technology" | "caregiving" | "education" | "health" | "community" | "veterans" | "foster_care"]> = [
  [/(legal|rights|advocacy|benefit|policy)/i, "advocacy"],
  [/(school|iep|education|learning)/i, "education"],
  [/(health|medical|mental|therapy|care)/i, "health"],
  [/(veteran|military|va)/i, "veterans"],
  [/(foster|adoption|placement)/i, "foster_care"],
  [/(tech|aac|assistive|device)/i, "technology"],
  [/(research|study|science)/i, "research"],
  [/(caregiver|parent|family)/i, "caregiving"],
];

function chooseCategory(article: OutrankArticle) {
  const haystack = `${article.title} ${article.tags.join(" ")}`;
  return categoryKeywords.find(([pattern]) => pattern.test(haystack))?.[1] ?? "community";
}

function articleContent(article: OutrankArticle) {
  const content = article.content_html?.trim() || article.content_markdown?.trim();
  if (!content) throw new Error("Article is missing both HTML and Markdown content.");
  return content;
}

export function getOutrankArticles(payload: unknown): { eventType: "publish_articles" | "update_article"; articles: OutrankArticle[] } {
  const parsed = payloadSchema.parse(payload);
  return {
    eventType: parsed.event_type,
    articles: parsed.event_type === "publish_articles" ? parsed.data.articles! : [parsed.data.article!],
  };
}

export function hasValidOutrankToken(authorization: string | undefined, configuredToken: string) {
  return Boolean(configuredToken) && authorization === `Bearer ${configuredToken}`;
}

async function upsertOutrankDraft(article: OutrankArticle) {
  const existing = await getBlogPostBySlugAdmin(article.slug);
  const tags = Array.from(new Set(["Outrank", `Outrank ID: ${article.id}`, ...article.tags])).join(", ").slice(0, 500);
  const content = articleContent(article);
  const common = {
    title: article.title,
    excerpt: article.meta_description ?? undefined,
    content,
    category: chooseCategory(article),
    tags,
    author: "Outrank",
    coverImage: article.image_url ?? undefined,
    published: false,
  };

  if (existing) {
    if (existing.author && existing.author !== "Outrank") {
      return { slug: article.slug, action: "conflict" as const, reason: "Existing article is not managed by Outrank." };
    }
    await updateBlogPost(existing.id, common);
    return { slug: article.slug, action: "updated_draft" as const };
  }

  await createBlogPost({ slug: article.slug, ...common, publishedAt: null });
  return { slug: article.slug, action: "created_draft" as const };
}

export function registerOutrankWebhook(app: Express) {
  app.get("/api/webhooks/outrank/status", (_req: Request, res: Response) => {
    return res.status(200).json({ configured: Boolean(ENV.outrankWebhookToken) });
  });

  app.post("/api/webhooks/outrank", async (req: Request, res: Response) => {
    if (!ENV.outrankWebhookToken) {
      return res.status(503).json({ error: "Outrank webhook is not configured." });
    }
    if (!hasValidOutrankToken(req.header("authorization"), ENV.outrankWebhookToken)) {
      return res.status(401).json({ error: "Invalid access token." });
    }

    try {
      const { eventType, articles } = getOutrankArticles(req.body);
      const results = await Promise.all(articles.map(upsertOutrankDraft));
      return res.status(200).json({ received: true, event_type: eventType, results });
    } catch (error) {
      const message = error instanceof z.ZodError
        ? "Malformed Outrank webhook payload."
        : error instanceof Error
          ? error.message
          : "Unable to process Outrank webhook.";
      return res.status(400).json({ error: message });
    }
  });
}
