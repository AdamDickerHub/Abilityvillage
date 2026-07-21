/*
 * AbilityHub — Events & Conferences Page
 * Design: Grounded Warmth palette — teal + orange, Playfair Display headlines
 * Features: Upcoming / Past tabs, category filter chips, rich event cards,
 *           conference tips section, suggest-an-event CTA
 */
import { useState, useMemo } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Calendar, MapPin, Users, ExternalLink, ChevronDown, ChevronUp,
  Sparkles, Filter, Search, Clock, Tag, ArrowRight, Star,
  Accessibility, Heart, BookOpen, Briefcase, Waves, Dumbbell,
  Gavel, GraduationCap, Brain, Globe, Plus
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type EventStatus = "upcoming" | "past";
type EventType =
  | "all"
  | "conference"
  | "expo"
  | "adaptive-sports"
  | "virtual"
  | "workshop"
  | "community";

interface ConferenceEvent {
  id: string;
  title: string;
  organizer: string;
  date: string;
  dateSort: string; // YYYY-MM-DD for sorting; "0000-00-00" = TBA
  location: string;
  attendees?: string;
  badge?: string;
  badgeColor?: string;
  tags: string[];
  type: EventType;
  description: string;
  url: string;
  status: EventStatus;
  isFree?: boolean;
  icon: React.ElementType;
}

