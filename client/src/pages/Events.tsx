/**
 * Events & Conferences Page
 * Route: /events
 */
import { useState, useMemo } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Calendar, MapPin, Users, ExternalLink, Search,
  Globe, ChevronRight, Lightbulb, Mail,
} from "lucide-react";
import SEO from "@/components/SEO";

interface ConferenceEvent {
  id: string;
  title: string;
  organizer: string;
  date: string;
  dateSort: string;
  location: string;
  isVirtual: boolean;
  isFree: boolean;
  attendees?: string;
  website: string;
  description: string;
  tags: string[];
  type: "conference" | "expo" | "adaptive_sports" | "virtual" | "hybrid" | "workshop" | "community";
  isHybrid?: boolean;
  status: "upcoming" | "past";
}

const EVENTS: ConferenceEvent[] = [
  { id: "asha-2025", title: "ASHA Annual Convention 2025", organizer: "American Speech-Language-Hearing Association", date: "November 20–22, 2025", dateSort: "2025-11-20", location: "Boston, MA", isVirtual: false, isFree: false, attendees: "15,000+", website: "https://www.asha.org/events/annual-convention/", description: "The world's largest gathering of speech-language pathologists and audiologists. Covers AAC, autism communication, hearing loss, and more.", tags: ["Speech", "AAC", "Audiology", "Autism", "Communication"], type: "conference", status: "upcoming" },
  { id: "aota-2025", title: "AOTA Inspire 2025", organizer: "American Occupational Therapy Association", date: "April 3–5, 2025", dateSort: "2025-04-03", location: "Philadelphia, PA", isVirtual: false, isFree: false, attendees: "8,000+", website: "https://www.aota.org/conference-events/annual-conference", description: "The premier occupational therapy conference covering pediatric OT, sensory processing, adaptive equipment, and school-based services.", tags: ["Occupational Therapy", "Sensory", "Pediatric", "School Services"], type: "conference", status: "upcoming" },
  { id: "ndsc-2025", title: "NDSC Annual Convention 2025", organizer: "National Down Syndrome Congress", date: "July 10–13, 2025", dateSort: "2025-07-10", location: "Nashville, TN", isVirtual: false, isFree: false, attendees: "3,000+", website: "https://www.ndsccenter.org/programs-resources/convention/", description: "The largest Down syndrome family conference in the world. Sessions on education, health, employment, self-advocacy, and family support.", tags: ["Down Syndrome", "Family", "Self-Advocacy", "Education", "Health"], type: "conference", status: "upcoming" },
  { id: "autism-society-2025", title: "Autism Society National Conference 2025", organizer: "Autism Society of America", date: "July 17–19, 2025", dateSort: "2025-07-17", location: "Washington, D.C.", isVirtual: false, isFree: false, attendees: "2,500+", website: "https://autismsociety.org/conference/", description: "A leading autism conference for families, autistic adults, educators, and professionals. Focus on inclusion, independence, and community.", tags: ["Autism", "Inclusion", "Family", "Self-Advocacy", "Education"], type: "conference", status: "upcoming" },
  { id: "csun-2026", title: "CSUN Assistive Technology Conference 2026", organizer: "California State University Northridge", date: "March 9–13, 2026", dateSort: "2026-03-09", location: "Anaheim, CA", isVirtual: false, isFree: false, attendees: "5,000+", website: "https://www.csun.edu/cod/conference/", description: "The world's premier assistive technology conference. Showcases the latest AT innovations for vision, hearing, mobility, cognition, and communication.", tags: ["Assistive Technology", "AAC", "Accessibility", "Innovation", "AT"], type: "expo", status: "upcoming" },
  { id: "special-olympics-2025", title: "Special Olympics World Summer Games 2025", organizer: "Special Olympics International", date: "June 17–25, 2025", dateSort: "2025-06-17", location: "Turin, Italy", isVirtual: false, isFree: false, attendees: "7,000+ athletes", website: "https://www.specialolympics.org/", description: "The world's largest inclusive sports event, bringing together athletes with intellectual disabilities from 190+ countries.", tags: ["Adaptive Sports", "Intellectual Disability", "Inclusion", "International"], type: "adaptive_sports", status: "upcoming" },
  { id: "aapd-summit-2025", title: "AAPD Leadership Gala & Summit 2025", organizer: "American Association of People with Disabilities", date: "September 2025", dateSort: "2025-09-01", location: "Washington, D.C.", isVirtual: false, isFree: false, website: "https://www.aapd.com/", description: "Annual gathering of disability rights leaders, advocates, and policymakers. Focuses on employment, civil rights, and political representation.", tags: ["Disability Rights", "Advocacy", "Employment", "Policy"], type: "community", status: "upcoming" },
  { id: "chadd-2025", title: "CHADD Annual International Conference 2025", organizer: "Children and Adults with ADHD", date: "October 2025", dateSort: "2025-10-01", location: "Chicago, IL", isVirtual: false, isFree: false, attendees: "2,000+", website: "https://chadd.org/conference/", description: "The leading ADHD conference for parents, adults with ADHD, educators, and clinicians. Evidence-based strategies for home, school, and work.", tags: ["ADHD", "Family", "Education", "Mental Health", "Adults"], type: "conference", status: "upcoming" },
  { id: "asha-2024", title: "ASHA Annual Convention 2024", organizer: "American Speech-Language-Hearing Association", date: "November 21–23, 2024", dateSort: "2024-11-21", location: "Seattle, WA", isVirtual: false, isFree: false, attendees: "14,000+", website: "https://www.asha.org/events/annual-convention/", description: "The 2024 edition of the world's largest speech-language pathology and audiology conference.", tags: ["Speech", "AAC", "Audiology", "Autism"], type: "conference", status: "past" },
  { id: "csun-2025", title: "CSUN Assistive Technology Conference 2025", organizer: "California State University Northridge", date: "March 10–14, 2025", dateSort: "2025-03-10", location: "Anaheim, CA", isVirtual: false, isFree: false, attendees: "5,000+", website: "https://www.csun.edu/cod/conference/", description: "The 2025 edition of the world's premier assistive technology conference.", tags: ["Assistive Technology", "AAC", "Accessibility", "AT"], type: "expo", status: "past" },
  { id: "aota-2024", title: "AOTA Annual Conference 2024", organizer: "American Occupational Therapy Association", date: "April 18–20, 2024", dateSort: "2024-04-18", location: "Orlando, FL", isVirtual: false, isFree: false, attendees: "7,500+", website: "https://www.aota.org/conference-events/annual-conference", description: "The 2024 occupational therapy conference covering pediatric OT, sensory processing, and adaptive equipment.", tags: ["Occupational Therapy", "Sensory", "Pediatric"], type: "conference", status: "past" },
  { id: "ndsc-2024", title: "NDSC Annual Convention 2024", organizer: "National Down Syndrome Congress", date: "July 11–14, 2024", dateSort: "2024-07-11", location: "Denver, CO", isVirtual: false, isFree: false, attendees: "2,800+", website: "https://www.ndsccenter.org/programs-resources/convention/", description: "The 2024 Down syndrome family conference.", tags: ["Down Syndrome", "Family", "Self-Advocacy", "Education"], type: "conference", status: "past" },
  { id: "autism-society-2024", title: "Autism Society National Conference 2024", organizer: "Autism Society of America", date: "July 11–13, 2024", dateSort: "2024-07-11", location: "Dallas, TX", isVirtual: false, isFree: false, attendees: "2,200+", website: "https://autismsociety.org/conference/", description: "The 2024 autism conference for families, autistic adults, educators, and professionals.", tags: ["Autism", "Inclusion", "Family", "Self-Advocacy"], type: "conference", status: "past" },
  { id: "chadd-2024", title: "CHADD Annual International Conference 2024", organizer: "Children and Adults with ADHD", date: "October 10–12, 2024", dateSort: "2024-10-10", location: "Nashville, TN", isVirtual: false, isFree: false, attendees: "1,800+", website: "https://chadd.org/conference/", description: "The 2024 ADHD conference for parents, adults with ADHD, educators, and clinicians.", tags: ["ADHD", "Family", "Education", "Mental Health"], type: "conference", status: "past" },
  { id: "iaap-2024", title: "IAAP Summit on Accessibility 2024", organizer: "International Association of Accessibility Professionals", date: "March 2024", dateSort: "2024-03-01", location: "Virtual", isVirtual: true, isFree: false, website: "https://www.accessibilityassociation.org/", description: "A virtual summit on digital and physical accessibility, covering WCAG, inclusive design, and workplace accommodations.", tags: ["Accessibility", "Digital", "Workplace", "WCAG", "Inclusion"], type: "virtual", status: "past" },
  { id: "special-olympics-winter-2025", title: "Special Olympics World Winter Games 2025", organizer: "Special Olympics International", date: "March 2025", dateSort: "2025-03-01", location: "Turin, Italy", isVirtual: false, isFree: false, attendees: "2,000+ athletes", website: "https://www.specialolympics.org/", description: "Special Olympics Winter Games featuring alpine skiing, snowboarding, speed skating, and more.", tags: ["Adaptive Sports", "Intellectual Disability", "Inclusion", "Winter Sports"], type: "adaptive_sports", status: "past" },
  { id: "aapd-2024", title: "AAPD Leadership Gala 2024", organizer: "American Association of People with Disabilities", date: "September 2024", dateSort: "2024-09-01", location: "Washington, D.C.", isVirtual: false, isFree: false, website: "https://www.aapd.com/", description: "The 2024 disability rights leadership gala and summit.", tags: ["Disability Rights", "Advocacy", "Employment", "Policy"], type: "community", status: "past" },
  { id: "nami-2024", title: "NAMI National Conference 2024", organizer: "National Alliance on Mental Illness", date: "June 2024", dateSort: "2024-06-01", location: "Chicago, IL", isVirtual: false, isFree: false, attendees: "1,500+", website: "https://www.nami.org/Support-Education/NAMI-National-Convention", description: "The leading mental health conference for families, advocates, and mental health professionals.", tags: ["Mental Health", "Family", "Advocacy", "NAMI"], type: "conference", status: "past" },
];

