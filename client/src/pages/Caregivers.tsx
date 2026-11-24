/* Ability Village Caregivers Page — Full Build */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import PrintShareBar from "@/components/PrintShareBar";
import {
  ArrowRight, Heart, Users, BookOpen, Home, Calendar,
  DollarSign, Shield, Phone, Globe, Star, CheckCircle,
  Lightbulb, Clock, HandHeart, AlertCircle, ExternalLink,
  Baby, Stethoscope, Brain, Smile, ChevronRight, LifeBuoy,
} from "lucide-react";
import { Leaf, Scale } from "lucide-react";
const CAREGIVERS_HUB_COLOR = "oklch(0.55 0.15 200)";
const CAREGIVERS_HUB_BG = "oklch(0.97 0.02 200)";
const CAREGIVERS_HUB_SECTIONS = [
  { icon: Heart, title: "Family Caregiver Guide", href: "/caregivers/family", desc: "Getting started, safe caregiving techniques, medication management, and key resources.", badge: "53M Caregivers" },
  { icon: Users, title: "Professional Caregivers", href: "/caregivers/professional", desc: "Becoming a paid caregiver, training, certification, worker rights, and career development.", badge: "4.5M Jobs" },
  { icon: Leaf, title: "Burnout & Self-Care", href: "/caregivers/burnout", desc: "Recognizing burnout, recovery strategies, self-care practices, and mental health support.", badge: "40-70% burnout" },
  { icon: Brain, title: "Respite Care", href: "/caregivers/respite", desc: "In-home respite, adult day programs, overnight respite, and how to fund it.", badge: "Essential Breaks" },
  { icon: Scale, title: "Legal & Financial", href: "/caregivers/legal-financial", desc: "Guardianship, POA, advance directives, special needs trusts, and ABLE accounts.", badge: "Protect Your Rights" },
  { icon: DollarSign, title: "Getting Paid to Caregive", href: "/caregivers/paid-programs", desc: "Medicaid self-direction, CDPAP, VA caregiver stipend, and state-specific programs.", badge: "Up to $2,700+/mo" },
  { icon: BookOpen, title: "End of Life Care", href: "/caregivers/end-of-life", desc: "Palliative care, hospice, advance directives, grief support, and bereavement resources.", badge: "Compassionate Care" },
  { icon: Globe, title: "International Resources", href: "/caregivers/international", desc: "UK, Canada, Australia, New Zealand, Costa Rica, and Israel caregiver support systems.", badge: "Global Coverage" },
];
import RelatedResources from "@/components/RelatedResources";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import HubProductCollection from "@/components/HubProductCollection";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import CaregiverStartGuide from "@/components/CaregiverStartGuide";
import CaregiverQuickActions from "@/components/CaregiverQuickActions";


const teal = "oklch(0.48 0.12 192)";
const orange = "oklch(0.72 0.15 55)";
const navy = "oklch(0.22 0.06 240)";

/* --- DATA ----------------------------------------------- */

const resourceGuides = [
  {
    icon: BookOpen,
    title: "Getting Started as a Caregiver",
    desc: "A step-by-step guide for newly appointed family caregivers — from understanding the diagnosis to building a care team and navigating insurance.",
    tags: ["New Caregivers", "Planning"],
    color: teal,
  },
  {
    icon: Calendar,
    title: "Daily Care Routines & Schedules",
    desc: "Practical templates for medication management, therapy appointments, personal care routines, and school coordination for children and adults with disabilities.",
    tags: ["Daily Care", "Organization"],
    color: orange,
  },
  {
    icon: Brain,
    title: "Understanding Your Loved One's Condition",
    desc: "Condition-specific guides covering what to expect, how symptoms progress, and how to adapt your care approach as needs change over time.",
    tags: ["Education", "Conditions"],
    color: teal,
  },
  {
    icon: Shield,
    title: "Legal Rights & Advocacy",
    desc: "Know your rights under the ADA, IDEA, and Equality Act. Includes IEP guidance, guardianship options, and how to advocate effectively in medical and educational settings.",
    tags: ["Legal", "Advocacy"],
    color: orange,
  },
  {
    icon: DollarSign,
    title: "Financial Planning for Caregivers",
    desc: "Medicaid waivers, ABLE accounts, SSI/SSDI, caregiver tax credits, and special needs trusts — a plain-language guide to financial tools available to caregiving families.",
    tags: ["Financial", "Benefits"],
    color: teal,
  },
  {
    icon: Home,
    title: "Home Modifications & Accessibility",
    desc: "Practical modifications for wheelchairs, sensory needs, fall prevention, and communication aids — including funding sources and contractor resources.",
    tags: ["Home", "Accessibility"],
    color: orange,
  },
];

