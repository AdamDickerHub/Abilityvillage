/* Ability Village — Condition Detail Page
   Design: Grounded Warmth — Playfair Display + DM Sans, teal/orange palette
   Superior editorial layout: magazine-style, color-coded categories, tabbed content,
   related professionals panel, full SEO (OG + JSON-LD), breadcrumbs, A–Z nav
*/
import { useEffect, useState, useMemo, useRef } from "react";
import { Link, useParams, useLocation } from "wouter";
import {
  AlertCircle, BookOpen, Heart, Users, ExternalLink,
  ChevronRight, Brain, Stethoscope, Shield, Globe,
  CheckCircle2, ArrowLeft, Phone, Info, Activity,
  Pill, BookMarked, ArrowRight, Star, MapPin, Tag, Clipboard, ClipboardCheck
} from "lucide-react";
import { conditions, CATEGORY_LABELS, type Condition } from "@/data/conditions";
import { getConditionHub } from "@/data/conditionsExtended";
import { listings, REGION_LABELS } from "@/data/listings";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import RecentlyViewed from "@/components/RecentlyViewed";
import { trpc } from "@/lib/trpc";
import { trackRecentlyViewed } from "@/lib/recentlyViewed";
import SponsorPlacement from "@/components/SponsorPlacement";
import { DollarSign, GraduationCap, Wrench, HelpCircle, Sun, Baby, Newspaper, ChevronUp } from "lucide-react";

// Category color palette
const CATEGORY_COLORS: Record<Condition["category"], { bg: string; text: string; border: string; badge: string; icon: string }> = {
  "neurological":  { bg: "oklch(0.97 0.02 260)", text: "oklch(0.35 0.15 260)", border: "oklch(0.85 0.06 260)", badge: "oklch(0.55 0.18 260)", icon: "🧠" },
  "developmental": { bg: "oklch(0.97 0.02 192)", text: "oklch(0.35 0.12 192)", border: "oklch(0.85 0.06 192)", badge: "oklch(0.48 0.12 192)", icon: "🌱" },
  "physical":      { bg: "oklch(0.97 0.02 140)", text: "oklch(0.35 0.12 140)", border: "oklch(0.85 0.06 140)", badge: "oklch(0.50 0.14 140)", icon: "💪" },
  "sensory":       { bg: "oklch(0.97 0.02 55)",  text: "oklch(0.40 0.14 55)",  border: "oklch(0.85 0.06 55)",  badge: "oklch(0.60 0.16 55)",  icon: "👁" },
  "mental-health": { bg: "oklch(0.97 0.02 310)", text: "oklch(0.38 0.14 310)", border: "oklch(0.85 0.06 310)", badge: "oklch(0.52 0.16 310)", icon: "💙" },
  "genetic":       { bg: "oklch(0.97 0.02 25)",  text: "oklch(0.40 0.14 25)",  border: "oklch(0.85 0.06 25)",  badge: "oklch(0.55 0.18 25)",  icon: "🧬" },
  "learning":      { bg: "oklch(0.97 0.02 80)",  text: "oklch(0.38 0.14 80)",  border: "oklch(0.85 0.06 80)",  badge: "oklch(0.55 0.16 80)",  icon: "📚" },
};

// SEO head manager
type HubData = ReturnType<typeof getConditionHub>;
function ConditionSEO({ condition, hub }: { condition: Condition; hub: HubData }) {
  useEffect(() => {
    const title = `${condition.name} — Symptoms, Causes, Treatment | Ability Village`;
    const desc = condition.overview.slice(0, 160);
    const url = `https://abilityvillage.com/conditions/${condition.slug}`;

    document.title = title;
    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta("description", desc);
    setMeta("og:title", title, true);
    setMeta("og:description", desc, true);
    setMeta("og:url", url, true);
    setMeta("og:type", "article", true);
    setMeta("og:site_name", "Ability Village", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", desc);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    // JSON-LD structured data
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "MedicalCondition",
      "name": condition.name,
      "alternateName": condition.alsoKnownAs ?? [],
      "description": condition.overview,
      "code": condition.icdCode ? { "@type": "MedicalCode", "code": condition.icdCode, "codingSystem": "ICD-10" } : undefined,
      "signOrSymptom": condition.symptoms.map(s => ({ "@type": "MedicalSymptom", "name": s })),
      "possibleTreatment": condition.treatments.map(t => ({ "@type": "MedicalTherapy", "name": t })),
      "url": url,
      "publisher": { "@type": "Organization", "name": "Ability Village", "url": "https://abilityvillage.com" }
    };
    let scriptEl = document.querySelector('script[data-condition-ld]');
    if (!scriptEl) { scriptEl = document.createElement("script"); scriptEl.setAttribute("type", "application/ld+json"); scriptEl.setAttribute("data-condition-ld", "true"); document.head.appendChild(scriptEl); }
    scriptEl.textContent = JSON.stringify(jsonLd);


    // FAQPage JSON-LD — enables Google rich FAQ snippets in search results
    let faqScriptEl = document.querySelector('script[data-condition-faq-ld]');
    if (hub?.faq && hub.faq.length > 0) {
      const faqLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": hub.faq.map((item: { question: string; answer: string }) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": { "@type": "Answer", "text": item.answer },
        })),
      };
      if (!faqScriptEl) { faqScriptEl = document.createElement("script"); faqScriptEl.setAttribute("type", "application/ld+json"); faqScriptEl.setAttribute("data-condition-faq-ld", "true"); document.head.appendChild(faqScriptEl); }
      faqScriptEl.textContent = JSON.stringify(faqLd);
    } else if (faqScriptEl) {
      faqScriptEl.remove();
    }

    // BreadcrumbList JSON-LD — shows breadcrumb trail in Google search results
    let bcScriptEl = document.querySelector('script[data-condition-bc-ld]');
    const bcLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://abilityvillage.com" },
        { "@type": "ListItem", "position": 2, "name": "Conditions A–Z", "item": "https://abilityvillage.com/conditions" },
        { "@type": "ListItem", "position": 3, "name": CATEGORY_LABELS[condition.category], "item": `https://abilityvillage.com/conditions#${condition.category}` },
        { "@type": "ListItem", "position": 4, "name": condition.name, "item": url },
      ],
    };
    if (!bcScriptEl) { bcScriptEl = document.createElement("script"); bcScriptEl.setAttribute("type", "application/ld+json"); bcScriptEl.setAttribute("data-condition-bc-ld", "true"); document.head.appendChild(bcScriptEl); }
    bcScriptEl.textContent = JSON.stringify(bcLd);

    return () => { document.title = "Ability Village — Your Trusted Source for Disability & Special Needs Support"; };
  }, [condition]);
  return null;
}

