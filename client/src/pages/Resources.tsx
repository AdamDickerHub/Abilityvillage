/* Ability Village Resources Page — fully populated with all guides, packs, checklists, and tools */
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ResourceReviewMeta } from "@/components/ResourceReviewMeta";
import {
  FileText, Download, CheckSquare, BookOpen, Users, Calendar,
  DollarSign, Home, GraduationCap, Shield, Heart, Baby, Smile,
  Cpu, Scale, UserCheck, ArrowRight, Printer, Star, ExternalLink,
  HandHeart, Globe, Landmark, ShoppingBag
} from "lucide-react";

const RESOURCE_PACKS = [
  { title: "Veterans Resource Pack", href: "/veterans/resource-pack", icon: Shield, color: "oklch(0.45 0.12 260)", desc: "VA benefits, key contacts, VSO directory, and benefits checklist." },
  { title: "Foster Care Resource Pack", href: "/foster-care/resource-pack", icon: Heart, color: "oklch(0.65 0.15 10)", desc: "Stipend ranges, Medicaid, legal rights, and key agency contacts." },
  { title: "Parents Resource Pack", href: "/parents/resource-pack", icon: Baby, color: "oklch(0.72 0.15 55)", desc: "SSI, Medicaid waivers, ABLE accounts, IEP rights, and key contacts." },
  { title: "Caregivers Resource Pack", href: "/caregivers/resource-pack", icon: HandHeart, color: "oklch(0.55 0.15 140)", desc: "FMLA, Medicaid self-direction, respite care, and caregiver tax benefits." },
  { title: "Self-Advocates Resource Pack", href: "/self-advocates/resource-pack", icon: UserCheck, color: "oklch(0.60 0.15 30)", desc: "Rights, employment, housing, and self-advocacy tools." },
  { title: "Advocates & Legal Pack", href: "/advocates/resource-pack", icon: Scale, color: "oklch(0.48 0.12 192)", desc: "IEP rights, ADA, legal aid contacts, and advocacy scripts." },
  { title: "Assistive Technology Pack", href: "/technology/resource-pack", icon: Cpu, color: "oklch(0.55 0.15 260)", desc: "AAC devices, funding sources, apps, and AT evaluation guide." },
  { title: "Housing Resource Pack", href: "/housing/resource-pack", icon: Home, color: "oklch(0.48 0.15 145)", desc: "Group homes, Section 8, home modifications, and waitlist strategy." },
  { title: "Education Resource Pack", href: "/education/resource-pack", icon: GraduationCap, color: "oklch(0.48 0.18 260)", desc: "IEP, 504, early intervention, college, and vocational training." },
  { title: "Dentistry Resource Pack", href: "/dentistry/resource-pack", icon: Smile, color: "oklch(0.60 0.15 200)", desc: "Sensory-friendly dentists, sedation, insurance, and oral health tips." },
];

