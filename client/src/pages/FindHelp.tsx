/**
 * Ability Village — Find Help
 * One comprehensive page to find professionals, organizations, resources, and guides
 */
import { useState } from "react";
import { Link, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Search, Users, Building2, Brain, Heart, HandHeart, Baby, Medal,
  Globe, BookOpen, DollarSign, Home, GraduationCap, Cpu, Smile,
  Shield, LifeBuoy, Calendar, Phone, MapPin, ArrowRight, ChevronRight,
  Star, UserCheck, Scale, Wrench, MessageCircle, FileText
} from "lucide-react";
import SEO from "@/components/SEO";

const REGIONS = [
  { flag: "🇺🇸", label: "United States", href: "/directory?region=usa", count: "29,000+" },
  { flag: "🇨🇦", label: "Canada", href: "/directory?region=canada", count: "2,400+" },
  { flag: "🇬🇧", label: "United Kingdom", href: "/directory?region=uk", count: "3,100+" },
  { flag: "🇪🇺", label: "Europe", href: "/directory?region=europe", count: "2,800+" },
  { flag: "🌎", label: "Central America", href: "/directory?region=central-america", count: "400+" },
  { flag: "🏝️", label: "Caribbean", href: "/directory?region=caribbean", count: "300+" },
  { flag: "☪", label: "Middle East", href: "/directory?region=middle-east", count: "500+", usesCrescentStarMarker: true },
  { flag: "🌍", label: "Africa", href: "/directory?region=africa", count: "600+" },
  { flag: "🌏", label: "Asia-Pacific", href: "/directory?region=asia-pacific", count: "900+" },
  { flag: "🌎", label: "South America", href: "/directory?region=south-america", count: "700+" },
];

const PROFESSIONAL_TYPES = [
  { label: "Therapists & Counselors", href: "/directory?type=therapy", icon: Heart },
  { label: "Healthcare Professionals", href: "/directory?type=healthcare", icon: UserCheck },
  { label: "Educators & Tutors", href: "/directory?type=education", icon: GraduationCap },
  { label: "Advocates & Legal", href: "/directory?type=advocates", icon: Scale },
  { label: "Social Workers", href: "/directory?type=social-work", icon: Users },
  { label: "Caregivers & Support", href: "/directory?type=caregivers", icon: HandHeart },
  { label: "Dentists (Sensory-Friendly)", href: "/directory?type=dentist", icon: Smile },
  { label: "Assistive Tech Specialists", href: "/directory?type=at-specialist", icon: Cpu },
];

const HUBS = [
  { icon: Medal, label: "Veterans Resource Hub", desc: "Mental health, benefits, housing, transportation", href: "/veterans", color: "oklch(0.45 0.12 260)" },
  { icon: Baby, label: "Foster Care Resource Hub", desc: "Becoming a foster parent, legal rights, financial support", href: "/foster-care", color: "oklch(0.65 0.15 30)" },
  { icon: Heart, label: "Parents Resource Hub", desc: "Newly diagnosed, IEP, therapy, financial resources", href: "/parents", color: "oklch(0.55 0.15 10)" },
  { icon: HandHeart, label: "Caregivers Resource Hub", desc: "Family caregivers, burnout, respite, legal & financial", href: "/caregivers", color: "oklch(0.55 0.15 140)" },
  { icon: UserCheck, label: "Self-Advocates Resource Hub", desc: "Know your rights, employment, housing, healthcare", href: "/self-advocates", color: "oklch(0.48 0.12 192)" },
  { icon: Scale, label: "Advocates & Legal Resource Hub", desc: "IEP advocacy, ADA, employment rights, legal aid", href: "/advocates", color: "oklch(0.45 0.14 260)" },
  { icon: Cpu, label: "Assistive Technology Resource Hub", desc: "AAC devices, hearing aids, apps, funding AT", href: "/technology", color: "oklch(0.50 0.14 192)" },
  { icon: Smile, label: "Dentistry Resource Hub", desc: "Sensory-friendly, sedation, autism & dentistry", href: "/dentistry", color: "oklch(0.60 0.15 200)" },
  { icon: Home, label: "Housing Resource Hub", desc: "Section 8, supported living, veterans housing, modifications", href: "/housing", color: "oklch(0.48 0.15 145)" },
  { icon: DollarSign, label: "Funding & Grants Resource Hub", desc: "SSI, SSDI, Medicaid waivers, state-by-state, grants", href: "/funding", color: "oklch(0.45 0.18 260)" },
  { icon: GraduationCap, label: "Education Resource Hub", desc: "Early intervention, IEP, 504 plans, college, vocational", href: "/education", color: "oklch(0.48 0.18 260)" },
  { icon: BookOpen, label: "Life Stage Playbooks", desc: "Step-by-step guides from birth through senior years", href: "/playbooks", color: "oklch(0.55 0.15 200)" },
];

