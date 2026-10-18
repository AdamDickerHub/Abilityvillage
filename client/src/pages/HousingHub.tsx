import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Home, Building2, Users, Heart, Shield, Globe, ArrowRight, DollarSign, Baby, Medal, Wrench, MapPin, CheckCircle, AlertTriangle, Clock, Phone, Scale } from "lucide-react";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import HubProductCollection from "@/components/HubProductCollection";
import HubSecondaryNavigation from "@/components/HubSecondaryNavigation";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import { HubTaskPathways } from "@/components/HubTaskPathways";
import HubSupplementalContent from "@/components/HubSupplementalContent";
import { HUB_ARCHITECTURE_BY_ROOT } from "@shared/hubArchitecture";

const HUB_COLOR = "oklch(0.48 0.15 145)";
const HUB_BG = "oklch(0.97 0.02 145)";
const HOUSING_HUB = HUB_ARCHITECTURE_BY_ROOT.get("/housing");

const HOUSING_TYPES = [
  {
    icon: Home,
    title: "Independent Living",
    desc: "Living in your own home or apartment with or without support services. The most integrated option. May include home modifications, personal care attendants funded by Medicaid waiver, and community supports.",
    who: "People with physical disabilities, mild intellectual disabilities, or those with strong support networks",
    funding: "Medicaid HCBS waiver, Section 8, HUD 811",
    pros: ["Maximum independence and privacy", "Live in the community of your choice", "Can receive in-home support services"],
    cons: ["Requires significant coordination", "Waitlists for waiver funding can be 5–15 years", "May need home modifications"],
    color: "oklch(0.48 0.15 145)",
  },
  {
    icon: Users,
    title: "Supported Living",
    desc: "Staff support provided in your own home or apartment. You choose where you live and who supports you. Staff visit for agreed hours — could be a few hours per week or 24/7 depending on need.",
    who: "Adults with intellectual/developmental disabilities who want to live independently with support",
    funding: "Medicaid HCBS waiver (most states), state DD agency",
    pros: ["You own/rent your own space", "Flexible support hours", "Person-centered approach"],
    cons: ["Requires active Medicaid waiver", "Long waitlists in most states", "More responsibility for the individual"],
    color: "oklch(0.55 0.15 200)",
  },
  {
    icon: Building2,
    title: "Group Homes (ICF/IID)",
    desc: "Shared residential homes for 4–8 people with disabilities. Staff present 24/7. Meals, personal care, and activities provided. Funded by Medicaid as Intermediate Care Facilities for Individuals with Intellectual Disabilities.",
    who: "Adults with significant intellectual/developmental disabilities who need 24/7 support",
    funding: "Medicaid ICF/IID, state DD agency",
    pros: ["24/7 staffing and support", "Structured environment", "Social connection with housemates"],
    cons: ["Less privacy and independence", "Limited choice of housemates", "Institutional feel in some settings"],
    color: "oklch(0.60 0.15 260)",
  },
  {
    icon: Heart,
    title: "Family Care / Adult Foster Care",
    desc: "A person with a disability lives with a trained host family (not their own family) who provides care and support. The host family receives a stipend. Common for people who need a family environment.",
    who: "Adults with disabilities who thrive in a family setting rather than a group home",
    funding: "Medicaid HCBS waiver, state DD agency",
    pros: ["Family environment", "Individualized attention", "Community integration"],
    cons: ["Limited availability of trained host families", "Less independence", "Placement stability depends on host family"],
    color: "oklch(0.65 0.15 30)",
  },
  {
    icon: Medal,
    title: "Assisted Living / Memory Care",
    desc: "Residential facilities for seniors and people with disabilities who need daily assistance but not full nursing home care. Private apartments or rooms with meals, housekeeping, and personal care.",
    who: "Seniors and adults with physical or cognitive disabilities needing daily assistance",
    funding: "Private pay, long-term care insurance, Medicaid waiver (varies by state), VA Aid & Attendance",
    pros: ["Social activities and amenities", "24-hour staff availability", "Meals and housekeeping included"],
    cons: ["Expensive ($3,000–$7,000/month)", "Limited Medicaid coverage in many states", "Less independence than home-based options"],
    color: "oklch(0.55 0.15 10)",
  },
  {
    icon: Wrench,
    title: "Accessible/Modified Home",
    desc: "Living in your own home with accessibility modifications — ramps, grab bars, roll-in showers, widened doorways, stair lifts. Grants and loans available to fund modifications.",
    who: "Homeowners or renters with physical disabilities or mobility limitations",
    funding: "VA SAH/SHA grants, HUD CDBG, state programs, Habitat for Humanity",
    pros: ["Stay in your own home", "Maintain community connections", "One-time cost vs. ongoing facility fees"],
    cons: ["Requires homeownership or landlord cooperation", "May not be feasible for all homes", "Grant funding is competitive"],
    color: "oklch(0.60 0.15 55)",
  },
];