const GUIDES = [
  { title: "Disability Benefits Guide", href: "/benefits-guide", icon: DollarSign, color: "oklch(0.45 0.18 260)", desc: "SSI, SSDI, Medicaid, ABLE, Special Needs Trusts, and state programs — with interactive checklist.", badge: "Featured" },
  { title: "Caregiver Benefits Guide", href: "/caregivers/benefits-guide", icon: HandHeart, color: "oklch(0.55 0.15 140)", desc: "FMLA, Medicaid self-direction pay, respite grants, and caregiver tax credits.", badge: null },
  { title: "Veterans Benefits Guide", href: "/veterans/benefits-guide", icon: Shield, color: "oklch(0.45 0.12 260)", desc: "VA disability compensation, pension, Aid & Attendance, CHAMPVA, and housing grants.", badge: null },
  { title: "Planning Ahead Guide", href: "/plan-ahead", icon: FileText, color: "oklch(0.48 0.12 192)", desc: "Special Needs Trusts, Letter of Intent, guardianship, ABLE accounts, and housing waitlists.", badge: null },
  { title: "School Options Parent Guide", href: "/education/school-options-guide", icon: GraduationCap, color: "oklch(0.48 0.18 260)", desc: "19 school types, ABA questions, red flags/green flags, and a 13-area decision framework.", badge: "Printable" },
  { title: "School Safety & Emergency Planning", href: "/education/school-safety-emergency-guide", icon: Shield, color: "oklch(0.48 0.18 260)", desc: "A trauma-informed guide for family safety planning, accessible student supports, drills, reunification, and recovery.", badge: "Printable" },
  { title: "Parent Resource Library", href: "/resources/parent-library", icon: BookOpen, color: "oklch(0.72 0.15 55)", desc: "All 23 downloadable guides, resource packs, and printable tools in one place.", badge: null },
  { title: "IEP Meeting Prep Wizard", href: "/iep-prep", icon: CheckSquare, color: "oklch(0.55 0.15 260)", desc: "Step-by-step IEP preparation with questions, rights, and a printable checklist.", badge: "Tool" },
  { title: "Rate My IEP AI Analyzer", href: "/iep-analyzer", icon: Star, color: "oklch(0.72 0.15 55)", desc: "Upload your IEP and get AI-powered analysis of strengths, gaps, and recommended changes.", badge: "AI Tool" },
  { title: "Benefits Eligibility Calculator", href: "/benefits-calculator", icon: DollarSign, color: "oklch(0.45 0.18 260)", desc: "Answer 10 questions to see which federal and state benefits your family may qualify for.", badge: "Tool" },
  { title: "Transition Planning Timeline", href: "/transition-timeline", icon: Calendar, color: "oklch(0.48 0.12 192)", desc: "Age-by-age planning guide from birth to adulthood for families of children with disabilities.", badge: "Tool" },
  { title: "My Disability Toolkit", href: "/toolkit", icon: Cpu, color: "oklch(0.55 0.15 260)", desc: "Personalized resource toolkit built from a 5-question quiz about your situation and needs.", badge: "Tool" },
  { title: "Condition Comparison Tool", href: "/compare", icon: Scale, color: "oklch(0.48 0.12 192)", desc: "Compare two conditions side-by-side across symptoms, treatments, and support resources.", badge: "Tool" },
  { title: "Getting Started: Your First Support Steps", href: "/guides/getting-started", icon: Heart, color: "oklch(0.60 0.15 30)", desc: "A calm first path for families, caregivers, and self-advocates after a new diagnosis or major change in support needs.", badge: "New" },
  { title: "Legal & Advocacy Navigator", href: "/advocates/legal-navigator", icon: Scale, color: "oklch(0.45 0.12 260)", desc: "ADA, IDEA, Section 504, advocacy preparation, and official elected-representative lookup pathways.", badge: "New" },
  { title: "Taxes, Credits & Records", href: "/guides/taxes-credits-records", icon: DollarSign, color: "oklch(0.55 0.15 140)", desc: "Organize disability-related records and prepare focused tax questions using current IRS resources.", badge: "New" },
  { title: "Communication Choices Guide", href: "/guides/communication-choices", icon: Heart, color: "oklch(0.60 0.15 30)", desc: "AAC, communication access, independent expression, and careful questions about spelling methods.", badge: "New" },
  { title: "Behavioral & Developmental Assessments", href: "/education/evaluations-assessments", icon: CheckSquare, color: "oklch(0.48 0.18 260)", desc: "Prepare for monitoring, screening, and more in-depth developmental or behavioral evaluations.", badge: "New" },
  { title: "Community Health Centers & Low-Cost Care", href: "/guides/community-health-centers", icon: Heart, color: "oklch(0.48 0.12 192)", desc: "Find accessible local care and prepare for health-center appointments and specialty referrals.", badge: "New" },
  { title: "Readiness for Work, Career & Military Life", href: "/employment/readiness", icon: UserCheck, color: "oklch(0.55 0.15 140)", desc: "Connect transition, vocational, employment, self-advocacy, and Veteran readiness pathways.", badge: "New" },
  { title: "Canada & UK Rights and Benefits", href: "/guides/international-rights", icon: Globe, color: "oklch(0.48 0.12 192)", desc: "Official starting points for disability rights, benefits, tax, and support pathways in Canada and the United Kingdom.", badge: "New" },
  { title: "Canada Benefits by Province", href: "/guides/canada-benefits", icon: Globe, color: "oklch(0.48 0.12 192)", desc: "Official benefit and disability-service navigation links for every Canadian province and territory.", badge: "Canada" },
  { title: "Men’s Health Resource Hub", href: "/mens-health", icon: Heart, color: "oklch(0.46 0.13 235)", desc: "Accessible care, wellbeing, life transitions, and detailed health crisis-support planning.", badge: "New" },
  { title: "Women’s Health Resource Hub", href: "/womens-health", icon: Heart, color: "oklch(0.58 0.15 345)", desc: "Accessible care, preventive health conversations, autonomy, safety planning, and crisis support.", badge: "New" },
  { title: "History Resource Hub", href: "/history", icon: Landmark, color: "oklch(0.28 0.08 250)", desc: "Clear, caring history lessons for children, families, and classrooms. Begin with a gentle guide to understanding 9/11.", badge: "New" },
];

