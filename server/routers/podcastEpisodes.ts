import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { podcastEpisodes, podcastShows } from "../../drizzle/schema";
import { getDb } from "../db";
import { publicProcedure, router } from "../_core/trpc";

const parseTags = (value: string) => { try { const parsed = JSON.parse(value); return Array.isArray(parsed) ? parsed.map(String) : []; } catch { return []; } };

export const podcastEpisodesRouter = router({
  byPath: publicProcedure.input(z.object({ showSlug: z.string().min(1).max(256), episodeSlug: z.string().min(1).max(256) })).query(async ({ input }) => {
    const db = await getDb(); if (!db) return null;
    const [show] = await db.select().from(podcastShows).where(and(eq(podcastShows.slug, input.showSlug), eq(podcastShows.status, "published"))).limit(1);
    if (!show) return null;
    const [episode] = await db.select().from(podcastEpisodes).where(and(eq(podcastEpisodes.showId, show.id), eq(podcastEpisodes.slug, input.episodeSlug), eq(podcastEpisodes.status, "published"))).limit(1);
    if (!episode) return null;
    return { show: { id: show.id, title: show.title, slug: show.slug, officialUrl: show.officialUrl }, episode: { ...episode, countryTags: parseTags(episode.countryTags), hubTags: parseTags(episode.hubTags), audienceTags: parseTags(episode.audienceTags), topicTags: parseTags(episode.topicTags), conditionTags: parseTags(episode.conditionTags) } };
  }),
});