const TYPE_FILTERS = [
  { value: "all", label: "All Types" },
  { value: "conference", label: "Conferences" },
  { value: "expo", label: "Expos & Tech" },
  { value: "adaptive_sports", label: "Adaptive Sports" },
  { value: "virtual", label: "Virtual" },
  { value: "hybrid", label: "Hybrid" },
  { value: "community", label: "Community" },
];

const TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  conference: { bg: "oklch(0.95 0.03 192)", text: "oklch(0.35 0.10 192)", border: "oklch(0.85 0.06 192)" },
  expo: { bg: "oklch(0.95 0.03 260)", text: "oklch(0.35 0.10 260)", border: "oklch(0.85 0.06 260)" },
  adaptive_sports: { bg: "oklch(0.95 0.03 140)", text: "oklch(0.35 0.10 140)", border: "oklch(0.85 0.06 140)" },
  virtual: { bg: "oklch(0.95 0.03 55)", text: "oklch(0.40 0.12 55)", border: "oklch(0.85 0.06 55)" },
  hybrid: { bg: "oklch(0.95 0.03 170)", text: "oklch(0.35 0.10 170)", border: "oklch(0.85 0.06 170)" },
  workshop: { bg: "oklch(0.95 0.03 30)", text: "oklch(0.40 0.12 30)", border: "oklch(0.85 0.06 30)" },
  community: { bg: "oklch(0.95 0.03 300)", text: "oklch(0.35 0.10 300)", border: "oklch(0.85 0.06 300)" },
};

