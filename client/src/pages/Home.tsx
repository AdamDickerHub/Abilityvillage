/* Ability Village Home Page
 * Design: Grounded Warmth — Playfair Display headlines, DM Sans body, teal + orange palette
 * Layout: Asymmetric hero, horizontal service strips, full-bleed image sections
 */
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Search, Brain, Smile, Heart, HandHeart, Baby, UserCheck,
  Star, Medal, Cpu, Users, Globe, ArrowRight, Shield,
  CheckCircle, Building2, Accessibility, BookOpen, LifeBuoy,
  ChevronRight, Phone, Share2, Check, Link2, GripVertical, ChevronUp, ChevronDown, Headphones, ExternalLink, X, Sprout
} from "lucide-react";
import {
  Home as HomeIcon, DollarSign, GraduationCap, ClipboardList,
  Scale, Wrench, HeartHandshake, BookOpenCheck, Stethoscope,
  Gavel, BriefcaseBusiness, MapPin
} from "lucide-react";
import React, { useEffect, useState, lazy, Suspense, useMemo } from "react";
import ChunkErrorBoundary from "@/components/ChunkErrorBoundary";
import { listings } from "@/data/listings";
import AISearchAssistant from "@/components/AISearchAssistant";
const WorldMap = lazy(() => import("@/components/WorldMap"));
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import NewsletterSignup from "@/components/NewsletterSignup";
import SEO from "@/components/SEO";
import { AdSenseBetweenSections } from "@/components/AdSenseUnit";
import { conditions as allConditions, CATEGORY_LABELS } from "@/data/conditions";
import { getConditionHub } from "@/data/conditionsExtended";
import StartWithSituation from "@/components/StartWithSituation";
import { COMMUNITY_HUBS } from "@/data/communityHubs";
import { getHomeHeroImageChoice } from "@/data/homeHeroImages";

// Ordered by aggregate opening activity recorded in the private hub-description
// metrics through 2026-09-11. The General route remains first for visitors who
// do not yet know which hub fits their situation.
const HERO_START_HERE_HUBS = [
  { href: "/parents", label: "Start Here: Parents Resource Hub", detail: "Guides and support for families" },
  { href: "/womens-health", label: "Start Here: Women’s Health Resource Hub", detail: "Health support and practical planning" },
  { href: "/dentistry", label: "Start Here: Dentistry Resource Hub", detail: "Inclusive dental planning and discovery" },
  { href: "/education", label: "Start Here: Education Resource Hub", detail: "School, IEP, and 504 pathways" },
  { href: "/self-advocates", label: "Start Here: Self-Advocates Resource Hub", detail: "Rights, goals, and independent living" },
] as const;

// ─── DISABILITY AWARENESS DAYS ────────────────────────────────────────────────
const AWARENESS_MONTHS = [
  { month: 1,  name: "January",   days: [
    { date: "Jan 4",    name: "World Braille Day",              color: "oklch(0.55 0.18 260)", emoji: "👁", href: "/conditions/visual-impairment" },
    { date: "Jan 20",   name: "Martin Luther King Jr. Day",     color: "oklch(0.48 0.12 192)", emoji: "✊", href: "/self-advocates" },
  ]},
  { month: 2,  name: "February",  days: [
    { date: "Feb 28",   name: "Rare Disease Day",               color: "oklch(0.55 0.18 25)",  emoji: "🧬", href: "/conditions" },
  ]},
  { month: 3,  name: "March",     days: [
    { date: "Mar 21",   name: "World Down Syndrome Day",        color: "oklch(0.60 0.16 55)",  emoji: "🌈", href: "/conditions/down-syndrome" },
    { date: "Mar 26",   name: "Purple Day (Epilepsy)",          color: "oklch(0.52 0.16 310)", emoji: "💜", href: "/conditions/epilepsy" },
  ]},
  { month: 4,  name: "April",     days: [
    { date: "Apr (month)", name: "Autism Acceptance Month",     color: "oklch(0.48 0.12 192)", emoji: "🌱", href: "/conditions/autism-spectrum-disorder" },
    { date: "Apr 2",    name: "World Autism Awareness Day",     color: "oklch(0.48 0.12 192)", emoji: "🧩", href: "/conditions/autism-spectrum-disorder" },
    { date: "Apr (month)", name: "Stress Awareness Month",      color: "oklch(0.52 0.16 310)", emoji: "💙", href: "/conditions/anxiety-disorders" },
  ]},
  { month: 5,  name: "May",       days: [
    { date: "May (month)", name: "Mental Health Awareness Month", color: "oklch(0.52 0.16 310)", emoji: "💚", href: "/conditions/depression" },
    { date: "May (month)", name: "Better Hearing & Speech Month", color: "oklch(0.50 0.14 140)", emoji: "👂", href: "/conditions/hearing-loss" },
    { date: "May 5",    name: "World Hand Hygiene Day",         color: "oklch(0.48 0.12 192)", emoji: "🤲", href: "/caregivers" },
    { date: "May 15",   name: "Global Accessibility Awareness Day", color: "oklch(0.60 0.16 55)", emoji: "♿", href: "/self-advocates" },
  ]},
  { month: 6,  name: "June",      days: [
    { date: "Jun (month)", name: "PTSD Awareness Month",        color: "oklch(0.52 0.16 310)", emoji: "💙", href: "/conditions/ptsd" },
    { date: "Jun (month)", name: "Alzheimer's & Brain Awareness Month", color: "oklch(0.55 0.18 260)", emoji: "🧠", href: "/conditions/dementia" },
    { date: "Jun 2",    name: "World Eating Disorders Day",     color: "oklch(0.52 0.16 310)", emoji: "🌸", href: "/conditions/eating-disorders" },
  ]},
  { month: 7,  name: "July",      days: [
    { date: "Jul 26",   name: "Americans with Disabilities Act Anniversary", color: "oklch(0.48 0.12 192)", emoji: "⚖️", href: "/advocates" },
  ]},
  { month: 8,  name: "August",    days: [
    { date: "Aug (month)", name: "Spinal Muscular Atrophy Awareness Month", color: "oklch(0.50 0.14 140)", emoji: "💪", href: "/conditions/spinal-muscular-atrophy" },
    { date: "Aug 19",   name: "World Humanitarian Day",         color: "oklch(0.48 0.12 192)", emoji: "🌍", href: "/volunteers" },
  ]},
  { month: 9,  name: "September", days: [
    { date: "Sep (month)", name: "Childhood Cancer Awareness Month", color: "oklch(0.60 0.16 55)", emoji: "🎗️", href: "/conditions" },
    { date: "Sep (month)", name: "Suicide Prevention Awareness Month", color: "oklch(0.52 0.16 310)", emoji: "💛", href: "/veterans/crisis" },
    { date: "Sep 10",   name: "World Suicide Prevention Day",   color: "oklch(0.52 0.16 310)", emoji: "🌈", href: "/veterans/crisis" },
    { date: "Sep 21",   name: "World Alzheimer's Day",          color: "oklch(0.55 0.18 260)", emoji: "🧠", href: "/conditions/dementia" },
  ]},
  { month: 10, name: "October",   days: [
    { date: "Oct (month)", name: "ADHD Awareness Month",        color: "oklch(0.48 0.12 192)", emoji: "⚡", href: "/conditions/adhd" },
    { date: "Oct (month)", name: "Down Syndrome Awareness Month", color: "oklch(0.60 0.16 55)", emoji: "🌈", href: "/conditions/down-syndrome" },
    { date: "Oct (month)", name: "Dyslexia Awareness Month",    color: "oklch(0.55 0.16 80)",  emoji: "📚", href: "/conditions/dyslexia" },
    { date: "Oct 2",    name: "World Cerebral Palsy Day",       color: "oklch(0.50 0.14 140)", emoji: "💚", href: "/conditions/cerebral-palsy" },
    { date: "Oct 10",   name: "World Mental Health Day",        color: "oklch(0.52 0.16 310)", emoji: "💙", href: "/conditions/depression" },
  ]},
  { month: 11, name: "November",  days: [
    { date: "Nov (month)", name: "Epilepsy Awareness Month",    color: "oklch(0.52 0.16 310)", emoji: "💜", href: "/conditions/epilepsy" },
    { date: "Nov (month)", name: "Caregiver Appreciation Month", color: "oklch(0.48 0.12 192)", emoji: "🤝", href: "/caregivers" },
    { date: "Nov 19",   name: "International Day of People with Disabilities (preview)", color: "oklch(0.48 0.12 192)", emoji: "♿", href: "/self-advocates" },
  ]},
  { month: 12, name: "December",  days: [
    { date: "Dec 3",    name: "International Day of Persons with Disabilities", color: "oklch(0.48 0.12 192)", emoji: "♿", href: "/self-advocates" },
    { date: "Dec (month)", name: "Inclusive Education Month",   color: "oklch(0.55 0.16 80)",  emoji: "🎓", href: "/education" },
  ]},
];

