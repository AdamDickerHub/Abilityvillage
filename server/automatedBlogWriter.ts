import type { Request, Response } from "express";
import { sql } from "drizzle-orm";
import { createBlogPost, getBlogPostByTitleAdmin, getDb } from "./db";
import { invokeLLM } from "./_core/llm";
import { notifyOwner } from "./_core/notification";
import { authenticateCronRequest } from "./_core/cron";

type WriterRow = { id: number; enabled: number | boolean };

type EditorialRecipe = {
  key: string;
  title: string;
  category: "advocacy" | "caregiving" | "education" | "health" | "community";
  tags: string;
  sources: Array<{ name: string; url: string }>;
};

const RECIPES: readonly EditorialRecipe[] = [
  {
    key: "social-security-disability-conversation",
    title: "Preparing for a Social Security Disability Benefits Conversation",
    category: "advocacy",
    tags: "Social Security disability benefits, disability benefits, benefits planning, self-advocacy",
    sources: [
      { name: "Social Security Administration — Disability Benefits", url: "https://www.ssa.gov/benefits/disability/" },
      { name: "Social Security Administration — Disability Starter Kit", url: "https://www.ssa.gov/disability/disability_starter_kits.htm" },
    ],
  },
  {
    key: "iep-meeting-preparation",
    title: "Preparing for an IEP Meeting: A Practical Family Checklist",
    category: "education",
    tags: "IEP meeting, IDEA, special education, family preparation, school support",
    sources: [
      { name: "U.S. Department of Education — IDEA", url: "https://sites.ed.gov/idea/" },
      { name: "U.S. Department of Education — Parent Training and Information Centers", url: "https://www.parentcenterhub.org/find-your-center/" },
    ],
  },
  {
    key: "caregiver-respite-planning",
    title: "Planning for Caregiver Respite: Questions to Organize Before You Call",
    category: "caregiving",
    tags: "caregiver respite, family caregiving, caregiver support, care planning",
    sources: [
      { name: "Administration for Community Living — National Family Caregiver Support Program", url: "https://acl.gov/programs/support-caregivers/national-family-caregiver-support-program" },
      { name: "ARCH National Respite Network", url: "https://archrespite.org/" },
    ],
  },
  {
    key: "healthcare-appointment-access",
    title: "Preparing for an Accessible Healthcare Appointment",
    category: "health",
    tags: "accessible healthcare, disability access, healthcare appointments, self-advocacy",
    sources: [
      { name: "HHS Office for Civil Rights — Disability Rights", url: "https://www.hhs.gov/civil-rights/for-individuals/disability/index.html" },
      { name: "ADA National Network — Health Care", url: "https://adata.org/factsheet/health-care-and-ada" },
    ],
  },
];

function dayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function stripMarkup(source: string) {
  return source
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 9_000);
}

const SOURCE_TIMEOUT_MS = 30_000;
const READER_FALLBACK_BASE = "https://r.jina.ai/http://";
const EDITORIAL_SOURCE_HEADERS = {
  "user-agent": "AbilityVillage editorial source review (+https://abilityvillage.com)",
  accept: "text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.5",
  "accept-language": "en-US,en;q=0.9",
};

type RetrievedSource = { name: string; url: string; text: string };