const TYPE_LABELS: Record<string, string> = {
  conference: "Conference",
  expo: "Expo / Tech",
  adaptive_sports: "Adaptive Sports",
  virtual: "Virtual",
  hybrid: "Hybrid",
  workshop: "Workshop",
  community: "Community",
};

function EventCard({ event }: { event: ConferenceEvent }) {
  const typeColor = TYPE_COLORS[event.type] ?? TYPE_COLORS.conference;
  return (
    <>
    <SEO title="Events — Ability Village" description="Disability and special needs events, conferences, and community gatherings worldwide." url="/events" />
<div
      className="group flex flex-col sm:flex-row bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-5px)";
        el.style.boxShadow = event.status === "upcoming" ? "0 12px 32px oklch(0.48 0.12 192 / 0.18)" : "0 12px 32px oklch(0.22 0.06 240 / 0.12)";
        el.style.borderColor = event.status === "upcoming" ? "oklch(0.75 0.08 192)" : "oklch(0.80 0.02 240)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "";
        el.style.boxShadow = "";
        el.style.borderColor = "";
      }}
    >
      <div className="sm:w-20 flex-shrink-0 flex flex-row sm:flex-col items-center justify-center gap-2 sm:gap-0 px-4 sm:px-0 py-3 sm:py-5 transition-colors duration-[240ms]" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
        <Calendar className="h-5 w-5 sm:mb-1 transition-transform duration-[240ms] group-hover:scale-110 group-hover:-rotate-3" style={{ color: "oklch(0.48 0.12 192)" }} />
        <span className="text-xs font-bold text-center leading-tight" style={{ color: "oklch(0.30 0.08 240)" }}>{event.date}</span>
      </div>
      <div className="flex-1 p-5">
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full border transition-all duration-[240ms]" style={{ backgroundColor: typeColor.bg, color: typeColor.text, borderColor: typeColor.border }}>{TYPE_LABELS[event.type]}</span>
          {event.isFree && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "oklch(0.95 0.05 145)", color: "oklch(0.35 0.12 145)" }}>FREE</span>}
          {event.isVirtual && <span className="text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "oklch(0.95 0.02 240)", color: "oklch(0.40 0.06 240)" }}><Globe className="h-3 w-3" /> Virtual</span>}
          {event.isHybrid && <span className="text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "oklch(0.95 0.03 170)", color: "oklch(0.35 0.10 170)" }}><Globe className="h-3 w-3" /> Hybrid</span>}
        </div>
        <h3 className="font-bold text-base leading-snug mb-0.5 transition-colors duration-[240ms] group-hover:text-[oklch(0.48_0.12_192)]" style={{ color: "oklch(0.22 0.06 240)" }}>{event.title}</h3>
        <p className="text-xs text-gray-400 mb-2">{event.organizer}</p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">{event.description}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{event.location}</span>
          {event.attendees && <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{event.attendees}</span>}
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {event.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full border transition-all duration-[240ms] group-hover:-translate-y-px group-hover:border-teal-300 group-hover:bg-teal-50 group-hover:text-teal-700" style={{ backgroundColor: "oklch(0.97 0.01 240)", color: "oklch(0.40 0.05 240)", borderColor: "oklch(0.90 0.01 240)" }}>{tag}</span>
          ))}
        </div>
        <a href={event.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg border transition-all duration-[240ms] group-hover:-translate-y-0.5 group-hover:shadow-md" style={{ color: "oklch(0.48 0.12 192)", borderColor: "oklch(0.85 0.06 192)", backgroundColor: "oklch(0.97 0.02 192)" }}>
          Visit Website <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
    </>
  );
}

