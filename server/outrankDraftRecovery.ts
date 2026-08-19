export const OUTRANK_DRAFT_CATEGORIES = [
  "advocacy", "legislation", "research", "technology", "caregiving",
  "education", "health", "community", "veterans", "foster_care",
] as const;

export type OutrankDraftCategory = (typeof OUTRANK_DRAFT_CATEGORIES)[number];

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 256);
}

function plainText(markdown: string) {
  return markdown
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#>*_`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function categoryFor(title: string, markdown: string): OutrankDraftCategory {
  const haystack = `${title} ${markdown.slice(0, 5000)}`.toLowerCase();
  if (/(504|iep|school|education|classroom)/.test(haystack)) return "education";
  if (/(speech|language|swallow|voice|therapy|health)/.test(haystack)) return "health";
  if (/(legal|rights|benefit|policy)/.test(haystack)) return "advocacy";
  if (/(aac|assistive|device|technology)/.test(haystack)) return "technology";
  if (/(caregiver|parent|family)/.test(haystack)) return "caregiving";
  return "community";
}

function imageFromMarkdown(markdown: string) {
  const htmlImage = markdown.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
  const markdownImage = markdown.match(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/i)?.[1];
  return htmlImage || markdownImage || undefined;
}

export function parseOutrankMarkdownDraft(markdown: string, coverImage?: string) {
  const normalized = markdown.trim();
  const title = normalized.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (!title) throw new Error("The Markdown export needs a first-level (#) article title.");
  const contentWithoutTitle = normalized.replace(/^#\s+.+\n*/, "").trim();
  const summary = plainText(contentWithoutTitle).slice(0, 500);
  const wordCount = plainText(contentWithoutTitle).split(/\s+/).filter(Boolean).length;
  return {
    title,
    slug: slugify(title),
    excerpt: summary,
    content: normalized,
    category: categoryFor(title, normalized),
    tags: "Outrank, manually recovered",
    author: "Outrank",
    coverImage: coverImage || imageFromMarkdown(normalized),
    readingTime: Math.max(1, Math.ceil(wordCount / 220)),
    published: false,
    publishedAt: null,
  };
}
