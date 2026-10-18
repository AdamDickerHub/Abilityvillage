import SponsorPlacement from "@/components/SponsorPlacement";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import { GuidedStartCta } from "@/components/StartWithSituation";
import { AppealReadinessCta } from "@/components/AppealReadinessCta";
import HubProductCollection from "@/components/HubProductCollection";
import { AppointmentPreparationCta } from "@/components/AppointmentPreparationCta";
import HubSecondaryNavigation from "@/components/HubSecondaryNavigation";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import { HubTaskPathways } from "@/components/HubTaskPathways";
import HubSupplementalContent from "@/components/HubSupplementalContent";
import { HUB_ARCHITECTURE_BY_ROOT } from "@shared/hubArchitecture";

import {
  DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, FileText,
  Heart, Search, ChevronRight, Phone, ExternalLink, Star, Shield,
  AlertCircle, CheckCircle, ArrowRight, BookOpen, Users
} from "lucide-react";

const HUB_COLOR = "oklch(0.48 0.18 145)";
const HUB_BG = "oklch(0.97 0.02 145)";
const FUNDING_HUB = HUB_ARCHITECTURE_BY_ROOT.get("/funding");

const SUB_PAGES = [
  {
    icon: Shield,
    title: "Federal Benefits (USA)",
    desc: "SSI, SSDI, Medicaid, Medicare, CHIP, and every federal disability benefit program explained step by step.",
    href: "/funding/federal",
    badge: "Most Visited",
    color: "oklch(0.45 0.18 260)",
  },
  {
    icon: MapPin,
    title: "State-by-State Funding (USA)",
    desc: "All 50 states + DC — Medicaid waivers, state grants, developmental disability services, and local programs.",
    href: "/funding/states",
    badge: "All 50 States",
    color: "oklch(0.48 0.18 145)",
  },
  {
    icon: Building2,
    title: "Medicaid Waivers",
    desc: "Home and Community Based Services (HCBS) waivers, how to apply, waitlists, and what each waiver covers.",
    href: "/funding/waivers",
    badge: "HCBS Waivers",
    color: "oklch(0.55 0.15 200)",
  },
  {
    icon: PiggyBank,
    title: "ABLE Accounts & Special Needs Trusts",
    desc: "Tax-advantaged savings, first-party and third-party trusts, pooled trusts, and how to protect benefits.",
    href: "/funding/able-trusts",
    badge: "Tax-Free Savings",
    color: "oklch(0.60 0.15 55)",
  },
  {
    icon: Gift,
    title: "Grants Database",
    desc: "Disability-specific grants, scholarships, emergency funds, and foundation grants by condition and age group.",
    href: "/funding/grants",
    badge: "Free Money",
    color: "oklch(0.65 0.15 30)",
  },
  {
    icon: Globe,
    title: "Canada — Provinces & Territories",
    desc: "All 13 provinces and territories — RDSP, provincial disability benefits, autism funding, and support programs.",
    href: "/funding/canada",
    badge: "All 13 Provinces",
    color: "oklch(0.55 0.15 10)",
  },
  {
    icon: BookOpen,
    title: "UK & Europe Funding",
    desc: "PIP, DLA, Attendance Allowance, Carer's Allowance, EU disability benefits, and country-by-country guides.",
    href: "/funding/uk-europe",
    badge: "UK + 27 EU Countries",
    color: "oklch(0.48 0.12 260)",
  },
  {
    icon: Globe,
    title: "International Funding",
    desc: "Australia NDIS, Israel disability benefits, Costa Rica, Caribbean, Central America, and global resources.",
    href: "/funding/international",
    badge: "100+ Countries",
    color: "oklch(0.55 0.15 140)",
  },
];

const FUNDING_PATHWAYS = [
  { icon: Shield, title: "U.S. benefits", detail: "SSI, SSDI, Medicaid, Medicare, CHIP, and federal starting points.", href: "/funding/federal" },
  { icon: MapPin, title: "State and waiver help", detail: "State programs, HCBS waivers, and location-specific next steps.", href: "/funding/states" },
  { icon: PiggyBank, title: "Planning and savings", detail: "ABLE accounts, trusts, records, and appeal-readiness resources.", href: "/funding/able-trusts" },
  { icon: Globe, title: "Canada, UK, and global", detail: "Country and region pathways beyond the United States.", href: "/funding/international" },
];