const FUNDING_PROGRAMS = [
  { name: "Section 8 / Housing Choice Voucher", agency: "HUD", amount: "Covers gap between 30% of income and fair market rent", desc: "The largest federal rental assistance program. Apply through your local Public Housing Authority. People with disabilities receive priority. Waitlists are common — apply to multiple PHAs.", link: "https://www.hud.gov/topics/housing_choice_voucher_program_section_8" },
  { name: "HUD 811 Supportive Housing", agency: "HUD", amount: "Project-based rental assistance", desc: "Specifically funds accessible rental housing for people with disabilities. Apply through your state housing finance agency. Requires referral from a state disability services agency.", link: "https://www.hud.gov/program_offices/housing/mfh/progdesc/disab811" },
  { name: "Medicaid HCBS Waivers", agency: "Medicaid", amount: "Covers in-home and community-based support services", desc: "Home and Community-Based Services waivers fund supported living, personal care, and other services. Apply through your state Medicaid office. Waitlists are common.", link: "https://www.medicaid.gov/medicaid/home-community-based-services/index.html" },
  { name: "VA Specially Adapted Housing (SAH)", agency: "VA", amount: "Up to $109,986 (2024)", desc: "Grants for veterans with service-connected disabilities to build, buy, or modify a home for accessibility. For veterans with severe mobility impairments.", link: "https://www.va.gov/housing-assistance/disability-housing-grants/" },
  { name: "VA Special Home Adaptation (SHA)", agency: "VA", amount: "Up to $22,036 (2024)", desc: "Smaller grant for veterans with less severe service-connected disabilities. For adaptations like grab bars, ramps, and widened doorways.", link: "https://www.va.gov/housing-assistance/disability-housing-grants/" },
  { name: "USDA Section 504 Home Repair", agency: "USDA", amount: "Up to $40,000 loan / $10,000 grant", desc: "Loans and grants for very low-income rural homeowners. Grants available for homeowners 62+ to remove health and safety hazards.", link: "https://www.rd.usda.gov/programs-services/single-family-housing-programs/single-family-housing-repair-loans-grants" },
  { name: "Community Development Block Grant (CDBG)", agency: "HUD", amount: "Varies by locality", desc: "Federal funds distributed to local governments for community development, including home accessibility modifications. Contact your city or county housing department.", link: "https://www.hud.gov/program_offices/comm_planning/cdbg" },
  { name: "HUD-VASH (Veterans)", agency: "HUD/VA", amount: "Section 8 voucher + VA case management", desc: "Combines HUD Housing Choice Vouchers with VA supportive services for homeless veterans. Apply through your local VA Medical Center.", link: "https://www.va.gov/homeless/hud-vash.asp" },
];