export default function EventsPage() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [typeFilter, setTypeFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return EVENTS.filter((e) => {
      if (e.status !== tab) return false;
      if (typeFilter !== "all" && e.type !== typeFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return e.title.toLowerCase().includes(q) || e.organizer.toLowerCase().includes(q) || e.location.toLowerCase().includes(q) || e.tags.some((t) => t.toLowerCase().includes(q));
      }
      return true;
    }).sort((a, b) => a.dateSort.localeCompare(b.dateSort));
  }, [tab, typeFilter, search]);

  const upcomingCount = EVENTS.filter((e) => e.status === "upcoming").length;
  const pastCount = EVENTS.filter((e) => e.status === "past").length;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-14" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.30 0.08 240) 100%)" }}>
          <div className="container max-w-5xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-8 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Disability & Special Needs</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Events & Conferences</h1>
            <p className="text-gray-300 max-w-xl text-base leading-relaxed">Conferences, expos, adaptive sports events, and community gatherings for families, professionals, and self-advocates across the disability community.</p>
          </div>
        </section>
        <div className="container max-w-5xl py-10">
          <div className="flex items-center gap-1 mb-6 bg-gray-100 rounded-xl p-1 w-fit">
            {(["upcoming", "past"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className="px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200" style={{ backgroundColor: tab === t ? "white" : "transparent", color: tab === t ? "oklch(0.22 0.06 240)" : "oklch(0.50 0.05 240)", boxShadow: tab === t ? "0 1px 4px oklch(0.22 0.06 240 / 0.10)" : "none" }}>
                {t === "upcoming" ? "Upcoming" : "Past Events"} <span className="ml-1 text-xs opacity-60">({t === "upcoming" ? upcomingCount : pastCount})</span>
              </button>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input type="text" placeholder="Search events..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
            </div>
            <div className="flex flex-wrap gap-2">
              {TYPE_FILTERS.map((f) => (
                <button key={f.value} onClick={() => setTypeFilter(f.value)} className="px-3 py-2 rounded-xl text-xs font-semibold border transition-all duration-150" style={{ backgroundColor: typeFilter === f.value ? "oklch(0.48 0.12 192)" : "white", color: typeFilter === f.value ? "white" : "oklch(0.40 0.05 240)", borderColor: typeFilter === f.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="h-12 w-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 font-medium">No events match your filters.</p>
              <button onClick={() => { setTypeFilter("all"); setSearch(""); }} className="text-sm mt-2 underline" style={{ color: "oklch(0.48 0.12 192)" }}>Clear filters</button>
            </div>
          ) : (
            <div className="space-y-4">{filtered.map((event) => <EventCard key={event.id} event={event} />)}</div>
          )}
          <div className="mt-14 p-8 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 55)", border: "1px solid oklch(0.90 0.04 55)" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.15)" }}>
                <Lightbulb className="h-5 w-5" style={{ color: "oklch(0.60 0.15 55)" }} />
              </div>
              <h2 className="text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Conference Tips for Families</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { tip: "Book early", desc: "Many disability conferences offer early-bird rates and discounted family packages. Register 3–6 months ahead." },
                { tip: "Request accommodations", desc: "Contact the organizer in advance to arrange sensory-friendly spaces, sign language interpreters, or quiet rooms." },
                { tip: "Connect before you go", desc: "Join the conference Facebook group or hashtag to connect with other families attending — you'll feel less alone." },
                { tip: "Bring your questions", desc: "Write down your top 3 questions before you go. Conferences are rare opportunities to talk to experts face-to-face." },
              ].map(({ tip, desc }) => (
                <div key={tip} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.2)" }}>
                    <ChevronRight className="h-3.5 w-3.5" style={{ color: "oklch(0.60 0.15 55)" }} />
                  </div>
                  <div><span className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{tip}: </span><span className="text-sm text-gray-600">{desc}</span></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl border border-gray-100 bg-white">
            <div>
              <h3 className="font-bold text-sm mb-1" style={{ color: "oklch(0.22 0.06 240)" }}>Know of an event we're missing?</h3>
              <p className="text-xs text-gray-500">We'd love to add it. Send us the details and we'll review it for inclusion.</p>
            </div>
            <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm flex-shrink-0 transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
              <Mail className="h-4 w-4" /> Suggest a Conference
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
