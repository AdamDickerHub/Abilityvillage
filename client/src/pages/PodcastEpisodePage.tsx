import { Link, useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ExternalLink, Headphones } from "lucide-react";
import { trpc } from "@/lib/trpc";
import PodcastAudioPlayer from "@/components/PodcastAudioPlayer";
import SEO from "@/components/SEO";
import { getCanonicalUrl } from "@shared/canonicalUrl";

export default function PodcastEpisodePage() {
  const [, params] = useRoute("/podcasts/:showSlug/episodes/:episodeSlug");
  const { data, isLoading } = trpc.podcastEpisodes.byPath.useQuery({ showSlug: params?.showSlug || "", episodeSlug: params?.episodeSlug || "" }, { enabled: Boolean(params?.showSlug && params?.episodeSlug) });
  const record = trpc.podcasts.recordEngagement.useMutation();
  const metadataUrl = data
    ? `/podcasts/${data.show.slug}/episodes/${data.episode.slug}`
    : undefined;
  const metadata = <SEO
    title={data ? `${data.episode.title} | ${data.show.title}` : "Podcast Episode"}
    titleSuffix="AbilityVillage"
    description={data ? data.episode.editorialSummary || data.episode.publisherSummary || undefined : undefined}
    url={metadataUrl}
    jsonLd={data ? {
      "@context": "https://schema.org",
      "@type": "PodcastEpisode",
      name: data.episode.title,
      url: getCanonicalUrl(metadataUrl),
      description: data.episode.editorialSummary || data.episode.publisherSummary,
      datePublished: data.episode.publishedAt?.toISOString?.(),
      partOfSeries: {
        "@type": "PodcastSeries",
        name: data.show.title,
        url: getCanonicalUrl(`/podcasts/${data.show.slug}`),
      },
      sameAs: data.episode.episodeUrl,
      associatedMedia: data.episode.audioUrl ? {
        "@type": "AudioObject",
        contentUrl: data.episode.audioUrl,
      } : undefined,
    } : undefined}
  />;
  if (isLoading) return <div className="min-h-screen bg-white">{metadata}<Header /><main className="pt-40 text-center text-gray-600">Loading episode…</main></div>;
  if (!data) return <div className="min-h-screen bg-white">{metadata}<Header /><main className="container pt-40"><h1 className="text-3xl font-bold">Episode not found</h1><Link href="/podcasts" className="mt-4 inline-block text-teal-700 underline">Return to the Podcast Library</Link></main><Footer /></div>;
  const { show, episode } = data;
  return <div className="min-h-screen bg-[oklch(0.98_0.01_240)]">{metadata}<Header /><main className="pt-[88px]"><section className="bg-[oklch(0.22_0.06_240)] py-12"><div className="container max-w-4xl"><Link href={`/podcasts/${show.slug}`} className="text-sm font-semibold text-teal-200 hover:text-white">← {show.title}</Link><p className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-teal-200">Podcast episode</p><h1 className="mt-2 text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display',serif" }}>{episode.title}</h1>{episode.guestNames && <p className="mt-3 text-slate-200">With {episode.guestNames}</p>}</div></section><section className="container max-w-4xl py-9"><article className="rounded-2xl border border-gray-200 bg-white p-6"><p className="leading-7 text-gray-700">{episode.editorialSummary || episode.publisherSummary || "Visit the publisher for the full episode information."}</p><div className="mt-6 flex flex-wrap gap-2">{[...episode.hubTags, ...episode.topicTags].map(tag => <span key={tag} className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">{tag}</span>)}</div><PodcastAudioPlayer audioUrl={episode.audioUrl} episodeTitle={episode.title} onPlay={() => record.mutate({ episodeId: episode.id, showId: show.id, eventType: "listen" })} /><a onClick={() => record.mutate({ episodeId: episode.id, showId: show.id, eventType: "listen" })} href={episode.episodeUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white"><Headphones className="h-4 w-4" />Listen at publisher <ExternalLink className="h-4 w-4" /></a></article></section></main><Footer /></div>;
}
