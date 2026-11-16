import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { podcastEpisodes, podcastShows } from "../../drizzle/schema";
import { getDb } from "../db";
import { publicProcedure, router } from "../_core/trpc";

const parseTags = (value: string) => { try { const parsed = JSON.parse(value); return Array.isArray(parsed) ? parsed.map(String) : []; } catch { return []; } };

export const podcastEpisodesRouter = router({
  byPath: publicProcedure.input(z.object({ showSlug: z.string().min(1).max(256), episodeSlug: z.string().min(1).max(256) })).query(async ({ input }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "This episode is temporarily unavailable. Please try again shortly." });
    const [show] = await db.select().from(podcastShows).where(and(eq(podcastShows.slug, input.showSlug), eq(podcastShows.status, "published"))).limit(1);
    if (!show) return null;
    const [episode] = await db.select().from(podcastEpisodes).where(and(eq(podcastEpisodes.showId, show.id), eq(podcastEpisodes.slug, input.episodeSlug), eq(podcastEpisodes.status, "published"))).limit(1);
    if (!episode) return null;
    return { show: { id: show.id, title: show.title, slug: show.slug, officialUrl: show.officialUrl }, episode: { ...episode, countryTags: parseTags(episode.countryTags), hubTags: parseTags(episode.hubTags), audienceTags: parseTags(episode.audienceTags), topicTags: parseTags(episode.topicTags), conditionTags: parseTags(episode.conditionTags) } };
  }),
  listFeatured: publicProcedure.input(z.object({ limit: z.number().int().min(1).max(12).default(3), hub: z.string().max(128).optional() })).query(async ({ input }) => {
    const db = await getDb(); if (!db) return [];
    const [episodes, shows] = await Promise.all([
      db.select().from(podcastEpisodes).where(and(eq(podcastEpisodes.status, "published"), eq(podcastEpisodes.featured, true))).orderBy(desc(podcastEpisodes.publishedAt)),
      db.select().from(podcastShows).where(eq(podcastShows.status, "published")),
    ]);
    const showMap = new Map(shows.map(show => [show.id, show]));
    return episodes.filter(episode => !input.hub || parseTags(episode.hubTags).some(tag => tag.toLowerCase() === input.hub!.toLowerCase())).slice(0, input.limit).flatMap(episode => {
      const show = showMap.get(episode.showId); if (!show) return [];
      return [{ ...episode, hubTags: parseTags(episode.hubTags), topicTags: parseTags(episode.topicTags), showTitle: show.title, showSlug: show.slug }];
    });
  }),
});