const CHECKLISTS = [
  { title: "Questions to Ask a Dentist", href: "/dentistry/sensory-friendly#checklist", icon: Smile, color: "oklch(0.60 0.15 200)", desc: "12 questions across 4 categories with 3-dentist comparison tabs and print/share buttons." },
  { title: "Questions to Ask a School", href: "/education/school-questions-checklist", icon: GraduationCap, color: "oklch(0.48 0.18 260)", desc: "25 questions across 6 categories with 3-school comparison tabs and side-by-side summary." },
  { title: "Questions to Ask a Therapist", href: "/education/therapist-questions-checklist", icon: Heart, color: "oklch(0.65 0.15 10)", desc: "25 questions for evaluating SLP, OT, and ABA providers with comparison view." },
  { title: "Questions to Ask a Housing Provider", href: "/housing/provider-checklist", icon: Home, color: "oklch(0.48 0.15 145)", desc: "26 questions for evaluating group homes, supported living, and Section 8 landlords." },
  { title: "Benefits Checklist (Interactive)", href: "/benefits-guide#checklist", icon: CheckSquare, color: "oklch(0.45 0.18 260)", desc: "Interactive 6-benefit checklist with progress bar and newsletter gate PDF download." },
  { title: "Letter of Intent Builder", href: "/plan-ahead/letter-of-intent", icon: FileText, color: "oklch(0.48 0.12 192)", desc: "Step-by-step form to document your child's daily routines, medical info, and preferences." },
  { title: "Housing Waitlist Tracker", href: "/tools/housing-waitlist-tracker", icon: Home, color: "oklch(0.48 0.15 145)", desc: "Log and track housing waitlist applications, dates, and statuses locally." },
];

const EVENTS_LINKS = [
  { title: "Upcoming Events & Webinars", href: "/events", icon: Calendar, desc: "Free Ability Village webinars, support groups, and disability awareness events." },
  { title: "Support Groups", href: "/support-groups", icon: Users, desc: "Find local and online support groups for families, caregivers, and self-advocates." },
  { title: "Community Q&A Board", href: "/community/ask", icon: Users, desc: "Ask questions and get answers from the Ability Village community." },
  { title: "Spanish Hub (Español)", href: "/es", icon: Globe, desc: "Recursos en español para familias con necesidades especiales." },
];

const MERCHANDISE_LINK = {
  title: "Ability Village Shirts",
  href: "/shop",
  icon: ShoppingBag,
  desc: "Wear an inclusion message and explore two community-support shirt designs with direct store links.",
};

function ResourceCard({ title, href, icon: Icon, color, desc, badge }: { title: string; href: string; icon: any; color: string; desc: string; badge?: string | null }) {
  return (
    <Link href={href} className="group block rounded-xl border-2 border-slate-300 bg-white p-5 shadow-sm outline-none transition-all duration-200 hover:border-slate-700 hover:shadow-md hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2">
      <div className="flex items-start gap-3 mb-2">
        <div className="w-9 h-9 rounded-lg border border-slate-300 bg-slate-100 flex items-center justify-center shrink-0" aria-hidden="true">
          <Icon className="h-5 w-5 text-slate-900" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-slate-950 text-sm underline decoration-slate-300 decoration-2 underline-offset-4 group-hover:decoration-slate-950">{title}</h3>
            {badge && (
              <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white">{badge}</span>
            )}
          </div>
          <p className="text-xs text-slate-700 leading-relaxed mt-1">{desc}</p>
          {badge === "Featured" && <div className="mt-3"><ResourceReviewMeta compact /></div>}
        </div>
      </div>
      <div className="flex items-center gap-1 text-xs font-bold text-slate-900 mt-3 pl-12 underline underline-offset-4">
        View resource <ArrowRight className="h-3 w-3" />
      </div>
    </Link>
  );
}