const QUICK_RESOURCES = [
  { icon: LifeBuoy, label: "Crisis Support", desc: "988 Lifeline, crisis resources, emergency contacts", href: "/crisis", color: "oklch(0.577 0.245 27.325)" },
  { icon: DollarSign, label: "Grants & Financial Aid", desc: "National grants and financial assistance", href: "/grants", color: "oklch(0.55 0.15 140)" },
  { icon: Heart, label: "Planning Ahead for Your Child", desc: "Legal protection, financial security, housing", href: "/planning-ahead", color: "oklch(0.55 0.15 10)" },
  { icon: MessageCircle, label: "Speech Progress Tracker", desc: "Track communication milestones", href: "/tools/speech-progress-tracker", color: "oklch(0.48 0.12 192)" },
  { icon: FileText, label: "Letter of Intent Builder", desc: "Create a printable Letter of Intent", href: "/letter-of-intent", color: "oklch(0.55 0.15 192)" },
  { icon: Calendar, label: "Events & Conferences", desc: "Disability events and webinars", href: "/events", color: "oklch(0.55 0.15 140)" },
  { icon: Users, label: "Support Groups", desc: "Find local and online support communities", href: "/support-groups", color: "oklch(0.72 0.15 55)" },
  { icon: BookOpen, label: "Conditions A–Z", desc: "120+ disability and special needs conditions", href: "/conditions", color: "oklch(0.48 0.12 192)" },
];

export default function FindHelp() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, navigate] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/directory?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
    <SEO title="Find Help — Ability Village" description="Find disability and special needs resources, professionals, organizations, and support in your area." url="/find-help" />
