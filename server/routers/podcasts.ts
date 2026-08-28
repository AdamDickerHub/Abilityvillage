import { TRPCError } from "@trpc/server";
import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { podcastEngagementEvents, podcastEpisodes, podcastShows, podcastSubmissions } from "../../drizzle/schema";
import { getDb } from "../db";
import { notifyOwner, sendApplicantDecisionEmail } from "../_core/notification";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const tagArray = z.array(z.string().trim().min(1).max(80)).max(30);
const url = z.string().url().max(1024);
const nullableUrl = url.nullish();
const isAdmin = (role: string) => role === "admin";
const parseTags = (value: string) => { try { const result = JSON.parse(value); return Array.isArray(result) ? result.map(String) : []; } catch { return []; } };
const hasTag = (raw: string, value?: string) => !value || parseTags(raw).some(tag => tag.toLowerCase() === value.toLowerCase());
const safeText = (value?: string | null) => value?.trim() || null;
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 240);
const toJson = (values: string[]) => JSON.stringify(Array.from(new Set(values.map(value => value.trim()).filter(Boolean))));

function requireAdmin(role: string) {
  if (!isAdmin(role)) throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
}

const showInput = z.object({
  title: z.string().trim().min(2).max(512), slug: z.string().trim().min(2).max(256).optional(), hostNames: z.string().trim().max(512).optional(),
  officialDescription: z.string().trim().max(6000).optional(), editorialSummary: z.string().trim().max(3000).optional(), whyRecommended: z.string().trim().max(3000).optional(),
  officialUrl: url, rssUrl: nullableUrl, appleUrl: nullableUrl, spotifyUrl: nullableUrl, youtubeUrl: nullableUrl, artworkUrl: nullableUrl, sourceUrl: url,
  countryTags: tagArray, hubTags: tagArray, audienceTags: tagArray, topicTags: tagArray, conditionTags: tagArray, resourceTags: tagArray,
  status: z.enum(["draft", "published", "archived"]), featured: z.boolean(), editorPick: z.boolean(), recommended: z.boolean(), autoImportFutureEpisodes: z.boolean(), manualEpisodeReview: z.boolean(),
});

const submissionInput = z.object({
  podcastName: z.string().trim().min(2).max(512), podcastWebsite: nullableUrl, rssFeedUrl: nullableUrl, appleUrl: nullableUrl, spotifyUrl: nullableUrl, youtubeUrl: nullableUrl,
  hostName: z.string().trim().max(512).optional(), email: z.string().email().max(320), organization: z.string().trim().max(512).optional(), country: z.string().trim().min(2).max(128),
  description: z.string().trim().min(30).max(8000), primaryAudience: tagArray.min(1), suggestedHub: z.string().trim().max(128).optional(), topics: tagArray.optional(), conditions: tagArray.optional(),
  communityValue: z.string().trim().min(30).max(5000), representationConfirmed: z.literal(true), website: z.string().max(200).optional(),
});

