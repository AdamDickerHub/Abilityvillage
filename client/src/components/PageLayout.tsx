/* Shared page layout with header, hero banner, and footer */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Link } from "wouter";
import { ChevronRight, ShieldAlert } from "lucide-react";
import { ReactNode } from "react";
import HubHeroTableOfContents, { type HubHeroContentsItem } from "./HubHeroTableOfContents";
import PodcastHubShelf from "./PodcastHubShelf";

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  heroImage?: string;
  heroColor?: string;
  /** Pass breadcrumb items AFTER the implicit Home link.
   *  A 'Community' parent is auto-inserted when section === 'community'. */
  breadcrumb?: { label: string; href: string }[];
  /** Optional private navigation content displayed immediately below the breadcrumb trail. */
  breadcrumbAccessory?: ReactNode;
  /** When true, inserts a 'Community' breadcrumb segment before the page title */
  section?: "community" | "conditions" | "resources";
  badge?: string;
  accentColor?: string;
  /** Optional in-page navigation shown directly in the hero for hub landing pages. */
  hubTableOfContents?: HubHeroContentsItem[] | "auto";
  /** Sticky compact navigation beneath top-level community hub heroes. */
  hubSecondaryNavigation?: boolean;
  /** For urgent deep links, omit the decorative page hero while retaining the persistent site navigation. */
  skipHero?: boolean;
  children: ReactNode;
}

export default function PageLayout({
  title,
  subtitle,
  heroImage,
  heroColor = "oklch(0.48 0.12 192)",
  breadcrumb,
  breadcrumbAccessory,
  section,
  badge,
  accentColor,
  hubTableOfContents,
  hubSecondaryNavigation,
  skipHero = false,
  children,
}: PageLayoutProps) {
  // Build the full breadcrumb trail: Home > [section parent?] > [custom crumbs] > current page
  const sectionParent =
    section === "community" ? { label: "Community", href: "/community" } :
    section === "conditions" ? { label: "Conditions", href: "/conditions" } :
    section === "resources"  ? { label: "Resources",  href: "/resources"  } :
    null;

  const allCrumbs: { label: string; href: string }[] = [
    ...(sectionParent ? [sectionParent] : []),
    ...(breadcrumb ?? []),
  ];
  const directCrisisHref = section === "community" && breadcrumb?.[0]?.href
    ? `${breadcrumb[0].href}/crisis-support#crisis-guide`
    : "/crisis-support";
  const effectiveHubContents = hubTableOfContents ?? (
    // Top-level community hubs have a single hub breadcrumb. Subpages carry
    // additional crumbs and retain their more focused page layouts.
    section === "community" && breadcrumb?.length === 1
      ? "auto"
      : undefined
  );
  const effectiveSecondaryNavigation = hubSecondaryNavigation ?? (
    section === "community" && breadcrumb?.length === 1
  );
  const podcastHub = section === "community" && breadcrumb?.length === 1 ? breadcrumb[0]?.href.replace(/^\//, "") : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero banner */}
        {!skipHero && <section className="relative py-20 overflow-hidden">
          {heroImage && (
            <div className="absolute inset-0">
              <img src={heroImage} alt={title} loading="eager" fetchPriority="high" decoding="async" className="w-full h-full object-cover" />
              {/* Overlay: use a solid color fallback + opacity layer so oklch works */}
              <div className="absolute inset-0" style={{ backgroundColor: heroColor, opacity: 0.88 }} />
            </div>
          )}
          {!heroImage && (
            <div className="absolute inset-0" style={{ backgroundColor: heroColor }} />
          )}
          <div className="relative container">
            {section === "community" && title !== "Community Crisis Support Guides" && (
              <Link href={directCrisisHref} className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white/20">
                <ShieldAlert className="h-3.5 w-3.5" /> Find hub-specific crisis support
              </Link>
            )}
            {/* Breadcrumb nav — always shown when there are crumbs */}
            {allCrumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-sm text-white/70 mb-4">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                {allCrumbs.map(({ label, href }, i) => (
                  <span key={label} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                    {/* Last crumb is the current page — render as plain text */}
                    {i === allCrumbs.length - 1 && !breadcrumb?.length ? (
                      <span className="text-white font-medium">{label}</span>
                    ) : (
                      <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                    )}
                  </span>
                ))}
                {/* Current page title as final non-linked segment */}
                <span className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                  <span className="text-white font-medium">{title}</span>
                </span>
              </nav>
            )}
            {breadcrumbAccessory}
            {badge && (
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-4" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>{badge}</span>
            )}
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h1>
            {subtitle && <p className="text-lg text-white/85 max-w-2xl leading-relaxed">{subtitle}</p>}
            {effectiveHubContents && <HubHeroTableOfContents items={effectiveHubContents} hubKey={section === "community" && breadcrumb?.length === 1 ? breadcrumb[0]?.href : undefined} />}
          </div>
        </section>}
        <div data-hub-content>{children}</div>
        {podcastHub && <PodcastHubShelf hub={podcastHub} />}
      </main>
      <Footer />
      <BackToTop accentColor={accentColor ?? heroColor} />
    </div>
  );
}