type Tab = "overview" | "symptoms" | "diagnosis" | "treatment" | "financial" | "school" | "therapy" | "faq" | "daily-living" | "books" | "news";

export default function ConditionDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";
  const condition = conditions.find(c => c.slug === slug);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const hub = getConditionHub(slug);
  const [scrolled, setScrolled] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const tabBarRef = useRef<HTMLDivElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [copiedTab, setCopiedTab] = useState(false);
  const [, setLocation] = useLocation();

  const handleTabClick = (tabId: Tab) => {
    setActiveTab(tabId);
    // Update URL hash for shareability/bookmarking
    window.history.replaceState(null, "", `#${tabId}`);
    // Smooth scroll to content area, offset for sticky tab bar (~90px)
    setTimeout(() => {
      if (contentRef.current) {
        const top = contentRef.current.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 10);
  };

  // Restore tab from URL hash on mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as Tab;
    const validTabs: Tab[] = ["overview","symptoms","diagnosis","treatment","financial","school","therapy","faq","daily-living","books","news"];
    if (hash && validTabs.includes(hash)) setActiveTab(hash);
  }, [slug]);

  useEffect(() => {
    if (!condition) return;
    trackRecentlyViewed({
      id: `condition:${condition.slug}`,
      kind: "condition",
      title: condition.name,
      subtitle: CATEGORY_LABELS[condition.category],
      href: `/conditions/${condition.slug}`,
    });
  }, [condition]);

  // Show back-to-top when scrolled past 400px
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  // Reading progress: track scroll through the content area
  useEffect(() => {
    const onScroll = () => {
      if (!contentRef.current) return;
      const el = contentRef.current;
      const totalHeight = el.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) { setReadingProgress(100); return; }
      const scrolled = Math.max(0, window.scrollY - el.offsetTop);
      const pct = Math.min(100, Math.round((scrolled / totalHeight) * 100));
      setReadingProgress(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeTab]);
  // Copy current tab link to clipboard
  const copyTabLink = () => {
    const url = `https://abilityvillage.com/conditions/${slug}#${activeTab}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedTab(true);
      setTimeout(() => setCopiedTab(false), 2000);
    });
  };

  // Fetch claim-verified listing IDs so the badge appears on approved-claim listings
  const { data: claimVerifiedIds } = trpc.profile.getVerifiedListingIds.useQuery();
  const claimVerifiedSet = useMemo(() => new Set(claimVerifiedIds ?? []), [claimVerifiedIds]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Not found state
  if (!condition) {
    return (<div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20 px-4">
          <div className="text-center max-w-md">
            <Brain className="h-16 w-16 mx-auto mb-4" style={{ color: "oklch(0.48 0.12 192)" }} />
            <h1 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Condition Page Coming Soon
            </h1>
            <p className="text-gray-600 mb-6">We're building detailed pages for all 118+ conditions. Check back soon or search our directory for support.</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/conditions" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                <ArrowLeft className="h-4 w-4" /> All Conditions
              </Link>
              <Link href="/directory" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 font-semibold text-sm" style={{ borderColor: "oklch(0.48 0.12 192)", color: "oklch(0.48 0.12 192)" }}>
                Find Support →
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const conditionDirectoryHref = `/directory?condition=${encodeURIComponent(condition.name)}&type=Professional`;
  const conditionNearbyHref = `${conditionDirectoryHref}&nearby=1`;
  const colors = CATEGORY_COLORS[condition.category];
  const categoryLabel = CATEGORY_LABELS[condition.category];

  // Smart listing matching
  const conditionKeywords = [
    ...slug.split("-").filter(w => w.length > 3),
    ...condition.name.toLowerCase().split(" ").filter(w => w.length > 3),
    ...(condition.alsoKnownAs ?? []).map(a => a.toLowerCase()),
  ];
  const relatedListings = listings.filter(l => {
    const lText = (l.name + " " + l.description + " " + (l.conditions ?? []).join(" ") + " " + l.category).toLowerCase();
    return conditionKeywords.some(kw => lText.includes(kw));
  }).sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.verified ? 1 : 0) - (a.verified ? 1 : 0));
  const featuredListings = relatedListings.slice(0, 6);

  // Sibling conditions (same category)
  const siblingConditions = conditions
    .filter(c => c.category === condition.category && c.slug !== condition.slug)
    .slice(0, 6);

  // Related conditions by slug
  const relatedConditionObjects = condition.relatedConditions
    .map(slug => conditions.find(c => c.slug === slug))
    .filter(Boolean) as Condition[];

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview",   label: "Overview",   icon: <BookOpen className="h-4 w-4" /> },
    { id: "symptoms",   label: "Symptoms",   icon: <AlertCircle className="h-4 w-4" /> },
    { id: "diagnosis",  label: "Diagnosis",  icon: <Stethoscope className="h-4 w-4" /> },
    { id: "treatment",  label: "Treatment",  icon: <Heart className="h-4 w-4" /> },
  ];
  if (hub?.financialBenefits?.length) tabs.push({ id: "financial", label: "Financial Help", icon: <DollarSign className="h-4 w-4" /> });
  if (hub?.schoolRights?.length) tabs.push({ id: "school", label: "School Rights", icon: <GraduationCap className="h-4 w-4" /> });
  if (hub?.therapyGuide?.length) tabs.push({ id: "therapy", label: "Therapy Guide", icon: <Wrench className="h-4 w-4" /> });
  if (hub?.faq?.length) tabs.push({ id: "faq", label: "FAQ", icon: <HelpCircle className="h-4 w-4" /> });
  if (hub?.dailyLiving?.length) tabs.push({ id: "daily-living", label: "Daily Living", icon: <Sun className="h-4 w-4" /> });
  if (hub?.affiliateBooks?.length) tabs.push({ id: "books", label: "📚 Books", icon: <BookOpen className="h-4 w-4" /> });
  tabs.push({ id: "news", label: "Latest News", icon: <Newspaper className="h-4 w-4" /> });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <ConditionSEO condition={condition} hub={hub} />
      <Header />

      {/* Hero Banner */}
      <div className="relative overflow-hidden pt-[88px]" style={{ background: `linear-gradient(135deg, ${colors.badge} 0%, oklch(0.22 0.06 240) 100%)` }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <Breadcrumb
            variant="light"
            className="mb-6"
            items={[
              { name: "Conditions A–Z", href: "/conditions" },
              { name: categoryLabel, href: `/conditions#${condition.category}` },
              { name: condition.name },
            ]}
          />
          <RecentlyViewed variant="light" excludeHref={`/conditions/${condition.slug}`} className="mb-6" />

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              {/* Category badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 text-white/90 border border-white/20 backdrop-blur-sm bg-white/10">
                <span>{colors.icon}</span>
                {categoryLabel}
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                {condition.name}
              </h1>

              {condition.alsoKnownAs && condition.alsoKnownAs.length > 0 && (
                <p className="text-white/70 text-sm mb-4">
                  Also known as: <span className="text-white/90">{condition.alsoKnownAs.join(" · ")}</span>
                </p>
              )}

              <p className="text-white/85 text-base md:text-lg leading-relaxed max-w-2xl">
                {condition.overview.slice(0, 200)}…
              </p>
            </div>

            {/* Quick stats card */}
            <div className="flex-shrink-0 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 min-w-[200px]">
              <div className="space-y-4">
                <div>
                  <div className="text-white/60 text-xs uppercase tracking-wider mb-1">Prevalence</div>
                  <div className="text-white font-semibold text-sm leading-snug">{condition.prevalence}</div>
                </div>
                {condition.icdCode && (
                  <div>
                    <div className="text-white/60 text-xs uppercase tracking-wider mb-1">ICD-10 Code</div>
                    <div className="text-white font-mono font-bold text-sm">{condition.icdCode}</div>
                  </div>
                )}
                <div>
                  <div className="text-white/60 text-xs uppercase tracking-wider mb-1">Category</div>
                  <div className="text-white font-semibold text-sm">{categoryLabel}</div>
                </div>
                <div>
                  <div className="text-white/60 text-xs uppercase tracking-wider mb-1">Support Available</div>
                  <div className="text-white font-semibold text-sm">{relatedListings.length > 0 ? `${relatedListings.length} organizations` : "See directory"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Tab Bar */}
      <div className={`sticky top-0 z-30 transition-all duration-200 ${scrolled ? "shadow-md" : ""}`} style={{ backgroundColor: "white", borderBottom: "1px solid oklch(0.92 0.004 286)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs row — scrollable, no icons to save space */}
          <div ref={tabBarRef} className="flex items-center overflow-x-auto scrollbar-hide" role="tablist" onKeyDown={(e) => { const allTabs = tabs.map(t => t.id); const idx = allTabs.indexOf(activeTab); if (e.key === "ArrowRight") { e.preventDefault(); handleTabClick(allTabs[(idx + 1) % allTabs.length]); } else if (e.key === "ArrowLeft") { e.preventDefault(); handleTabClick(allTabs[(idx - 1 + allTabs.length) % allTabs.length]); } }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
                tabIndex={activeTab === tab.id ? 0 : -1}
                className={`px-3 py-3 text-sm font-semibold whitespace-nowrap transition-all border-b-2 flex-shrink-0 ${
                  activeTab === tab.id
                    ? "border-current"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200"
                }`}
                style={activeTab === tab.id ? { color: colors.badge, borderColor: colors.badge } : {}}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {/* Action buttons row — compact, always visible */}
          <div className="flex items-center gap-2 py-1.5 border-t border-gray-100">
            <Link href={conditionDirectoryHref} className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90 whitespace-nowrap" style={{ backgroundColor: colors.badge }}>
              <Users className="h-3 w-3" />
              Find Support
            </Link>
            <ShareButton condition={condition} />
            <Link href={`/conditions/${condition.slug}/resource-pack`} className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors whitespace-nowrap">
              📄 Resource Pack
            </Link>
            {/* Copy tab link button */}
            <button
              onClick={copyTabLink}
              title={copiedTab ? "Copied!" : "Copy link to this tab"}
              className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors whitespace-nowrap"
            >
              {copiedTab
                ? <ClipboardCheck className="h-3.5 w-3.5 text-green-500" />
                : <Clipboard className="h-3.5 w-3.5" />}
              {copiedTab ? "Copied!" : "Copy tab link"}
            </button>
          </div>
        </div>
        {/* Reading progress bar */}
        <div className="h-0.5 w-full bg-gray-100">
          <div
            className="h-full transition-all duration-100"
            style={{ width: `${readingProgress}%`, backgroundColor: colors.badge }}
          />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1" ref={contentRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Left: Main Content */}
            <div className="lg:col-span-3 space-y-8">

              {/* Overview Tab */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm" style={{ backgroundColor: colors.badge }}>
                        <BookOpen className="h-4 w-4" />
                      </span>
                      About {condition.name}
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-base">{condition.overview}</p>
                  </div>

                  {/* Key Facts Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { label: "Symptoms", count: condition.symptoms.length, icon: <AlertCircle className="h-5 w-5" />, tab: "symptoms" as Tab },
                      { label: "Diagnostic Methods", count: condition.diagnosis.length, icon: <Stethoscope className="h-5 w-5" />, tab: "diagnosis" as Tab },
                      { label: "Treatment Options", count: condition.treatments.length, icon: <Heart className="h-5 w-5" />, tab: "treatment" as Tab },
                    ].map(item => (
                      <button
                        key={item.label}
                        onClick={() => setActiveTab(item.tab)}
                        className="bg-white rounded-2xl border border-gray-100 p-5 text-left hover:shadow-md transition-all group"
                        style={{ borderTopColor: colors.badge, borderTopWidth: "3px" }}
                      >
                        <div className="flex items-center gap-2 mb-2" style={{ color: colors.badge }}>
                          {item.icon}
                          <span className="text-2xl font-bold">{item.count}</span>
                        </div>
                        <div className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">{item.label}</div>
                        <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></div>
                      </button>
                    ))}
                  </div>

                  {/* Also Known As */}
                  {condition.alsoKnownAs && condition.alsoKnownAs.length > 0 && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                      <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Tag className="h-4 w-4" style={{ color: colors.badge }} />
                        Also Known As
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {condition.alsoKnownAs.map(alias => (
                          <span key={alias} className="px-3 py-1.5 rounded-full text-sm font-medium border" style={{ backgroundColor: colors.bg, color: colors.text, borderColor: colors.border }}>
                            {alias}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Top Symptoms Preview */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" style={{ color: colors.badge }} />
                        Common Signs & Symptoms
                      </h3>
                      <button onClick={() => setActiveTab("symptoms")} className="text-xs font-semibold hover:underline" style={{ color: colors.badge }}>
                        View all →
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {condition.symptoms.slice(0, 6).map(s => (
                        <div key={s} className="flex items-start gap-2 text-sm text-gray-700 p-2 rounded-lg" style={{ backgroundColor: colors.bg }}>
                          <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: colors.badge }} />
                          {s}
                        </div>
                      ))}
                    </div>
                    {condition.symptoms.length > 6 && (
                      <button onClick={() => setActiveTab("symptoms")} className="mt-3 text-sm font-semibold hover:underline" style={{ color: colors.badge }}>
                        + {condition.symptoms.length - 6} more symptoms →
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Symptoms Tab */}
              {activeTab === "symptoms" && (
                <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: colors.badge }}>
                      <AlertCircle className="h-4 w-4" />
                    </span>
                    Signs & Symptoms
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {condition.symptoms.map((s, i) => (
                      <div key={s} className="flex items-start gap-3 p-3 rounded-xl border" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                        <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5" style={{ backgroundColor: colors.badge }}>
                          {i + 1}
                        </span>
                        <span className="text-sm text-gray-700 leading-relaxed">{s}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 rounded-xl border-l-4 text-sm text-gray-600" style={{ backgroundColor: "oklch(0.98 0.01 55)", borderLeftColor: "oklch(0.65 0.16 55)" }}>
                    <strong>Important:</strong> Symptoms vary widely between individuals. A formal diagnosis from a qualified healthcare professional is always required.
                  </div>
                </div>
              )}

              {/* Diagnosis Tab */}
              {activeTab === "diagnosis" && (
                <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: colors.badge }}>
                      <Stethoscope className="h-4 w-4" />
                    </span>
                    Diagnosis & Assessment
                  </h2>
                  <div className="space-y-3">
                    {condition.diagnosis.map((d, i) => (
                      <div key={d} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ backgroundColor: colors.bg, color: colors.badge }}>
                          {i + 1}
                        </div>
                        <div>
                          <p className="text-sm text-gray-700 leading-relaxed font-medium">{d}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100 text-sm text-blue-800">
                    <strong>Finding a Specialist:</strong> Use our <Link href={conditionDirectoryHref} className="underline font-semibold">professional directory</Link> to find qualified diagnosticians in your region.
                  </div>
                </div>
              )}

              {/* Treatment Tab */}
              {activeTab === "treatment" && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: colors.badge }}>
                        <Heart className="h-4 w-4" />
                      </span>
                      Treatment & Support Options
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {condition.treatments.map(t => (
                        <div key={t} className="flex items-start gap-3 p-3 rounded-xl border" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                          <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: colors.badge }} />
                          <span className="text-sm text-gray-700">{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Regional Resources */}
                  {condition.resources.length > 0 && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                      <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Globe className="h-4 w-4" style={{ color: colors.badge }} />
                        Regional Support Organizations
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {condition.resources.map(r => (
                          <a
                            key={r.name}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-xl border hover:shadow-sm transition-all group"
                            style={{ borderColor: colors.border }}
                          >
                            <div>
                              <div className="text-sm font-semibold text-gray-900 group-hover:text-teal-700 transition-colors">{r.name}</div>
                              <div className="text-xs text-gray-400 mt-0.5">
                                {r.region === "USA" ? "🇺🇸" : r.region === "Canada" ? "🇨🇦" : r.region === "UK" ? "🇬🇧" : r.region === "Africa" ? "🌍" : r.region === "South America" ? "🌎" : r.region === "Middle East" ? <img src="/manus-storage/middle-east-crescent-star-marker_65502aed.webp" alt="" aria-hidden="true" className="mr-1 inline-block h-3.5 w-3.5 rounded-full object-cover align-text-bottom" /> : r.region === "Asia-Pacific" ? "🌏" : "🇪🇺"} {r.region}
                              </div>
                            </div>
                            <ExternalLink className="h-3.5 w-3.5 text-gray-300 group-hover:text-teal-500 flex-shrink-0" />
                          </a>
                        ))}
                      </div>
                      {condition.slug === "autism-spectrum-disorder" && (
                        <div className="mt-5 border-t border-slate-200 pt-5">
                          <p className="text-sm leading-relaxed text-slate-600">Ability Village presents multiple community, family, civil-rights, and practical-support perspectives. A resource link may be useful without representing an overall endorsement.</p>
                          <Link href="/resource-standards" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline underline-offset-4">How Ability Village selects resources <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Financial Benefits Tab */}
              {activeTab === "financial" && hub?.financialBenefits && (
                <div className="space-y-4">
                  <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: colors.badge }}><DollarSign className="h-4 w-4" /></span>
                      Financial Benefits & Support
                    </h2>
                    <p className="text-gray-600 mb-6 text-sm">Financial assistance programs available for people with {condition.name} and their families.</p>
                    <div className="space-y-4">
                      {hub.financialBenefits.map(b => (
                        <div key={b.title} className="rounded-xl border p-4" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                          <div className="flex items-start justify-between gap-3 mb-1">
                            <h4 className="font-bold text-gray-900">{b.title}</h4>
                            <span className="text-xs font-semibold px-2 py-1 rounded-full shrink-0" style={{ backgroundColor: colors.badge, color: "#fff" }}>{b.region}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{b.description}</p>
                          {b.link && <a href={b.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold hover:underline" style={{ color: colors.badge }}>Learn more <ExternalLink className="h-3 w-3" /></a>}
                        </div>
                      ))}
                    </div>
                  </div>
                  {hub.earlyIntervention && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                      <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Baby className="h-4 w-4" style={{ color: colors.badge }} />Early Intervention Tips</h3>
                      <ul className="space-y-2">{hub.earlyIntervention.map(t => <li key={t} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: colors.badge }} />{t}</li>)}</ul>
                    </div>
                  )}
                  {/* Funding Hub Quick Links */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <DollarSign className="h-4 w-4" style={{ color: colors.badge }} />
                      Explore More Funding Resources
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">Find detailed funding guides for your region in our Funding & Grants Resource Hub.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: "Federal Benefits (SSI, SSDI, Medicaid)", href: "/funding/federal", flag: "🇺🇸" },
                        { label: "State-by-State Funding Guide", href: "/funding/states", flag: "🇺🇸" },
                        { label: "ABLE Accounts & Special Needs Trusts", href: "/funding/able-trusts", flag: "🇺🇸" },
                        { label: "Medicaid Waivers", href: "/funding/waivers", flag: "🇺🇸" },
                        { label: "Canadian Provinces Funding", href: "/funding/canada", flag: "🇨🇦" },
                        { label: "UK & Europe Benefits", href: "/funding/uk-europe", flag: "🇬🇧" },
                        { label: "International Funding", href: "/funding/international", flag: "🌍" },
                        { label: "Grants Database", href: "/funding/grants", flag: "💰" },
                      ].map(({ label, href, flag }) => (
                        <a
                          key={href}
                          href={href}
                          className="flex items-center gap-2 p-3 rounded-xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50 transition-all text-sm font-medium text-gray-700 hover:text-teal-700"
                        >
                          <span className="text-base">{flag}</span>
                          {label}
                          <ExternalLink className="h-3 w-3 ml-auto text-gray-300" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {/* School Rights Tab */}
              {activeTab === "school" && hub?.schoolRights && (
                <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: colors.badge }}><GraduationCap className="h-4 w-4" /></span>
                    School & Education Rights
                  </h2>
                  <p className="text-gray-600 mb-6 text-sm">Legal rights and educational entitlements for students with {condition.name}.</p>
                  <div className="space-y-4">
                    {hub.schoolRights.map(r => (
                      <div key={r.title} className="rounded-xl border p-4" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                        <h4 className="font-bold text-gray-900 mb-1">{r.title}</h4>
                        <p className="text-sm text-gray-600">{r.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Therapy Guide Tab */}
              {activeTab === "therapy" && hub?.therapyGuide && (
                <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: colors.badge }}><Wrench className="h-4 w-4" /></span>
                    Therapy & Treatment Guide
                  </h2>
                  <p className="text-gray-600 mb-6 text-sm">Evidence-based therapies and interventions for {condition.name}.</p>
                  <div className="space-y-4">
                    {hub.therapyGuide.map(t => (
                      <div key={t.name} className="rounded-xl border p-4" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <h4 className="font-bold text-gray-900">{t.name}</h4>
                          <span className="text-xs font-semibold px-2 py-1 rounded-full shrink-0" style={{ backgroundColor: colors.badge, color: "#fff" }}>{t.credential}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{t.description}</p>
                        <p className="text-xs text-gray-500"><strong>Who needs it:</strong> {t.whoNeeds}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* FAQ Tab */}
              {activeTab === "faq" && hub?.faq && (
                <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: colors.badge }}><HelpCircle className="h-4 w-4" /></span>
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-5">
                    {hub.faq.map(f => (
                      <div key={f.question} className="rounded-xl border p-5" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                        <h4 className="font-bold text-gray-900 mb-2">{f.question}</h4>
                        <p className="text-sm text-gray-700 leading-relaxed">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Daily Living Tab */}
              {activeTab === "daily-living" && hub?.dailyLiving && (
                <div className="space-y-4">
                  <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: colors.badge }}><Sun className="h-4 w-4" /></span>
                      Daily Living Tips
                    </h2>
                    <ul className="space-y-3">{hub.dailyLiving.map(t => <li key={t} className="flex items-start gap-3 p-3 rounded-xl border text-sm text-gray-700" style={{ backgroundColor: colors.bg, borderColor: colors.border }}><CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: colors.badge }} />{t}</li>)}</ul>
                  </div>
                  {hub.adultLife && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                      <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Users className="h-4 w-4" style={{ color: colors.badge }} />Adult Life Planning</h3>
                      <ul className="space-y-2">{hub.adultLife.map(t => <li key={t} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: colors.badge }} />{t}</li>)}</ul>
                    </div>
                  )}
                </div>
              )}
              {/* Books Tab */}
              {activeTab === "books" && hub?.affiliateBooks && (
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <AffiliateBooks
                    books={hub.affiliateBooks}
                    title={`Recommended Books: ${condition.name}`}
                    subtitle="Curated by our team — books parents, professionals, and self-advocates find most helpful."
                    searchQuery={`${condition.name} books for parents`}
                  />
                </div>
              )}

              {/* News Tab */}
              {activeTab === "news" && (
                <ConditionNewsPanel conditionName={condition.name} conditionSlug={slug} colors={colors} />
              )}
              {/* Related Professionals Panel (always visible below tabs) */}
              {featuredListings.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                      <Users className="h-5 w-5" style={{ color: colors.badge }} />
                      Organizations & Professionals
                    </h2>
                    {relatedListings.length > 6 && (
                      <Link href={conditionDirectoryHref} className="text-xs font-semibold hover:underline" style={{ color: colors.badge }}>
                        View all {relatedListings.length} →
                      </Link>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                    {featuredListings.map(l => (
                      <div key={l.id} className="flex flex-col p-4 rounded-xl border border-gray-100 hover:shadow-sm transition-shadow bg-gray-50 h-full">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-sm font-bold text-gray-900 leading-tight">{l.name}</span>
                              {(l.verified || claimVerifiedSet.has(l.id)) && (
                                <span className="inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-full bg-teal-50 text-teal-700">
                                  <Shield className="h-3 w-3" /> Verified
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {REGION_LABELS[l.region]?.flag ?? "🌍"} {l.city}{l.state ? `, ${l.state}` : ""} · {l.type}
                            </div>
                          </div>
                          {l.rating > 0 && (
                            <div className="text-xs font-bold text-amber-500 flex-shrink-0 flex items-center gap-0.5">
                              <Star className="h-3 w-3 fill-current" /> {l.rating.toFixed(1)}
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mt-2">{l.description}</p>
                        {l.services && l.services.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {l.services.slice(0, 3).map((s: string) => (
                              <span key={s} className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: colors.bg, color: colors.text }}>{s}</span>
                            ))}
                          </div>
                        )}
                        <div className="flex gap-2 mt-auto pt-3">
                          {l.website && (
                            <a href={l.website} target="_blank" rel="noopener noreferrer"
                              className="flex-1 text-center text-xs font-semibold py-1.5 rounded-lg border transition-all hover:opacity-80"
                              style={{ borderColor: colors.badge, color: colors.badge }}>
                              Visit Website
                            </a>
                          )}
                          {l.phone && (
                            <a href={`tel:${l.phone.replace(/[^0-9+]/g, "")}`}
                              className="flex-1 text-center text-xs font-semibold py-1.5 rounded-lg text-white transition-all hover:opacity-80"
                              style={{ backgroundColor: colors.badge }}>
                              Call Now
                            </a>
                          )}
                        </div>
                        {!l.verified && !claimVerifiedSet.has(l.id) && (
                          <Link
                            href={`/claim-listing/${l.id}`}
                            className="mt-2 flex items-center justify-center gap-1 w-full text-xs font-medium py-1.5 rounded-lg border border-dashed transition-all hover:bg-amber-50"
                            style={{ borderColor: "oklch(0.72 0.15 55)", color: "oklch(0.55 0.14 55)" }}
                          >
                            <Shield className="h-3 w-3" />
                            Claim &amp; Verify This Listing
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                  <Link
                    href={conditionDirectoryHref}
                    className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 text-sm font-semibold transition-all hover:opacity-80"
                    style={{ borderColor: colors.badge, color: colors.badge }}
                  >
                    <Users className="h-4 w-4" />
                    Search Full Directory for {condition.name} Specialists
                  </Link>
                </div>
              )}

              {/* Related Conditions */}
              {relatedConditionObjects.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Related Conditions
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedConditionObjects.map(rc => {
                      const rcColors = CATEGORY_COLORS[rc.category];
                      return (
                        <Link
                          key={rc.slug}
                          href={`/conditions/${rc.slug}`}
                          className="flex items-center gap-3 p-3 rounded-xl border hover:shadow-sm transition-all group"
                          style={{ borderColor: rcColors.border, backgroundColor: rcColors.bg }}
                        >
                          <span className="text-lg">{rcColors.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-gray-900 group-hover:text-gray-700 truncate">{rc.name}</div>
                            <div className="text-xs text-gray-500">{CATEGORY_LABELS[rc.category]}</div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Sponsor spot — shown only on high-traffic conditions (autism, adhd, cerebral-palsy) */}
            {(condition.slug === "autism" || condition.slug === "adhd" || condition.slug === "cerebral-palsy") && (
              <SponsorPlacement
                context={condition.name}
                targetAudience={`families and professionals supporting people with ${condition.name}`}
                variant="sidebar"
                className="mt-0"
              />
            )}
            {/* Right Sidebar */}
            <div className="space-y-6">

              {/* Quick Facts */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm sticky top-20">
                <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="p-3 rounded-xl" style={{ backgroundColor: colors.bg }}>
                    <div className="text-xs text-gray-500 mb-1">Prevalence</div>
                    <div className="font-semibold text-gray-900 text-sm leading-snug">{condition.prevalence}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50">
                    <div className="text-xs text-gray-500 mb-1">Category</div>
                    <div className="font-semibold text-sm flex items-center gap-1.5" style={{ color: colors.badge }}>
                      <span>{colors.icon}</span> {categoryLabel}
                    </div>
                  </div>
                  {condition.icdCode && (
                    <div className="p-3 rounded-xl bg-gray-50">
                      <div className="text-xs text-gray-500 mb-1">ICD-10 Code</div>
                      <div className="font-mono font-bold text-gray-900 text-sm">{condition.icdCode}</div>
                    </div>
                  )}
                  <div className="p-3 rounded-xl bg-gray-50">
                    <div className="text-xs text-gray-500 mb-1">Support Organizations</div>
                    <div className="font-semibold text-gray-900 text-sm">{relatedListings.length > 0 ? `${relatedListings.length} found` : "Search directory"}</div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="mt-5 space-y-2">
                  <Link href={conditionDirectoryHref} className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90" style={{ backgroundColor: colors.badge }}>
                    <Users className="h-4 w-4" /> Find Support Near You
                  </Link>
                  <Link href={conditionNearbyHref} className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border text-sm font-semibold transition-all hover:bg-gray-50" style={{ borderColor: colors.border, color: colors.text }}>
                    <MapPin className="h-4 w-4" /> Choose Providers Near You
                  </Link>
                  <p className="px-1 text-center text-xs text-gray-500">Uses your selected region first. Device location is always optional.</p>
                  <Link href="/list-your-practice" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border text-sm font-semibold transition-all hover:bg-gray-50" style={{ borderColor: colors.border, color: colors.text }}>
                    <Pill className="h-4 w-4" /> List Your Practice
                  </Link>
                </div>
              </div>

              {/* Crisis Support */}
              <div className="rounded-2xl p-5 border" style={{ backgroundColor: "oklch(0.98 0.02 10)", borderColor: "oklch(0.90 0.05 10)" }}>
                <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Phone className="h-4 w-4 text-red-500" />
                  Crisis Support
                </h3>
                <p className="text-sm text-gray-600 mb-3">If you or someone you know is in crisis, please reach out immediately.</p>
                <a href="tel:988" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-white font-bold text-sm mb-2" style={{ backgroundColor: "oklch(0.55 0.20 25)" }}>
                  📞 Call 988 (USA/Canada)
                </a>
                <a href="tel:116123" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-white font-bold text-sm mb-2" style={{ backgroundColor: "oklch(0.45 0.15 25)" }}>
                  📞 116 123 (UK Samaritans)
                </a>
                <Link href="/crisis" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">
                  All International Crisis Lines →
                </Link>
              </div>

              {/* More in this Category */}
              {siblingConditions.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-5">
                  <h3 className="font-bold text-gray-900 mb-4 text-sm flex items-center gap-2">
                    <span>{colors.icon}</span>
                    More {categoryLabel} Conditions
                  </h3>
                  <div className="space-y-2">
                    {siblingConditions.map(c => (
                      <Link
                        key={c.slug}
                        href={`/conditions/${c.slug}`}
                        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-gray-50 transition-colors group"
                      >
                        <span className="text-sm text-gray-700 group-hover:text-gray-900 font-medium">{c.name}</span>
                        <ChevronRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-gray-500 flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                  <Link href="/conditions" className="mt-3 flex items-center gap-1 text-xs font-semibold hover:underline" style={{ color: colors.badge }}>
                    Browse all conditions →
                  </Link>
                </div>
              )}

              {/* Key Resources */}
              {condition.resources.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-5">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <BookMarked className="h-4 w-4" style={{ color: colors.badge }} />
                    Key Resources
                  </h3>
                  <div className="space-y-3">
                    {condition.resources.map(r => (
                      <a
                        key={r.name}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-sm font-semibold text-gray-900 group-hover:text-teal-700 transition-colors">{r.name}</div>
                          <div className="text-xs text-gray-400">
                            {r.region === "USA" ? "🇺🇸" : r.region === "Canada" ? "🇨🇦" : r.region === "UK" ? "🇬🇧" : r.region === "Africa" ? "🌍" : r.region === "South America" ? "🌎" : r.region === "Middle East" ? <img src="/manus-storage/middle-east-crescent-star-marker_65502aed.webp" alt="" aria-hidden="true" className="mr-1 inline-block h-3.5 w-3.5 rounded-full object-cover align-text-bottom" /> : r.region === "Asia-Pacific" ? "🌏" : "🇪🇺"} {r.region}
                          </div>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 text-gray-300 group-hover:text-teal-500 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom CTA Banner */}
      {/* Full-width Related Conditions Section */}
      {relatedConditionObjects.length > 0 && (
        <section className="py-12 border-t border-gray-100" style={{ backgroundColor: "oklch(0.98 0.01 192)" }}>
          <div className="container">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: colors.badge }} />
              <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Related Conditions
              </h2>
              <Link
                href="/conditions"
                className="ml-auto text-xs font-semibold"
                style={{ color: "oklch(0.48 0.12 192)" }}
              >
                Browse all 120+ conditions →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedConditionObjects.slice(0, 4).map(rc => {
                const rcColors = CATEGORY_COLORS[rc.category];
                return (
                  <Link
                    key={rc.slug}
                    href={`/conditions/${rc.slug}`}
                    className="group rounded-2xl border p-5 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                    style={{ borderColor: rcColors.border, backgroundColor: rcColors.bg }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl">{rcColors.icon}</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: rcColors.badge }}>
                        {CATEGORY_LABELS[rc.category]}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm mb-1.5 group-hover:text-gray-700" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {rc.name}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3">
                      {rc.overview.slice(0, 100)}…
                    </p>
                    <span className="text-xs font-semibold flex items-center gap-1" style={{ color: rcColors.badge }}>
                      Learn more <ChevronRight className="h-3 w-3" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
      <div className="py-12 px-4" style={{ background: `linear-gradient(135deg, oklch(0.22 0.06 240) 0%, ${colors.badge} 100%)` }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Find {condition.name} Support Near You
          </h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Connect with verified professionals, organizations, and caregivers across the USA, Canada, UK, and Europe.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href={conditionNearbyHref} className="px-6 py-3 rounded-xl bg-white font-bold text-sm transition-all hover:shadow-lg" style={{ color: colors.badge }}>
              Find Providers Near You
            </Link>
            <Link href="/conditions" className="px-6 py-3 rounded-xl border-2 border-white/40 text-white font-bold text-sm hover:bg-white/10 transition-all">
              ← Back to All Conditions
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

// ── Condition News Panel ──────────────────────────────────────────────────────
function ConditionNewsPanel({ conditionName, conditionSlug, colors }: { conditionName: string; conditionSlug: string; colors: { badge: string; bg: string; border: string } }) {
  const { data, isLoading, error } = trpc.conditionNews.getConditionNews.useQuery(
    { conditionName, conditionSlug, limit: 6 },
    { staleTime: 1000 * 60 * 30 }
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <Newspaper className="h-5 w-5" style={{ color: colors.badge }} />
        <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          Latest News & Research: {conditionName}
        </h2>
      </div>
      {isLoading && (
        <div className="space-y-3">
          {[1,2,3,4].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-50 rounded w-full mb-1" />
              <div className="h-3 bg-gray-50 rounded w-2/3" />
            </div>
          ))}
        </div>
      )}
      {error && (
        <div className="text-center py-8 text-gray-400">
          <Newspaper className="h-10 w-10 mx-auto mb-2 opacity-30" />
          <p className="text-sm">Unable to load news at this time. Please try again later.</p>
        </div>
      )}
      {data && data.articles.length === 0 && !isLoading && (
        <div className="text-center py-8 text-gray-400">
          <Newspaper className="h-10 w-10 mx-auto mb-2 opacity-30" />
          <p className="text-sm">No recent news found for {conditionName}.</p>
        </div>
      )}
      {data && data.articles.length > 0 && (
        <div className="space-y-4">
          {data.articles.map((article, idx) => (
            <a key={idx} href={article.url} target="_blank" rel="noopener noreferrer"
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: colors.bg, color: colors.badge }}>
                <Newspaper className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-teal-700 transition-colors line-clamp-2 mb-1">{article.title}</h3>
                {article.description && (
                  <p className="text-xs text-gray-500 line-clamp-2 mb-1">{article.description}</p>
                )}
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span className={`px-1.5 py-0.5 rounded text-xs ${article.trusted ? "bg-green-50 text-green-600" : "bg-gray-50 text-gray-500"}`}>
                    {article.trusted ? "✓ " : ""}{article.source}
                  </span>
                  <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
      <p className="text-xs text-gray-400 mt-4 text-center">
        News sourced from trusted disability research and advocacy organizations. Updated regularly.
      </p>
    </div>
  );
}

import AffiliateBooks from "@/components/AffiliateBooks";
import { AdSenseSidebar } from "@/components/AdSenseUnit";
import { Share2, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import SEO from "@/components/SEO";

// Share button with WhatsApp, Facebook, and copy-link options
function ShareButton({ condition }: { condition: Condition }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const url = `https://abilityvillage.com/conditions/${condition.slug}`;
  const text = `${condition.name} resources, financial benefits, and school rights — Ability Village`;

  const copyLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success("Link copied!");
    });
  };

  return (<div className="relative my-1">
      <button
        onClick={() => setOpen(o => !o)}
        className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        aria-label="Share this page"
      >
        <Share2 className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Share</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden w-52">
          <div className="px-3 py-2.5 border-b border-gray-50">
            <p className="text-xs font-semibold text-gray-600">Share this page</p>
          </div>
          <div className="py-1">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`}
              target="_blank" rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-sm text-gray-700"
            >
              <span className="text-lg">💬</span> WhatsApp
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
              target="_blank" rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-sm text-gray-700"
            >
              <span className="text-lg">📘</span> Facebook
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}
              target="_blank" rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-sm text-gray-700"
            >
              <span className="text-lg">𝕏</span> Twitter / X
            </a>
            <button
              onClick={() => { copyLink(); setOpen(false); }}
              className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-sm text-gray-700"
            >
              {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4 text-gray-400" />}
              {copied ? "Copied!" : "Copy Link"}
            </button>
          </div>
        </div>
      )}
      {open && <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />}
    </div>
  );
}
