import type { Express, Request, Response } from "express";
import { timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { ENV } from "./_core/env";
import { getDb } from "./db";
import { cmsSettings } from "../drizzle/schema";
import { createBlogPost, getBlogPostBySlugAdmin, recordOutrankDeliveryReceipt, updateBlogPost } from "./db";
import { hashOutrankToken, OUTRANK_TOKEN_SETTING_KEY } from "./outrankToken";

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
  const received = authorization?.startsWith("Bearer ") ? authorization.slice(7).trim() : "";
  if (!configuredToken || !received) return false;
  const expected = Buffer.from(configuredToken);
  const actual = Buffer.from(received);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

async function hasDatabaseBackedOutrankToken(authorization: string | undefined) {
  const received = authorization?.startsWith("Bearer ") ? authorization.slice(7).trim() : "";
  if (!received) return false;
  const db = await getDb();
  if (!db) return false;
  const [setting] = await db
    .select({ value: cmsSettings.value })
    .from(cmsSettings)
    .where(eq(cmsSettings.settingKey, OUTRANK_TOKEN_SETTING_KEY))
    .limit(1);
  if (!setting?.value) return false;
  const expected = Buffer.from(setting.value);
  const actual = Buffer.from(hashOutrankToken(received));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

async function upsertOutrankArticle(article: OutrankArticle) {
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
    published: true,
  };

  if (existing) {
    if (existing.author && existing.author !== "Outrank") {
      return { slug: article.slug, action: "conflict" as const, reason: "Existing article is not managed by Outrank." };
    }
    await updateBlogPost(existing.id, { ...common, publishedAt: existing.publishedAt ?? new Date() });
    return { slug: article.slug, action: "updated_published" as const };
  }

  await createBlogPost({ slug: article.slug, ...common, publishedAt: new Date() });
  return { slug: article.slug, action: "created_published" as const };
}

export function registerOutrankWebhook(app: Express) {
  app.get("/api/webhooks/outrank/status", async (_req: Request, res: Response) => {
    const db = await getDb();
    const [setting] = db ? await db
      .select({ value: cmsSettings.value })
      .from(cmsSettings)
      .where(eq(cmsSettings.settingKey, OUTRANK_TOKEN_SETTING_KEY))
      .limit(1) : [];
    return res.status(200).json({ configured: Boolean(ENV.outrankWebhookToken || setting?.value) });
  });

  app.post("/api/webhooks/outrank", async (req: Request, res: Response) => {
    const authorizedByEnv = ENV.outrankWebhookToken
      ? hasValidOutrankToken(req.header("authorization"), ENV.outrankWebhookToken)
      : false;
    const authorizedByStoredHash = authorizedByEnv ? false : await hasDatabaseBackedOutrankToken(req.header("authorization"));
    if (!authorizedByEnv && !authorizedByStoredHash) {
      return res.status(401).json({ error: "Invalid access token." });
    }

    try {
      const { eventType, articles } = getOutrankArticles(req.body);
      const results = await Promise.all(articles.map(upsertOutrankArticle));
      await recordOutrankDeliveryReceipt({
        eventType,
        articleSlugs: articles.map(article => article.slug).join(","),
        articleCount: articles.length,
        outcome: "accepted",
        summary: `${results.length} Outrank article${results.length === 1 ? "" : "s"} automatically published.`,
      });
      return res.status(200).json({ received: true, event_type: eventType, results });
    } catch (error) {
      const message = error instanceof z.ZodError
        ? "Malformed Outrank webhook payload."
        : error instanceof Error
          ? error.message
          : "Unable to process Outrank webhook.";
      await recordOutrankDeliveryReceipt({ eventType: "unknown", outcome: "malformed", summary: message });
      return res.status(400).json({ error: message });
    }
  });
}