async function readableExcerpt(url: string) {
  const response = await fetch(url, {
    headers: EDITORIAL_SOURCE_HEADERS,
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = stripMarkup(await response.text());
  if (text.length < 250) throw new Error("not enough readable source content");
  return text;
}

function readerFallbackUrl(sourceUrl: string) {
  const parsed = new URL(sourceUrl);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("source URL must use HTTP or HTTPS");
  }
  return `${READER_FALLBACK_BASE}${sourceUrl}`;
}

async function sourceExcerpt(source: { name: string; url: string }) {
  try {
    return { ...source, text: await readableExcerpt(source.url) } satisfies RetrievedSource;
  } catch (directError) {
    try {
      // Some authoritative public sites block server-side requests even when the
      // same source is openly readable in a browser. Reader fallback is used only
      // to retrieve that public source text; citations remain the canonical URL.
      return { ...source, text: await readableExcerpt(readerFallbackUrl(source.url)) } satisfies RetrievedSource;
    } catch (fallbackError) {
      const message = fallbackError instanceof Error
        ? fallbackError.message
        : directError instanceof Error ? directError.message : "source retrieval failed";
      throw new Error(`${source.name} could not be read: ${message}`);
    }
  }
}

export async function retrieveAvailableSources(sources: ReadonlyArray<{ name: string; url: string }>) {
  const sourceAttempts = await Promise.allSettled(sources.map(sourceExcerpt));
  const availableSources = sourceAttempts
    .filter((attempt): attempt is PromiseFulfilledResult<Awaited<ReturnType<typeof sourceExcerpt>>> => attempt.status === "fulfilled")
    .map(attempt => attempt.value);
  if (availableSources.length === 0) {
    throw new Error("No configured authoritative sources were retrievable");
  }
  return availableSources;
}

type GeneratedArticle = {
  title: string;
  excerpt: string;
  content: string;
  readingTime: number;
};

async function generateArticle(recipe: EditorialRecipe): Promise<GeneratedArticle> {
  const sources = await retrieveAvailableSources(recipe.sources);
  const sourcePacket = sources.map((source, index) => `SOURCE [${index + 1}] ${source.name}\nURL: ${source.url}\nEXCERPT:\n${source.text}`).join("\n\n");
  const response = await invokeLLM({
    model: "gpt-5-mini",
    maxTokens: 3_600,
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "source_constrained_editorial_article",
        strict: true,
        schema: {
          type: "object",
          properties: {
            title: { type: "string" },
            excerpt: { type: "string" },
            content: { type: "string" },
            readingTime: { type: "integer", minimum: 3, maximum: 10 },
          },
          required: ["title", "excerpt", "content", "readingTime"],
          additionalProperties: false,
        },
      },
    },
    messages: [
      {
        role: "system",
        content: "You are Ability Village's careful editorial writer. Use only the supplied source material for factual claims. Write a general educational article, never individualized medical, legal, financial, or eligibility advice. Do not add statistics, eligibility rules, deadlines, phone numbers, or services not stated in the sources. Use clear plain language, headings, short paragraphs, and practical questions. Include a ## References heading at the end with every supplied source as an inline Markdown link. Return valid JSON only.",
      },
      {
        role: "user",
        content: `Write a 850–1,100 word Ability Village article. Use this exact title: ${recipe.title}. Category: ${recipe.category}. The article must state when a reader should confirm current information directly with the cited source or a qualified local professional.\n\n${sourcePacket}`,
      },
    ],
  });
  const raw = response.choices[0]?.message.content;
  if (typeof raw !== "string") throw new Error("Writer returned no text content");
  const article = JSON.parse(raw) as GeneratedArticle;
  if (article.title.trim() !== recipe.title || article.content.trim().split(/\s+/).length < 800 || article.content.trim().split(/\s+/).length > 1_250) {
    throw new Error("Writer output did not meet the title or length safeguard");
  }
  if (!article.content.includes("## References") || !sources.every(source => article.content.includes(source.url))) {
    throw new Error("Writer output omitted required source references");
  }
  return article;
}