// ─── Event Data ───────────────────────────────────────────────────────────────
const EVENTS: ConferenceEvent[] = [
  // ── UPCOMING ──────────────────────────────────────────────────────────────
  {
    id: "adaptive-ski-july",
    title: "Adaptive Water Skiing on Lake Wazzecha",
    organizer: "The Lynzay Legois Free Water Skiing Club & The Browns Lake Aquaducks",
    date: "July 17, 2026 · Noon – 5 PM",
    dateSort: "2026-07-17",
    location: "South Wood County Campgrounds, Wisconsin Rapids, WI",
    badge: "Lake Wazzecha",
    badgeColor: "oklch(0.48 0.12 192)",
    tags: ["Adaptive Sports", "Water Skiing", "Free", "Family"],
    type: "adaptive-sports",
    description:
      "Adaptive water skiing at beautiful Lake Wazzecha! Open to individuals with special needs and their families. Come enjoy a day on the water in a supportive and fun environment. Questions? Call Rick at (262) 497-8977.",
    url: "https://ems.usawaterski.org/for-free-and-for-fun-friday",
    status: "upcoming",
    isFree: true,
    icon: Waves,
  },
  {
    id: "disability-in-global",
    title: "Disability:IN Global Conference & Expo",
    organizer: "Disability:IN",
    date: "July 27–30, 2026",
    dateSort: "2026-07-27",
    location: "Dallas, TX",
    attendees: "3,000+",
    badge: "Best for employment",
    badgeColor: "oklch(0.55 0.15 140)",
    tags: ["Employment", "Corporate", "Inclusion"],
    type: "conference",
    description:
      "The corporate disability inclusion event of the year. Fortune 500 companies, disability-owned businesses, and advocates gather for keynotes, networking, and strategies for disability inclusion in the workplace.",
    url: "https://disabilityin.org/conference",
    status: "upcoming",
    icon: Briefcase,
  },
  {
    id: "adaptive-ski-aug",
    title: "For Free and For Fun — Adaptive Water Skiing In Memory of Lynzay",
    organizer: "The Lynzay Legois Free Water Skiing Club & The Browns Lake Aquaducks",
    date: "August 28, 2026 · 10 AM – 5 PM",
    dateSort: "2026-08-28",
    location: "Wisconsin (see registration for details)",
    badge: "In Memory of Lynzay",
    badgeColor: "oklch(0.65 0.15 10)",
    tags: ["Adaptive Sports", "Water Skiing", "Free", "Memorial"],
    type: "adaptive-sports",
    description:
      "Adaptive water skiing event held in memory of Lynzay. A free, full-day event for individuals with special needs and their families to enjoy water skiing in a safe, encouraging environment.",
    url: "https://ems.usawaterski.org/for-free-and-for-fun-adaptive",
    status: "upcoming",
    isFree: true,
    icon: Heart,
  },
  {
    id: "abilities-expo-orlando",
    title: "Abilities Expo — Orlando",
    organizer: "Abilities Expo",
    date: "October 9–11, 2026",
    dateSort: "2026-10-09",
    location: "Orlando, FL",
    attendees: "8,000+",
    badge: "NEW location — FREE",
    badgeColor: "oklch(0.72 0.15 55)",
    tags: ["Assistive Tech", "Adaptive Sports", "Free"],
    type: "expo",
    description:
      "The newest Abilities Expo location, co-located with the Abilities International Accessibility Conference. Features adaptive sports, assistive technology demos, workshops, and community resources. Free admission for attendees.",
    url: "https://www.abilities.com/orlando",
    status: "upcoming",
    isFree: true,
    icon: Accessibility,
  },
  {
    id: "arc-national-convention",
    title: "The Arc's National Convention",
    organizer: "The Arc of the United States",
    date: "Fall 2026 (TBA)",
    dateSort: "2026-10-01",
    location: "TBA",
    attendees: "2,000+",
    badge: "Best for I/DD families",
    badgeColor: "oklch(0.55 0.15 260)",
    tags: ["I/DD", "Self-Advocacy", "Policy"],
    type: "conference",
    description:
      "An unmatched opportunity to connect with advocates, professionals, people with intellectual and developmental disabilities, and family members. Sessions cover self-advocacy, policy, community living, employment, and family support.",
    url: "https://convention.thearc.org/",
    status: "upcoming",
    icon: Users,
  },
  {
    id: "national-ada-symposium",
    title: "2026 National ADA Symposium",
    organizer: "ADA National Network",
    date: "Summer 2026 (TBA)",
    dateSort: "2026-07-01",
    location: "TBA",
    attendees: "1,500+",
    badge: "Premier ADA event",
    badgeColor: "oklch(0.48 0.12 192)",
    tags: ["ADA", "Legal Rights", "Policy"],
    type: "conference",
    description:
      "For over 25 years, the leading national conference on the Americans with Disabilities Act. Federal officials, legal experts, and practitioners share cutting-edge information on ADA compliance, accessibility, reasonable accommodations, and disability rights.",
    url: "https://gpadacenter.org/national-ada-symposium/",
    status: "upcoming",
    icon: Gavel,
  },
  {
    id: "case-conference",
    title: "CASE Conference 2026",
    organizer: "Council of Administrators of Special Education",
    date: "TBA 2026",
    dateSort: "2026-09-01",
    location: "TBA",
    tags: ["Administration", "Policy", "Leadership"],
    type: "conference",
    description:
      "For special education administrators and leaders. Focuses on policy, compliance, funding, IEP best practices, staffing challenges, and leadership in special education. A must for those shaping district-level special education programs.",
    url: "https://www.casecec.org/",
    status: "upcoming",
    icon: GraduationCap,
  },
  {
    id: "pony-boat-ski",
    title: "Pony Boat Practice Ski Time",
    organizer: "The Lynzay Legois Free Water Skiing Club & The Browns Lake Aquaducks",
    date: "After LTS or Adaptive events (see schedule)",
    dateSort: "2026-07-18",
    location: "Wisconsin (same venue as adaptive events)",
    badge: "Registered skiers only",
    badgeColor: "oklch(0.48 0.12 192)",
    tags: ["Water Skiing", "Practice", "USA Water Ski"],
    type: "adaptive-sports",
    description:
      "Practice ski time for USA Water Ski registered skiers, helpers, and staff. USA WATER SKIERS ONLY — available after Learn to Ski (LTS) or Adaptive events are over for the day.",
    url: "https://ems.usawaterski.org/lynzay-legois-free-water-ski",
    status: "upcoming",
    icon: Waves,
  },

  // ── PAST ──────────────────────────────────────────────────────────────────
  {
    id: "adaptive-ski-fridays",
    title: "For Free and For Fun Fridays — Adaptive Water Skiing",
    organizer: "The Lynzay Legois Free Water Skiing Club & The Browns Lake Aquaducks",
    date: "June 26, 2026 · 10 AM – 5 PM",
    dateSort: "2026-06-26",
    location: "Wisconsin (see registration for details)",
    badge: "FREE for all families",
    badgeColor: "oklch(0.55 0.15 140)",
    tags: ["Adaptive Sports", "Water Skiing", "Free", "Family"],
    type: "adaptive-sports",
    description:
      "A fun, free event where individuals with special needs can experience the thrill of water skiing in a safe, supportive environment. Hosted by The Lynzay Legois Free Water Skiing Club and The Browns Lake Aquaducks.",
    url: "https://ems.usawaterski.org/for-free-and-for-fun-friday",
    status: "past",
    isFree: true,
    icon: Waves,
  },
  {
    id: "abilities-intl-chicago",
    title: "Abilities International Accessibility Conference — Chicago",
    organizer: "Abilities International",
    date: "June 11–12, 2026",
    dateSort: "2026-06-11",
    location: "Chicago, IL",
    badge: "Midwest",
    badgeColor: "oklch(0.48 0.12 192)",
    tags: ["Accessibility", "Professional", "Midwest"],
    type: "conference",
    description:
      "The Chicago edition brings together professionals in disability services, healthcare, technology, and education to discuss best practices in accessibility and inclusion across industries.",
    url: "https://www.abilities.com/chicago",
    status: "past",
    icon: Accessibility,
  },
  {
    id: "wednesday-storytime",
    title: "Wednesday Night Storytime by Santa Papa John",
    organizer: "Santa Papa John",
    date: "Every Wednesday · 7:00 PM Central",
    dateSort: "2026-06-01",
    location: "Virtual (BeeKonnected — free to join)",
    badge: "FREE · Every Wednesday",
    badgeColor: "oklch(0.55 0.15 140)",
    tags: ["Storytime", "Family", "Free", "Virtual", "Weekly", "Children"],
    type: "virtual",
    description:
      "Santa Papa John reads 3 magical stories every Wednesday evening at 7 PM Central — completely FREE for the whole family! Full of wonder, courage, laughter, and Christmas magic. New stories every week.",
    url: "https://beekonnected.com",
    status: "past",
    isFree: true,
    icon: BookOpen,
  },
  {
    id: "namicon-2026",
    title: "NAMICon 2026",
    organizer: "National Alliance on Mental Illness",
    date: "May 27–30, 2026",
    dateSort: "2026-05-27",
    location: "Atlanta, GA",
    attendees: "2,500+",
    badge: "Top mental health event",
    badgeColor: "oklch(0.55 0.15 260)",
    tags: ["Mental Health", "Advocacy", "Family Support"],
    type: "conference",
    description:
      "NAMI's national convention brings together hundreds of advocates, families, and mental health professionals. Features personal stories, community leadership workshops, policy advocacy, and innovative approaches to mental health support.",
    url: "https://www.nami.org/Support-Education/Mental-Health-Education/NAMIcon",
    status: "past",
    icon: Brain,
  },
  {
    id: "devices-class",
    title: "ONLINE Dealing with Devices Class (3-Part Series)",
    organizer: "Molly Feigal Parenting Support",
    date: "May 12, May 26, June 16, 2026",
    dateSort: "2026-05-12",
    location: "Virtual (Zoom)",
    badge: "Virtual · 3-part series",
    badgeColor: "oklch(0.60 0.15 200)",
    tags: ["Parenting", "Screen Time", "Virtual"],
    type: "virtual",
    description:
      "A 3-part online class (60–90 minutes each) for parents on getting kids off screens and into the real world. Tuesdays at 6pm Pacific / 7pm Mountain / 8pm Central / 9pm Eastern. Recordings available.",
    url: "https://mollyfeigal.com",
    status: "past",
    icon: Globe,
  },
  {
    id: "abilities-intl-ny",
    title: "Abilities International Accessibility Conference — NY",
    organizer: "Abilities International",
    date: "April 30 – May 1, 2026",
    dateSort: "2026-04-30",
    location: "New York Metro Area",
    badge: "NYC-area event",
    badgeColor: "oklch(0.48 0.12 192)",
    tags: ["Accessibility", "ADA", "Professional"],
    type: "conference",
    description:
      "A professional conference focused on accessibility, universal design, and inclusion. Features expert-led sessions on ADA compliance, assistive technology innovation, workplace accommodations, and accessible design.",
    url: "https://www.abilities.com/newyork",
    status: "past",
    icon: Accessibility,
  },
  {
    id: "autism-connections",
    title: "Autism Connections Conference",
    organizer: "Autism Connections / ServiceNet",
    date: "April 30, 2026",
    dateSort: "2026-04-30",
    location: "Springfield, MA",
    attendees: "1,000+",
    tags: ["Autism", "Family", "Lifespan"],
    type: "conference",
    description:
      "The 34th annual Autism Conference brings together parents, caregivers, individuals with autism, educators, and professionals. Features keynote speakers, breakout sessions, and resource exhibits focused on autism across the lifespan.",
    url: "https://www.autismconnections.org/conference",
    status: "past",
    icon: Brain,
  },
  {
    id: "abilities-expo-la",
    title: "Abilities Expo — Los Angeles",
    organizer: "Abilities Expo",
    date: "March 27–29, 2026",
    dateSort: "2026-03-27",
    location: "Los Angeles, CA",
    attendees: "10,000+",
    badge: "FREE admission",
    badgeColor: "oklch(0.72 0.15 55)",
    tags: ["Assistive Tech", "Adaptive Sports", "Free"],
    type: "expo",
    description:
      "The largest disability consumer event in the country. Three days under one roof with the latest assistive technology, adaptive sports demos, service animals, mobility solutions, and hundreds of exhibitors. Free admission.",
    url: "https://www.abilities.com/losangeles",
    status: "past",
    isFree: true,
    icon: Accessibility,
  },
  {
    id: "cec-convention",
    title: "CEC Convention & Expo 2026",
    organizer: "Council for Exceptional Children",
    date: "March 11–14, 2026",
    dateSort: "2026-03-11",
    location: "Salt Lake City, UT",
    attendees: "5,000+",
    badge: "Best for educators & parents",
    badgeColor: "oklch(0.55 0.15 140)",
    tags: ["Special Education", "IEP", "Inclusion"],
    type: "conference",
    description:
      "The premier professional development event for special educators. Thousands of special education professionals gather for hundreds of sessions on IEPs, transition planning, inclusive practices, assistive technology, and evidence-based interventions.",
    url: "https://www.cec.sped.org/convention",
    status: "past",
    icon: GraduationCap,
  },
  {
    id: "section-504",
    title: "29th Annual Section 504 Conference",
    organizer: "Council of Educators for Students with Disabilities",
    date: "Virtual: Dec 2025 – March 2026",
    dateSort: "2026-03-01",
    location: "Virtual & In-Person",
    badge: "Virtual option available",
    badgeColor: "oklch(0.60 0.15 200)",
    tags: ["504 Plans", "Legal", "Education"],
    type: "virtual",
    description:
      "The nation's premier conference on Section 504 of the Rehabilitation Act. Covers 504 plan development, legal responsibilities, eligibility determinations, and the intersection of 504 and IDEA. Essential for parents navigating 504 vs. IEP decisions.",
    url: "https://www.504idea.org/conference",
    status: "past",
    icon: Gavel,
  },
];