const respiteCareTypes = [
  {
    icon: Home,
    title: "In-Home Respite",
    desc: "A trained caregiver comes to your home so you can take a break. Services range from a few hours per week to overnight stays.",
    examples: ["Home health aides", "Personal support workers", "Companion care", "Overnight respite"],
    who: "Best for: Families who prefer care in a familiar environment",
  },
  {
    icon: Users,
    title: "Day Programs & Adult Day Centers",
    desc: "Structured daytime programs offering social activities, therapies, and supervision — giving family caregivers a full workday break.",
    examples: ["Adult day health centers", "Therapeutic day programs", "Social recreation programs", "Vocational day programs"],
    who: "Best for: Adults with disabilities who benefit from social engagement",
  },
  {
    icon: Star,
    title: "Residential / Overnight Respite",
    desc: "Short-term residential stays at a group home, care facility, or host family — from a weekend to several weeks.",
    examples: ["Crisis respite homes", "Host family programs", "Short-term residential facilities", "Camp-based respite"],
    who: "Best for: Families needing extended breaks or during emergencies",
  },
  {
    icon: Baby,
    title: "Childcare & After-School Respite",
    desc: "Specialized childcare for children with disabilities, including after-school programs, summer camps, and holiday care.",
    examples: ["Inclusive summer camps", "After-school disability programs", "Therapeutic recreation", "Sibling support programs"],
    who: "Best for: Parents of children with disabilities needing childcare support",
  },
  {
    icon: Globe,
    title: "Virtual & Remote Respite",
    desc: "Online supervision, virtual companionship, and telehealth support that allows caregivers to step away while their loved one is safely engaged.",
    examples: ["Virtual companion services", "Online social groups", "Telehealth check-ins", "Digital activity programs"],
    who: "Best for: Rural families or those with limited local options",
  },
  {
    icon: Stethoscope,
    title: "Medical Respite",
    desc: "Short-term medical care for individuals with complex health needs, allowing caregivers to recover from illness or attend to personal needs.",
    examples: ["Skilled nursing facilities", "Hospital-based respite", "Hospice respite care", "Medically fragile programs"],
    who: "Best for: Caregivers of individuals with complex medical needs",
  },
];