const FAIR_HOUSING_RIGHTS = [
  { right: "Reasonable Accommodations", desc: "Landlords must make reasonable changes to rules, policies, or practices to allow a person with a disability to use and enjoy their housing. Example: allowing a service animal in a no-pets building." },
  { right: "Reasonable Modifications", desc: "Tenants with disabilities have the right to make reasonable physical modifications to their unit at their own expense (in most cases). Example: installing grab bars in the bathroom." },
  { right: "Accessible Design Requirements", desc: "Buildings built after 1991 with 4+ units must meet accessibility design requirements — accessible common areas, doors wide enough for wheelchairs, accessible routes." },
  { right: "Protection from Discrimination", desc: "It is illegal to refuse to rent, sell, or negotiate housing based on disability. This includes refusing to make reasonable accommodations or charging higher deposits for tenants with disabilities." },
  { right: "ADA Title II & III", desc: "Public housing authorities and housing programs that receive federal funding must comply with the ADA. This includes accessible facilities and equal access to programs." },
  { right: "Section 504 of the Rehabilitation Act", desc: "Programs receiving federal financial assistance cannot discriminate based on disability. Applies to public housing authorities and federally-assisted housing." },
];

const WAITLIST_TIPS = [
  "Apply to multiple Public Housing Authorities (PHAs) simultaneously — you can be on multiple waitlists at once",
  "Apply for HCBS Medicaid waiver waitlists as early as possible — some states have 10–15 year waits",
  "Request priority status if you qualify (disability, veteran status, domestic violence survivor)",
  "Keep your contact information updated with every PHA and agency where you're on a waitlist",
  "Check waitlist status regularly — some PHAs purge applicants who don't respond to annual updates",
  "Work with your state's DD agency or Independent Living Center — they can help navigate multiple waitlists",
  "Consider applying in neighboring counties or states with shorter waitlists",
  "Document your disability and support needs thoroughly — better documentation = stronger applications",
];

const STATE_RESOURCES = [
  { state: "California", agency: "California Department of Developmental Services", url: "https://www.dds.ca.gov", note: "Lanterman Act guarantees services to people with developmental disabilities" },
  { state: "New York", agency: "OPWDD (Office for People with Developmental Disabilities)", url: "https://opwdd.ny.gov", note: "Front Door process for accessing services" },
  { state: "Texas", agency: "HHSC (Health and Human Services Commission)", url: "https://www.hhs.texas.gov", note: "HCS and TxHmL waiver programs" },
  { state: "Florida", agency: "APD (Agency for Persons with Disabilities)", url: "https://apd.myflorida.com", note: "iBudget waiver program" },
  { state: "Illinois", agency: "DHS Division of Developmental Disabilities", url: "https://www.dhs.state.il.us/page.aspx?item=29764", note: "CILA (Community Integrated Living Arrangement) program" },
  { state: "Pennsylvania", agency: "ODP (Office of Developmental Programs)", url: "https://www.dhs.pa.gov/providers/Providers/Pages/Mental-Health/ODP-Home.aspx", note: "ID/A waiver and consolidated waiver programs" },
];

const SUB_PAGES = [
  { icon: Building2, title: "Section 8 & HUD Housing", desc: "Housing Choice Vouchers, public housing, HUD programs, and how to apply for rental assistance.", href: "/housing/section-8", badge: "Rental Assistance", color: "oklch(0.48 0.15 145)" },
  { icon: Home, title: "Supported Living", desc: "Supported living arrangements for adults with disabilities — what it is, how to find it, and how to fund it.", href: "/housing/supported-living", badge: "Adults with Disabilities", color: "oklch(0.55 0.15 200)" },
  { icon: Users, title: "Group Homes", desc: "Residential group homes for people with intellectual and developmental disabilities — types, quality, and how to choose.", href: "/housing/group-homes", badge: "Residential Care", color: "oklch(0.60 0.15 260)" },
  { icon: Baby, title: "Aging Out of Foster Care", desc: "Housing resources for young adults aging out of the foster care system — transitional housing, rapid rehousing, and rights.", href: "/housing/aging-out", badge: "Foster Care Youth", color: "oklch(0.65 0.15 30)" },
  { icon: Medal, title: "Veterans Housing", desc: "HUD-VASH vouchers, VA supportive housing, Supportive Services for Veteran Families (SSVF), and homelessness prevention.", href: "/housing/veterans", badge: "Veterans", color: "oklch(0.45 0.12 260)" },
  { icon: Heart, title: "Senior Housing", desc: "Assisted living, memory care, PACE programs, aging in place, and housing options for seniors with disabilities.", href: "/housing/senior", badge: "Seniors 55+", color: "oklch(0.55 0.15 10)" },
  { icon: Wrench, title: "Home Modifications", desc: "Ramps, grab bars, widened doorways, accessible bathrooms — grants, funding, and contractors for home accessibility.", href: "/housing/modifications", badge: "Accessibility", color: "oklch(0.60 0.15 55)" },
  { icon: Globe, title: "International Housing", desc: "Disability housing programs in Canada, UK, Australia, Israel, and worldwide.", href: "/housing/international", badge: "Global", color: "oklch(0.48 0.12 145)" },
];