export const podcastsRouter = router({
  list: publicProcedure.input(z.object({ hub: z.string().max(128).optional(), country: z.string().max(128).optional(), topic: z.string().max(80).optional(), audience: z.string().max(80).optional(), query: z.string().max(160).optional(), featuredOnly: z.boolean().optional(), limit: z.number().int().min(1).max(80).default(24) })).query(async ({ input }) => {
    const db = await getDb(); if (!db) return [];
    const rows = await db.select().from(podcastShows).where(eq(podcastShows.status, "published")).orderBy(desc(podcastShows.featured), desc(podcastShows.editorPick), desc(podcastShows.updatedAt));
    const query = input.query?.toLowerCase().trim();
    return rows.filter(show => (!input.featuredOnly || show.featured) && hasTag(show.hubTags, input.hub) && hasTag(show.countryTags, input.country) && hasTag(show.topicTags, input.topic) && hasTag(show.audienceTags, input.audience) && (!query || [show.title, show.hostNames, show.officialDescription, show.editorialSummary, show.topicTags].filter(Boolean).join(" ").toLowerCase().includes(query))).slice(0, input.limit).map(show => ({ ...show, countryTags: parseTags(show.countryTags), hubTags: parseTags(show.hubTags), audienceTags: parseTags(show.audienceTags), topicTags: parseTags(show.topicTags), conditionTags: parseTags(show.conditionTags), resourceTags: parseTags(show.resourceTags) }));
  }),
  bySlug: publicProcedure.input(z.object({ slug: z.string().min(1).max(256) })).query(async ({ input }) => {
    const db = await getDb(); if (!db) return null;
    const [show] = await db.select().from(podcastShows).where(and(eq(podcastShows.slug, input.slug), eq(podcastShows.status, "published"))).limit(1); if (!show) return null;
    const episodes = await db.select().from(podcastEpisodes).where(and(eq(podcastEpisodes.showId, show.id), eq(podcastEpisodes.status, "published"))).orderBy(desc(podcastEpisodes.publishedAt));
    return { ...show, countryTags: parseTags(show.countryTags), hubTags: parseTags(show.hubTags), audienceTags: parseTags(show.audienceTags), topicTags: parseTags(show.topicTags), conditionTags: parseTags(show.conditionTags), resourceTags: parseTags(show.resourceTags), episodes: episodes.map(episode => ({ ...episode, countryTags: parseTags(episode.countryTags), hubTags: parseTags(episode.hubTags), audienceTags: parseTags(episode.audienceTags), topicTags: parseTags(episode.topicTags), conditionTags: parseTags(episode.conditionTags) })) };
  }),
  submit: publicProcedure.input(submissionInput).mutation(async ({ input }) => {
    if (isHoneypotTriggered(input.website)) return { success: true, id: 0, notificationDelivered: false };
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Podcast submissions are temporarily unavailable" });
    const result = await db.insert(podcastSubmissions).values({ podcastName: input.podcastName, podcastWebsite: safeText(input.podcastWebsite), rssFeedUrl: safeText(input.rssFeedUrl), appleUrl: safeText(input.appleUrl), spotifyUrl: safeText(input.spotifyUrl), youtubeUrl: safeText(input.youtubeUrl), hostName: safeText(input.hostName), email: input.email, organization: safeText(input.organization), country: input.country, description: input.description, primaryAudience: toJson(input.primaryAudience), suggestedHub: safeText(input.suggestedHub), topics: toJson(input.topics ?? []), conditions: toJson(input.conditions ?? []), communityValue: input.communityValue, representationConfirmed: true });
    const id = Number(result[0].insertId);
    const notificationDelivered = await notifyOwner({ title: "Podcast submission needs review", content: `${input.podcastName} was submitted for the private podcast review queue.`, review: { queueLabel: "Podcast submissions", itemLabel: input.podcastName, reviewUrl: `https://abilityvillage.com/admin?tab=podcast-submissions&submission=${id}` } });
    return { success: true, id, notificationDelivered };
  }),
  recordEngagement: publicProcedure.input(z.object({ showId: z.number().int().positive().optional(), episodeId: z.number().int().positive().optional(), eventType: z.enum(["view", "listen", "save", "share", "search"]), hubSource: z.string().max(128).optional(), countryCode: z.string().max(8).optional(), searchTerm: z.string().max(256).optional() })).mutation(async ({ input }) => { const db = await getDb(); if (db) await db.insert(podcastEngagementEvents).values(input); return { success: true }; }),
  admin: router({
    listShows: protectedProcedure.query(async ({ ctx }) => { requireAdmin(ctx.user.role); const db = await getDb(); return db ? db.select().from(podcastShows).orderBy(desc(podcastShows.updatedAt)) : []; }),
    listSubmissions: protectedProcedure.input(z.object({ status: z.enum(["pending", "approved", "rejected", "all"]).default("pending") })).query(async ({ ctx, input }) => { requireAdmin(ctx.user.role); const db = await getDb(); if (!db) return []; return input.status === "all" ? db.select().from(podcastSubmissions).orderBy(desc(podcastSubmissions.createdAt)) : db.select().from(podcastSubmissions).where(eq(podcastSubmissions.status, input.status)).orderBy(desc(podcastSubmissions.createdAt)); }),
    saveShow: protectedProcedure.input(showInput.extend({ id: z.number().int().positive().optional() })).mutation(async ({ ctx, input }) => { requireAdmin(ctx.user.role); const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Podcast catalog unavailable" }); const values = { title: input.title, slug: input.slug || slugify(input.title), hostNames: safeText(input.hostNames), officialDescription: safeText(input.officialDescription), editorialSummary: safeText(input.editorialSummary), whyRecommended: safeText(input.whyRecommended), officialUrl: input.officialUrl, rssUrl: safeText(input.rssUrl), appleUrl: safeText(input.appleUrl), spotifyUrl: safeText(input.spotifyUrl), youtubeUrl: safeText(input.youtubeUrl), artworkUrl: safeText(input.artworkUrl), sourceUrl: input.sourceUrl, countryTags: toJson(input.countryTags), hubTags: toJson(input.hubTags), audienceTags: toJson(input.audienceTags), topicTags: toJson(input.topicTags), conditionTags: toJson(input.conditionTags), resourceTags: toJson(input.resourceTags), status: input.status, featured: input.featured, editorPick: input.editorPick, recommended: input.recommended, autoImportFutureEpisodes: input.autoImportFutureEpisodes, manualEpisodeReview: input.manualEpisodeReview, publishedAt: input.status === "published" ? new Date() : null, createdByUserId: ctx.user.id }; if (input.id) { await db.update(podcastShows).set(values).where(eq(podcastShows.id, input.id)); return { id: input.id }; } const result = await db.insert(podcastShows).values(values); return { id: Number(result[0].insertId) }; }),
    reviewSubmission: protectedProcedure.input(z.object({ id: z.number().int().positive(), decision: z.enum(["approved", "rejected"]), adminNote: z.string().trim().min(3).max(3000) })).mutation(async ({ ctx, input }) => { requireAdmin(ctx.user.role); const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Podcast queue unavailable" }); const [submission] = await db.select().from(podcastSubmissions).where(eq(podcastSubmissions.id, input.id)).limit(1); if (!submission) throw new TRPCError({ code: "NOT_FOUND" }); await db.update(podcastSubmissions).set({ status: input.decision, rejectionNote: input.decision === "rejected" ? input.adminNote : null, adminNotes: input.adminNote, reviewedByUserId: ctx.user.id, reviewedAt: new Date() }).where(eq(podcastSubmissions.id, input.id)); const emailDelivered = await sendApplicantDecisionEmail({ to: submission.email, recipientName: submission.hostName || submission.podcastName, submissionLabel: "podcast recommendation", decision: input.decision, decisionNote: input.adminNote, nextSteps: input.decision === "approved" ? "Our editorial team will contact you if additional source details are needed before publication." : "You may reply with clarified publisher information or a corrected official link for a future review." }); return { success: true, emailDelivered }; }),
    rssPreview: protectedProcedure.input(z.object({ rssUrl: url })).mutation(async ({ ctx, input }) => { requireAdmin(ctx.user.role); const response = await fetch(input.rssUrl, { headers: { "User-Agent": "AbilityVillage Podcast Review/1.0" }, signal: AbortSignal.timeout(10_000) }); if (!response.ok) throw new TRPCError({ code: "BAD_REQUEST", message: "The publisher feed could not be read" }); const xml = (await response.text()).slice(0, 1_000_000); const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)).slice(0, 20).map(match => { const part = match[1]; const read = (name: string) => (part.match(new RegExp(`<${name}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${name}>`, "i"))?.[1] || "").replace(/<[^>]*>/g, "").trim().slice(0, 1000); return { title: read("title"), description: read("description"), publishedAt: read("pubDate"), audioUrl: part.match(/<enclosure[^>]*url=["']([^"']+)/i)?.[1] || null, episodeUrl: read("link") || null }; }).filter(item => item.title && item.episodeUrl); return { items, warning: "Preview only. Confirm each publisher feed and choose whether imported episodes remain private drafts." }; }),
  }),
});