const supportGroups: OrgItem[] = [
  {
    name: "Eldercare Locator",
    region: "🇺🇸 USA — National",
    desc: "A public service of the U.S. Administration for Community Living that connects people with local aging and caregiver-support resources, including Area Agencies on Aging.",
    url: "https://eldercare.acl.gov/",
    tags: ["Local Referrals", "Government"],
  },
  {
    name: "National Family Caregiver Support Program",
    region: "🇺🇸 USA — National",
    desc: "The U.S. Administration for Community Living program funds state and territory caregiver supports such as information, access assistance, training, counseling, support groups, respite, and limited supplemental services.",
    url: "https://acl.gov/programs/support-caregivers/national-family-caregiver-support-program",
    tags: ["Government", "Respite"],
  },
  {
    name: "ARCH National Respite Network",
    region: "🇺🇸 USA — North Carolina",
    desc: "The national voice for respite care — connects caregivers to local respite programs, training, and advocacy resources across all 50 states.",
    url: "https://archrespite.org",
    tags: ["Respite", "National"],
  },
  {
    name: "Caregiver Action Network",
    region: "🇺🇸 USA — DC",
    desc: "Peer support, education, and advocacy for family caregivers. Offers online communities, caregiver help desk, and national awareness campaigns.",
    url: "https://caregiveraction.org",
    tags: ["Peer Support", "Advocacy"],
  },
  {
    name: "VA Caregiver Support Program",
    region: "🇺🇸 USA — Veterans and families",
    desc: "The U.S. Department of Veterans Affairs program offers caregiver education, coaching, peer support, referrals, and local Caregiver Support Teams for eligible Veterans and their caregivers.",
    url: "https://www.caregiver.va.gov/",
    tags: ["Veterans", "Government"],
  },
  {
    name: "Family Caregiver Alliance",
    region: "🇺🇸 USA — California",
    desc: "Comprehensive fact sheets, online support groups, and a national caregiver support program with state-by-state resource guides.",
    url: "https://caregiver.org",
    tags: ["Resources", "Support Groups"],
  },
  {
    name: "Carers Canada",
    region: "🇨🇦 Canada — Ontario",
    desc: "Canada's national voice for caregivers — policy advocacy, research, and connection to provincial caregiver support programs.",
    url: "https://carerscanada.ca",
    tags: ["National", "Policy"],
  },
  {
    name: "Canadian Centre for Caregiving Excellence",
    region: "🇨🇦 Canada — National",
    desc: "A national Canadian organization that shares caregiver research, learning resources, and policy work for caregivers and care providers.",
    url: "https://canadiancaregiving.org/",
    tags: ["Learning", "National"],
  },
  {
    name: "Carers UK",
    region: "🇬🇧 UK — England",
    desc: "Advice, information, and support for unpaid carers in the UK. Includes Carers UK Forum, local carer groups, and benefits guidance.",
    url: "https://carersuk.org",
    tags: ["Benefits", "Community"],
  },
  {
    name: "Carers Trust — Local Carer Services",
    region: "🇬🇧 UK — England, Scotland and Wales",
    desc: "Search the Carers Trust network for local carer-support and replacement-care services; availability varies by area.",
    url: "https://carers.org/help-for-carers/carer-services-near-you",
    tags: ["Local Referrals", "Replacement Care"],
  },
  {
    name: "Carers Australia",
    region: "🇦🇺 Australia — Australian Capital Territory",
    desc: "National advocacy and support for Australian carers, with state-based carer associations providing local services and peer support.",
    url: "https://carersaustralia.com.au",
    tags: ["National", "Advocacy"],
  },
  {
    name: "Carer Gateway",
    region: "🇦🇺 Australia — National",
    desc: "An Australian Government program offering free online, phone, and in-person support, including planning, counseling, peer support, and connections to local services for unpaid carers.",
    url: "https://www.carergateway.gov.au/",
    tags: ["Government", "Local Referrals"],
  },
];

const financialPrograms = [
  {
    title: "Medicaid Home & Community-Based Waivers",
    region: "🇺🇸 USA",
    desc: "State-administered programs that fund in-home care, respite, day programs, and other services. Many states allow family members to be paid as caregivers.",
    link: "https://medicaid.gov/medicaid/home-community-based-services",
  },
  {
    title: "ABLE Accounts",
    region: "🇺🇸 USA",
    desc: "Tax-advantaged savings accounts for individuals with disabilities. Funds can be used for disability-related expenses including caregiving support.",
    link: "https://ablenrc.org",
  },
  {
    title: "VA Caregiver Support Program",
    region: "🇺🇸 USA",
    desc: "Monthly stipends, health insurance, mental health support, and respite care for caregivers of eligible post-9/11 veterans.",
    link: "https://caregiver.va.gov",
  },
  {
    title: "Canada Caregiver Credit",
    region: "🇨🇦 Canada",
    desc: "Federal tax credit for Canadians who support a spouse, common-law partner, or dependent with a physical or mental impairment.",
    link: "https://canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html",
  },
  {
    title: "Carer's Allowance",
    region: "🇬🇧 UK",
    desc: "Weekly benefit for people who give at least 35 hours of care per week to someone with substantial caring needs. Currently £81.90/week.",
    link: "https://gov.uk/carers-allowance",
  },
  {
    title: "Carer Payment (Australia)",
    region: "🇦🇺 Australia",
    desc: "Income support payment for people who provide constant care to someone with a severe disability, illness, or age-related condition.",
    link: "https://servicesaustralia.gov.au/carer-payment",
  },
];