const CRISIS_LINES = [
  { name: "National Call Center for Homeless Veterans", number: "1-877-4AID-VET (1-877-424-3838)", desc: "24/7 housing crisis support for veterans" },
  { name: "National Homeless Hotline", number: "1-800-HOMELESS (1-800-466-3537)", desc: "Connects to local homeless shelters and services" },
  { name: "HUD Housing Counseling", number: "1-800-569-4287", desc: "Free housing counseling and rental assistance guidance" },
  { name: "211 (USA)", number: "Dial 211", desc: "Local housing resources, emergency shelter, and rental assistance" },
];

const HOUSING_PATHWAYS = [
  { icon: Home, title: "Compare living options", detail: "Independent, supported, group, family, assisted, and modified-home options.", href: "#housing-options" },
  { icon: DollarSign, title: "Plan funding routes", detail: "Housing assistance, waivers, modifications, and veteran pathways.", href: "#housing-funding" },
  { icon: Clock, title: "Prepare for waitlists", detail: "Existing application, record, and follow-up guidance.", href: "#waitlist-planning" },
  { icon: Scale, title: "Understand fair housing", detail: "Existing reasonable-accommodation and complaint information.", href: "#housing-rights" },
];

export default function HousingHub() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 145)" }}>
      <SEO
        title="Housing Resource Hub — Ability Village"
        description="Complete housing guide for people with disabilities — Section 8, supported living, group homes, home modifications, veteran housing, and Fair Housing rights."
        url="/housing"
        keywords="disability housing, Section 8 disability, supported living, group homes, veteran housing, home modifications"
        breadcrumbs={[{ name: "Housing Resource Hub", url: "/housing" }]}
      />
      <Header />
	      <main className="flex-1 pt-[88px]">
	        {/* HERO */}
        <section className="border-b border-slate-200 bg-slate-50 py-10 lg:py-12">
          <div className="container">
            <div className="max-w-6xl border-l-4 pl-5 md:pl-7" style={{ borderLeftColor: HUB_COLOR }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-md" style={{ backgroundColor: HUB_COLOR }}>
                  <Home className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-bold uppercase tracking-widest text-teal-800">Housing Resource Hub</span>
              </div>
              <h1 className="mb-4 max-w-3xl text-4xl font-bold leading-tight text-slate-950 md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Everyone Deserves a Safe Place to Call Home
              </h1>
              <p className="mb-6 max-w-3xl text-lg leading-relaxed text-slate-700">
                From Section 8 vouchers to supported living, veterans housing to aging out of foster care — this hub covers every housing option for people with disabilities and those who support them, across the USA and worldwide.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/housing/section-8" className="inline-flex items-center gap-2 rounded-md bg-teal-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Building2 className="h-4 w-4" style={{ color: HUB_COLOR }} /> Section 8 & HUD
                </Link>
                <Link href="/housing/veterans" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Medal className="h-4 w-4 text-teal-800" /> Veterans Housing
                </Link>
                <Link href="/housing/modifications" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Wrench className="h-4 w-4 text-teal-800" /> Home Modifications
                </Link>
                <Link href="/housing/aging-out" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Baby className="h-4 w-4 text-teal-800" /> Aging Out of Foster Care
                </Link>
                <Link href="/housing/crisis-support#crisis-guide" className="inline-flex items-center gap-2 rounded-md border border-red-700 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-900 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2">
                  <Shield className="h-4 w-4" /> Housing Crisis Plan
                </Link>
                <Link href="/tools/housing-comparison-planner" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Home className="h-4 w-4 text-teal-800" /> Compare Housing Options
                </Link>
              </div>
            </div>
          </div>
        </section>
        <HubSecondaryNavigation title="On this hub" />
	      <section className="container pt-8"><HubProductCollection title="Books and practical resources" description="Explore general accessibility, independent-living, and home-safety resources alongside the free housing options, funding, and fair-housing guides in this hub." queries={[{ label: "Accessibility modification resources", query: "home modification accessibility hardware grab bars ramps", note: "General home-accessibility items to explore with qualified installers and support teams." }, { label: "Independent living aids", query: "independent living daily living aids for disabled adults", note: "General tools for routines and accessible home use." }, { label: "Home safety equipment", query: "accessible home organization safety equipment", note: "General resources to consider as part of an individualized home-safety plan." }]} /></section>
        <HubLocalDiscovery hubName="housing and independent living" directoryQuery="disability housing supported living fair housing" description="Use location filters to find published local disability-service organizations, then compare the existing housing, funding, and rights pathways in this hub." />
        <HubTaskPathways rootPath="/housing" />

        <section id="start-here" className="container py-8">
          <div className="rounded-2xl border border-green-100 p-6 md:p-8" style={{ backgroundColor: HUB_BG }}>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Start with the housing question you have</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Use the housing resources already in this hub</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">Choose a pathway to compare existing options, prepare questions, and find official local programs. This page does not predict availability, waitlist placement, eligibility, or legal outcomes.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {HOUSING_PATHWAYS.map(({ icon: Icon, title, detail, href }) => (
                <a key={href} href={href} className="group rounded-xl border border-green-100 bg-white p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
                  <Icon className="h-5 w-5" style={{ color: HUB_COLOR }} />
                  <h3 className="mt-2 text-sm font-bold text-gray-900 group-hover:text-green-700">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">{detail}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CRISIS BANNER */}
        <div className="bg-red-700 py-4">
          <div className="container">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Shield className="h-5 w-5 text-red-200 shrink-0" />
              <p className="text-sm text-red-100 font-medium">
                <strong className="text-white">Housing Crisis?</strong> If you or someone you know is facing homelessness tonight:
              </p>
              <div className="flex flex-wrap gap-3">
                {CRISIS_LINES.slice(0, 2).map(c => (
                  <a key={c.name} href={"tel:" + c.number.replace(/[^0-9]/g, "")} className="text-xs font-bold text-white bg-red-600 hover:bg-red-500 px-3 py-1.5 rounded-lg transition-colors">
                    {c.number}
                  </a>
                ))}
                <span className="text-xs text-red-200 self-center">or dial <strong className="text-white">211</strong></span>
              </div>
            </div>
          </div>
        </div>

        <div className="container py-16 space-y-20">

          {/* HUB NAVIGATION */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Explore the Hub</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Guides by Situation</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SUB_PAGES.map(({ icon: Icon, title, desc, href, badge, color }) => (
                <Link key={href} href={href} className="group relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col">
                  <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: color + "20" }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-sm leading-snug pr-20">{title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed flex-1">{desc}</p>
                  <div className="flex items-center gap-1 mt-3 text-xs font-semibold" style={{ color }}>
                    Explore <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* KEY FACTS */}
          <section className="rounded-2xl p-8" style={{ backgroundColor: HUB_BG }}>
            <h3 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>The Housing Crisis for People with Disabilities</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { stat: "15+ years", label: "Average waitlist for disability housing waivers in many states" },
                { stat: "580,000+", label: "People experiencing homelessness on any given night in the USA" },
                { stat: "30%", label: "Of homeless individuals have a disability" },
                { stat: "23,000+", label: "Veterans experiencing homelessness on any given night" },
              ].map(({ stat, label }) => (
                <div key={label} className="bg-white rounded-xl p-4 shadow-sm text-center">
                  <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>{stat}</div>
                  <div className="text-xs text-gray-500 leading-tight">{label}</div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">Housing is one of the most critical unmet needs for people with disabilities. Waitlists for supported housing and Medicaid waivers can stretch for years. This hub is designed to help you navigate every available option — from emergency shelter to long-term supported living — so you can find the right housing solution for your situation.</p>
          </section>

          {/* HOUSING TYPES */}
          <section id="housing-options">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Know Your Options</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Disability Housing Explained</h2>
              <p className="text-gray-600 max-w-2xl">Not all housing options are the same. Understanding the differences between supported living, group homes, and independent living is the first step to finding the right fit.</p>
            </div>
            <div className="space-y-6">
              {HOUSING_TYPES.map(({ icon: Icon, title, desc, who, funding, pros, cons, color }) => (
                <div key={title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: color + "20" }}>
                      <Icon className="h-6 w-6" style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4 mt-4">
                    <div className="p-3 rounded-xl" style={{ backgroundColor: color + "10" }}>
                      <div className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color }}>Best For</div>
                      <p className="text-xs text-gray-600">{who}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-green-50">
                      <div className="text-xs font-bold uppercase tracking-wide text-green-700 mb-1">Pros</div>
                      <ul className="space-y-0.5">
                        {pros.map(p => <li key={p} className="text-xs text-gray-600 flex items-start gap-1"><CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />{p}</li>)}
                      </ul>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-50">
                      <div className="text-xs font-bold uppercase tracking-wide text-amber-700 mb-1">Considerations</div>
                      <ul className="space-y-0.5">
                        {cons.map(c => <li key={c} className="text-xs text-gray-600 flex items-start gap-1"><AlertTriangle className="h-3 w-3 text-amber-500 mt-0.5 flex-shrink-0" />{c}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <span className="text-xs font-semibold text-gray-500">Typical Funding: </span>
                    <span className="text-xs text-gray-600">{funding}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FUNDING PROGRAMS */}
          <section id="housing-funding">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Funding</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Funding Programs</h2>
              <p className="text-gray-600 max-w-2xl">Federal and state programs that fund housing for people with disabilities. Most require applications and have waitlists — apply as early as possible.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FUNDING_PROGRAMS.map(({ name, agency, amount, desc, link }) => (
                <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-gray-900 text-sm group-hover:text-green-700 transition-colors leading-snug pr-2">{name}</h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: HUB_BG, color: HUB_COLOR }}>{agency}</span>
                  </div>
                  <div className="text-xs font-semibold text-green-700 mb-2">{amount}</div>
                  <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                </a>
              ))}
            </div>
          </section>

          {/* FAIR HOUSING RIGHTS */}
          <section id="housing-rights">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Know Your Rights</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Fair Housing Rights for People with Disabilities</h2>
              <p className="text-gray-600 max-w-2xl">The Fair Housing Act, ADA, and Section 504 of the Rehabilitation Act protect people with disabilities from housing discrimination.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {FAIR_HOUSING_RIGHTS.map(({ right, desc }) => (
                <div key={right} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Scale className="h-4 w-4 flex-shrink-0" style={{ color: HUB_COLOR }} />
                    <h3 className="font-bold text-sm text-gray-900">{right}</h3>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
            <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-blue-900 mb-1">File a Fair Housing Complaint</h3>
                  <p className="text-sm text-blue-800 mb-2">If you believe you've been discriminated against in housing based on disability, you can file a complaint with HUD at no cost.</p>
                  <div className="flex flex-wrap gap-3">
                    <a href="https://www.hud.gov/program_offices/fair_housing_equal_opp/online-complaint" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg transition-colors">File Online with HUD</a>
                    <a href="tel:18006699777" className="text-xs font-semibold text-blue-700 bg-white border border-blue-300 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">Call 1-800-669-9777</a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* WAITLIST TIPS */}
          <section id="waitlist-planning">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Waitlist Strategy</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Navigating Housing Waitlists</h2>
              <p className="text-gray-600 max-w-2xl mb-6">Housing waitlists for people with disabilities can be years long. These strategies can help you get to the front of the line faster.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              {WAITLIST_TIPS.map((tip, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>{i + 1}</div>
                  <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
            <div className="p-5 rounded-2xl" style={{ backgroundColor: HUB_BG }}>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Start Now — Even If You Don't Need Housing Yet</h3>
                  <p className="text-sm text-gray-600">The best time to apply for housing waitlists is years before you need them. Parents of children with disabilities should apply for HCBS waiver waitlists as early as possible — in some states, the wait is 10–15 years. Apply now and update your information annually.</p>
                </div>
              </div>
            </div>
          </section>

          {/* STATE RESOURCES */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>State Resources</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>State Developmental Disability Agencies</h2>
              <p className="text-gray-600 max-w-2xl mb-6">Your state's DD agency is the gateway to housing, waiver funding, and supported living. Contact them first to understand what's available in your state.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {STATE_RESOURCES.map(({ state, agency, url, note }) => (
                <a key={state} href={url} target="_blank" rel="noopener noreferrer" className="group p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
                  <div className="font-bold text-gray-900 text-sm mb-1 group-hover:text-green-700 transition-colors">{state}</div>
                  <div className="text-xs text-gray-600 mb-2">{agency}</div>
                  <div className="text-xs text-gray-400 italic">{note}</div>
                </a>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm text-center">
              <p className="text-sm text-gray-600 mb-3">Don't see your state? Find your state's DD agency through NASDDDS.</p>
              <a href="https://www.nasddds.org/member-agencies/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl text-white transition-colors" style={{ backgroundColor: HUB_COLOR }}>
                Find Your State DD Agency <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>

          {/* STEP BY STEP GUIDE */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Action Plan</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Step-by-Step: How to Find Housing Support</h2>
            </div>
            <div className="space-y-4">
              {[
                { step: 1, title: "Contact your state's DD agency or Independent Living Center", desc: "This is your starting point. They can tell you what programs are available in your state, what the waitlists look like, and how to apply. Find your state agency at nasddds.org or your nearest Independent Living Center at ilru.org." },
                { step: 2, title: "Apply for Medicaid and HCBS waiver waitlists immediately", desc: "Even if you don't need housing now, apply for HCBS waiver waitlists today. Waitlists in many states are 5–15 years long. The sooner you're on the list, the sooner you'll reach the top." },
                { step: 3, title: "Apply for Section 8 / Housing Choice Vouchers", desc: "Find your local Public Housing Authority at hud.gov. Apply to multiple PHAs. People with disabilities often receive priority status. Keep your application updated annually." },
                { step: 4, title: "Explore home modification grants if you own your home", desc: "If you or a family member owns a home, apply for VA SAH/SHA grants (veterans), USDA Section 504 (rural areas), or contact your local HUD-approved housing counseling agency for CDBG funding." },
                { step: 5, title: "Document everything", desc: "Keep records of all applications, waitlist numbers, correspondence, and medical documentation. Good documentation strengthens your applications and helps you appeal denials." },
                { step: 6, title: "Connect with a housing advocate", desc: "Independent Living Centers, Protection & Advocacy organizations, and disability rights organizations can help you navigate the system, appeal denials, and understand your rights. Find your state P&A at ndrn.org." },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>{step}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CRISIS RESOURCES */}
          <div className="rounded-2xl border-2 border-red-100 bg-red-50 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Housing Crisis Resources</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {CRISIS_LINES.map(c => (
                <div key={c.name} className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{c.name}</h4>
                  <p className="text-lg font-bold mb-1" style={{ color: "oklch(0.55 0.20 27)" }}>{c.number}</p>
                  <p className="text-xs text-gray-500">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RELATED RESOURCES */}
          <div className="rounded-2xl p-6" style={{ backgroundColor: HUB_BG }}>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Related Resources</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: "Funding & Grants Resource Hub", href: "/funding", desc: "Section 8, HUD grants, state housing programs" },
                { label: "Veterans Resource Hub", href: "/veterans", desc: "HUD-VASH, SSVF, VA housing programs" },
                { label: "Foster Care Resource Hub", href: "/foster-care", desc: "Aging out, transitional housing" },
                { label: "Caregivers Resource Hub", href: "/caregivers", desc: "Caregiver housing and respite resources" },
                { label: "Self-Advocates: Housing", href: "/self-advocates/housing", desc: "Know your housing rights" },
                { label: "Advocates & Legal", href: "/advocates", desc: "Fair Housing Act, housing discrimination" },
                { label: "Funding: State-by-State", href: "/funding/states", desc: "State housing waiver programs" },
                { label: "Funding: Medicaid Waivers", href: "/funding/waivers", desc: "HCBS waivers that fund supported living" },
              ].map(({ label, href, desc }) => (
                <Link key={href} href={href} className="group flex gap-3 p-3 rounded-xl border border-gray-100 bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <Home className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                  <div>
                    <div className="font-semibold text-xs text-gray-900 group-hover:text-green-700 transition-colors">{label}</div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <PeopleAlsoAsk
          accentColor="oklch(0.48 0.15 145)"
          items={[
            { question: "What housing options are available for adults with disabilities?", answer: "Options include supported living (staff support in your own home), group homes (shared living with 24/7 support), Section 8 Housing Choice Vouchers, HUD 811 accessible housing, and independent living with home modifications. Contact your state's developmental disability agency to access waiver-funded housing." },
            { question: "How do I apply for Section 8 housing as a person with a disability?", answer: "Apply through your local Public Housing Authority (PHA). People with disabilities receive priority on many waitlists. You'll need documentation of your disability and income. HUD 811 specifically funds accessible rental housing for people with disabilities — apply through your state housing finance agency." },
            { question: "What home modification grants are available for people with disabilities?", answer: "The VA offers SAH/SHA grants up to $109,000 for veterans. HUD's Community Development Block Grant funds local accessibility modifications. Many states have assistive technology loan programs. Habitat for Humanity's Home Repair program also provides accessibility modifications for low-income homeowners." },
            { question: "What happens to a person with a disability when their parents can no longer care for them?", answer: "Planning ahead is critical. Options include supported living with Medicaid waiver funding, group homes, and family care homes. Parents should apply for HCBS waiver waitlists early (often 5–10 year waits), create a Letter of Intent, establish a Special Needs Trust, and designate a guardian or supported decision-making agreement." },
            { question: "How long is the waitlist for disability housing?", answer: "Waitlists vary enormously by state and program. Section 8 waitlists average 1–3 years in most areas but can be 5–10 years in high-cost cities. HCBS Medicaid waiver waitlists for supported living average 5–10 years, with some states exceeding 15 years. Apply as early as possible and apply to multiple programs simultaneously." },
            { question: "Can a landlord refuse to rent to someone with a disability?", answer: "No. The Fair Housing Act prohibits discrimination based on disability. Landlords must make reasonable accommodations (like allowing a service animal in a no-pets building) and allow reasonable modifications to the unit. File a complaint with HUD at 1-800-669-9777 if you experience discrimination." },
          ]}
        />

        {/* Resource Pack CTA */}
        <section className="py-10 text-center" style={{ backgroundColor: "oklch(0.48 0.15 145)" }}>
          <div className="container max-w-2xl">
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Take It With You</h2>
            <p className="text-white/80 mb-5">Download our free printable resource pack — key rights, benefits, contacts, and action steps on one page.</p>
            <a href="/housing/resource-pack" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white font-semibold text-sm shadow-lg hover:bg-gray-50 transition-all" style={{ color: "oklch(0.48 0.15 145)" }}>
              🖨️ Get the Housing Resource Pack
            </a>
          </div>
        </section>
        {HOUSING_HUB && <HubSupplementalContent hub={HOUSING_HUB} />}
      </main>
      <Footer />
    </div>
  );
}