export default function ResourcesPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <SEO
        title="Resources & Guides — Ability Village"
        description="Free guides, resource packs, interactive checklists, and printable tools for families, caregivers, and veterans navigating disability and special needs."
        url="/resources"
        breadcrumbs={[{ name: "Resources", url: "/resources" }]}
      />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-12" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.35 0.10 210) 100%)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="h-5 w-5 text-teal-400" />
                <span className="text-teal-300 text-sm font-semibold uppercase tracking-widest">Free Resources</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Resources & Guides
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                Free guides, resource packs, interactive checklists, and printable tools — everything families, caregivers, and veterans need to navigate disability and special needs support.
              </p>
            </div>
          </div>
        </section>

        <div className="container py-12 space-y-14">

          {/* HUB RESOURCE PACKS */}
          <section id="resource-packs">
            <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full bg-slate-900" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">Printable One-Pagers</span>
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Hub Resource Packs</h2>
            <p className="text-gray-600 mb-6">Printable one-page summaries of key resources for each hub — designed to take to attorney meetings, school meetings, and doctor appointments.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {RESOURCE_PACKS.map(r => <ResourceCard key={r.href} {...r} />)}
            </div>
          </section>

          {/* GUIDES & TOOLS */}
          <section id="guides">
            <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full bg-slate-900" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">Step-by-Step Guides</span>
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Guides, Playbooks & Tools</h2>
            <p className="text-gray-600 mb-6">Comprehensive guides for navigating diagnosis, education, benefits, and planning — plus free interactive tools.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GUIDES.map(r => <ResourceCard key={r.href} {...r} />)}
            </div>
          </section>

          {/* INTERACTIVE CHECKLISTS */}
          <section id="printables">
            <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full bg-slate-900" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">Interactive & Printable</span>
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Interactive Checklists & Printables</h2>
            <p className="text-gray-600 mb-6">Click to check off items, compare providers side-by-side, save your progress, and print a clean summary to take to meetings.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CHECKLISTS.map(r => <ResourceCard key={r.href} {...r} />)}
            </div>
          </section>

          {/* EVENTS & COMMUNITY */}
          <section id="events">
            <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full bg-slate-900" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">Community</span>
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Events, Support Groups & Community</h2>
            <p className="text-gray-600 mb-6">Free webinars, support groups, and community spaces for families, caregivers, and self-advocates.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EVENTS_LINKS.map(({ title, href, icon: Icon, desc }) => (
                <Link key={href} href={href} className="group block rounded-xl border-2 border-slate-300 bg-white p-5 shadow-sm outline-none transition-all duration-200 hover:border-slate-700 hover:shadow-md hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2">
                  <Icon className="h-6 w-6 mb-3 text-slate-900" aria-hidden="true" />
                  <h3 className="font-bold text-slate-950 text-sm mb-1 underline decoration-slate-300 decoration-2 underline-offset-4 group-hover:decoration-slate-950">{title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{desc}</p>
                </Link>
              ))}
            </div>
          </section>

          <section id="shop" className="border-y border-teal-100 py-10">
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-1 w-10 rounded-full bg-slate-900" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-800">Wear the message</span>
                </div>
                <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Ability Village Shirts</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">Choose a community-support shirt through the external Polar Magic Designs store. Current product listings describe where their support contribution goes.</p>
              </div>
              <Link href={MERCHANDISE_LINK.href} className="inline-flex items-center justify-center gap-2 bg-[oklch(0.48_0.12_192)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[oklch(0.40_0.12_192)]">Shop shirts <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl p-8 text-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.35 0.10 210) 100%)" }}>
            <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Can't find what you need?</h3>
            <p className="text-white/85 mb-6 max-w-xl mx-auto">Our AI assistant can help you find the right resource, or you can ask our community directly.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/community/ask" className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ color: "oklch(0.48 0.12 192)" }}>
                Ask the Community
              </Link>
              <Link href="/directory" className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Search Directory
              </Link>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}