export default function FundingHub() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 145)" }}>
      <SEO
        title="Funding & Grants Resource Hub — Ability Village"
        description="Find financial assistance for disabilities — SSI, SSDI, Medicaid waivers, ABLE accounts, special needs trusts, grants, and state-by-state funding guides."
        url="/funding"
        keywords="disability funding, SSI disability, Medicaid waiver, ABLE account, special needs grants"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is SSI and does my child with a disability qualify?", "acceptedAnswer": { "@type": "Answer", "text": "SSI (Supplemental Security Income) provides monthly payments to children with disabilities whose families have limited income and resources. The child must have a medically determinable physical or mental condition that causes marked and severe functional limitations. Apply at SSA.gov or your local Social Security office." } },
            { "@type": "Question", "name": "What is an ABLE account and how much can I contribute?", "acceptedAnswer": { "@type": "Answer", "text": "An ABLE account is a tax-advantaged savings account for people with disabilities (onset before age 26) that doesn't affect SSI or Medicaid eligibility. Families and individuals can contribute up to $18,000 per year (2024). Funds can be used for education, housing, transportation, and assistive technology." } },
            { "@type": "Question", "name": "What is a Special Needs Trust and why do I need one?", "acceptedAnswer": { "@type": "Answer", "text": "A Special Needs Trust (SNT) holds assets for a person with a disability without disqualifying them from SSI or Medicaid. Without an SNT, an inheritance or lawsuit settlement over $2,000 can eliminate benefits. An SNT can be funded with any amount and managed by a trustee for the beneficiary's lifetime." } },
            { "@type": "Question", "name": "What is Medicaid waiver and how do I apply?", "acceptedAnswer": { "@type": "Answer", "text": "Medicaid HCBS (Home and Community-Based Services) waivers fund services like personal care, respite, day programs, and supported employment for people with disabilities who would otherwise need institutional care. Apply through your state Medicaid office - waitlists can be years long, so apply as early as possible." } }
          ]
        }}
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* HERO */}
        <section className="border-b border-slate-200 bg-slate-50 py-10 lg:py-12">
          <div className="container">
            <div className="max-w-6xl border-l-4 pl-5 md:pl-7" style={{ borderLeftColor: HUB_COLOR }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-md" style={{ backgroundColor: HUB_COLOR }}>
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-bold uppercase tracking-widest text-teal-800">Funding & Grants Resource Hub</span>
              </div>
              <h1 className="mb-4 max-w-3xl text-4xl font-bold leading-tight text-slate-950 md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Explore Funding and Benefits Pathways
              </h1>
              <p className="mb-6 max-w-3xl text-lg leading-relaxed text-slate-700">
                Start with the funding question in front of you, then use the existing guides, preparation tools, and official agency pathways to plan your next step. This hub organizes federal, state or provincial, grant, savings, and international resources without determining eligibility.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/tools/funding-pathway-finder" className="inline-flex items-center gap-2 rounded-md bg-teal-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Search className="h-4 w-4" style={{ color: HUB_COLOR }} />
                  Funding Pathway Finder
                </Link>
                <Link href="/tools/funding-meeting-checklist" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  Printable meeting checklist
                </Link>
                <Link href="/funding/federal" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Shield className="h-4 w-4" style={{ color: HUB_COLOR }} />
                  Federal Benefits (USA)
                </Link>
                <Link href="/funding/states" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <MapPin className="h-4 w-4 text-teal-800" />
                  Find My State
                </Link>
                <Link href="/funding/grants" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Gift className="h-4 w-4 text-teal-800" />
                  Grants Database
                </Link>
                <Link href="/funding/crisis-support#crisis-guide" className="inline-flex items-center gap-2 rounded-md border border-red-700 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-900 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2">
                  <AlertCircle className="h-4 w-4" /> Financial Crisis Plan
                </Link>
              </div>
            </div>
          </div>
        </section>
        <HubSecondaryNavigation title="On this hub" />
        <HubLocalDiscovery hubName="funding and benefits" directoryCategory="Disability Services" directoryQuery="disability benefits funding grants" description="Find published disability-service organizations and local support listings alongside the official funding pathways already in this hub." />
        <HubTaskPathways rootPath="/funding" />

        {/* PRIMARY PATHWAYS */}
        <div className="py-6 border-b border-green-100" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-white">
              {FUNDING_PATHWAYS.map(({ icon: Icon, title, detail, href }) => (
                <Link key={href} href={href} className="group rounded-xl border border-white/20 bg-white/10 p-3 hover:bg-white/20 transition-colors">
                  <div className="flex items-center gap-2 font-semibold text-sm"><Icon className="h-4 w-4" /> {title}</div>
                  <div className="text-xs text-green-100 mt-1 leading-snug">{detail}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <section id="prepare" className="container pt-8 space-y-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Prepare before you apply or meet</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Use the support tools already in Ability Village</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">These tools help visitors organize questions, notices, records, and next steps. They do not determine benefits, legal rights, or financial eligibility.</p>
          </div>
          <GuidedStartCta audience="funding" message="Choose the support question that is most urgent—benefits, school, caregiving, advocacy, work, housing, or a new diagnosis—before comparing programs." />
          <AppealReadinessCta />
          <AppointmentPreparationCta audience="benefits or financial-planning meeting" accent="teal" />
          <HubProductCollection title="Books and planning resources" description="Explore general benefits, financial-planning, and document-organization resources alongside the free programs, appeal toolkit, and funding guides in this hub." queries={[{ label: "Special needs financial planning", query: "Special Needs Financial Planning Guide Special Needs Trust", note: "General educational reading; consider qualified advice for individual financial decisions." }, { label: "Benefits reference books", query: "Disability Benefits SSI SSDI Reference Book", note: "General program-reference materials to complement official benefit information." }, { label: "Document organizers", query: "Document Organizer Binder Special Needs Care", note: "General record-keeping resources for notices, deadlines, and planning papers." }]} />
        </section>

        {/* IMPORTANT NOTICE */}
        <div className="container py-6">
          <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5 flex gap-4">
            <AlertCircle className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 mb-1">Start with verified program information</h3>
              <p className="text-sm text-amber-800">Program rules, payments, waitlists, and application processes change. Use this hub to organize official pathways and questions for an agency, advocate, or qualified advisor; it does not predict eligibility or outcomes.</p>
            </div>
          </div>
        </div>

        {/* SUB-PAGE GRID */}
        <section className="container pb-16">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Explore the Hub</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
              Explore existing funding resources by category
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {SUB_PAGES.map(({ icon: Icon, title, desc, href, badge, color }) => (
              <Link
                key={href}
                href={href}
                className="group relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${color}20` }}>
                  <Icon className="h-5 w-5" style={{ color }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm leading-snug pr-16">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed flex-1">{desc}</p>
                <div className="flex items-center gap-1 mt-3 text-xs font-semibold" style={{ color }}>
                  Explore <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          {/* Sponsor placement — financial advisors, SNT attorneys, ABLE account providers */}
          <SponsorPlacement
            context="Funding & Grants"
            targetAudience="families seeking disability funding, SNT attorneys, and financial advisors"
            variant="banner"
            className="mb-8"
          />
          {/* QUICK START GUIDE */}
          <div className="rounded-2xl p-8 mb-10" style={{ backgroundColor: HUB_BG }}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Quick Start: Where Should I Begin?
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { q: "My child was just diagnosed", a: "Start with SSI for children, your state's Medicaid waiver, and the Grants Database for condition-specific grants.", links: [{ label: "Federal Benefits", href: "/funding/federal" }, { label: "Medicaid Waivers", href: "/funding/waivers" }, { label: "Grants", href: "/funding/grants" }] },
                { q: "I'm an adult with a disability", a: "Apply for SSDI if you've worked, or SSI if you haven't. Check your state's vocational rehabilitation and housing programs.", links: [{ label: "Federal Benefits", href: "/funding/federal" }, { label: "Find My State", href: "/funding/states" }, { label: "ABLE Accounts", href: "/funding/able-trusts" }] },
                { q: "I'm a caregiver or parent", a: "Look into Medicaid waivers for respite and home care, caregiver stipend programs, and ABLE accounts for your loved one.", links: [{ label: "Medicaid Waivers", href: "/funding/waivers" }, { label: "Find My State", href: "/funding/states" }, { label: "ABLE Accounts", href: "/funding/able-trusts" }] },
                { q: "I'm in Canada", a: "Start with the RDSP (Registered Disability Savings Plan), your province's disability support program, and federal DTC.", links: [{ label: "Canada Guide", href: "/funding/canada" }] },
                { q: "I'm in the UK", a: "Apply for PIP or DLA, check Carer's Allowance, and look into local authority care assessments.", links: [{ label: "UK & Europe Guide", href: "/funding/uk-europe" }] },
                { q: "I need emergency funds now", a: "Check the Grants Database for emergency assistance funds, and contact your local 211 for immediate local resources.", links: [{ label: "Grants Database", href: "/funding/grants" }, { label: "International", href: "/funding/international" }] },
              ].map(({ q, a, links }) => (
                <div key={q} className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 text-sm mb-2 flex items-start gap-2">
                    <Search className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    {q}
                  </h4>
                  <p className="text-xs text-gray-600 mb-3 leading-relaxed">{a}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {links.map(({ label, href }) => (
                      <Link key={href} href={href} className="text-xs font-semibold px-2 py-1 rounded-lg transition-colors" style={{ backgroundColor: `${HUB_COLOR}15`, color: HUB_COLOR }}>
                        {label} →
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CROSS-LINKS TO OTHER HUBS */}
          <div className="border-t border-gray-100 pt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Related Hubs & Resources</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: "Veterans Benefits", href: "/veterans/benefits", desc: "VA disability, pension, GI Bill, and more" },
                { label: "Financial Benefits Guide", href: "/financial-benefits", desc: "Comprehensive benefits overview" },
                { label: "Grants & Scholarships", href: "/grants", desc: "Disability-specific grant listings" },
                { label: "Future Care Planning", href: "/future-care-plan", desc: "Financial planning for long-term care" },
                { label: "Parents Financial Resources", href: "/parents/financial", desc: "Financial guides for parents" },
                { label: "Caregivers Legal & Financial", href: "/caregivers/legal-financial", desc: "Financial planning for caregivers" },
                { label: "Self-Advocates: Benefits", href: "/self-advocates/rights", desc: "Benefits for self-advocates" },
                { label: "Conditions A–Z", href: "/conditions", desc: "Condition-specific funding resources" },
              ].map(({ label, href, desc }) => (
                <Link key={href} href={href} className="group flex gap-3 p-3 rounded-xl border border-gray-100 bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <DollarSign className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                  <div>
                    <div className="font-semibold text-xs text-gray-900 group-hover:text-green-700 transition-colors">{label}</div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          
      <PeopleAlsoAsk
        accentColor="oklch(0.55 0.15 55)"
        items={[
        { question: "What is SSI and does my child with a disability qualify?", answer: "SSI (Supplemental Security Income) provides monthly payments to children with disabilities whose families have limited income and resources. The child must have a medically determinable physical or mental condition that causes marked and severe functional limitations. Apply at SSA.gov or your local Social Security office." },
        { question: "What is an ABLE account and how much can I contribute?", answer: "An ABLE account is a tax-advantaged savings account for people with disabilities (onset before age 26) that doesn't affect SSI or Medicaid eligibility. Families and individuals can contribute up to $18,000 per year (2024). Funds can be used for education, housing, transportation, and assistive technology." },
        { question: "What is a Special Needs Trust and why do I need one?", answer: "A Special Needs Trust (SNT) holds assets for a person with a disability without disqualifying them from SSI or Medicaid. Without an SNT, an inheritance or lawsuit settlement over $2,000 can eliminate benefits. An SNT can be funded with any amount and managed by a trustee for the beneficiary's lifetime." },
        { question: "Are there grants available for families of children with disabilities?", answer: "Yes. Federal programs include Medicaid HCBS waivers, IDEA state grants, and Title V maternal and child health grants. Private foundations like the Autism Science Foundation, United Cerebral Palsy, and Easter Seals also offer direct family grants. Search the Ability Village Funding Hub for condition-specific grants." },
        { question: "What is Medicaid waiver and how do I apply?", answer: "Medicaid HCBS (Home and Community-Based Services) waivers fund services like personal care, respite, day programs, and supported employment for people with disabilities who would otherwise need institutional care. Apply through your state Medicaid office — waitlists can be years long, so apply as early as possible." },
        ]}
      />
      </div>
        </section>
        {FUNDING_HUB && <HubSupplementalContent hub={FUNDING_HUB} />}
      </main>
      <Footer />
    </div>
  );
}