<div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* HERO SEARCH */}
        <section className="py-14 lg:py-20" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.28 0.10 192) 100%)" }}>
          <div className="container text-center">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Find the Help You Need
              </h1>
              <p className="text-lg text-teal-100 mb-8">
                Search 39,000+ professionals and organizations, explore our community hubs, or browse resources by topic — all in one place.
              </p>
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by condition, profession, location, or keyword..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-lg"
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
              <div className="flex flex-wrap justify-center gap-2">
                <span className="text-teal-200 text-sm">Popular:</span>
                {["Autism", "ADHD", "Cerebral Palsy", "Down Syndrome", "Caregivers", "Veterans", "IEP"].map(term => (
                  <Link key={term} href={`/directory?q=${encodeURIComponent(term)}`} className="text-sm px-3 py-1 rounded-full text-white border border-white/30 hover:bg-white/20 transition-colors">
                    {term}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STATS BAR */}
        <div style={{ backgroundColor: "oklch(0.48 0.12 192)" }} className="py-4">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-white">
              {[["39,000+", "Professionals & Organizations"], ["120+", "Conditions Covered"], ["10", "World Regions"], ["100+", "Countries Served"]].map(([val, lbl]) => (
                <div key={lbl}><div className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{val}</div><div className="text-xs text-teal-100">{lbl}</div></div>
              ))}
            </div>
          </div>
        </div>

        <div className="container py-14 space-y-14">
          {/* STICKY SIDEBAR + CONTENT LAYOUT */}
          <div className="flex gap-8 items-start">
            {/* Sticky anchor sidebar */}
            <aside className="hidden xl:block w-52 shrink-0 sticky top-24 self-start">
              <div className="rounded-2xl border border-gray-100 bg-white shadow-sm p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">On This Page</p>
                <nav className="space-y-1">
                  {[
                    { href: "#professionals", label: "Find Professionals" },
                    { href: "#regions", label: "Browse by Region" },
                    { href: "#hubs", label: "Community Hubs" },
                    { href: "#tools", label: "Tools & Resources" },
                    { href: "#crisis", label: "Crisis Help" },
                    { href: "#list", label: "List Your Practice" },
                  ].map(({ href, label }) => (
                    <a
                      key={href}
                      href={href}
                      className="block text-sm text-gray-500 hover:text-teal-600 hover:bg-teal-50 px-3 py-1.5 rounded-lg transition-all duration-150"
                    >
                      {label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0 space-y-14">
          {/* FIND BY PROFESSIONAL TYPE */}
          <section id="professionals">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Find by Professional Type</h2>
                <p className="text-gray-500 text-sm mt-1">Browse our directory by the type of professional you're looking for</p>
              </div>
              <Link href="/professionals" className="text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all" style={{ color: "oklch(0.48 0.12 192)" }}>
                All Professionals <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PROFESSIONAL_TYPES.map(({ label, href, icon: Icon }) => (
                <Link key={href} href={href} className="group flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "oklch(0.96 0.04 192)" }}>
                    <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <span className="font-medium text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 text-gray-300 ml-auto group-hover:text-[oklch(0.48_0.12_192)] transition-colors" />
                </Link>
              ))}
            </div>
          </section>

          {/* FIND BY REGION */}
          <section id="regions">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Find by Region</h2>
                <p className="text-gray-500 text-sm mt-1">Browse professionals and organizations in your part of the world</p>
              </div>
              <Link href="/directory" className="text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all" style={{ color: "oklch(0.48 0.12 192)" }}>
                Full Directory <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {REGIONS.map(({ flag, label, href, count, usesCrescentStarMarker }) => (
                <Link key={href} href={href} className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-center">
                  <span className="flex h-8 items-center justify-center text-3xl">{usesCrescentStarMarker ? <img src="/manus-storage/middle-east-crescent-star-marker_65502aed.webp" alt="" aria-hidden="true" className="h-8 w-8 rounded-full object-cover" /> : flag}</span>
                  <span className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</span>
                  <span className="text-xs text-gray-400">{count} listings</span>
                </Link>
              ))}
            </div>
          </section>

          {/* COMMUNITY HUBS */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Explore by Community Hub</h2>
              <p className="text-gray-500 text-sm mt-1">Each hub is a complete resource center for its community — guides, resources, professionals, and more</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {HUBS.map(({ icon: Icon, label, desc, href, color }) => (
                <Link key={href} href={href} className="group flex gap-4 p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}18` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm text-gray-900 group-hover:transition-colors mb-0.5">{label}</div>
                    <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-300 shrink-0 self-center group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </section>

          {/* QUICK RESOURCES */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Tools & Resources</h2>
              <p className="text-gray-500 text-sm mt-1">Guides, tools, and resources to help you navigate the disability and special needs journey</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {QUICK_RESOURCES.map(({ icon: Icon, label, desc, href, color }) => (
                <Link key={href} href={href} className="group flex gap-3 p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}18` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900 group-hover:transition-colors">{label}</div>
                    <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* CRISIS BANNER */}
          <section id="crisis" className="rounded-2xl border-2 border-red-200 bg-red-50 p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "oklch(0.577 0.245 27.325 / 0.15)" }}>
                <LifeBuoy className="h-6 w-6" style={{ color: "oklch(0.577 0.245 27.325)" }} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">In a Crisis? Get Help Now</h3>
                <p className="text-sm text-gray-600">If you or someone you know is in crisis, please reach out immediately. Help is available 24/7.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="tel:988" className="flex items-center gap-2 px-4 py-2 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.577 0.245 27.325)" }}>
                  <Phone className="h-4 w-4" /> Call 988
                </a>
                <Link href="/crisis" className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm border-2 border-red-300 text-red-700 hover:bg-red-100 transition-colors">
                  Crisis Resources <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* LIST YOUR PRACTICE CTA */}
          <section id="list" className="rounded-2xl p-8 text-center" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.28 0.10 192) 100%)" }}>
            <Building2 className="h-10 w-10 text-teal-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Are You a Professional or Organization?</h3>
            <p className="text-teal-100 mb-6 max-w-xl mx-auto">Join 39,000+ professionals and organizations listed on Ability Village. Get found by families, caregivers, and individuals who need your services.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/list-your-practice" className="px-6 py-3 rounded-xl text-white font-semibold text-sm hover:-translate-y-0.5 transition-all shadow-lg" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                List Your Practice / Organization
              </Link>
              <Link href="/sponsors" className="px-6 py-3 rounded-xl font-semibold text-sm border-2 border-white/40 text-white hover:bg-white/10 transition-colors">
                Become a Sponsor
              </Link>
            </div>
          </section>
            </div>{/* end flex-1 main content */}
          </div>{/* end flex gap-8 */}
        </div>{/* end container */}
      </main>
      <Footer />
    </div>
    </>
  );
}