const selfCareStrategies = [
  {
    icon: Heart,
    title: "Recognize Caregiver Burnout",
    desc: "Burnout is not weakness — it's a medical reality. Signs include exhaustion, resentment, withdrawal, and declining health. Acknowledging it is the first step to recovery.",
    color: "oklch(0.65 0.15 10)",
  },
  {
    icon: Users,
    title: "Build Your Support Network",
    desc: "You don't have to do this alone. Identify family members, friends, neighbors, and community volunteers who can share the load — even in small ways.",
    color: teal,
  },
  {
    icon: Clock,
    title: "Schedule Regular Breaks",
    desc: "Use respite care, day programs, or trusted family members to take regular time off. Even 2–3 hours per week makes a measurable difference in caregiver wellbeing.",
    color: orange,
  },
  {
    icon: Stethoscope,
    title: "Prioritize Your Own Health",
    desc: "Caregivers are twice as likely to delay their own medical care. Keep your own appointments, medications, and health screenings — you cannot pour from an empty cup.",
    color: teal,
  },
  {
    icon: Brain,
    title: "Mental Health Support",
    desc: "Therapy, counseling, and peer support groups are not luxuries — they are essential tools. Many states offer free mental health services specifically for caregivers.",
    color: "oklch(0.55 0.15 260)",
  },
  {
    icon: Lightbulb,
    title: "Set Realistic Expectations",
    desc: "Perfect caregiving is not possible. Focus on what matters most, accept help graciously, and give yourself permission to not have all the answers.",
    color: orange,
  },
];

const crisisResources = [
  { name: "988 Suicide & Crisis Lifeline", detail: "Call or text 988 (USA/Canada)", phone: "988", region: "🇺🇸🇨🇦" },
  { name: "Caregiver Help Desk", detail: "1-855-227-3640 (Mon–Fri 8am–7pm ET)", phone: "18552273640", region: "🇺🇸" },
  { name: "Samaritans UK", detail: "116 123 — free, 24/7", phone: "116123", region: "🇬🇧" },
  { name: "Lifeline Australia", detail: "13 11 14 — free, 24/7", phone: "131114", region: "🇦🇺" },
];

const caregiverTypes = [
  { icon: Heart, label: "Family Caregivers", desc: "Parents, spouses, siblings, and adult children providing unpaid care at home" },
  { icon: HandHeart, label: "Professional Caregivers", desc: "Home health aides, personal support workers, and direct support professionals" },
  { icon: Baby, label: "Parent Caregivers", desc: "Parents of children with disabilities navigating education, therapy, and daily care" },
  { icon: Users, label: "Sandwich Generation", desc: "Adults caring for both aging parents and children with disabilities simultaneously" },
  { icon: Stethoscope, label: "Medical Caregivers", desc: "Caregivers supporting individuals with complex medical needs and technology dependence" },
  { icon: Globe, label: "Long-Distance Caregivers", desc: "Family members coordinating care from a distance across cities or countries" },
];

/* --- COMPONENT ------------------------------------------- */

