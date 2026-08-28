/**
 * HubLayout — shared layout for the four major hub sections
 * (Veterans, Foster Care, Parents, Caregivers)
 * Provides a sticky side-nav on desktop and a collapsible top-nav on mobile.
 */
import React, { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import Header from "./Header";
import Footer from "./Footer";
import { ChevronRight, ChevronDown, Menu, X, Printer, Home, Headphones, ExternalLink } from "lucide-react";
import { trpc } from "@/lib/trpc";
import PodcastAudioPlayer from "@/components/PodcastAudioPlayer";

export interface HubNavItem {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface HubLayoutProps {
  /** Hub identity */
  hubTitle: string;
  hubTagline: string;
  hubColor: string;       // oklch color string
  hubBg: string;          // oklch background color
  hubIcon: React.ComponentType<{ className?: string }>;
  /** Navigation items for the sidebar */
  navItems: HubNavItem[];
  /** Breadcrumb label for the hub root */
  rootLabel: string;
  rootHref: string;
  /** Page content */
  children: React.ReactNode;
  /** Optional hero content override */
  heroContent?: React.ReactNode;
}

export default function HubLayout({
  hubTitle, hubTagline, hubColor, hubBg, hubIcon: HubIcon,
  navItems, rootLabel, rootHref, children, heroContent,
}: HubLayoutProps) {
  const [location] = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const podcastHub = rootHref.replace(/^\//, "");
  const podcastInput = useMemo(() => ({ hub: podcastHub, limit: 6 }), [podcastHub]);
  const { data: hubPodcasts = [] } = trpc.podcasts.list.useQuery(podcastInput);
  const { data: fallbackPodcasts = [] } = trpc.podcasts.list.useQuery({ featuredOnly: true, limit: 4 }, { enabled: hubPodcasts.length === 0 });
  const podcasts = hubPodcasts.length ? hubPodcasts : fallbackPodcasts;
  const { data: hubEpisodes = [] } = trpc.podcastEpisodes.listFeatured.useQuery({ hub: podcastHub, limit: 3 });

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hub hero banner */}
        <section className="py-10 px-4" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-sm mb-4">
              <Link href="/" className="flex items-center gap-1 transition-colors hover:text-white" style={{ color: "oklch(0.65 0.06 192)" }}>
                <Home className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="sr-only">Home</span>
              </Link>
              <ChevronRight className="w-3 h-3 flex-shrink-0" style={{ color: "oklch(0.50 0.04 192)" }} />
              <Link href={rootHref} className="transition-colors hover:text-white truncate max-w-[160px]" style={{ color: "oklch(0.65 0.06 192)" }}>{rootLabel}</Link>
              {location !== rootHref && (
                <>
                  <ChevronRight className="w-3 h-3 flex-shrink-0" style={{ color: "oklch(0.50 0.04 192)" }} />
                  <span className="text-white font-medium truncate max-w-[200px]" aria-current="page">
                    {navItems.find(n => n.href === location)?.label ?? "Guide"}
                  </span>
                </>
              )}
            </nav>
            {heroContent ?? (
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl shrink-0"
                  style={{ backgroundColor: `${hubColor.replace(")", " / 0.2)")}` }}>
                  <div style={{ color: hubColor } as React.CSSProperties}><HubIcon className="h-7 w-7" /></div>
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {hubTitle}
                  </h1>
                  <p className="text-gray-300 mt-1 text-sm md:text-base">{hubTagline}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Mobile nav toggle */}
        <div className="lg:hidden border-b border-gray-200 bg-white px-4 py-3 sticky top-[88px] z-10">
          <button onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            {mobileNavOpen ? "Close Menu" : "Navigate This Hub"}
            <ChevronDown className={`h-4 w-4 transition-transform ${mobileNavOpen ? "rotate-180" : ""}`} />
          </button>
          {mobileNavOpen && (
            <nav className="mt-3 grid grid-cols-2 gap-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const active = location === item.href;
                return (
                  <Link key={item.href} href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${active ? "text-white" : "text-gray-700 hover:bg-gray-50"}`}
                    style={active ? { backgroundColor: hubColor } as React.CSSProperties : {}}>
                    {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>

        {/* Content area with sidebar */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex gap-8">
            {/* Sidebar nav — desktop only */}
            <aside className="hidden lg:block w-56 shrink-0">
              <div className="sticky top-[108px]">
                <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100" style={{ backgroundColor: hubBg }}>
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: hubColor } as React.CSSProperties}>
                      {rootLabel}
                    </span>
                  </div>
                  <nav className="p-2">
                    {navItems.map(item => {
                      const Icon = item.icon;
                      const active = location === item.href;
                      return (
                        <Link key={item.href} href={item.href}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 mb-0.5 ${active ? "text-white shadow-sm" : "text-gray-700 hover:bg-gray-50"}`}
                          style={active ? { backgroundColor: hubColor } as React.CSSProperties : {}}>
                          {Icon && <Icon className="h-4 w-4 shrink-0" />}
                          <span className="flex-1">{item.label}</span>
                          {item.badge && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                              style={active ? { backgroundColor: "rgba(255,255,255,0.25)", color: "white" } : { backgroundColor: hubBg, color: hubColor } as React.CSSProperties}>
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0">
              {/* Print button */}
              <div className="flex justify-end mb-4 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
                >
                  <Printer className="h-3.5 w-3.5" /> Print / Save as PDF
                </button>
              </div>
              {children}
              {podcasts.length > 0 && (
                <section id="podcasts" className="mt-10 border-t border-gray-200 pt-8" aria-labelledby="hub-podcasts-heading">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]" style={{ color: hubColor } as React.CSSProperties}><Headphones className="h-4 w-4" /> Podcasts &amp; Conversations</p>
                      <h2 id="hub-podcasts-heading" className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Listen to relevant voices</h2>
                      <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-600">Source-linked conversations selected for this hub. Visit the publisher for current episodes and listening options.</p>
                    </div>
                    <Link href={`/podcasts?hub=${encodeURIComponent(podcastHub)}`} className="text-sm font-bold underline" style={{ color: hubColor } as React.CSSProperties}>View All Podcasts →</Link>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {podcasts.slice(0, 6).map(show => (
                      <article key={show.id} className="flex min-h-[170px] flex-col rounded-xl border border-gray-200 bg-white p-4">
                        <p className="text-xs font-bold uppercase tracking-wide" style={{ color: hubColor } as React.CSSProperties}>{show.editorPick ? "Editor’s pick" : "Podcast"}</p>
                        <h3 className="mt-1 font-bold text-gray-900">{show.title}</h3>
                        {show.hostNames && <p className="mt-1 text-xs text-gray-500">{show.hostNames}</p>}
                        <p className="mt-2 line-clamp-2 text-sm leading-5 text-gray-600">{show.editorialSummary || show.officialDescription}</p>
                        <div className="mt-auto flex items-center gap-3 pt-3"><Link href={`/podcasts/${show.slug}`} className="text-xs font-bold underline" style={{ color: hubColor } as React.CSSProperties}>Details</Link><a href={show.officialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-gray-900">Publisher <ExternalLink className="h-3 w-3" /></a></div>
                      </article>
                    ))}
                  </div>
                  {hubEpisodes.length > 0 && <div className="mt-6"><h3 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Featured episodes for this hub</h3><div className="mt-3 grid gap-3 lg:grid-cols-3">{hubEpisodes.map(episode => <article key={episode.id} className="rounded-xl border border-teal-100 bg-teal-50/60 p-4"><p className="text-xs font-bold uppercase tracking-wide" style={{ color: hubColor } as React.CSSProperties}>{episode.showTitle}</p><h4 className="mt-1 font-bold leading-snug text-gray-900">{episode.title}</h4><p className="mt-2 line-clamp-2 text-sm leading-5 text-gray-600">{episode.editorialSummary || episode.publisherSummary}</p><PodcastAudioPlayer audioUrl={episode.audioUrl} episodeTitle={episode.title} /><Link href={`/podcasts/${episode.showSlug}/episodes/${episode.slug}`} className="mt-3 inline-block text-xs font-bold underline" style={{ color: hubColor } as React.CSSProperties}>Episode details</Link></article>)}</div></div>}
                </section>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