// ─── Filter Config ─────────────────────────────────────────────────────────────
const TYPE_FILTERS: { key: EventType; label: string; icon: React.ElementType }[] = [
  { key: "all", label: "All Types", icon: Filter },
  { key: "conference", label: "Conferences", icon: Briefcase },
  { key: "expo", label: "Expos", icon: Star },
  { key: "adaptive-sports", label: "Adaptive Sports", icon: Dumbbell },
  { key: "virtual", label: "Virtual", icon: Globe },
  { key: "workshop", label: "Workshops", icon: BookOpen },
  { key: "community", label: "Community", icon: Heart },
];

// ─── Conference Tips ──────────────────────────────────────────────────────────
const TIPS = [
  {
    icon: BookOpen,
    title: "Prepare Your Questions",
    desc: "Write down your top 3–5 questions before attending. You'll meet experts who can answer things you've been wondering for months.",
  },
  {
    icon: Users,
    title: "Network with Other Parents",
    desc: "Some of the best insights come from other families. Exchange contact info and build your support network.",
  },
  {
    icon: Accessibility,
    title: "Request Accommodations Early",
    desc: "Contact organizers in advance about accessibility needs — ASL interpreters, quiet rooms, wheelchair access, and sensory-friendly spaces.",
  },
  {
    icon: Heart,
    title: "Bring Your Child If Appropriate",
    desc: "Many conferences have family-friendly sessions or childcare. Check the agenda — your child may benefit from attending too.",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function Events() {
  const [activeTab, setActiveTab] = useState<EventStatus>("upcoming");
  const [typeFilter, setTypeFilter] = useState<EventType>("all");
  const [search, setSearch] = useState("");
  const [showPastExpanded, setShowPastExpanded] = useState(false);

  const filtered = useMemo(() => {
    return EVENTS.filter((e) => {
      if (e.status !== activeTab) return false;
      if (typeFilter !== "all" && e.type !== typeFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          e.title.toLowerCase().includes(q) ||
          e.organizer.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    }).sort((a, b) => a.dateSort.localeCompare(b.dateSort));
  }, [activeTab, typeFilter, search]);

  const upcoming = EVENTS.filter((e) => e.status === "upcoming");
  const past = EVENTS.filter((e) => e.status === "past");

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">
        {/* ── HERO ── */}
        <section
          className="relative py-20 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.30 0.10 220) 60%, oklch(0.22 0.08 200) 100%)",
          }}
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
            style={{ background: "oklch(0.72 0.15 55)", transform: "translate(30%, -30%)" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10"
            style={{ background: "oklch(0.48 0.12 192)", transform: "translate(-30%, 30%)" }} />

          <div className="relative container">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>
                2026 Events
              </span>
            </div>
            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Disability Conferences &{" "}
              <span style={{ color: "oklch(0.88 0.12 55)" }}>Events</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mb-8 leading-relaxed">
              The most impactful disability, special education, and inclusion events happening in 2026. Connect with experts, discover resources, and advocate for your family.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {upcoming.length}
                </div>
                <div className="text-sm text-gray-400">Upcoming Events</div>
              </div>
              <div className="w-px bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {past.length}
                </div>
                <div className="text-sm text-gray-400">Past Events</div>
              </div>
              <div className="w-px bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Nationwide
                </div>
                <div className="text-sm text-gray-400">Coverage</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FILTERS & TABS ── */}
        <div className="sticky top-[88px] z-10 bg-white border-b border-gray-100 shadow-sm">
          <div className="container py-4">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              {/* Tab switcher */}
              <div className="flex rounded-xl overflow-hidden border border-gray-200 bg-gray-50 p-1 gap-1">
                {(["upcoming", "past"] as EventStatus[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 capitalize"
                    style={
                      activeTab === tab
                        ? { backgroundColor: "oklch(0.48 0.12 192)", color: "white" }
                        : { color: "oklch(0.40 0.06 240)" }
                    }
                  >
                    {tab === "upcoming" ? `Upcoming (${upcoming.length})` : `Past Events (${past.length})`}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 bg-white"
                  style={{ "--tw-ring-color": "oklch(0.48 0.12 192 / 0.3)" } as React.CSSProperties}
                />
              </div>
            </div>

            {/* Type filter chips */}
            <div className="flex flex-wrap gap-2 mt-3">
              {TYPE_FILTERS.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setTypeFilter(key)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200"
                  style={
                    typeFilter === key
                      ? { backgroundColor: "oklch(0.48 0.12 192)", color: "white", borderColor: "oklch(0.48 0.12 192)" }
                      : { backgroundColor: "white", color: "oklch(0.40 0.06 240)", borderColor: "oklch(0.85 0.03 240)" }
                  }
                >
                  <Icon className="h-3 w-3" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── EVENT LIST ── */}
        <section className="py-12">
          <div className="container">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500 text-lg">No events match your filters.</p>
                <button
                  onClick={() => { setTypeFilter("all"); setSearch(""); }}
                  className="mt-4 text-sm font-semibold underline"
                  style={{ color: "oklch(0.48 0.12 192)" }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filtered.map((event, idx) => (
                  <EventCard key={event.id} event={event} index={idx} />
                ))}
              </div>
            )}

            {/* Add an event CTA */}
            <div className="mt-12 flex justify-center">
              <a
                href="mailto:info@abilityhub.com?subject=Event%20Submission"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
              >
                <Plus className="h-4 w-4" />
                Submit an Event
              </a>
            </div>
          </div>
        </section>

        {/* ── CONFERENCE TIPS ── */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>
                  Make the Most of It
                </span>
              </div>
              <h2
                className="text-3xl font-bold mb-3"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}
              >
                Conference Tips for Families
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Whether it's your first conference or your tenth, these tips will help you get the most out of every event.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TIPS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
                  style={{ backgroundColor: "oklch(0.98 0.02 80)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.12)" }}
                  >
                    <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SUGGEST A CONFERENCE ── */}
        <section
          className="py-16"
          style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.38 0.10 220) 100%)" }}
        >
          <div className="container text-center">
            <Sparkles className="h-10 w-10 mx-auto mb-4 text-white opacity-80" />
            <h2
              className="text-3xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Know of a Great Event?
            </h2>
            <p className="text-gray-200 max-w-xl mx-auto mb-8 leading-relaxed">
              Help other families discover impactful conferences, expos, and community events. Submit an event and we'll review it for our listing.
            </p>
            <a
              href="mailto:info@abilityhub.com?subject=Event%20Suggestion"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
              style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "white" }}
            >
              Suggest a Conference
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// ─── Event Card ───────────────────────────────────────────────────────────────
function EventCard({ event, index }: { event: ConferenceEvent; index: number }) {
  const Icon = event.icon;
  const isPast = event.status === "past";

  return (
    <div
      className={`group relative rounded-2xl border overflow-hidden cursor-pointer ${
        isPast ? "opacity-80 hover:opacity-100" : ""
      }`}
      style={{
        backgroundColor: "white",
        borderColor: isPast ? "oklch(0.90 0.02 240)" : "oklch(0.88 0.05 192)",
        animationDelay: `${index * 60}ms`,
        transition: "transform 240ms cubic-bezier(0.23,1,0.32,1), box-shadow 240ms cubic-bezier(0.23,1,0.32,1), border-color 240ms ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-5px)";
        el.style.boxShadow = isPast
          ? "0 16px 40px oklch(0.22 0.06 240 / 0.10)"
          : "0 16px 40px oklch(0.48 0.12 192 / 0.18)";
        el.style.borderColor = isPast ? "oklch(0.78 0.04 240)" : "oklch(0.60 0.12 192)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
        el.style.borderColor = isPast ? "oklch(0.90 0.02 240)" : "oklch(0.88 0.05 192)";
      }}
    >
      {/* Left accent bar — expands width on hover via group */}
      <div
        className="absolute left-0 top-0 bottom-0 rounded-l-2xl"
        style={{
          backgroundColor: isPast ? "oklch(0.75 0.05 240)" : "oklch(0.48 0.12 192)",
          width: "4px",
          transition: "width 240ms cubic-bezier(0.23,1,0.32,1)",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.width = "6px"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.width = "4px"; }}
      />

      <div className="pl-6 pr-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Date column */}
          <div className="flex-shrink-0 lg:w-44">
            <div
              className="rounded-xl p-4 text-center"
              style={{
                backgroundColor: isPast ? "oklch(0.96 0.01 240)" : "oklch(0.96 0.04 192)",
                transition: "background-color 240ms ease",
              }}
              ref={(el) => {
                if (!el) return;
                const card = el.closest(".group") as HTMLElement | null;
                if (!card) return;
                const enter = () => {
                  el.style.backgroundColor = isPast ? "oklch(0.93 0.02 240)" : "oklch(0.92 0.07 192)";
                };
                const leave = () => {
                  el.style.backgroundColor = isPast ? "oklch(0.96 0.01 240)" : "oklch(0.96 0.04 192)";
                };
                card.addEventListener("mouseenter", enter);
                card.addEventListener("mouseleave", leave);
              }}
            >
              <Calendar className="h-5 w-5 mx-auto mb-2" style={{ color: isPast ? "oklch(0.55 0.05 240)" : "oklch(0.48 0.12 192)" }} />
              <div className="text-xs font-semibold leading-tight" style={{ color: isPast ? "oklch(0.45 0.05 240)" : "oklch(0.35 0.10 220)" }}>
                {event.date}
              </div>
              {event.location && (
                <div className="flex items-center justify-center gap-1 mt-2">
                  <MapPin className="h-3 w-3 flex-shrink-0" style={{ color: isPast ? "oklch(0.55 0.05 240)" : "oklch(0.48 0.12 192)" }} />
                  <span className="text-xs text-gray-500 leading-tight">{event.location}</span>
                </div>
              )}
              {event.attendees && (
                <div className="flex items-center justify-center gap-1 mt-1">
                  <Users className="h-3 w-3 flex-shrink-0 text-gray-400" />
                  <span className="text-xs text-gray-500">{event.attendees}</span>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Header row */}
            <div className="flex items-start justify-between gap-4 mb-2">
              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    backgroundColor: isPast ? "oklch(0.94 0.02 240)" : "oklch(0.94 0.06 192)",
                    transition: "background-color 200ms ease, transform 200ms ease",
                  }}
                  ref={(el) => {
                    if (!el) return;
                    const card = el.closest(".group") as HTMLElement | null;
                    if (!card) return;
                    const enter = () => {
                      el.style.backgroundColor = isPast ? "oklch(0.88 0.04 240)" : "oklch(0.88 0.10 192)";
                      el.style.transform = "scale(1.08) rotate(-3deg)";
                    };
                    const leave = () => {
                      el.style.backgroundColor = isPast ? "oklch(0.94 0.02 240)" : "oklch(0.94 0.06 192)";
                      el.style.transform = "scale(1) rotate(0deg)";
                    };
                    card.addEventListener("mouseenter", enter);
                    card.addEventListener("mouseleave", leave);
                  }}
                >
                  <Icon className="h-4 w-4" style={{ color: isPast ? "oklch(0.55 0.05 240)" : "oklch(0.48 0.12 192)" }} />
                </div>
                <div>
                  <h3
                    className="font-bold text-lg leading-snug"
                    style={{
                      color: "oklch(0.22 0.06 240)",
                      transition: "color 200ms ease",
                    }}
                    ref={(el) => {
                      if (!el) return;
                      const card = el.closest(".group") as HTMLElement | null;
                      if (!card) return;
                      const enter = () => { el.style.color = isPast ? "oklch(0.35 0.05 240)" : "oklch(0.38 0.14 192)"; };
                      const leave = () => { el.style.color = "oklch(0.22 0.06 240)"; };
                      card.addEventListener("mouseenter", enter);
                      card.addEventListener("mouseleave", leave);
                    }}
                  >
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-0.5">by {event.organizer}</p>
                </div>
              </div>
              {event.badge && (
                <span
                  className="flex-shrink-0 text-xs font-bold px-3 py-1.5 rounded-full text-white whitespace-nowrap"
                  style={{ backgroundColor: event.badgeColor || "oklch(0.48 0.12 192)" }}
                >
                  {event.badge}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{event.description}</p>

            {/* Tags + CTA */}
            <div className="flex flex-wrap items-center gap-2">
              {event.isFree && (
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: "oklch(0.92 0.08 140)", color: "oklch(0.35 0.12 140)" }}
                >
                  FREE
                </span>
              )}
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full border event-tag"
                  style={{
                    backgroundColor: "oklch(0.97 0.02 240)",
                    borderColor: "oklch(0.88 0.04 240)",
                    color: "oklch(0.40 0.06 240)",
                    transition: "background-color 200ms ease, border-color 200ms ease, color 200ms ease, transform 200ms cubic-bezier(0.23,1,0.32,1)",
                  }}
                  ref={(el) => {
                    if (!el) return;
                    const card = el.closest(".group") as HTMLElement | null;
                    if (!card) return;
                    const enter = () => {
                      el.style.backgroundColor = isPast ? "oklch(0.90 0.04 240)" : "oklch(0.92 0.08 192)";
                      el.style.borderColor = isPast ? "oklch(0.75 0.05 240)" : "oklch(0.65 0.10 192)";
                      el.style.color = isPast ? "oklch(0.30 0.06 240)" : "oklch(0.30 0.12 192)";
                      el.style.transform = "translateY(-1px)";
                    };
                    const leave = () => {
                      el.style.backgroundColor = "oklch(0.97 0.02 240)";
                      el.style.borderColor = "oklch(0.88 0.04 240)";
                      el.style.color = "oklch(0.40 0.06 240)";
                      el.style.transform = "translateY(0)";
                    };
                    card.addEventListener("mouseenter", enter);
                    card.addEventListener("mouseleave", leave);
                  }}
                >
                  {tag}
                </span>
              ))}
              <div className="ml-auto">
                <a
                  href={event.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg"
                  style={{
                    backgroundColor: isPast ? "oklch(0.94 0.02 240)" : "oklch(0.48 0.12 192)",
                    color: isPast ? "oklch(0.40 0.06 240)" : "white",
                    transition: "background-color 180ms ease, transform 180ms cubic-bezier(0.23,1,0.32,1), box-shadow 180ms ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = "translateY(-2px)";
                    el.style.boxShadow = isPast
                      ? "0 4px 12px oklch(0.22 0.06 240 / 0.15)"
                      : "0 4px 12px oklch(0.48 0.12 192 / 0.35)";
                    el.style.backgroundColor = isPast ? "oklch(0.90 0.03 240)" : "oklch(0.42 0.12 192)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                    el.style.backgroundColor = isPast ? "oklch(0.94 0.02 240)" : "oklch(0.48 0.12 192)";
                  }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Website
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
