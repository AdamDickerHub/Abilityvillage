/* Shared page layout with header, hero banner, and footer */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Link, useLocation } from "wouter";
import { ChevronRight, ShieldAlert } from "lucide-react";
import { ReactNode } from "react";
import type { HubHeroContentsItem } from "./HubHeroTableOfContents";
import HubSecondaryNavigation from "./HubSecondaryNavigation";
import { HubTaskPathways } from "./HubTaskPathways";
import PodcastHubShelf from "./PodcastHubShelf";
import HubSupplementalContent from "./HubSupplementalContent";
import { HUB_ARCHITECTURE_BY_ROOT } from "@shared/hubArchitecture";
import HubWebsiteHero, { type HubWebsiteHeroAction } from "./HubWebsiteHero";
import { getHubWebsite, getHubWebsiteCrisisHref } from "@shared/hubWebsite";
import { getHubWebsiteContentForRoot } from "@shared/hubWebsiteContent";
import SEO from "./SEO";

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  heroImage?: string;
  /** Root hub pages use their registered website identity; guides remain compact. */
  heroPresentation?: "subtle" | "image-header";
  heroImageAlt?: string;
  heroEyebrow?: string;
  heroIntro?: string;
  heroActions?: readonly HubWebsiteHeroAction[];
  /** A page-supplied illustration shown inside the image-led hero instead of its photo. */
  heroVisual?: ReactNode;
  heroVisualCaption?: string;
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
  /** Optional, page-specific content displayed beside the shared hub hero at large widths and below it on smaller screens. */
  heroAside?: ReactNode;
  /** Legacy input retained for safe page compatibility; shared task choices render once below the hero. */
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
  heroPresentation = "subtle",
  heroImageAlt,
  heroEyebrow,
  heroIntro,
  heroActions,
  heroVisual,
  heroVisualCaption,
  heroColor = "oklch(0.48 0.12 192)",
  breadcrumb,
  breadcrumbAccessory,
  section,
  badge,
  accentColor,
  heroAside,
  hubSecondaryNavigation,
  skipHero = false,
  children,
}: PageLayoutProps) {
  const [location] = useLocation();
  const hubKey = breadcrumb?.length === 1 ? breadcrumb[0]?.href : undefined;
  const hubRecord = hubKey ? HUB_ARCHITECTURE_BY_ROOT.get(hubKey) : undefined;
  const hostWebsite = typeof window === "undefined" ? null : getHubWebsite(window.location.hostname);
  const pathname = location.split(/[?#]/)[0];
  const rootPath = pathname === "/" && hostWebsite ? hostWebsite.rootPath : pathname;
  const rootWebsite = getHubWebsiteContentForRoot(rootPath);
  const websiteKey = rootWebsite?.key;
  const effectivePresentation = rootWebsite ? "image-header" : heroPresentation;
  const displayTitle = rootWebsite?.landingTitle ?? rootWebsite?.name ?? hubRecord?.title ?? title;
  const effectiveHeroColor = rootWebsite?.accentColor ?? accentColor ?? heroColor;

  // Build the full breadcrumb trail. Canonical hub roots use the shared registry
  // so visitor-facing labels do not drift between the header, directory, and page.
  const sectionParent =
    section === "community" ? { label: "Hubs", href: "/hubs" } :
    section === "conditions" ? { label: "Conditions", href: "/conditions" } :
    section === "resources"  ? { label: "Resources",  href: "/resources"  } :
    null;

  const allCrumbs: { label: string; href: string }[] = hubRecord
    ? [{ label: "Hubs", href: "/hubs" }]
    : [...(sectionParent ? [sectionParent] : []), ...(breadcrumb ?? [])];
  const directCrisisHref = websiteKey ? getHubWebsiteCrisisHref(websiteKey) : section === "community" && breadcrumb?.[0]?.href
    ? `${breadcrumb[0].href}/crisis-support#crisis-guide`
    : "/crisis-support";
  const effectiveSecondaryNavigation = rootWebsite ? false : hubSecondaryNavigation ?? (
    section === "community" && breadcrumb?.length === 1
  );
  const podcastHub = section === "community" && breadcrumb?.length === 1 ? breadcrumb[0]?.href.replace(/^\//, "") : null;

  return (
    <div className="min-h-screen flex flex-col">
      {rootWebsite && <SEO title={rootWebsite.seoTitle} description={rootWebsite.description} image={rootWebsite.image} imageAlt={rootWebsite.imageAlt} imageWidth={1440} imageHeight={960} url={rootWebsite.rootPath} preserveExistingJsonLd />}
      <Header hubWebsiteKey={websiteKey} />
      <main className="flex-1 pt-[88px]">
        {!skipHero && effectivePresentation === "image-header" && <HubWebsiteHero
          title={displayTitle} subtitle={rootWebsite?.description ?? subtitle} image={rootWebsite?.image ?? heroImage} imageAlt={rootWebsite?.imageAlt ?? heroImageAlt}
          eyebrow={heroEyebrow ?? `Ability Village · ${displayTitle}`} intro={rootWebsite?.tagline ?? heroIntro} actions={rootWebsite?.actions ?? heroActions}
          accentColor={effectiveHeroColor} crisisHref={directCrisisHref}
          visual={heroVisual} visualCaption={heroVisualCaption}
        />}
        {!skipHero && effectivePresentation === "image-header" && heroAside && <div className="border-b border-stone-200 bg-white py-6">
          <aside className="container max-w-6xl">{heroAside}</aside>
        </div>}
        {/* Shared hub header: content is always on a solid light surface, never on a photo overlay. */}
        {!skipHero && effectivePresentation !== "image-header" && <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-9 md:py-12">
          {heroImage && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] overflow-hidden lg:block">
              <img src={heroImage} alt="" loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-cover opacity-20 grayscale" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/80 to-slate-50/20" />
            </div>
          )}
          <div className="relative container">
            <div className={heroAside ? "grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center" : "max-w-6xl"}>
            <div className="min-w-0 border-l-4 pl-5 md:pl-7" style={{ borderLeftColor: accentColor ?? heroColor }}>
              {section === "community" && title !== "Community Crisis Support Guides" && (
                <Link href={directCrisisHref} className="mb-4 inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-bold text-red-900 transition-colors hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2">
                  <ShieldAlert className="h-4 w-4" /> Crisis support: go directly to urgent information
                </Link>
              )}
              {allCrumbs.length > 0 && (
                <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
                  <Link href="/" className="font-medium underline decoration-slate-300 underline-offset-4 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-700">Home</Link>
                  {allCrumbs.map(({ label, href }, i) => (
                    <span key={label} className="flex items-center gap-1.5">
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                      {i === allCrumbs.length - 1 && !breadcrumb?.length ? (
                        <span className="font-medium text-slate-800">{label}</span>
                      ) : (
                        <Link href={href} className="font-medium underline decoration-slate-300 underline-offset-4 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-700">{label}</Link>
                      )}
                    </span>
                  ))}
                  <span className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    <span className="font-medium text-slate-800">{displayTitle}</span>
                  </span>
                </nav>
              )}
              {breadcrumbAccessory}
              {badge && (
                <span className="mb-4 inline-block rounded-md bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-950">{badge}</span>
              )}
              <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-950 md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{displayTitle}</h1>
              {subtitle && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{subtitle}</p>}
            </div>
            {heroAside && <aside className="min-w-0">{heroAside}</aside>}
            </div>
          </div>
        </section>}
        {effectiveSecondaryNavigation && <HubSecondaryNavigation title="On this hub" />}
        {hubKey && <HubTaskPathways rootPath={hubKey} />}
        <div data-hub-content>{children}</div>
        {podcastHub && <PodcastHubShelf hub={podcastHub} />}
        {hubRecord && <HubSupplementalContent hub={hubRecord} />}
      </main>
      <Footer hubWebsiteKey={websiteKey} />
      <BackToTop accentColor={effectiveHeroColor} />
    </div>
  );
}