export async function automatedBlogWriterHandler(req: Request, res: Response) {
  try {
    const user = authenticateCronRequest(req);
    if (!user?.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only endpoint" });
    const db = await getDb();
    if (!db) return res.status(500).json({ error: "Database unavailable", timestamp: new Date().toISOString() });
    const [writerRows] = await db.execute(sql`SELECT id, enabled FROM automated_blog_writers WHERE schedule_cron_task_uid=${user.taskUid} LIMIT 1`) as unknown as [WriterRow[], unknown];
    const writer = writerRows[0];
    if (!writer) return res.json({ ok: true, skipped: "orphaned schedule" });
    if (!writer.enabled) return res.json({ ok: true, skipped: "writer disabled" });

    const runKey = dayKey();
    const [priorRows] = await db.execute(sql`SELECT id, status, article_slug FROM automated_blog_writer_runs WHERE writer_id=${writer.id} AND run_key=${runKey} LIMIT 1`) as unknown as [Array<{ id: number; status: string; article_slug: string | null }>, unknown];
    if (priorRows[0]) return res.json({ ok: true, skipped: "already completed today", runKey, status: priorRows[0].status, slug: priorRows[0].article_slug });

    const [countRows] = await db.execute(sql`SELECT COUNT(*) AS total FROM automated_blog_writer_runs WHERE writer_id=${writer.id} AND status='published'`) as unknown as [Array<{ total: number }>, unknown];
    const recipe = RECIPES[(Number(countRows[0]?.total ?? 0)) % RECIPES.length];
    const existing = await getBlogPostByTitleAdmin(recipe.title);
    if (existing) {
      const summary = `Skipped because "${recipe.title}" is already published.`;
      await db.execute(sql`INSERT INTO automated_blog_writer_runs (writer_id, run_key, topic_key, status, article_slug, summary) VALUES (${writer.id}, ${runKey}, ${recipe.key}, 'skipped', ${existing.slug}, ${summary})`);
      await db.execute(sql`UPDATE automated_blog_writers SET last_run_at=NOW(), last_status='skipped', last_summary=${summary} WHERE id=${writer.id}`);
      return res.json({ ok: true, skipped: "already_exists", slug: existing.slug });
    }

    let article: GeneratedArticle;
    try {
      article = await generateArticle(recipe);
    } catch (error) {
      const summary = `Source-constrained writing skipped: ${error instanceof Error ? error.message : "unknown source or writer error"}`;
      await db.execute(sql`INSERT INTO automated_blog_writer_runs (writer_id, run_key, topic_key, status, summary) VALUES (${writer.id}, ${runKey}, ${recipe.key}, 'source_unavailable', ${summary})`);
      await db.execute(sql`UPDATE automated_blog_writers SET last_run_at=NOW(), last_status='source_unavailable', last_summary=${summary} WHERE id=${writer.id}`);
      await notifyOwner({ title: "Automated writer needs review", content: summary, review: { queueLabel: "Automated editorial writer", itemLabel: recipe.title, reviewUrl: "https://abilityvillage.com/admin" } }).catch(() => undefined);
      return res.json({ ok: true, skipped: "source_or_writer_unavailable", summary });
    }

    const slug = `${recipe.key}-${Date.now().toString(36)}`;
    await createBlogPost({ slug, title: article.title.trim(), excerpt: article.excerpt.trim().slice(0, 500), content: article.content.trim(), category: recipe.category, tags: recipe.tags, author: "Ability Village Editorial Team", published: true, publishedAt: new Date(), readingTime: article.readingTime, country: "all" });
    const summary = `Published source-constrained article: ${article.title.trim()}.`;
    await db.execute(sql`INSERT INTO automated_blog_writer_runs (writer_id, run_key, topic_key, status, article_slug, summary) VALUES (${writer.id}, ${runKey}, ${recipe.key}, 'published', ${slug}, ${summary})`);
    await db.execute(sql`UPDATE automated_blog_writers SET last_run_at=NOW(), last_status='published', last_summary=${summary} WHERE id=${writer.id}`);
    await notifyOwner({ title: "Automated article published", content: summary, review: { queueLabel: "Automated editorial writer", itemLabel: article.title.trim(), reviewUrl: `https://abilityvillage.com/blog/${slug}` } }).catch(() => undefined);
    return res.json({ ok: true, slug, title: article.title.trim() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[automated-blog-writer] Error", error);
    return res.status(500).json({ error: message, timestamp: new Date().toISOString(), context: { url: req.originalUrl } });
  }
}