export default function CaregiversPage() {
  return (
    <>
      <SEO
        title="Caregivers Resource Hub — Ability Village"
        description="Support and resources for family and professional caregivers. Burnout prevention, respite care, legal rights, and financial assistance."
        url="/caregivers"
        keywords="disability caregiver support, caregiver burnout, respite care, paid caregiver programs"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What financial support is available for family caregivers?", "acceptedAnswer": { "@type": "Answer", "text": "Family caregivers may qualify for Medicaid self-direction programs (paying family members as caregivers), FMLA unpaid leave, caregiver tax deductions, state respite care grants, and the National Family Caregiver Support Program. Contact your Area Agency on Aging or state Medicaid office." } },
            { "@type": "Question", "name": "What is respite care and how do I access it?", "acceptedAnswer": { "@type": "Answer", "text": "Respite care is temporary relief for caregivers - in-home help, adult day programs, or short-term residential care. Access it through ARCH National Respite Network, your state's Lifespan Respite program, Medicaid waivers, or the VA Caregiver Support Program if caring for a veteran." } },
            { "@type": "Question", "name": "How do I prevent caregiver burnout?", "acceptedAnswer": { "@type": "Answer", "text": "Set boundaries and ask for help before you reach crisis. Use respite care regularly, join a caregiver support group, maintain your own medical appointments, and contact the Caregiver Action Network (1-855-227-3640) for free coaching and peer support." } },
            { "@type": "Question", "name": "Can I get paid to care for a family member with a disability?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, in many states. Medicaid self-direction programs allow family members (except spouses in some states) to be paid as personal care attendants. Contact your state Medicaid office or Independent Living Center to apply. Rates vary by state and care level." } }
          ]
        }}
      />
    <PageLayout section="community"
      title="Caregivers Resource Hub"
      subtitle="Practical help for family and professional caregivers: make a care plan, find respite, prepare for care-team visits, and make room for your own wellbeing."
      heroPresentation="image-header"
      heroImage="/manus-storage/caregivers-connection-header-web_68a416fd.jpg"
      heroImageAlt="Illustration of an older wheelchair user and two family members planning together around a notebook at home"
      heroEyebrow="Ability Village · Caregivers"
      heroIntro="Support for them. Support for you."
      heroActions={[
        { label: "Find my starting point", href: "/caregivers/family" },
        { label: "Explore respite & backup care", href: "/caregivers/respite" },
      ]}
      hubSecondaryNavigation={false}
      heroColor="oklch(0.48 0.12 192)"
      badge="Family · Professional · Respite"
	      hubTableOfContents={[
        { label: "Find your starting point", href: "#start-here" },
        { label: "Make a plan", href: "#caregiver-practical" },
        { label: "Caregiver guides", href: "#caregiver-guides" },
        { label: "Respite care", href: "#respite-care" },
        { label: "Support groups", href: "#caregiver-support" },
        { label: "Financial help", href: "#caregiver-financial" },
        { label: "Wellbeing", href: "#caregiver-wellbeing" },
        { label: "Crisis support", href: "#caregiver-crisis" },
      ]}
      breadcrumb={[{ label: "Caregivers Resource Hub", href: "/caregivers" }]}
    >
	      <div className="py-16">
        <div className="container space-y-16">
          <CaregiverStartGuide />
          <CaregiverQuickActions />
          <HubLocalDiscovery hubName="Caregivers" directoryQuery="caregiver respite support" description="Find caregiver support, respite, training, and disability services near you." />
	          <HubProductCollection title="Books and practical resources" description="Explore general resources for caregiver resilience, home routines, and accessible daily living alongside the free support, respite, and planning guides in this hub." queries={[{ label: "Caregiver resilience books", query: "caregiver burnout self care books", note: "General reading for rest, resilience, and support planning." }, { label: "Home safety and transfer aids", query: "ergonomic mobility transfer aids caregivers", note: "General equipment to explore for safer routines; consider individualized guidance when needed." }, { label: "Daily living support tools", query: "daily living home safety tools caregivers", note: "General-purpose tools for routines and home accessibility." }]} />
	          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: CAREGIVERS_HUB_COLOR }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: CAREGIVERS_HUB_COLOR }}>Caregivers Resource Hub — Deep Dive Guides</span>
            </div>
            <h2 id="caregiver-guides" className="scroll-mt-28 text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>Everything a Caregiver Needs</h2>
            <p className="text-gray-600 mb-6 max-w-2xl">Each section is a comprehensive guide covering every aspect of caregiving — from getting started to sustaining yourself for the long haul.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CAREGIVERS_HUB_SECTIONS.map(section => {
                const Icon = section.icon;
                return (
                  <Link key={section.href} href={section.href} className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: CAREGIVERS_HUB_BG }}><Icon className="h-5 w-5" style={{ color: CAREGIVERS_HUB_COLOR }} /></div>
                      <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ backgroundColor: CAREGIVERS_HUB_BG, color: CAREGIVERS_HUB_COLOR }}>{section.badge}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">{section.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed flex-1 mb-3">{section.desc}</p>
                    <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: CAREGIVERS_HUB_COLOR }}>Read Guide <ChevronRight className="h-3.5 w-3.5" /></div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* -- WHO THIS IS FOR -- */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Who We Serve</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Every Type of Caregiver
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Caregiving looks different for everyone. Whether you're a parent, spouse, adult child, or paid professional — Ability Village has resources tailored to your situation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {caregiverTypes.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex gap-4 p-5 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-shadow">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                    <Icon className="h-5 w-5" style={{ color: teal }} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{label}</div>
                    <div className="text-sm text-gray-500 leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* -- RESOURCE GUIDES -- */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Guides & Education</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                Caregiver Resources & Guides
              </h2>
              <PrintShareBar title="Caregiver Resources & Guides" accentColor={teal} pageName="Caregivers" />
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Practical guides for managing daily care, navigating systems, and planning for the future — written for real caregivers, not professionals.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {resourceGuides.map(({ icon: Icon, title, desc, tags, color }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${color}18` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {tags.map(t => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: `${color}12`, color }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* -- RESPITE CARE -- */}
          <section id="respite-care" className="scroll-mt-28">
          <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Take a Break</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Respite Care Options
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Respite care gives caregivers a temporary break while ensuring their loved one continues to receive quality support. It is not a luxury — it is a medical necessity for sustainable caregiving.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {respiteCareTypes.map(({ icon: Icon, title, desc, examples, who }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.12)" }}>
                    <Icon className="h-5 w-5" style={{ color: orange }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{desc}</p>
                  <ul className="space-y-1 mb-4">
                    {examples.map(ex => (
                      <li key={ex} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle className="h-3.5 w-3.5 flex-shrink-0" style={{ color: orange }} />
                        {ex}
                      </li>
                    ))}
                  </ul>
                  <div className="text-xs font-semibold px-3 py-1.5 rounded-lg" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.08)", color: orange }}>
                    {who}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-5 rounded-xl border-2 flex flex-col sm:flex-row items-start sm:items-center gap-4" style={{ borderColor: orange, backgroundColor: "oklch(0.72 0.15 55 / 0.05)" }}>
              <AlertCircle className="h-6 w-6 flex-shrink-0" style={{ color: orange }} />
              <div className="flex-1">
                <div className="font-bold text-gray-900 mb-1">Finding Funded Respite in Your Area</div>
                <div className="text-sm text-gray-600">Many respite programs are funded through Medicaid waivers, state developmental disability agencies, or nonprofit grants — meaning they may be free or low-cost. Contact your state's DD agency or use our directory to find local respite providers.</div>
              </div>
              <Link href="/directory?q=respite" className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:-translate-y-0.5" style={{ backgroundColor: orange }}>
                Find Respite Care <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* -- SUPPORT GROUPS & ORGANIZATIONS -- */}
          <section id="caregiver-support" className="scroll-mt-28">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Community</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Caregiver Support Groups & Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Connect with other caregivers who understand your experience. Peer support reduces isolation, improves mental health, and provides practical advice from those who have been there.
            </p>
            <OrgFilterBar orgs={supportGroups} accentColor={teal} />
          </section>

          {/* -- FINANCIAL ASSISTANCE -- */}
          <section id="caregiver-financial" className="scroll-mt-28">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Financial Support</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Financial Assistance for Caregivers
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Caregiving has real financial costs. These programs can help offset expenses, provide direct payments to family caregivers, or offer tax relief.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {financialPrograms.map(({ title, region, desc, link }) => (
                <div key={title} className="flex gap-4 p-5 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-shadow">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.1)" }}>
                    <DollarSign className="h-5 w-5" style={{ color: orange }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{region}</div>
                      </div>
                      <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Visit website for ${title}`} className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                        <ExternalLink aria-hidden="true" focusable="false" className="h-3.5 w-3.5 text-gray-400" />
                      </a>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mt-2">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* -- SELF-CARE -- */}
          <section id="caregiver-wellbeing" className="scroll-mt-28">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Caregiver Wellbeing</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Taking Care of Yourself
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Caregiver burnout is real and common. Research shows that 40–70% of family caregivers experience clinically significant symptoms of depression. Your wellbeing matters — not just for you, but for the person you care for.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {selfCareStrategies.map(({ icon: Icon, title, desc, color }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${color}15` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* -- CRISIS RESOURCES -- */}
          <section id="caregiver-crisis" className="scroll-mt-28 rounded-2xl p-8" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
            <div className="flex items-center gap-3 mb-3">
              <LifeBuoy className="h-6 w-6 text-red-400" />
              <span className="text-sm font-semibold uppercase tracking-widest text-red-400">Crisis Support</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              If You're in Crisis
            </h2>
            <p className="text-gray-300 mb-6 max-w-xl">
              Caregiver stress can reach a breaking point. If you or someone you know is in crisis, please reach out immediately. Help is available 24/7, free and confidential.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {crisisResources.map(({ name, detail, phone, region }) => (
                <a key={name} href={`tel:${phone}`} className="flex items-center gap-4 p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-red-400" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">{name} {region}</div>
                    <div className="text-gray-300 text-xs mt-0.5">{detail}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>
          <RelatedResources
            currentPage="caregivers"
            topicTags={["caregivers", "respite", "burnout", "family", "support", "financial", "legal", "health", "mental health"]}
            accentColor="oklch(0.48 0.12 192)"
          />

          {/* -- FIND SUPPORT IN DIRECTORY -- */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Find Local Help</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Caregiver Support Near You
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Our directory includes thousands of caregiver support organizations, respite providers, and family resource centers across the USA, Canada, UK, and Europe.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Respite Care Providers", href: "/directory?q=respite+care", icon: Home },
                { label: "Support Groups", href: "/directory?q=caregiver+support+group", icon: Users },
                { label: "Mental Health Services", href: "/directory?q=caregiver+mental+health", icon: Brain },
                { label: "Financial Assistance", href: "/directory?q=caregiver+financial+assistance", icon: DollarSign },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.48_0.12_192)] bg-white hover:bg-[oklch(0.97_0.02_192)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                    <Icon className="h-4 w-4" style={{ color: teal }} />
                  </div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" />
                </Link>
              ))}
            </div>
          </section>

          {/* -- CTA -- */}
          {/* Resource Pack CTA */}
          <div className="rounded-2xl border border-teal-100 bg-teal-50 p-6 mb-8 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Caregivers Resource Pack</h3>
              <p className="text-sm text-gray-600">A printable one-page summary of FMLA, Medicaid self-direction, respite care options, caregiver tax benefits, and key contacts.</p>
            </div>
            <Link href="/caregivers/resource-pack" className="shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-md" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
              <span>View Resource Pack →</span>
            </Link>
          </div>

          
          {/* Caregiver Benefits Guide CTA */}
      <div className="my-8 p-6 rounded-2xl border-2 border-[oklch(0.55_0.15_140)] bg-[oklch(0.97_0.02_140)]">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[oklch(0.55_0.15_140)]">
            <span className="text-white text-lg">💰</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 mb-1">Caregiver Benefits Guide</h3>
            <p className="text-sm text-gray-600 mb-3">Discover FMLA job protection, Medicaid self-direction pay, respite funding, tax credits, and VA caregiver support — everything you're entitled to as a caregiver.</p>
            <a href="/caregivers/benefits-guide" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: "oklch(0.55 0.15 140)" }}>
              View Caregiver Benefits Guide →
            </a>
          </div>
        </div>
      </div>
      <PeopleAlsoAsk
            accentColor="oklch(0.55 0.15 140)"
            items={[
              { question: "What financial support is available for family caregivers?", answer: "Family caregivers may qualify for Medicaid self-direction programs (paying family members as caregivers), FMLA unpaid leave, caregiver tax deductions, state respite care grants, and the National Family Caregiver Support Program. Contact your Area Agency on Aging or state Medicaid office." },
              { question: "What is respite care and how do I access it?", answer: "Respite care is temporary relief for caregivers — in-home help, adult day programs, or short-term residential care. Access it through ARCH National Respite Network, your state's Lifespan Respite program, Medicaid waivers, or the VA Caregiver Support Program if caring for a veteran." },
              { question: "How do I prevent caregiver burnout?", answer: "Set boundaries and ask for help before you reach crisis. Use respite care regularly, join a caregiver support group, maintain your own medical appointments, and contact the Caregiver Action Network (1-855-227-3640) for free coaching and peer support." },
              { question: "Can I get paid to care for a family member with a disability?", answer: "Yes, in many states. Medicaid self-direction programs allow family members (except spouses in some states) to be paid as personal care attendants. Contact your state Medicaid office or Independent Living Center to apply. Rates vary by state and care level." },
            ]}
          />
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: `linear-gradient(135deg, ${teal} 0%, oklch(0.40 0.12 192) 100%)` }}>
            <HandHeart className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              You Are Not Alone in This Journey
            </h3>
            <p className="text-teal-100 text-lg mb-8 max-w-xl mx-auto">
              Millions of caregivers are navigating the same challenges. Ability Village connects you with the resources, community, and professionals who can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=caregiver" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: orange }}>
                Find Caregiver Support →
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Our Team
              </Link>
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
    </>
  );
}