function DisabilityAwarenessDaysSection() {
  const now = new Date();
  const currentMonth = now.getMonth() + 1; // 1-12
  const [sharedMonth, setSharedMonth] = React.useState<number | null>(null);

  const handleShareMonth = (monthData: typeof AWARENESS_MONTHS[0]) => {
    const monthAwareness = monthData.days.filter(d => d.date.includes("(month)"));
    const specific = monthData.days.filter(d => !d.date.includes("(month)"));
    let text: string;
    if (monthAwareness.length > 0) {
      const names = monthAwareness.map(d => d.name).join(" & ");
      text = `It's ${names}! Learn more and find support resources at https://abilityvillage.com #DisabilityAwareness #AbilityVillage`;
    } else if (specific.length > 0) {
      text = `${monthData.name} has important disability awareness days including ${specific[0].name}. Find support at https://abilityvillage.com #DisabilityAwareness`;
    } else {
      text = `Find disability support resources for ${monthData.name} at https://abilityvillage.com #DisabilityAwareness`;
    }
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(tweetUrl, "_blank", "noopener,noreferrer,width=600,height=400");
    setSharedMonth(monthData.month);
    setTimeout(() => setSharedMonth(null), 3000);
  };

  // Show current month + next 2 months (wrap around)
  const monthsToShow = [0, 1, 2].map(offset => {
    const idx = ((currentMonth - 1 + offset) % 12);
    return AWARENESS_MONTHS[idx];
  });

  return (
    <section className="py-16 border-t border-gray-100" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
          <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>
            Disability Awareness Calendar
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {monthsToShow.map((monthData, idx) => (
            <div
              key={monthData.month}
              className="rounded-2xl border bg-white p-6"
              style={{ borderColor: idx === 0 ? "oklch(0.85 0.06 192)" : "oklch(0.92 0.01 240)", boxShadow: idx === 0 ? "0 0 0 2px oklch(0.48 0.12 192 / 0.12)" : undefined }}
            >
              <div className="flex items-center gap-2 mb-4">
                <h3 className="font-bold text-gray-900 text-base" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {monthData.name}
                </h3>
                {idx === 0 && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    This Month
                  </span>
                )}
                <button
                  onClick={() => handleShareMonth(monthData)}
                  className="ml-auto flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all hover:bg-gray-50 active:scale-95"
                  style={{ borderColor: "oklch(0.88 0.04 192)", color: sharedMonth === monthData.month ? "oklch(0.55 0.15 140)" : "oklch(0.48 0.12 192)" }}
                  title={`Share ${monthData.name} awareness events on Twitter/X`}
                >
                  {sharedMonth === monthData.month
                    ? <><Check className="h-3 w-3" /> Shared!</>
                    : <><Share2 className="h-3 w-3" /> Share</>
                  }
                </button>
              </div>
              <div className="space-y-2.5">
                {monthData.days.map((day, i) => (
                  <Link
                    key={i}
                    href={day.href}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <span className="text-lg flex-shrink-0 mt-0.5">{day.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold mb-0.5" style={{ color: day.color }}>{day.date}</div>
                      <div className="text-sm font-medium text-gray-800 group-hover:text-gray-600 leading-snug">{day.name}</div>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-gray-500 flex-shrink-0 mt-1" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/conditions"
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color: "oklch(0.48 0.12 192)" }}
          >
            Browse all 120+ conditions <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── CONDITION OF THE WEEK ────────────────────────────────────────────────────

// ─── THIS WEEK'S AWARENESS EVENTS ────────────────────────────────────────────
// Returns awareness days/months that are active in the current week
function getThisWeekAwarenessEvents(): typeof AWARENESS_MONTHS[0]["days"] {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();
  const monthData = AWARENESS_MONTHS.find(m => m.month === month);
  if (!monthData) return [];

  const monthName = monthData.name.slice(0, 3); // "Jan", "Feb", etc.
  // Get start/end of current week (Mon–Sun)
  const dayOfWeek = now.getDay(); // 0=Sun
  const weekStart = day - (dayOfWeek === 0 ? 6 : dayOfWeek - 1);
  const weekEnd = weekStart + 6;

  return monthData.days.filter(d => {
    // Month-long awareness — always show during the month
    if (d.date.includes("(month)")) return true;
    // Specific date — check if it falls in the current week
    const match = d.date.match(/(\d+)$/);
    if (!match) return false;
    const eventDay = parseInt(match[1]);
    return eventDay >= weekStart && eventDay <= weekEnd;
  });
}
const COTW_COLORS: Record<string, { bg: string; badge: string; icon: string }> = {
  "neurological":  { bg: "oklch(0.97 0.02 260)", badge: "oklch(0.55 0.18 260)", icon: "🧠" },
  "developmental": { bg: "oklch(0.97 0.02 192)", badge: "oklch(0.48 0.12 192)", icon: "🌱" },
  "physical":      { bg: "oklch(0.97 0.02 140)", badge: "oklch(0.50 0.14 140)", icon: "💪" },
  "sensory":       { bg: "oklch(0.97 0.02 55)",  badge: "oklch(0.60 0.16 55)",  icon: "👁" },
  "mental-health": { bg: "oklch(0.97 0.02 310)", badge: "oklch(0.52 0.16 310)", icon: "💙" },
  "genetic":       { bg: "oklch(0.97 0.02 25)",  badge: "oklch(0.55 0.18 25)",  icon: "🧬" },
  "learning":      { bg: "oklch(0.97 0.02 80)",  badge: "oklch(0.55 0.16 80)",  icon: "📚" },
};
function getISOWeek(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}
function ConditionOfTheWeekSection() {
  const weekNum = getISOWeek(new Date());
  const [copied, setCopied] = React.useState(false);

  const handleShare = (slug: string) => {
    const url = `https://abilityvillage.com/conditions/${slug}`;
    if (navigator.share) {
      navigator.share({ title: condition?.name, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const enriched = allConditions.filter(c => {
    const hub = getConditionHub(c.slug);
    return hub?.faq?.length && hub?.affiliateBooks?.length;
  });
  const condition = enriched[weekNum % enriched.length];
  if (!condition) return null;
  const hub = getConditionHub(condition.slug);
  const colors = COTW_COLORS[condition.category] ?? COTW_COLORS["developmental"];
  const featuredBook = hub?.affiliateBooks?.[0];
  const faqItem = hub?.faq?.[0];
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
          <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>
            Condition of the Week
          </span>
          <span className="ml-auto text-xs text-gray-400 font-medium bg-gray-50 px-2.5 py-1 rounded-full">Week {weekNum}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main spotlight card */}
          <div className="lg:col-span-2 rounded-2xl border overflow-hidden" style={{ backgroundColor: colors.bg, borderColor: "oklch(0.90 0.04 192)" }}>
            <div className="p-7">
              <div className="flex items-start gap-4 mb-5">
                <span className="text-4xl">{colors.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: colors.badge }}>
                      {CATEGORY_LABELS[condition.category]}
                    </span>
                    <span className="text-xs text-gray-400">{condition.prevalence}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {condition.name}
                  </h2>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3">{condition.overview}</p>
              {faqItem && (
                <div className="bg-white/70 rounded-xl p-4 mb-5 border border-white/80">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Frequently Asked</p>
                  <p className="text-sm font-semibold text-gray-800 mb-1">{faqItem.question}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{faqItem.answer}</p>
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/conditions/${condition.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ backgroundColor: colors.badge }}
                >
                  Explore {condition.name} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/conditions/${condition.slug}#financial`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-white"
                  style={{ borderColor: colors.badge, color: colors.badge }}
                >
                  Financial Benefits
                </Link>
                <button
                  onClick={() => handleShare(condition.slug)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-600 bg-white transition-all hover:border-gray-300 hover:shadow-sm active:scale-95"
                  title="Share this condition"
                >
                  {copied ? <><Check className="h-4 w-4 text-green-500" /> Copied!</> : <><Share2 className="h-4 w-4" /> Share</>}
                </button>
              </div>
            </div>
          </div>
          {/* Book + quick facts */}
          <div className="space-y-4">
            {featuredBook && (
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">📚 Recommended Reading</p>
                <div className="flex gap-3">
                  <a
                    href={`https://www.amazon.com/dp/${featuredBook.asin}?tag=specialnee06a-20`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex-shrink-0"
                  >
                    <img
                      src={`https://images-na.ssl-images-amazon.com/images/P/${featuredBook.asin}.01.MZZZZZZZ.jpg`}
                      alt={featuredBook.title}
                      className="w-16 h-20 object-cover rounded-lg shadow-sm"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  </a>
                  <div className="flex-1 min-w-0">
                    <a
                      href={`https://www.amazon.com/dp/${featuredBook.asin}?tag=specialnee06a-20`}
                      target="_blank" rel="noopener noreferrer"
                      className="text-sm font-semibold text-gray-900 hover:text-teal-700 line-clamp-2 leading-snug"
                    >
                      {featuredBook.title}
                    </a>
                    <p className="text-xs text-gray-500 mt-0.5">{featuredBook.author}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-yellow-400 text-xs">{"★".repeat(Math.round(featuredBook.rating))}</span>
                      <span className="text-xs text-gray-400">{featuredBook.reviewCount}</span>
                    </div>
                    <a
                      href={`https://www.amazon.com/dp/${featuredBook.asin}?tag=specialnee06a-20`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-block mt-2 text-xs font-semibold px-3 py-1.5 rounded-lg text-white"
                      style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                    >
                      View on Amazon →
                    </a>
                  </div>
                </div>
              </div>
            )}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Quick Facts</p>
              <ul className="space-y-2">
                {condition.symptoms.slice(0, 4).map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                    <span className="mt-0.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }}>•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/conditions/${condition.slug}#symptoms`}
                className="text-xs font-semibold mt-3 inline-block"
                style={{ color: "oklch(0.48 0.12 192)" }}
              >
                See all symptoms →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


const stats = [
  { value: "28,971+", label: "Professionals Listed" },
  { value: "10,533+", label: "Organizations" },
  { value: "120+", label: "Conditions Covered" },
  { value: "100+", label: "Countries Served" },
];

const serviceAreas = [
  {
    icon: Search,
    title: "Professional Directory",
    desc: "Find verified therapists, specialists, educators, social workers, and more across the USA, Canada, UK, Europe, Africa, South America, Middle East, and Asia-Pacific.",
    href: "/directory",
    image: "/manus-storage/hero-main_4305d6b6.jpg",
    badge: "28,971+ Professionals",
    color: "oklch(0.48 0.12 192)",
  },
  {
    icon: Brain,
    title: "Conditions A–Z",
    desc: "Comprehensive guides for 120+ disabilities and special needs conditions — symptoms, resources, and support networks.",
    href: "/conditions",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    badge: "120+ Conditions",
    color: "oklch(0.55 0.15 260)",
  },
  {
    icon: Smile,
    title: "Dentistry Resource Hub",
    desc: "Sensory-friendly dental practices, sedation dentistry, and oral health resources for people with disabilities.",
    href: "/dentistry",
    image: "/manus-storage/section-dentistry_f5baa58d.jpg",
    badge: "Find a Dentist",
    color: "oklch(0.60 0.15 200)",
  },
  {
    icon: Heart,
    title: "Foster Care Resource Hub",
    desc: "Resources for foster children with disabilities, foster parents, and agencies navigating special needs placements.",
    href: "/foster-care",
    image: "/manus-storage/section-foster-care_3706788a.jpg",
    badge: "Family Support",
    color: "oklch(0.65 0.15 10)",
  },
  {
    icon: Users,
    title: "Advocates & Legal Resource Hub",
    desc: "Disability rights advocates, IEP specialists, legal aid, and organizations fighting for inclusion and equality.",
    href: "/advocates",
    image: "/manus-storage/section-advocates_a6dce518.jpg",
    badge: "Know Your Rights",
    color: "oklch(0.48 0.12 192)",
  },
  {
    icon: HandHeart,
    title: "Caregivers Resource Hub",
    desc: "Support, training, and community for family and professional caregivers. You are not alone in this journey.",
    href: "/caregivers",
    image: "/manus-storage/section-caregivers_fd2e5261.jpg",
    badge: "Caregiver Resources",
    color: "oklch(0.55 0.15 140)",
  },
  {
    icon: Baby,
    title: "Parents Resource Hub",
    desc: "Guides, community, and expert resources for parents raising children with disabilities or special needs.",
    href: "/parents",
    image: "/manus-storage/section-parents_c076b6d3.jpg",
    badge: "Family Guides",
    color: "oklch(0.72 0.15 55)",
  },
  {
    icon: Star,
    title: "Volunteers Resource Hub",
    desc: "Make a difference. Find volunteer opportunities with disability organizations in your community.",
    href: "/volunteers",
    image: "/manus-storage/section-volunteers_521c466e.jpg",
    badge: "Get Involved",
    color: "oklch(0.55 0.15 140)",
  },
  {
    icon: Medal,
    title: "Veterans Resource Hub",
    desc: "VA disability benefits, veteran-specific support programs, and resources for service members with disabilities.",
    href: "/veterans",
    image: "/manus-storage/section-veterans_7db60993.jpg",
    badge: "Veteran Support",
    color: "oklch(0.45 0.12 260)",
  },
  {
    icon: UserCheck,
    title: "Self-Advocates Resource Hub",
    desc: "Resources by and for people with disabilities. Your voice matters — find tools to advocate for yourself.",
    href: "/self-advocates",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
    badge: "Your Voice Matters",
    color: "oklch(0.60 0.15 30)",
  },
  {
    icon: Cpu,
    title: "Assistive Technology Resource Hub",
    desc: "AAC devices, hearing aids, vision aids, apps, and smart home tools that empower independence.",
    href: "/technology",
    image: "/manus-storage/section-technology_8c889e01.jpg",
    badge: "Tech for All",
    color: "oklch(0.48 0.12 192)",
  },
  {
    icon: HomeIcon,
    title: "Housing Resource Hub",
    desc: "Section 8, supported living, group homes, veteran housing, senior housing, and home modification grants.",
    href: "/housing",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
    badge: "Housing Resources",
    color: "oklch(0.55 0.15 140)",
  },
  {
    icon: DollarSign,
    title: "Funding & Grants Resource Hub",
    desc: "SSI, SSDI, Medicaid waivers, ABLE accounts, special needs trusts, and state-by-state funding guides.",
    href: "/funding",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
    badge: "Financial Help",
    color: "oklch(0.48 0.12 192)",
  },
  {
    icon: GraduationCap,
    title: "Education Resource Hub",
    desc: "IEP guides, 504 plans, early intervention, college disability services, and vocational training.",
    href: "/education",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
    badge: "Education Rights",
    color: "oklch(0.60 0.15 30)",
  },
  {
    icon: ClipboardList,
    title: "Planning Ahead",
    desc: "Special Needs Trusts, Letter of Intent, guardianship, ABLE accounts, and future planning guides.",
    href: "/planning-ahead",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
    badge: "Future Planning",
    color: "oklch(0.65 0.15 10)",
  },
];

const conditionNames = [
  "Autism Spectrum Disorder", "ADHD", "Down Syndrome", "Cerebral Palsy",
  "Dyslexia", "Epilepsy", "Fragile X Syndrome", "Hearing Loss",
  "Intellectual Disability", "Muscular Dystrophy", "Rett Syndrome",
  "Spina Bifida", "Traumatic Brain Injury", "Visual Impairment",
  "Anxiety Disorder", "Bipolar Disorder", "OCD", "PTSD",
];

const regions = [
  { flag: "🇺🇸", name: "United States", desc: "All 50 states covered", href: "/directory?region=usa" },
  { flag: "🇨🇦", name: "Canada", desc: "All provinces & territories", href: "/directory?region=canada" },
  { flag: "🇬🇧", name: "United Kingdom", desc: "England, Scotland, Wales, NI", href: "/directory?region=uk" },
  { flag: "🇪🇺", name: "Europe", desc: "27+ EU countries + more", href: "/directory?region=europe" },
  { flag: "🌍", name: "Africa", desc: "54 countries across Africa", href: "/directory?region=africa" },
  { flag: "🌎", name: "South America", desc: "12 countries across South America", href: "/directory?region=south-america" },
  { flag: "☪", name: "Middle East", desc: "18 countries across the Middle East", href: "/directory?region=middle-east", usesCrescentStarMarker: true },
  { flag: "🌏", name: "Asia-Pacific", desc: "21 countries across Asia-Pacific", href: "/directory?region=asia-pacific" },
];

// ─── PROFESSIONALS NEAR ME WIDGET ────────────────────────────────────────────

const CONDITION_OPTIONS = [
  "Autism Spectrum Disorder", "ADHD", "Down Syndrome", "Cerebral Palsy",
  "Dyslexia", "Epilepsy", "Anxiety Disorder", "Depression", "Bipolar Disorder",
  "Intellectual Disability", "Hearing Loss", "Visual Impairment",
  "Muscular Dystrophy", "Spina Bifida", "Multiple Sclerosis", "Traumatic Brain Injury",
  "Fragile X Syndrome", "Rett Syndrome", "Tourette Syndrome", "OCD", "PTSD",
  "Sensory Processing Disorder", "Schizophrenia", "Learning Disabilities",
];

const SPECIALTY_OPTIONS = [
  "Speech-Language Pathologist", "Occupational Therapist", "Physical Therapist",
  "ABA Therapist / BCBA", "Psychologist", "Psychiatrist", "Special Education Teacher",
  "Developmental Pediatrician", "Neurologist", "Social Worker",
  "Disability Advocate / IEP Specialist", "Audiologist", "Vision Specialist",
  "Respite Care Provider", "Inclusive Dentist",
];

function ProfessionalsNearMeWidget() {
  const [condition, setCondition] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (condition) params.set("condition", condition);
    if (specialty) params.set("specialty", specialty);
    if (location) params.set("location", location);
    window.location.href = `/directory?${params.toString()}`;
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
      {/* Condition */}
      <div className="flex-1 relative">
        <Brain className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
        <select
          value={condition}
          onChange={e => setCondition(e.target.value)}
          className="w-full pl-9 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-400 appearance-none"
        >
          <option value="">Any Condition</option>
          {CONDITION_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      {/* Specialty */}
      <div className="flex-1 relative">
        <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
        <select
          value={specialty}
          onChange={e => setSpecialty(e.target.value)}
          className="w-full pl-9 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-400 appearance-none"
        >
          <option value="">Any Specialty</option>
          {SPECIALTY_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {/* Location */}
      <div className="flex-1 relative">
        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          placeholder="City, State, or ZIP"
          value={location}
          onChange={e => setLocation(e.target.value)}
          className="w-full pl-9 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
      </div>
      {/* Submit */}
      <button
        type="submit"
        className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-150 active:scale-[0.97] hover:-translate-y-0.5 shadow-md"
        style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
      >
        <Search className="h-4 w-4" />
        Find Professionals
      </button>
    </form>
  );
}

// ─── RECENTLY ADDED SECTION ──────────────────────────────────────────────────

const recentlyAdded = {
  conditions: [
    { name: "Muscular Dystrophy", slug: "muscular-dystrophy", desc: "Progressive muscle weakness — gene therapy, VA benefits, and school rights.", date: "Aug 2026", color: "oklch(0.55 0.15 260)" },
    { name: "Spina Bifida", slug: "spina-bifida", desc: "Neural tube defect — financial benefits, school accommodations, and therapy guide.", date: "Aug 2026", color: "oklch(0.48 0.12 192)" },
    { name: "Bipolar Disorder", slug: "bipolar-disorder", desc: "Mood disorder — SSDI eligibility, therapy options, and school rights.", date: "Aug 2026", color: "oklch(0.60 0.15 30)" },
    { name: "Multiple Sclerosis", slug: "multiple-sclerosis", desc: "Neurological condition — DMT guide, financial assistance, and workplace rights.", date: "Aug 2026", color: "oklch(0.55 0.15 140)" },
    { name: "Rett Syndrome", slug: "rett-syndrome", desc: "Rare genetic disorder — FDA-approved treatment (2023), AAC, and school rights.", date: "Aug 2026", color: "oklch(0.65 0.15 10)" },
    { name: "Selective Mutism", slug: "selective-mutism", desc: "Anxiety disorder — CBT treatment guide, school accommodations, and resources.", date: "Aug 2026", color: "oklch(0.72 0.15 55)" },
    { name: "Fragile X Syndrome", slug: "fragile-x-syndrome", desc: "Most common inherited intellectual disability — ABA, speech therapy, and SSI guide.", date: "Aug 2026", color: "oklch(0.48 0.12 192)" },
    { name: "Angelman Syndrome", slug: "angelman-syndrome", desc: "Rare genetic disorder — AAC communication, seizure management, and school rights.", date: "Aug 2026", color: "oklch(0.55 0.15 260)" },
    { name: "Williams Syndrome", slug: "williams-syndrome", desc: "Genetic condition — cardiac monitoring, anxiety treatment, and supported employment.", date: "Aug 2026", color: "oklch(0.60 0.15 30)" },
    { name: "Prader-Willi Syndrome", slug: "prader-willi-syndrome", desc: "Complex genetic disorder — food management, growth hormone therapy, and housing.", date: "Aug 2026", color: "oklch(0.55 0.15 140)" },
    { name: "Schizophrenia", slug: "schizophrenia", desc: "Psychotic disorder — antipsychotic guide, CSC programs, and employment support.", date: "Aug 2026", color: "oklch(0.65 0.15 10)" },
    { name: "Dyspraxia / DCD", slug: "dyspraxia", desc: "Motor coordination disorder — OT guide, school accommodations, and assistive tech.", date: "Aug 2026", color: "oklch(0.72 0.15 55)" },
    { name: "Dyscalculia", slug: "dyscalculia", desc: "Math learning disability — 504 accommodations, specialized instruction, and tools.", date: "Aug 2026", color: "oklch(0.48 0.12 192)" },
    { name: "Dysgraphia", slug: "dysgraphia", desc: "Written expression disability — OT, keyboarding, and school rights guide.", date: "Aug 2026", color: "oklch(0.55 0.15 260)" },
    { name: "Auditory Processing Disorder", slug: "auditory-processing-disorder", desc: "Hearing processing difficulty — FM systems, auditory training, and classroom accommodations.", date: "Aug 2026", color: "oklch(0.60 0.15 30)" },
    { name: "Spinal Muscular Atrophy", slug: "spinal-muscular-atrophy", desc: "Neuromuscular disease — gene therapy, respiratory care, and SSI guide.", date: "Aug 2026", color: "oklch(0.55 0.15 140)" },
    { name: "Hydrocephalus", slug: "hydrocephalus", desc: "CSF accumulation — shunt management, learning support, and school rights.", date: "Aug 2026", color: "oklch(0.65 0.15 10)" },
    { name: "Deafblindness", slug: "deafblindness", desc: "Combined vision and hearing loss — intervener services, O&M training, and HKNC resources.", date: "Aug 2026", color: "oklch(0.72 0.15 55)" },
    { name: "Learning Disabilities", slug: "learning-disabilities", desc: "Specific learning differences — specialized instruction, AT tools, and vocational rehab.", date: "Aug 2026", color: "oklch(0.48 0.12 192)" },
    { name: "Nonverbal Learning Disability", slug: "nonverbal-learning-disability", desc: "Visual-spatial processing disorder — social skills training, OT, and workplace accommodations.", date: "Aug 2026", color: "oklch(0.55 0.15 260)" },
  ],
  hubs: [
    { name: "Funding & Grants Resource Hub", href: "/funding", desc: "SSI, SSDI, Medicaid waivers, ABLE accounts, and state-by-state funding guides.", icon: "💰", color: "oklch(0.55 0.15 140)" },
    { name: "Education Resource Hub", href: "/education", desc: "IEP guides, 504 plans, early intervention, college support, and vocational training.", icon: "🎓", color: "oklch(0.48 0.12 192)" },
    { name: "Housing Resource Hub", href: "/housing", desc: "Section 8, supported living, group homes, veteran housing, and home modifications.", icon: "🏠", color: "oklch(0.60 0.15 30)" },
    { name: "Veterans Resource Hub", href: "/veterans", desc: "VA benefits, mental health, transportation, employment, and legal resources.", icon: "🎖️", color: "oklch(0.45 0.12 260)" },
    { name: "Planning Ahead", href: "/planning-ahead", desc: "Special Needs Trusts, Letter of Intent, guardianship, ABLE accounts, and more.", icon: "📋", color: "oklch(0.65 0.15 10)" },
    { name: "Speech Progress Tracker", href: "/tools/speech-progress-tracker", desc: "Track word development, upload audio recordings, and share reports with SLPs.", icon: "🎤", color: "oklch(0.72 0.15 55)" },
  ],
  resources: [
    { name: "Crisis Playbook", href: "/crisis-playbook", desc: "50 detailed crisis scenarios with early warning signs and prevention strategies.", icon: "🚨", color: "oklch(0.65 0.15 10)" },
    { name: "Life Stage Playbooks", href: "/playbooks", desc: "Age-by-age guides from early intervention through senior years.", icon: "📖", color: "oklch(0.48 0.12 192)" },
    { name: "Financial Benefits Guide", href: "/financial-benefits", desc: "Comprehensive guide to SSI, SSDI, Medicaid, and international benefits.", icon: "💵", color: "oklch(0.55 0.15 140)" },
    { name: "IEP Guide", href: "/iep", desc: "Step-by-step IEP process with global equivalents for 20+ countries.", icon: "📝", color: "oklch(0.60 0.15 30)" },
    { name: "Support Groups Directory", href: "/support-groups", desc: "Find local and online support groups for 120+ conditions worldwide.", icon: "🤝", color: "oklch(0.55 0.15 260)" },
    { name: "Grants Database", href: "/funding/grants", desc: "Searchable database of disability grants by condition, age, and region.", icon: "🔍", color: "oklch(0.72 0.15 55)" },
  ],
};

type RecentTab = "conditions" | "resources";

function RecentlyAddedSection() {
  const [activeTab, setActiveTab] = useState<RecentTab>("conditions");
  const [showAllConditions, setShowAllConditions] = useState(false);
  const INITIAL_CONDITION_COUNT = 6;
  const visibleConditions = showAllConditions
    ? recentlyAdded.conditions
    : recentlyAdded.conditions.slice(0, INITIAL_CONDITION_COUNT);

  const tabs: { id: RecentTab; label: string; count: number }[] = [
    { id: "conditions", label: "New Conditions", count: recentlyAdded.conditions.length },
    { id: "resources", label: "New Resources", count: recentlyAdded.resources.length },
  ];

  return (
    <section className="py-20" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <div className="container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>What's New</span>
            </div>
            <h2 className="text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Recently Added
            </h2>
            <p className="text-gray-500 mt-2 text-sm max-w-lg">
              New conditions and useful resources added this month — bookmark what matters to you.
            </p>
          </div>
          {/* Tab switcher */}
          <div className="flex gap-1 p-1 rounded-xl bg-white border border-gray-100 shadow-sm self-start sm:self-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                  activeTab === tab.id
                    ? "text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                style={activeTab === tab.id ? { backgroundColor: "oklch(0.48 0.12 192)" } : {}}
              >
                {tab.label}
                <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full font-bold ${activeTab === tab.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Conditions tab */}
        {activeTab === "conditions" && (
          <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleConditions.map(item => (
              <Link
                key={item.slug}
                href={`/conditions/${item.slug}`}
                className="group bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-white text-sm font-bold"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{item.name}</span>
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full text-white" style={{ backgroundColor: item.color }}>{item.date}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0 mt-1 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
          {/* Show More / Show Less toggle */}
          {recentlyAdded.conditions.length > INITIAL_CONDITION_COUNT && (
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowAllConditions(v => !v)}
                className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl border transition-all duration-150 hover:shadow-sm"
                style={{ borderColor: "oklch(0.48 0.12 192 / 0.3)", color: "oklch(0.48 0.12 192)" }}
              >
                {showAllConditions ? (
                  <>Show less <ChevronRight className="h-4 w-4 rotate-[-90deg]" /></>
                ) : (
                  <>Show {recentlyAdded.conditions.length - INITIAL_CONDITION_COUNT} more conditions <ChevronRight className="h-4 w-4 rotate-90" /></>
                )}
              </button>
            </div>
          )}
          </div>
        )}

        {/* Resources tab */}
        {activeTab === "resources" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentlyAdded.resources.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-xl"
                    style={{ backgroundColor: `${item.color.replace(')', ' / 0.12)')}` }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{item.name}</span>
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full text-white" style={{ backgroundColor: item.color }}>New</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0 mt-1 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* View all link */}
        <div className="mt-8 text-center">
          <Link
            href={activeTab === "conditions" ? "/conditions" : "/resources"}
            className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
            style={{ color: "oklch(0.48 0.12 192)" }}
          >
            View all {activeTab === "conditions" ? "120+ conditions" : "resources"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}


// ─── TRENDING SEARCHES SECTION ────────────────────────────────────────────────

const TRENDING_CATEGORIES = [
  { id: "all", label: "All Topics", emoji: "🔍" },
  { id: "benefits", label: "Benefits & Funding", emoji: "💰" },
  { id: "education", label: "Education & IEP", emoji: "🎓" },
  { id: "housing", label: "Housing", emoji: "🏠" },
  { id: "veterans", label: "Veterans", emoji: "🎖️" },
  { id: "conditions", label: "Conditions", emoji: "🧠" },
  { id: "caregiving", label: "Caregiving", emoji: "🤝" },
  { id: "planning", label: "Future Planning", emoji: "📋" },
];
const CATEGORY_FALLBACKS: Record<string, string[]> = {
  all: ["What benefits does my child qualify for?","How do I get an IEP for my child?","Find autism specialists near me","What is a Special Needs Trust?","Housing options for adults with disabilities","VA disability benefits for veterans","Medicaid waiver programs by state","How to become a foster parent"],
  benefits: ["What is SSI and does my child qualify?","How do ABLE accounts work?","Medicaid waiver programs by state","What is a Special Needs Trust?","SSDI vs SSI — what is the difference?","How to apply for disability benefits"],
  education: ["How do I get an IEP for my child?","What are my child's rights under IDEA?","504 plan vs IEP — which is better?","How to request an IEP evaluation","What accommodations can I request?","Transition planning for age 18"],
  housing: ["Housing options for adults with disabilities","How does Section 8 work for disabilities?","Group homes vs supported living","How to get on a housing waitlist","Home modification grants","Aging out of foster care housing"],
  veterans: ["VA disability benefits for veterans","PTSD treatment programs for veterans","Veterans housing assistance programs","How to file a VA disability claim","Caregiver support for veteran families","Mental health resources for veterans"],
  conditions: ["Find autism specialists near me","ADHD resources for parents","Down syndrome early intervention","Cerebral palsy therapy options","Dyslexia support in schools","Epilepsy management resources"],
  caregiving: ["Respite care options near me","How to get paid as a family caregiver","Caregiver burnout signs and solutions","FMLA for family caregivers","Medicaid self-direction programs","Support groups for caregivers"],
  planning: ["What is a Special Needs Trust?","Letter of Intent for special needs","Guardianship vs supported decision making","How to plan for when I am gone","ABLE account setup guide","Sibling caregiving planning"],
};
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  benefits: ["benefit","ssi","ssdi","medicaid","able","trust","grant","fund","financial"],
  education: ["iep","school","education","504","idea","accommodation","learning"],
  housing: ["housing","home","section 8","group home","waitlist","modification"],
  veterans: ["veteran","va ","ptsd","military","service"],
  conditions: ["autism","adhd","down syndrome","cerebral palsy","dyslexia","epilepsy","specialist"],
  caregiving: ["caregiver","respite","burnout","fmla","self-direction","support group"],
  planning: ["trust","letter of intent","guardianship","planning","able","sibling"],
};
function TrendingSearchesSection() {
  const [open, setOpen] = React.useState(false);
  const [initialQuery, setInitialQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState("all");
  const { data: topQueries } = trpc.aiSearch.getTopQueries.useQuery({ limit: 24 });
  const queries = (topQueries as any[] | undefined)?.filter((q: any) => q.count >= 1) ?? [];
  const getTopicsForCategory = (cat: string): string[] => {
    if (queries.length >= 3) {
      if (cat === "all") return queries.slice(0, 8).map((q: any) => q.queryNormalized);
      const keywords = CATEGORY_KEYWORDS[cat] || [];
      const filtered = queries.filter((q: any) => keywords.some(kw => q.queryNormalized.toLowerCase().includes(kw))).map((q: any) => q.queryNormalized);
      return filtered.length >= 2 ? filtered.slice(0, 6) : CATEGORY_FALLBACKS[cat] || CATEGORY_FALLBACKS.all;
    }
    return CATEGORY_FALLBACKS[cat] || CATEGORY_FALLBACKS.all;
  };
  const topics = getTopicsForCategory(activeCategory);
  if (topics.length === 0) return null;
  return (
    <>
      <section className="py-10 border-t border-gray-100" style={{ backgroundColor: "oklch(0.98 0.01 192)" }}>
        <div className="container">
          <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.48 0.12 192)" }}>
                {queries.length >= 3 ? "What families are searching for" : "Popular topics"}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TRENDING_CATEGORIES.map(cat => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold transition-all"
                  style={activeCategory === cat.id
                    ? { backgroundColor: "oklch(0.48 0.12 192)", color: "white" }
                    : { backgroundColor: "white", color: "oklch(0.48 0.12 192)", border: "1px solid oklch(0.48 0.12 192 / 0.25)" }}
                >
                  <span>{cat.emoji}</span> {cat.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {topics.map((q: string, i: number) => (
              <button key={i} onClick={() => { setInitialQuery(q); setOpen(true); }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all hover:shadow-sm hover:-translate-y-0.5"
                style={{ borderColor: "oklch(0.48 0.12 192 / 0.2)", color: "oklch(0.35 0.06 192)", backgroundColor: "white" }}
              >
                <Search className="h-3.5 w-3.5 opacity-50" />
                {q.length > 60 ? q.slice(0, 57) + "..." : q}
              </button>
            ))}
          </div>
        </div>
      </section>
      <AISearchAssistant isOpen={open} onClose={() => setOpen(false)} initialQuery={initialQuery} />
    </>
  );
}

function HomepageHubFinder() {
  const recentStorageKey = "abilityvillage.recentHubIds.v1";
  const favoriteStorageKey = "abilityvillage.favoriteHubIds.v1";
  const experimentStorageKey = "abilityvillage.hubDescriptionVariant.v1";
  const [recentHubIds, setRecentHubIds] = useState<string[]>([]);
  const [favoriteHubIds, setFavoriteHubIds] = useState<string[]>([]);
  const [draggedFavoriteId, setDraggedFavoriteId] = useState<string | null>(null);
  const [descriptionVariant, setDescriptionVariant] = useState<"concise" | "detailed" | null>(null);
  const recordExperimentMetric = trpc.hubDescriptionExperiment.record.useMutation();
  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(recentStorageKey) ?? "[]");
      if (Array.isArray(stored)) setRecentHubIds(stored.filter((id): id is string => typeof id === "string" && COMMUNITY_HUBS.some((hub) => hub.id === id)).slice(0, 4));
    } catch {
      // Recent hub selection is optional and remains local to this browser.
    }
  }, []);
  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(favoriteStorageKey) ?? "[]");
      if (Array.isArray(stored)) setFavoriteHubIds(stored.filter((id): id is string => typeof id === "string" && COMMUNITY_HUBS.some((hub) => hub.id === id)).slice(0, 6));
    } catch {
      // Favorite selection is optional and remains local to this browser.
    }
  }, []);
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(experimentStorageKey);
      if (stored === "concise" || stored === "detailed") {
        setDescriptionVariant(stored);
      } else {
        const next = Math.random() < 0.5 ? "concise" : "detailed";
        window.localStorage.setItem(experimentStorageKey, next);
        setDescriptionVariant(next);
      }
    } catch {
      setDescriptionVariant("concise");
    }
  }, []);
  useEffect(() => {
    if (!descriptionVariant) return;
    const dailyKey = `abilityvillage.hubDescriptionImpressions.${new Date().toISOString().slice(0, 10)}`;
    try {
      if (window.sessionStorage.getItem(dailyKey)) return;
      window.sessionStorage.setItem(dailyKey, "1");
    } catch {
      // The aggregate metric is optional when session storage is unavailable.
    }
    COMMUNITY_HUBS.forEach((hub) => recordExperimentMetric.mutate({ variant: descriptionVariant, hubId: hub.id, metric: "impression" }));
  }, [descriptionVariant]);
  const recentHubs = recentHubIds.map((id) => COMMUNITY_HUBS.find((hub) => hub.id === id)).filter(Boolean);
  const rememberHub = (id: string) => {
    setRecentHubIds((current) => {
      const next = [id, ...current.filter((existing) => existing !== id)].slice(0, 4);
      try { window.localStorage.setItem(recentStorageKey, JSON.stringify(next)); } catch { /* local storage unavailable */ }
      return next;
    });
  };
  const clearRecentHubs = () => {
    setRecentHubIds([]);
    try { window.localStorage.removeItem(recentStorageKey); } catch { /* local storage unavailable */ }
  };
  const toggleFavoriteHub = (id: string) => {
    setFavoriteHubIds((current) => {
      const next = current.includes(id) ? current.filter((existing) => existing !== id) : [id, ...current].slice(0, 6);
      try { window.localStorage.setItem(favoriteStorageKey, JSON.stringify(next)); } catch { /* local storage unavailable */ }
      return next;
    });
  };
  const clearFavoriteHubs = () => {
    setFavoriteHubIds([]);
    try { window.localStorage.removeItem(favoriteStorageKey); } catch { /* local storage unavailable */ }
  };
  const resetFavoriteHubsAlphabetically = () => {
    setFavoriteHubIds((current) => {
      const next = [...current].sort((a, b) => {
        const labelA = COMMUNITY_HUBS.find((hub) => hub.id === a)?.label ?? a;
        const labelB = COMMUNITY_HUBS.find((hub) => hub.id === b)?.label ?? b;
        return labelA.localeCompare(labelB);
      });
      try { window.localStorage.setItem(favoriteStorageKey, JSON.stringify(next)); } catch { /* local storage unavailable */ }
      return next;
    });
  };
  const moveFavoriteHub = (id: string, targetId: string) => {
    if (id === targetId) return;
    setFavoriteHubIds((current) => {
      const fromIndex = current.indexOf(id);
      const targetIndex = current.indexOf(targetId);
      if (fromIndex < 0 || targetIndex < 0) return current;
      const next = [...current];
      next.splice(fromIndex, 1);
      next.splice(targetIndex, 0, id);
      try { window.localStorage.setItem(favoriteStorageKey, JSON.stringify(next)); } catch { /* local storage unavailable */ }
      return next;
    });
  };
  const moveFavoriteByOffset = (id: string, offset: number) => {
    const currentIndex = favoriteHubIds.indexOf(id);
    const targetId = favoriteHubIds[currentIndex + offset];
    if (targetId) moveFavoriteHub(id, targetId);
  };
  const favoriteHubs = favoriteHubIds.map((id) => COMMUNITY_HUBS.find((hub) => hub.id === id)).filter(Boolean);
  return (
    <section aria-labelledby="hub-finder-title" className="border-y border-teal-100 bg-[oklch(0.98_0.015_192)] py-14 md:py-18">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Find your starting point</p>
          <h2 id="hub-finder-title" className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>What brings you here today?</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">Choose the area that fits best. Every Ability Village hub is listed below in the same order as the Community menu; select any card to open that hub directly.</p>
        </div>

        {(recentHubs.length > 0 || favoriteHubs.length > 0) && <div className="mx-auto mt-7 max-w-5xl rounded-2xl border border-teal-100 bg-white/85 p-4 shadow-sm"><div className="space-y-3">{favoriteHubs.length > 0 && <div className="flex flex-wrap items-center gap-2"><div className="mr-1"><p className="text-sm font-bold text-slate-900">Favorite hubs</p><span className="text-xs text-slate-500">Saved only on this device · drag to reorder</span></div>{favoriteHubs.map((hub, index) => hub && <div key={hub.id} draggable onDragStart={(event) => { event.dataTransfer.effectAllowed = "move"; setDraggedFavoriteId(hub.id); }} onDragEnd={() => setDraggedFavoriteId(null)} onDragOver={(event) => event.preventDefault()} onDrop={() => { if (draggedFavoriteId) moveFavoriteHub(draggedFavoriteId, hub.id); setDraggedFavoriteId(null); }} className={`inline-flex items-center rounded-full border border-amber-200 bg-amber-50 text-xs font-bold text-amber-900 transition-opacity ${draggedFavoriteId === hub.id ? "opacity-50" : ""}`}><GripVertical className="ml-1 h-3.5 w-3.5 text-amber-600" aria-hidden="true" /><Link href={hub.href} onClick={() => rememberHub(hub.id)} className="px-2 py-1.5 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">{hub.label}</Link><button type="button" aria-label={`Move ${hub.label} earlier`} disabled={index === 0} onClick={() => moveFavoriteByOffset(hub.id, -1)} className="p-1 text-amber-700 disabled:text-amber-200"><ChevronUp className="h-3.5 w-3.5" /></button><button type="button" aria-label={`Move ${hub.label} later`} disabled={index === favoriteHubs.length - 1} onClick={() => moveFavoriteByOffset(hub.id, 1)} className="mr-1 p-1 text-amber-700 disabled:text-amber-200"><ChevronDown className="h-3.5 w-3.5" /></button></div>)}<div className="ml-auto flex items-center gap-2"><button type="button" onClick={resetFavoriteHubsAlphabetically} className="rounded-lg px-2 py-1.5 text-xs font-bold text-teal-700 underline decoration-teal-200 underline-offset-2 transition-colors hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">Reset to alphabetical</button><button type="button" onClick={clearFavoriteHubs} className="rounded-lg px-2 py-1.5 text-xs font-bold text-slate-500 underline decoration-slate-300 underline-offset-2 transition-colors hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">Clear favorites</button></div></div>}{recentHubs.length > 0 && <div className="flex flex-wrap items-center gap-2"><p className="mr-1 text-sm font-bold text-slate-900">Recently visited</p><span className="mr-2 text-xs text-slate-500">Saved only on this device</span>{recentHubs.map((hub) => hub && <Link key={hub.id} href={hub.href} onClick={() => rememberHub(hub.id)} className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800 transition-colors hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">{hub.label}</Link>)}<button type="button" onClick={clearRecentHubs} className="ml-auto rounded-lg px-2 py-1.5 text-xs font-bold text-slate-500 underline decoration-slate-300 underline-offset-2 transition-colors hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">Clear recent hubs</button></div>}</div></div>}

        <div className="mt-8 grid gap-2 sm:grid-cols-3 lg:grid-cols-5" role="list" aria-label="Ability Village support hubs">
          {COMMUNITY_HUBS.map((hub) => {
            const Icon = hub.icon;
            const isFavorite = favoriteHubIds.includes(hub.id);
            return (
              <div key={hub.id} role="listitem" className="relative">
              <Link href={hub.href} aria-label={`Open ${hub.label} hub`} onClick={() => { rememberHub(hub.id); if (descriptionVariant) recordExperimentMetric.mutate({ variant: descriptionVariant, hubId: hub.id, metric: "open" }); }}
                className="group flex min-h-24 items-center gap-3 rounded-xl border border-white bg-white/70 p-3 pr-9 text-left shadow-sm transition-[transform,box-shadow,border-color,background-color] duration-150 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md motion-safe:active:scale-[0.98] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 motion-reduce:transform-none" style={{ borderLeftColor: hub.color, borderLeftWidth: "4px" }}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: hub.bg }}><Icon className="h-5 w-5" style={{ color: hub.color }} aria-hidden="true" /></span>
                <span className="min-w-0"><span className="block text-sm font-bold leading-tight text-slate-900">{hub.label}</span><span className="mt-1 block text-xs leading-snug text-slate-500">{descriptionVariant === "detailed" ? hub.description : hub.shortDescription}</span></span>
              </Link>
              <button type="button" aria-label={`${isFavorite ? "Remove" : "Add"} ${hub.label} ${isFavorite ? "from" : "to"} favorite hubs`} aria-pressed={isFavorite} onClick={() => toggleFavoriteHub(hub.id)} className={`absolute right-2 top-2 rounded-full p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${isFavorite ? "bg-amber-100 text-amber-700" : "bg-white/90 text-slate-400 hover:bg-amber-50 hover:text-amber-700"}`}><Star className="h-3.5 w-3.5" fill={isFavorite ? "currentColor" : "none"} aria-hidden="true" /></button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturedEpisodesSection() {
  const { data: episodes = [] } = trpc.podcastEpisodes.listFeatured.useQuery({ limit: 3 });
  const record = trpc.podcasts.recordEngagement.useMutation();
  if (!episodes.length) return null;
  return <section className="border-t border-teal-100 bg-[oklch(0.98_0.015_192)] py-16" aria-labelledby="featured-episodes-heading"><div className="container"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-teal-700"><Headphones className="h-4 w-4" />Podcast Library</p><h2 id="featured-episodes-heading" className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Featured Episodes</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Listen to selected, source-linked disability conversations directly from their publishers’ public feeds.</p></div><Link href="/podcasts" className="text-sm font-bold text-teal-700 underline">Explore all podcasts →</Link></div><div className="mt-7 grid gap-4 lg:grid-cols-3">{episodes.map((episode) => <article key={episode.id} className="flex min-h-[310px] flex-col rounded-2xl border border-teal-100 bg-white p-5 shadow-sm"><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{episode.showTitle}</p><h3 className="mt-2 text-xl font-bold leading-tight text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{episode.title}</h3><p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{episode.editorialSummary || episode.publisherSummary}</p>{episode.audioUrl && <div className="mt-4 rounded-xl bg-teal-50 p-3"><audio controls preload="metadata" className="w-full" aria-label={`Play ${episode.title}`} onPlay={() => record.mutate({ episodeId: episode.id, eventType: "listen" })}><source src={episode.audioUrl} type="audio/mpeg" />Your browser does not support audio playback.</audio><p className="mt-1 text-xs text-teal-900">Streams from the original publisher feed.</p></div>}<div className="mt-auto flex items-center gap-3 pt-4"><Link href={`/podcasts/${episode.showSlug}/episodes/${episode.slug}`} className="text-sm font-bold text-teal-700 underline">Episode details</Link><a href={episode.episodeUrl} target="_blank" rel="noreferrer" onClick={() => record.mutate({ episodeId: episode.id, eventType: "listen" })} className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-950">Publisher <ExternalLink className="h-3 w-3" /></a></div></article>)}</div></div></section>;
}

function PetitionCampaignNotice() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      setVisible(sessionStorage.getItem("ability-village-petition-notice-dismissed") !== "1");
    } catch {
      // Browser storage is optional; keep the notice available when it cannot be read.
    }
  }, []);

  const dismiss = () => {
    try {
      sessionStorage.setItem("ability-village-petition-notice-dismissed", "1");
    } catch {
      // Dismissal remains available for this rendered session when storage is unavailable.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return <aside aria-labelledby="petition-notice-heading" className="border-b-2 border-amber-400 bg-slate-950 text-white">
    <div className="container flex items-start gap-3 py-3 sm:items-center sm:py-3.5">
      <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-amber-300 sm:mt-0" aria-hidden="true" />
      <div className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-200">New: Dental Access petition</p>
          <p id="petition-notice-heading" className="mt-0.5 text-sm leading-5 text-white sm:text-base">Help make inclusive dental care easier to find for children and adults with disabilities.</p>
        </div>
        <Link href="/petiton_for_dental_care" className="mt-2 inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-amber-400 px-3.5 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:mt-0">Read &amp; sign <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
      <button type="button" onClick={dismiss} className="-mr-1 rounded-lg p-2 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Dismiss Dental Access petition notice"><X className="h-5 w-5" aria-hidden="true" /></button>
    </div>
  </aside>;
}

export default function Home() {
  // The useAuth hook provides authentication state.
  // To implement login/logout, call logout(), or start login from an event
  // handler: onClick={() => startLogin()} (imported from "@/const"). Never call
  // startLogin() during render (no href={startLogin()}) — it mints a one-time
  // nonce cookie and must run only at the moment of navigation.
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [searchQuery, setSearchQuery] = useState("");
  const [aiSearchOpen, setAiSearchOpen] = useState(false);
  const [aiInitialQuery, setAiInitialQuery] = useState("");
  const { data: homeContent } = trpc.siteContent.getPublic.useQuery({ page: "home" });
  const homeContentByKey = useMemo(
    () => Object.fromEntries((homeContent ?? []).map(block => [block.contentKey, block.value])),
    [homeContent],
  );
  const heroContent = {
    titlePrefix: homeContentByKey["home.hero.titlePrefix"] ?? "Your Trusted Source for",
    titleHighlight: homeContentByKey["home.hero.titleHighlight"] ?? "Answers, Resources",
    titleSuffix: homeContentByKey["home.hero.titleSuffix"] ?? "and Support",
    description: homeContentByKey["home.hero.description"] ?? "Ability Village is the world's most comprehensive disability and special needs support hub — connecting families, caregivers, veterans, and self-advocates with the answers and resources they need across 100+ countries.",
    image: homeContentByKey["home.hero.image"] ?? "/manus-storage/hero-main_4305d6b6.jpg",
  };
  const heroImageChoice = getHomeHeroImageChoice(heroContent.image);

  // Compute per-state/province listing counts for the map badges
  const stateCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const l of listings) {
      if ((l.region === "usa" || l.region === "canada") && l.state) {
        // state field uses 2-letter abbreviations (NY, CA, ON, BC…)
        const key = l.state.trim().toUpperCase();
        if (key.length === 2 || key.length === 3) {
          counts[key] = (counts[key] ?? 0) + 1;
        }
      }
    }
    return counts;
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        description="Trusted disability support for families, caregivers & veterans. Find professionals, resource packs, and guides for 120+ conditions across 100+ countries."
        url="/"
        keywords="disability support, special needs resources, autism, ADHD, cerebral palsy, disability professionals directory"
      />
      <Header />

      <main className="flex-1 min-w-0 max-w-full overflow-x-hidden pt-[88px]">
        <PetitionCampaignNotice />
        {/* -- HERO -- */}
        <section className="relative flex min-h-[600px] w-full max-w-full items-center overflow-hidden lg:min-h-[680px]">
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src={heroContent.image}
              alt={heroImageChoice?.alt ?? "Ability Village community support"}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center"
              style={{
                objectPosition: heroImageChoice?.objectPosition,
                transform: heroImageChoice?.transform,
              }}
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, oklch(0.30 0.10 192 / 0.90) 0%, oklch(0.30 0.10 192 / 0.72) 50%, oklch(0.30 0.10 192 / 0.30) 100%)" }} />
          </div>

          <div className="relative container py-6 sm:py-12 lg:py-14">
            <div className="max-w-2xl">
              {/* Region badges */}
             <div className="mb-4 hidden flex-wrap gap-2 sm:flex">
                {[
                  { label: "🇺🇸 USA", href: "/directory?region=usa" },
                  { label: "🇨🇦 Canada", href: "/directory?region=canada" },
                  { label: "🇬🇧 UK", href: "/directory?region=uk" },
                  { label: "🇪🇺 Europe", href: "/directory?region=europe" },
                  { label: "🌍 Africa", href: "/directory?region=africa" },
                  { label: "🌎 South America", href: "/directory?region=south-america" },
                  { label: "Middle East", href: "/directory?region=middle-east", usesCrescentStarMarker: true },
                  { label: "🌏 Asia-Pacific", href: "/directory?region=asia-pacific" },
                ].map(({ label, href, usesCrescentStarMarker }) => (
                  <Link
                    key={label}
                    href={href}
                    className="text-xs font-semibold px-3 py-1 rounded-full text-white transition-all duration-200 hover:scale-105 hover:brightness-110 cursor-pointer"
                    style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.7)", backdropFilter: "blur(4px)" }}
                  >
                    {usesCrescentStarMarker && <img src="/manus-storage/middle-east-crescent-star-marker_65502aed.webp" alt="" aria-hidden="true" className="mr-1 inline-block h-3.5 w-3.5 rounded-full object-cover align-text-bottom" />}{label}
                  </Link>
                ))}
             </div>

              <h1 className="mb-4 text-4xl font-bold leading-[1.05] text-white md:text-5xl lg:text-[3.25rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
                {heroContent.titlePrefix}{" "}
                <span style={{ color: "oklch(0.88 0.12 55)" }}>{heroContent.titleHighlight}</span>{" "}
                {heroContent.titleSuffix}
              </h1>
              <p className="mb-5 text-base leading-relaxed text-gray-200 md:text-lg">
                {heroContent.description}
              </p>

              <nav aria-label="Homepage starting points" className="relative z-20 mb-4 flex flex-wrap items-start gap-3">
                <details className="group relative w-full sm:w-auto">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-xl bg-[oklch(0.72_0.15_55)] px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[oklch(0.68_0.15_55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-900 [&::-webkit-details-marker]:hidden">
                    <Star className="h-4 w-4" aria-hidden="true" />
                    Start Here
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="absolute left-0 top-[calc(100%+0.5rem)] z-30 w-full min-w-[300px] overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl sm:w-[390px]">
                    <Link href="/start-with-your-situation" className="flex items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-orange-50 focus:outline-none focus-visible:bg-orange-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-600">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-extrabold text-orange-800">1</span>
                      <span><span className="block text-sm font-bold text-slate-950">Start Here — General</span><span className="mt-0.5 block text-xs leading-5 text-slate-600">Choose a first step based on your situation.</span></span>
                    </Link>
                    <div className="mx-4 border-t border-slate-100" />
                    {HERO_START_HERE_HUBS.map((hub, index) => (
                      <Link key={hub.href} href={hub.href} className="flex items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-teal-50 focus:outline-none focus-visible:bg-teal-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-extrabold text-teal-800">{index + 2}</span>
                        <span><span className="block text-sm font-bold text-slate-950">{hub.label}</span><span className="mt-0.5 block text-xs leading-5 text-slate-600">{hub.detail}</span></span>
                      </Link>
                    ))}
                    <div className="mx-4 border-t border-slate-100" />
                    <Link href="/community" className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-bold text-teal-800 underline underline-offset-4 hover:bg-teal-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700">Explore all community hubs <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  </div>
                </details>
                <Link href="/directory#why-use-this-directory" className="group flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/35 bg-slate-950/25 px-4 py-2.5 text-white backdrop-blur-sm transition-colors hover:bg-slate-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-900">
                  <span><span className="block text-sm font-bold">Why use this directory?</span><span className="mt-0.5 block text-xs leading-snug text-white/80">See how location, published details, and privacy work.</span></span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-amber-200 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </nav>

              {/* AI-powered search bar */}
              <form
                onSubmit={(e) => { e.preventDefault(); if (searchQuery.trim()) { setAiInitialQuery(searchQuery); setAiSearchOpen(true); } }}
                className="mb-5 flex flex-col gap-3 sm:flex-row"
              >
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search conditions, professionals, resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => { if (!searchQuery) { setAiInitialQuery(""); setAiSearchOpen(true); } }}
                    className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 bg-white text-sm font-medium focus:outline-none focus:ring-2 shadow-lg cursor-pointer"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                >
                  <Search className="h-4 w-4" />
                  Search Directory
                </button>
              </form>

              {/* Quick links */}
              <div className="flex flex-wrap gap-2">
                <span className="text-gray-300 text-sm">Popular:</span>
                {["Autism", "ADHD", "Down Syndrome", "Cerebral Palsy", "Caregivers"].map((term) => (
                  <Link
                    key={term}
                    href={`/directory?q=${encodeURIComponent(term)}`}
                    className="text-sm px-3 py-1 rounded-full text-white border border-white/30 hover:bg-white/20 transition-colors"
                  >
                    {term}
                  </Link>
                ))}
              </div>
              {/* What's happening this week — awareness banner */}
              {(() => {
                const weekEvents = getThisWeekAwarenessEvents();
                if (weekEvents.length === 0) return null;
                const primary = weekEvents[0];
                const extra = weekEvents.length - 1;
                return (
                  <div className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.25)", backdropFilter: "blur(8px)", border: "1px solid oklch(0.72 0.08 192 / 0.4)" }}>
                    <span className="text-lg flex-shrink-0">{primary.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <span className="text-white/70 text-xs uppercase tracking-wide font-semibold">This week: </span>
                      <Link href={primary.href} className="text-white font-semibold hover:underline">
                        {primary.name}
                      </Link>
                      {extra > 0 && (
                        <span className="text-white/60 text-xs ml-2">+{extra} more awareness event{extra > 1 ? "s" : ""}</span>
                      )}
                    </div>
                    <Link
                      href={primary.href}
                      className="flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg text-white transition-all hover:bg-white/20"
                      style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                    >
                      Learn more →
                    </Link>
                  </div>
                );
              })()}
           </div>
         </div>
       </section>

        {/* -- ABILITY VILLAGE START HERE + DIRECTORY PURPOSE -- */}
        <section className="border-b border-teal-100 bg-[oklch(0.98_0.015_192)] py-12" aria-labelledby="directory-start-heading">
          <div className="container max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-teal-800">Ability Village Start Here</p>
                <h2 id="directory-start-heading" className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Find the next helpful step</h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-slate-700">Begin with your situation, then follow a clear path to condition information, published professionals, or practical support resources. Every path stays within Ability Village.</p>
              </div>
              <nav aria-label="Ability Village Start Here options" className="grid gap-3 sm:grid-cols-3">
                <Link href="/conditions" className="group border border-teal-200 bg-white p-5 text-left transition-colors hover:border-teal-500 hover:bg-teal-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/25">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal-800">01 · Understand</p>
                  <p className="mt-2 text-base font-bold text-slate-950">Find a condition</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Read plain-language condition information and see related resources.</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-800 underline underline-offset-4">Browse conditions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
                <Link href="/directory" className="group border border-teal-200 bg-white p-5 text-left transition-colors hover:border-teal-500 hover:bg-teal-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/25">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal-800">02 · Connect</p>
                  <p className="mt-2 text-base font-bold text-slate-950">Find professionals</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Use the Full Directory and select an exact location when you are ready to narrow results.</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-800 underline underline-offset-4">Browse professionals <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
                <Link href="/resources" className="group border border-teal-200 bg-white p-5 text-left transition-colors hover:border-teal-500 hover:bg-teal-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/25">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal-800">03 · Build support</p>
                  <p className="mt-2 text-base font-bold text-slate-950">Explore resources</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Find guides, caregiver support, rights information, and community pathways.</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-800 underline underline-offset-4">Explore resources <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </nav>
            </div>
            <div className="mt-5 border-t border-teal-100 pt-5">
              <Link href="/directory#why-use-this-directory" className="group inline-flex items-start gap-3 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/25">
                <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-slate-700" />
                <span><span className="block text-sm font-bold text-slate-950">Why use this directory?</span><span className="mt-1 block text-sm leading-6 text-slate-600">Learn how published provider details, exact geographic scope, and direct confirmation help you use the Full Directory responsibly.</span><span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-slate-800 underline underline-offset-4">How the directory works <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></span>
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="gardening-home-heading" className="border-b border-emerald-100 bg-[linear-gradient(120deg,#f4fbf4,#fff9ea)] py-12 sm:py-16">
          <div className="container max-w-6xl">
            <div className="grid gap-6 rounded-3xl border border-emerald-200 bg-white/85 p-6 shadow-sm sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800"><Sprout className="h-7 w-7" aria-hidden="true" /></span>
              <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">New community resource</p><h2 id="gardening-home-heading" className="mt-2 font-serif text-2xl font-bold text-slate-950 sm:text-3xl">Gardening for Every Ability — with Gardens4Us</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">Start a small garden with flexible, accessible ideas, a device-saved Pop-Up Garden Checklist, and a pathway into the Gardens4Us Community Hub for gardeners, supporters, and creators.</p></div>
              <Link href="/gardening" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2">Explore gardening <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        {/* -- PROFESSIONALS NEAR ME WIDGET -- */}
        <div className="bg-white border-b border-gray-100 py-8">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-5">
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Find Professionals Near You
                </h2>
                <p className="text-gray-500 text-sm mt-1">Search by condition, specialty, and location</p>
              </div>
              <ProfessionalsNearMeWidget />
            </div>
          </div>
        </div>

        {/* -- GUIDED START -- */}
        <section className="bg-[oklch(0.98_0.02_80)] py-10">
          <div className="container max-w-6xl"><StartWithSituation compact /></div>
        </section>

        {/* -- TRUSTED PARTNERS & ORGANIZATIONS -- */}
        <div className="max-w-full overflow-hidden border-b border-gray-100 bg-white py-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 text-center mb-5">
            Trusted Organizations &amp; Resources Referenced on This Site
          </p>
          {/* Auto-scrolling logo carousel */}
          <div className="relative w-full max-w-full overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, white, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, white, transparent)" }} />
            <div className="flex w-max max-w-none items-center gap-12 animate-org-scroll hover:[animation-play-state:paused]" style={{ willChange: "transform" }}>
              {([
                { name: "CDC", full: "Centers for Disease Control & Prevention", url: "https://www.cdc.gov/ncbddd", logo: "/manus-storage/cdc-logo_02604bc6.png", bgWhite: false },
                { name: "NIH", full: "National Institutes of Health", url: "https://www.nih.gov", logo: "/manus-storage/nih-logo_d167bd3f.png", bgWhite: false },
                { name: "VA", full: "U.S. Dept. of Veterans Affairs", url: "https://www.va.gov", logo: "/manus-storage/va-logo-user-optimized_4d45df17.webp", bgWhite: false },
                { name: "WHO", full: "World Health Organization", url: "https://www.who.int/health-topics/disability", logo: "/manus-storage/who-logo_b2d7337c.png", bgWhite: false },
                { name: "The Arc", full: "The Arc — Intellectual & Developmental Disabilities", url: "https://thearc.org", logo: "/manus-storage/arc-logo_53f240a3.png", bgWhite: false },
                { name: "ASA", full: "Autism Society of America", url: "https://autismsociety.org", logo: "/manus-storage/asa-logo_aa7fe0ec.png", bgWhite: false },
                { name: "PSI", full: "Postpartum Support International", url: "https://www.postpartum.net", logo: "/manus-storage/psi-logo_83349015.png", bgWhite: false },
                { name: "FASD United", full: "FASD United", url: "https://fasdunited.org", logo: "/manus-storage/fasd-united-logo-user-optimized_c08be8c2.webp", bgWhite: false },
                { name: "DREDF", full: "Disability Rights Education & Defense Fund", url: "https://dredf.org", logo: "/manus-storage/dredf-logo_027712f6.svg", bgWhite: false },
                { name: "NDSS", full: "National Down Syndrome Society", url: "https://www.ndss.org", logo: "/manus-storage/ndss-logo_407f6f6b.png", bgWhite: false },
                { name: "NCSA", full: "National Center for Special Education Advocacy", url: "https://www.ncsautism.org/", logo: "/manus-storage/ncsa-logo_384d3eb8.svg", bgWhite: false },
                { name: "NYADD", full: "New York Alliance for Developmental Disabilities", url: "https://www.nyadd.net", logo: "/manus-storage/nyadd-logo_13a8895d.svg", bgWhite: false },
                // Duplicate set for seamless loop
                { name: "CDC", full: "Centers for Disease Control & Prevention", url: "https://www.cdc.gov/ncbddd", logo: "/manus-storage/cdc-logo_02604bc6.png", bgWhite: false },
                { name: "NIH", full: "National Institutes of Health", url: "https://www.nih.gov", logo: "/manus-storage/nih-logo_d167bd3f.png", bgWhite: false },
                { name: "VA", full: "U.S. Dept. of Veterans Affairs", url: "https://www.va.gov", logo: "/manus-storage/va-logo-user-optimized_4d45df17.webp", bgWhite: false },
                { name: "WHO", full: "World Health Organization", url: "https://www.who.int/health-topics/disability", logo: "/manus-storage/who-logo_b2d7337c.png", bgWhite: false },
                { name: "The Arc", full: "The Arc — Intellectual & Developmental Disabilities", url: "https://thearc.org", logo: "/manus-storage/arc-logo_53f240a3.png", bgWhite: false },
                { name: "ASA", full: "Autism Society of America", url: "https://autismsociety.org", logo: "/manus-storage/asa-logo_aa7fe0ec.png", bgWhite: false },
                { name: "PSI", full: "Postpartum Support International", url: "https://www.postpartum.net", logo: "/manus-storage/psi-logo_83349015.png", bgWhite: false },
                { name: "FASD United", full: "FASD United", url: "https://fasdunited.org", logo: "/manus-storage/fasd-united-logo-user-optimized_c08be8c2.webp", bgWhite: false },
                { name: "DREDF", full: "Disability Rights Education & Defense Fund", url: "https://dredf.org", logo: "/manus-storage/dredf-logo_027712f6.svg", bgWhite: false },
                { name: "NDSS", full: "National Down Syndrome Society", url: "https://www.ndss.org", logo: "/manus-storage/ndss-logo_407f6f6b.png", bgWhite: false },
                { name: "NCSA", full: "National Center for Special Education Advocacy", url: "https://www.ncsautism.org/", logo: "/manus-storage/ncsa-logo_384d3eb8.svg", bgWhite: false },
                { name: "NYADD", full: "New York Alliance for Developmental Disabilities", url: "https://www.nyadd.net", logo: "/manus-storage/nyadd-logo_13a8895d.svg", bgWhite: false },
              ] as { name: string; full: string; url: string; logo: string; bgWhite: boolean }[]).map(({ name, full, url, logo }, i) => (
                <div key={`${name}-${i}`} className="group relative flex-shrink-0 flex flex-col items-center gap-2">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 transition-all duration-200 group-hover:-translate-y-1"
                    title={full}
                  >
                    {/* Logo container — white pill with drop shadow */}
                    <div className="h-12 w-32 flex items-center justify-center rounded-xl bg-white border border-gray-100 shadow-sm px-3 group-hover:shadow-md transition-shadow duration-200">
                      <img
                        src={logo}
                        alt={`${name} logo`}
                        className="max-h-8 max-w-[110px] w-auto object-contain"
                        onError={(e) => {
                          // Fallback: show text abbreviation if logo fails to load
                          const target = e.currentTarget;
                          target.style.display = "none";
                          const parent = target.parentElement;
                          if (parent && !parent.querySelector(".logo-fallback")) {
                            const span = document.createElement("span");
                            span.className = "logo-fallback text-sm font-bold";
                            span.style.color = "oklch(0.48 0.12 192)";
                            span.textContent = name;
                            parent.appendChild(span);
                          }
                        }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 text-center max-w-[120px] leading-tight">{name}</span>
                  </a>
                  {/* Hover tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-gray-900 text-white text-xs rounded-xl px-3 py-2.5 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none z-50 text-center leading-relaxed">
                    <div className="font-semibold mb-0.5">{full}</div>
                    <div className="text-gray-300 text-[11px]">{{
                      "CDC": "U.S. government agency protecting public health, including disability and developmental tracking programs.",
                      "NIH": "World's largest biomedical research agency, funding studies on disabilities, rare diseases, and treatments.",
                      "VA": "U.S. federal agency providing benefits, healthcare, and support services to military veterans.",
                      "WHO": "UN agency coordinating international public health, including global disability inclusion programs.",
                      "The Arc": "Largest U.S. nonprofit advocating for and serving people with intellectual and developmental disabilities.",
                      "ASA": "National organization supporting autistic people and their families through advocacy, education, and community.",
                      "PSI": "Global nonprofit supporting people affected by postpartum depression, anxiety, and related perinatal disorders.",
                      "NOFAS": "Leading organization raising awareness and supporting individuals and families affected by FASD.",
                      "DREDF": "National civil rights law and policy center advancing the rights of people with disabilities.",
                      "NDSS": "Advocacy organization improving lives of people with Down syndrome through research, education, and advocacy.",
                      "NCSA": "Organization providing advocacy, resources, and support for families navigating special needs services.",
                      "NYADD": "New York-based organization promoting independent living and self-determination for people with disabilities.",
                    }[name] ?? "Trusted organization referenced throughout Ability Village."}</div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* -- STATS BAR -- */}
        <div style={{ backgroundColor: "oklch(0.48 0.12 192)" }} className="py-6">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{value}</div>
                  <div className="text-sm text-teal-100 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <HomepageHubFinder />

        {/* -- WHAT WE COVER -- */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
          <div className="container">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Everything in One Place</span>
              </div>
              <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                What Ability Village Covers
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                We're more than a directory. Ability Village is a comprehensive hub for every aspect of the disability and special needs journey — from finding the right dentist to understanding your legal rights.
              </p>
            </div>

            {/* Row 1: Featured wide + 2 stacked */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
              {/* Wide featured card — full height image fill */}
              <Link href={serviceAreas[0].href} className="lg:col-span-3 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1" style={{ minHeight: "300px" }}>
                <div className="absolute inset-0">
                  <img src={serviceAreas[0].image} alt={serviceAreas[0].title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
                </div>
                <div className="relative h-full flex flex-col justify-between p-6" style={{ minHeight: "300px" }}>
                  <span className="self-start text-xs font-semibold px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: serviceAreas[0].color }}>{serviceAreas[0].badge}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{serviceAreas[0].title}</h3>
                    <p className="text-gray-200 text-sm leading-relaxed mb-4">{serviceAreas[0].desc}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
                      Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
              {/* 2 stacked cards */}
              <div className="lg:col-span-2 grid grid-rows-2 gap-6">
                {[serviceAreas[1], serviceAreas[2]].map(({ icon: Icon, title, desc, href, image, badge, color }) => (
                  <Link key={title} href={href} className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="relative h-full min-h-[120px] overflow-hidden">
                      <img src={image} alt={title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                      <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="font-bold text-white text-base mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/80">
                          Learn more <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Row 2: 3 equal cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {[serviceAreas[3], serviceAreas[4], serviceAreas[5]].map(({ icon: Icon, title, desc, href, image, badge, color }) => (
                <Link key={title} href={href} className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-52 overflow-hidden">
                    <img src={image} alt={title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}15` }}>
                        <Icon className="h-4 w-4" style={{ color }} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                        <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold" style={{ color }}>
                      <span>Learn more</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Row 3: 4 cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {serviceAreas.slice(6, 10).map(({ icon: Icon, title, desc, href, image, badge, color }) => (
                <Link key={title} href={href} className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-40 overflow-hidden">
                    <img src={image} alt={title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute top-3 left-3 text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-sm text-gray-900 mb-1 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{desc}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Row 4: AT + Housing, Funding, Education, Planning Ahead — 5 cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-6">
              {serviceAreas.slice(10).map(({ icon: Icon, title, desc, href, image, badge, color }) => (
                <Link key={title} href={href} className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-40 overflow-hidden">
                    <img src={image} alt={title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute top-3 left-3 text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                        <Icon className="h-3 w-3" style={{ color }} />
                      </div>
                      <h3 className="font-bold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* -- REGIONS -- */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.48 0.12 192)" }}>International Coverage</span>
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
              </div>
              <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Supporting 100+ Countries Worldwide
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Whether you're in New York, Toronto, London, Berlin, Nairobi, São Paulo, Dubai, or Sydney — Ability Village has resources tailored to your country's systems, laws, and services.
              </p>
            </div>

            {/* Interactive world map */}
            <div className="mb-8">
              <ChunkErrorBoundary>
                <Suspense fallback={
                  <div className="w-full h-64 rounded-2xl bg-gray-100 flex items-center justify-center">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <span className="animate-pulse">🌍</span> Loading map…
                    </div>
                  </div>
                }>
                  <WorldMap />
                </Suspense>
              </ChunkErrorBoundary>
            </div>

            {/* North America detail map — clickable US states + Canadian provinces */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="regions-grid">
              {regions.map(({ flag, name, desc, href, usesCrescentStarMarker }) => (
                <Link
                  key={name}
                  href={href}
                  className="group p-6 rounded-2xl border-2 border-gray-100 hover:border-[oklch(0.48_0.12_192)] bg-white hover:bg-[oklch(0.97_0.02_192)] transition-all duration-300 text-center"
                >
                  <div className="mb-3 flex h-12 items-center justify-center text-5xl">{usesCrescentStarMarker ? <img src="/manus-storage/middle-east-crescent-star-marker_65502aed.webp" alt="" aria-hidden="true" className="h-12 w-12 rounded-full object-cover" /> : flag}</div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                    Browse resources <ChevronRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* -- CONDITIONS QUICK ACCESS -- */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                  <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Conditions Library</span>
                </div>
                <h2 className="text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Browse 120+ Conditions
                </h2>
              </div>
              <Link href="/conditions" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                View all conditions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-3">
              {conditionNames.map((condition) => (
                <Link
                  key={condition}
                  href={`/conditions#${condition.toLowerCase().replace(/\s+/g, "-")}`}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-gray-200 text-gray-700 hover:border-[oklch(0.48_0.12_192)] hover:text-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.97_0.02_192)] transition-all duration-200"
                >
                  {condition}
                </Link>
              ))}
              <Link
                href="/conditions"
                className="px-4 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                + 93 more →
              </Link>
            </div>
          </div>
        </section>

        {/* -- HUB DEEP DIVES -- */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Popular guides and tools</span>
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              </div>
              <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Practical next steps, in one place
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto text-sm">
                Start with a focused guide or tool when you already know the kind of help you want. Use the hub grid above when you want to browse the full topic area.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Funding Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192 / 0.08), oklch(0.48 0.12 192 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      <DollarSign className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Funding & Grants Resource Hub</h3>
                      <p className="text-xs text-gray-500">8 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "Federal Benefits (SSI, SSDI, Medicaid)", href: "/funding/federal" },
                    { label: "State-by-State Funding Guide", href: "/funding/states" },
                    { label: "ABLE Accounts & Special Needs Trusts", href: "/funding/able-trusts" },
                    { label: "Medicaid Waivers", href: "/funding/waivers" },
                    { label: "Grants Database", href: "/funding/grants" },
                    { label: "Canadian Provinces Funding", href: "/funding/canada" },
                    { label: "UK & Europe Benefits", href: "/funding/uk-europe" },
                    { label: "International Funding", href: "/funding/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.48_0.12_192)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.48_0.12_192)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/funding" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                    View Funding Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Education Resource Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.60 0.15 30 / 0.08), oklch(0.60 0.15 30 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.60 0.15 30)" }}>
                      <GraduationCap className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Education Resource Hub</h3>
                      <p className="text-xs text-gray-500">7 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "Early Intervention (Birth–3)", href: "/education/early-intervention" },
                    { label: "IEP Guide", href: "/education/iep" },
                    { label: "504 Plan Guide", href: "/education/504-plan" },
                    { label: "College & Higher Education", href: "/education/college" },
                    { label: "Vocational Training", href: "/education/vocational" },
                    { label: "Homeschooling with Disabilities", href: "/education/homeschooling" },
                    { label: "International Education Rights", href: "/education/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.60_0.15_30)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.60_0.15_30)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/education" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.60 0.15 30)" }}>
                    View Education Resource Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Veterans Resource Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.45 0.12 260 / 0.08), oklch(0.45 0.12 260 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.45 0.12 260)" }}>
                      <Medal className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Veterans Resource Hub</h3>
                      <p className="text-xs text-gray-500">9 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "VA Disability Benefits", href: "/veterans/benefits" },
                    { label: "Mental Health & PTSD", href: "/veterans/mental-health" },
                    { label: "Housing & Independent Living", href: "/veterans/housing" },
                    { label: "Employment & Vocational Rehab", href: "/veterans/employment" },
                    { label: "Transportation & Mobility", href: "/veterans/transportation" },
                    { label: "Legal Aid & Advocacy", href: "/veterans/legal" },
                    { label: "Women Veterans", href: "/veterans/women" },
                    { label: "Veteran Caregivers", href: "/veterans/caregivers" },
                    { label: "International Veterans", href: "/veterans/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.45_0.12_260)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.45_0.12_260)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/veterans" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.45 0.12 260)" }}>
                    View Veterans Resource Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Parents Resource Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.72 0.15 55 / 0.08), oklch(0.72 0.15 55 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                      <Baby className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Parents Resource Hub</h3>
                      <p className="text-xs text-gray-500">8 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "Newly Diagnosed Guide", href: "/parents/newly-diagnosed" },
                    { label: "School Rights & IEP", href: "/parents/school-rights" },
                    { label: "Therapy & Treatment", href: "/parents/therapy" },
                    { label: "Financial Assistance", href: "/parents/financial" },
                    { label: "Emotional Support & Self-Care", href: "/parents/emotional" },
                    { label: "Siblings Support", href: "/parents/siblings" },
                    { label: "Single Parents", href: "/parents/single-parents" },
                    { label: "International Resources", href: "/parents/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.72_0.15_55)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.72_0.15_55)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/parents" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.72 0.15 55)" }}>
                    View Parents Resource Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Caregivers Resource Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.55 0.15 140 / 0.08), oklch(0.55 0.15 140 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140)" }}>
                      <HandHeart className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Caregivers Resource Hub</h3>
                      <p className="text-xs text-gray-500">8 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "Family Caregiver Guide", href: "/caregivers/family" },
                    { label: "Professional Caregivers", href: "/caregivers/professional" },
                    { label: "Burnout Prevention", href: "/caregivers/burnout" },
                    { label: "Respite Care", href: "/caregivers/respite" },
                    { label: "Legal & Financial Rights", href: "/caregivers/legal-financial" },
                    { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs" },
                    { label: "End of Life Planning", href: "/caregivers/end-of-life" },
                    { label: "International Caregiver Resources", href: "/caregivers/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.55_0.15_140)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.55_0.15_140)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/caregivers" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.55 0.15 140)" }}>
                    View Caregivers Resource Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Housing Resource Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.55 0.15 140 / 0.08), oklch(0.55 0.15 140 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140)" }}>
                      <HomeIcon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Resource Hub</h3>
                      <p className="text-xs text-gray-500">8 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "Section 8 & HUD Vouchers", href: "/housing/section-8" },
                    { label: "Supported Living", href: "/housing/supported-living" },
                    { label: "Group Homes", href: "/housing/group-homes" },
                    { label: "Home Modifications & Grants", href: "/housing/modifications" },
                    { label: "Senior Housing", href: "/housing/senior" },
                    { label: "Aging Out of Foster Care", href: "/housing/aging-out" },
                    { label: "Veteran Housing", href: "/housing/veterans" },
                    { label: "International Housing", href: "/housing/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.55_0.15_140)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.55_0.15_140)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/housing" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.55 0.15 140)" }}>
                    View Housing Resource Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Second row: Foster Care, Advocates, Self-Advocates */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {/* Foster Care Resource Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.65 0.15 10 / 0.08), oklch(0.65 0.15 10 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.65 0.15 10)" }}>
                      <Heart className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Foster Care Resource Hub</h3>
                      <p className="text-xs text-gray-500">8 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "Becoming a Foster Parent", href: "/foster-care/foster-parents" },
                    { label: "Children with Disabilities in Care", href: "/foster-care/children-disabilities" },
                    { label: "Financial Support for Foster Families", href: "/foster-care/financial" },
                    { label: "Foster Care Agencies", href: "/foster-care/agencies" },
                    { label: "Transition & Aging Out", href: "/foster-care/transition" },
                    { label: "Legal Rights in Foster Care", href: "/foster-care/legal" },
                    { label: "Adoption from Foster Care", href: "/foster-care/adoption" },
                    { label: "International Foster Care", href: "/foster-care/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.65_0.15_10)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.65_0.15_10)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/foster-care" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.65 0.15 10)" }}>
                    View Foster Care Resource Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Advocates Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.55 0.15 260 / 0.08), oklch(0.55 0.15 260 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 260)" }}>
                      <Scale className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Advocates Hub</h3>
                      <p className="text-xs text-gray-500">6 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "ADA Rights & Accommodations", href: "/advocates/ada" },
                    { label: "IEP Advocacy", href: "/advocates/iep" },
                    { label: "Legal Aid & Disability Law", href: "/advocates/legal-aid" },
                    { label: "Employment Rights", href: "/advocates/employment" },
                    { label: "Housing Rights", href: "/advocates/housing" },
                    { label: "International Disability Rights", href: "/advocates/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.55_0.15_260)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.55_0.15_260)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/advocates" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.55 0.15 260)" }}>
                    View Advocates Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Self-Advocates Resource Hub */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="p-5 border-b border-gray-50" style={{ background: "linear-gradient(135deg, oklch(0.60 0.15 30 / 0.08), oklch(0.60 0.15 30 / 0.03))" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.60 0.15 30)" }}>
                      <UserCheck className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Self-Advocates Resource Hub</h3>
                      <p className="text-xs text-gray-500">7 detailed guides</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    { label: "Know Your Rights", href: "/self-advocates/rights" },
                    { label: "Employment & Workplace", href: "/self-advocates/employment" },
                    { label: "Housing & Independent Living", href: "/self-advocates/housing" },
                    { label: "Healthcare & Insurance", href: "/self-advocates/healthcare" },
                    { label: "College & Higher Education", href: "/self-advocates/college" },
                    { label: "Voting Rights", href: "/self-advocates/voting" },
                    { label: "International Resources", href: "/self-advocates/international" },
                  ].map(({ label, href }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-[oklch(0.60_0.15_30)] transition-colors group">
                      <ChevronRight className="h-3 w-3 text-gray-300 group-hover:text-[oklch(0.60_0.15_30)]" />
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link href="/self-advocates" className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "oklch(0.60 0.15 30)" }}>
                    View Self-Advocates Resource Hub <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -- FEATURED: DENTISTRY + TECHNOLOGY -- */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Dentistry */}
              <div className="relative rounded-2xl overflow-hidden group">
                <img src="/manus-storage/section-dentistry_f5baa58d.jpg" alt="Inclusive dentistry" loading="lazy" decoding="async" className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-center gap-2 mb-3">
                    <Smile className="h-5 w-5 text-orange-300" />
                    <span className="text-orange-300 text-sm font-semibold uppercase tracking-wide">Inclusive Dentistry</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Every Smile Deserves Expert, Compassionate Care
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    Find sensory-friendly dental practices, sedation dentistry specialists, and oral health resources designed for people with disabilities.
                  </p>
                  <Link href="/dentistry" className="inline-flex items-center gap-2 text-sm font-semibold text-white px-4 py-2 rounded-lg w-fit transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                    Find a Dentist <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Technology */}
              <div className="relative rounded-2xl overflow-hidden group">
                <img src="/manus-storage/section-technology_8c889e01.jpg" alt="Assistive technology" loading="lazy" decoding="async" className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-center gap-2 mb-3">
                    <Cpu className="h-5 w-5 text-teal-300" />
                    <span className="text-teal-300 text-sm font-semibold uppercase tracking-wide">Assistive Technology</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Technology That Empowers Independence
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    AAC devices, hearing aids, vision aids, mobility tools, apps, and smart home solutions — curated for the disability community.
                  </p>
                  <Link href="/technology" className="inline-flex items-center gap-2 text-sm font-semibold text-white px-4 py-2 rounded-lg w-fit transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    Explore Technology <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -- VETERANS + FOSTER CARE -- */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <img src="/manus-storage/section-veterans_7db60993.jpg" alt="Veterans with disabilities" loading="lazy" decoding="async" className="w-full rounded-2xl shadow-lg object-cover h-80" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.45 0.12 260)" }} />
                  <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.45 0.12 260)" }}>Veterans Support</span>
                </div>
                <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Serving Those Who Served
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Veterans with disabilities deserve specialized support. Ability Village connects veterans to VA benefits, disability compensation programs, adaptive sports, mental health resources, and veteran-specific disability organizations across the USA, Canada, and the UK.
                </p>
                <ul className="space-y-3 mb-8">
                  {["VA Disability Benefits & Claims", "PTSD & Mental Health Support", "Adaptive Sports & Recreation", "Veteran Caregiver Programs", "Housing & Independent Living"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                      <CheckCircle className="h-5 w-5 flex-shrink-0" style={{ color: "oklch(0.45 0.12 260)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/veterans" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.45 0.12 260)" }}>
                  Veterans Resources <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* -- FOSTER CARE -- */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.65 0.15 10)" }} />
                  <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.65 0.15 10)" }}>Foster Care</span>
                </div>
                <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Every Child Deserves a Champion
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Children with disabilities in the foster care system face unique challenges. Ability Village provides resources for foster parents, agencies, social workers, and advocates to ensure these children receive the support, stability, and specialized care they deserve.
                </p>
                <ul className="space-y-3 mb-8">
                  {["Finding Foster Families for Children with Disabilities", "Training & Support for Foster Parents", "IEP & Educational Advocacy in Foster Care", "Transition Planning for Aging Out", "Foster Care Agencies by Region"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                      <CheckCircle className="h-5 w-5 flex-shrink-0" style={{ color: "oklch(0.65 0.15 10)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/foster-care" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.65 0.15 10)" }}>
                  Foster Care Resources <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div>
                <img src="/manus-storage/section-foster-care_3706788a.jpg" alt="Foster care support" loading="lazy" decoding="async" className="w-full rounded-2xl shadow-lg object-cover h-80" />
              </div>
            </div>
          </div>
        </section>

        {/* -- FREE TOOLS -- */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>100% Free</span>
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              </div>
              <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Free Tools for Families & Therapists
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto text-sm">
                Practical tools built specifically for the disability community — no account required for most features.
              </p>
            </div>

            {/* Tier 1 Tools */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "oklch(0.72 0.15 55)" }}>Research & Discovery</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { href: "/compare", emoji: "⚖️", title: "Condition Comparison", desc: "Compare 2–3 conditions side by side across symptoms, treatments, financial benefits, and school rights.", tags: ["Side-by-Side", "5 Categories", "120+ Conditions"] },
                  { href: "/toolkit", emoji: "🧰", title: "My Disability Toolkit", desc: "5-question quiz → personalized dashboard of curated resources, hubs, and funding guides for your situation.", tags: ["Personalized", "Saved Locally", "All Roles"] },
                  { href: "/community/ask", emoji: "💬", title: "Community Q&A Board", desc: "Ask questions, get answers from other families and professionals. Filter by condition and region.", tags: ["Anonymous", "Condition Tags", "Upvoting"] },
                ].map(tool => (
                  <Link key={tool.href} href={tool.href} className="group rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300" style={{ backgroundColor: "oklch(0.30 0.06 240)" }}>
                    <div className="p-5">
                      <div className="text-2xl mb-3">{tool.emoji}</div>
                      <h3 className="text-base font-bold text-white mb-1.5" style={{ fontFamily: "'Playfair Display', serif" }}>{tool.title}</h3>
                      <p className="text-gray-400 text-xs leading-relaxed mb-3">{tool.desc}</p>
                      <div className="flex flex-wrap gap-1.5 mb-3">{tool.tags.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.2)", color: "oklch(0.75 0.08 192)" }}>{t}</span>)}</div>
                      <span className="text-xs font-semibold group-hover:underline" style={{ color: "oklch(0.72 0.15 55)" }}>Open Tool <ArrowRight className="inline h-3 w-3 ml-0.5" /></span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tier 2 Tools */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "oklch(0.72 0.15 55)" }}>Planning & Benefits</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { href: "/benefits-calculator", emoji: "💰", title: "Benefits Calculator", desc: "6-step quiz → personalized list of 15–25 benefits you likely qualify for, with amounts and application links.", tags: ["USA", "Canada", "UK", "Europe"] },
                  { href: "/iep-prep", emoji: "📋", title: "IEP Meeting Prep Wizard", desc: "Enter condition, age, and state → get a customized checklist of what to bring, ask, and request.", tags: ["Printable", "Legal Citations", "State-Specific"] },
                  { href: "/transition-timeline", emoji: "📅", title: "Transition Planning Timeline", desc: "Interactive age-based timeline (Birth–22+) with milestones, therapies, benefits, and action steps.", tags: ["Birth to 22+", "6 Life Stages", "Condition Filter"] },
                  { href: "/tools/appointment-preparation", emoji: "🗓️", title: "Appointment Preparation", desc: "Prepare questions, access needs, records, and a follow-up plan before a health, therapy, school, benefits, or provider visit.", tags: ["Private on Device", "Printable", "No Account"] },
                ].map(tool => (
                  <Link key={tool.href} href={tool.href} className="group rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300" style={{ backgroundColor: "oklch(0.30 0.06 240)" }}>
                    <div className="p-5">
                      <div className="text-2xl mb-3">{tool.emoji}</div>
                      <h3 className="text-base font-bold text-white mb-1.5" style={{ fontFamily: "'Playfair Display', serif" }}>{tool.title}</h3>
                      <p className="text-gray-400 text-xs leading-relaxed mb-3">{tool.desc}</p>
                      <div className="flex flex-wrap gap-1.5 mb-3">{tool.tags.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.2)", color: "oklch(0.80 0.10 140)" }}>{t}</span>)}</div>
                      <span className="text-xs font-semibold group-hover:underline" style={{ color: "oklch(0.72 0.15 55)" }}>Open Tool <ArrowRight className="inline h-3 w-3 ml-0.5" /></span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Checklist Tools */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "oklch(0.72 0.15 55)" }}>Provider Comparison Checklists</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { href: "/dentistry/sensory-friendly", emoji: "🦷", title: "Questions to Ask a Dentist", desc: "Compare 3 dental offices — sensory accommodations, sedation, Medicaid, and sensory-friendly care.", tags: ["3-Provider Compare", "Printable", "Shareable"] },
                  { href: "/education/school-questions-checklist", emoji: "🏫", title: "Questions to Ask a School", desc: "Evaluate 3 schools — IEP experience, inclusion model, related services, and behavior support.", tags: ["3-School Compare", "Printable", "Shareable"] },
                  { href: "/education/therapist-questions-checklist", emoji: "🩺", title: "Questions to Ask a Therapist", desc: "Compare 3 SLP, OT, or ABA providers — credentials, session structure, insurance, and parent involvement.", tags: ["SLP · OT · ABA", "Printable", "Shareable"] },
                  { href: "/housing/provider-checklist", emoji: "🏠", title: "Questions to Ask a Housing Provider", desc: "Evaluate 3 group homes or supported living facilities — licensing, staffing, funding, and resident rights.", tags: ["3-Provider Compare", "Printable", "Shareable"] },
                ].map(tool => (
                  <Link key={tool.href} href={tool.href} className="group rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300" style={{ backgroundColor: "oklch(0.30 0.06 240)" }}>
                    <div className="p-5">
                      <div className="text-2xl mb-3">{tool.emoji}</div>
                      <h3 className="text-base font-bold text-white mb-1.5" style={{ fontFamily: "'Playfair Display', serif" }}>{tool.title}</h3>
                      <p className="text-gray-400 text-xs leading-relaxed mb-3">{tool.desc}</p>
                      <div className="flex flex-wrap gap-1.5 mb-3">{tool.tags.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "oklch(0.60 0.15 200 / 0.2)", color: "oklch(0.80 0.08 200)" }}>{t}</span>)}</div>
                      <span className="text-xs font-semibold group-hover:underline" style={{ color: "oklch(0.72 0.15 55)" }}>Open Checklist <ArrowRight className="inline h-3 w-3 ml-0.5" /></span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            {/* Tier 3 Tools */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "oklch(0.72 0.15 55)" }}>AI-Powered & Specialized</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { href: "/iep-analyzer", emoji: "🤖", title: "Rate My IEP (AI)", desc: "Paste your IEP → AI scores it 0–100, flags missing accommodations, weak goals, and generates questions to ask.", tags: ["AI Analysis", "Quality Score", "Actionable"] },
                  { href: "/tools/speech-progress-tracker", emoji: "🎤", title: "Speech Progress Tracker", desc: "Track word milestones, upload audio, run AI sound analysis, and share reports with SLPs.", tags: ["Audio Recording", "AI Analysis", "SLP Sharing"] },
                  { href: "/es", emoji: "🇪🇸", title: "Hub en Español", desc: "Recursos completos en español: 20 condiciones, beneficios financieros, derechos escolares, y apoyo en crisis.", tags: ["Español", "20 Condiciones", "Beneficios"] },
                ].map(tool => (
                  <Link key={tool.href} href={tool.href} className="group rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300" style={{ backgroundColor: "oklch(0.30 0.06 240)" }}>
                    <div className="p-5">
                      <div className="text-2xl mb-3">{tool.emoji}</div>
                      <h3 className="text-base font-bold text-white mb-1.5" style={{ fontFamily: "'Playfair Display', serif" }}>{tool.title}</h3>
                      <p className="text-gray-400 text-xs leading-relaxed mb-3">{tool.desc}</p>
                      <div className="flex flex-wrap gap-1.5 mb-3">{tool.tags.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "oklch(0.60 0.15 30 / 0.2)", color: "oklch(0.85 0.10 30)" }}>{t}</span>)}</div>
                      <span className="text-xs font-semibold group-hover:underline" style={{ color: "oklch(0.72 0.15 55)" }}>Open Tool <ArrowRight className="inline h-3 w-3 ml-0.5" /></span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm mb-4">All tools are free. No account required for most features.</p>
              <Link
                href="/toolkit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "white" }}
              >
                Build My Toolkit <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* -- CRISIS BANNER -- */}
        <section className="py-12" style={{ backgroundColor: "oklch(0.577 0.245 27.325)" }}>
          <div className="container">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-white">
              <div className="flex items-center gap-4">
                <LifeBuoy className="h-10 w-10 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>In Crisis? Help Is Available Right Now</h3>
                  <p className="text-red-100 text-sm">Free, confidential support 24/7 — you are not alone.</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:988" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white font-bold text-red-600 text-sm hover:-translate-y-0.5 transition-all duration-200">
                  <Phone className="h-4 w-4" /> Call or Text 988
                </a>
                <Link href="/crisis" className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200">
                  Crisis Resources <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* -- TRENDING SEARCHES -- */}
        <TrendingSearchesSection />
        {/* -- NEWSLETTER -- */}
        <NewsletterSignup variant="hero" />

        {/* -- RECENTLY ADDED -- */}
        <RecentlyAddedSection />
        {/* -- FEATURED PODCAST EPISODES -- */}
        <FeaturedEpisodesSection />
        {/* -- CONDITION OF THE WEEK -- */}
        <ConditionOfTheWeekSection />
        {/* -- DISABILITY AWARENESS DAYS -- */}
        <DisabilityAwarenessDaysSection />

        {/* -- JOIN CTA -- */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="rounded-3xl p-10 md:p-16 text-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.40 0.12 192) 100%)" }}>
              <Accessibility className="h-12 w-12 text-white/80 mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Are You a Professional or Organization?
              </h2>
              <p className="text-teal-100 text-lg mb-8 max-w-xl mx-auto">
                Join 29,000+ professionals and 10,300+ organizations in the world's most comprehensive disability support directory. Free to join, easy to manage.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact?type=join" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                  Join the Directory →
                </Link>
                <Link href="/about" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      {/* AI Search Assistant Modal */}
      {aiSearchOpen && (
        <AISearchAssistant
          isOpen={aiSearchOpen}
          initialQuery={aiInitialQuery}
          onClose={() => { setAiSearchOpen(false); setSearchQuery(""); }}
        />
      )}
    </div>
  );
}
