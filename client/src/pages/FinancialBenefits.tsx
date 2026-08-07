/**
 * Financial Benefits & Assistance — /financial-benefits
 * Comprehensive global guide to financial support for individuals with disabilities
 * and their families. Covers USA, Canada, UK, Europe, and international programs.
 */
import { useState, useMemo } from "react";
import Header from "@/components/Header";
import SponsorPlacement from "@/components/SponsorPlacement";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import {
  DollarSign, Search, ExternalLink, ChevronDown, ChevronUp,
  Globe, Shield, Heart, BookOpen, Users, Home, Scale, Baby,
  CheckCircle, AlertCircle, Info, ChevronRight
} from "lucide-react";
import SEO from "@/components/SEO";

type BenefitRegion = "usa" | "canada" | "uk" | "europe" | "international";
type BenefitCategory = "income" | "healthcare" | "housing" | "education" | "employment" | "tax" | "grants" | "legal";

interface Benefit {
  id: string;
  name: string;
  region: BenefitRegion;
  category: BenefitCategory;
  amount?: string;
  summary: string;
  eligibility: string[];
  howToApply: string;
  url: string;
  agency: string;
}

const BENEFITS: Benefit[] = [
  // ── USA ──────────────────────────────────────────────────────────────────
  { id: "ssi", name: "Supplemental Security Income (SSI)", region: "usa", category: "income",
    amount: "Up to $943/month (2024)", agency: "Social Security Administration",
    summary: "Monthly cash assistance for individuals with disabilities who have limited income and resources.",
    eligibility: ["Disability that meets SSA criteria", "Limited income and resources", "US citizen or qualifying non-citizen", "Age 65+ OR blind OR disabled"],
    howToApply: "Apply online at ssa.gov, by phone at 1-800-772-1213, or in person at your local Social Security office.",
    url: "https://www.ssa.gov/ssi/" },
  { id: "ssdi", name: "Social Security Disability Insurance (SSDI)", region: "usa", category: "income",
    amount: "Average $1,537/month (2024)", agency: "Social Security Administration",
    summary: "Monthly benefits for workers who become disabled and have paid Social Security taxes.",
    eligibility: ["Work history with Social Security tax contributions", "Disability expected to last 12+ months or result in death", "Unable to perform substantial gainful activity"],
    howToApply: "Apply online at ssa.gov/disability, by phone at 1-800-772-1213, or at your local SSA office.",
    url: "https://www.ssa.gov/disability/" },
  { id: "medicaid", name: "Medicaid", region: "usa", category: "healthcare",
    amount: "Comprehensive health coverage", agency: "Centers for Medicare & Medicaid Services",
    summary: "Free or low-cost health coverage for people with disabilities, including therapies, medications, and long-term care.",
    eligibility: ["Low income", "Disability (SSI recipients automatically qualify)", "Varies by state — check your state's Medicaid office"],
    howToApply: "Apply through your state's Medicaid office or at healthcare.gov. SSI recipients are automatically enrolled in most states.",
    url: "https://www.medicaid.gov" },
  { id: "hcbs-waiver", name: "Medicaid HCBS Waivers", region: "usa", category: "healthcare",
    amount: "Varies by state and waiver type", agency: "State Medicaid Agencies",
    summary: "Home and Community Based Services waivers fund in-home supports, respite care, day programs, and residential services for people with disabilities.",
    eligibility: ["Medicaid eligible", "Meet level of care criteria (varies by waiver)", "Waitlists often apply — apply early"],
    howToApply: "Contact your state's Medicaid office or developmental disabilities agency. Waitlists can be 5–15 years — apply as early as possible.",
    url: "https://www.medicaid.gov/medicaid/home-community-based-services/index.html" },
  { id: "snap", name: "SNAP (Food Stamps)", region: "usa", category: "income",
    amount: "Average $230/month per person (2024)", agency: "USDA Food and Nutrition Service",
    summary: "Monthly food assistance for low-income individuals and families, including those with disabilities.",
    eligibility: ["Low income (130% of poverty level)", "US citizen or qualifying non-citizen", "SSI recipients may automatically qualify"],
    howToApply: "Apply through your state's SNAP office or online at benefits.gov.",
    url: "https://www.fns.usda.gov/snap" },
  { id: "section8", name: "Section 8 / Housing Choice Voucher", region: "usa", category: "housing",
    amount: "Subsidizes rent to 30% of income", agency: "HUD",
    summary: "Rental assistance for low-income individuals and families, including people with disabilities.",
    eligibility: ["Low income (below 50% area median income)", "US citizen or qualifying non-citizen", "Waitlists often apply"],
    howToApply: "Apply through your local Public Housing Authority (PHA). Find your PHA at hud.gov.",
    url: "https://www.hud.gov/topics/housing_choice_voucher_program_section_8" },
  { id: "able-account", name: "ABLE Account (529A)", region: "usa", category: "tax",
    amount: "Up to $18,000/year contribution (2024)", agency: "State ABLE Programs",
    summary: "Tax-advantaged savings account for individuals with disabilities to save for disability-related expenses without affecting SSI/Medicaid eligibility.",
    eligibility: ["Disability onset before age 26 (expanding to age 46 in 2026)", "Receiving SSI or SSDI, OR meeting SSA disability criteria"],
    howToApply: "Open an account through your state's ABLE program at ablenrc.org.",
    url: "https://www.ablenrc.org" },
  { id: "special-needs-trust", name: "Special Needs Trust", region: "usa", category: "legal",
    amount: "No limit on assets held in trust", agency: "Private / Attorney-Established",
    summary: "Legal trust that holds assets for a person with a disability without affecting SSI or Medicaid eligibility.",
    eligibility: ["Person with a disability", "Assets that would otherwise disqualify from means-tested benefits"],
    howToApply: "Work with a special needs attorney. Find one through NAELA at naela.org.",
    url: "https://www.naela.org" },
  { id: "tax-credit-disability", name: "Credit for the Elderly or Disabled (IRS)", region: "usa", category: "tax",
    amount: "Up to $1,125 tax credit", agency: "IRS",
    summary: "Federal tax credit for individuals who are permanently and totally disabled.",
    eligibility: ["Permanently and totally disabled", "Retired on permanent disability", "Income limits apply"],
    howToApply: "File IRS Schedule R with your federal tax return. See IRS Publication 524.",
    url: "https://www.irs.gov/credits-deductions/individuals/credit-for-the-elderly-or-the-disabled" },
  { id: "vocational-rehab", name: "Vocational Rehabilitation (VR)", region: "usa", category: "employment",
    amount: "Varies — covers training, equipment, job placement", agency: "State VR Agencies",
    summary: "Free employment services including job training, education funding, assistive technology, and job placement for people with disabilities.",
    eligibility: ["Physical or mental disability that is a barrier to employment", "Able to benefit from VR services"],
    howToApply: "Contact your state's VR agency. Find it at rsa.ed.gov/about/states.",
    url: "https://rsa.ed.gov/about/states" },
  { id: "idea-early-intervention", name: "Early Intervention (IDEA Part C)", region: "usa", category: "education",
    amount: "Free services for eligible children", agency: "State Early Intervention Programs",
    summary: "Free developmental services for children ages 0–3 with disabilities or developmental delays, including speech therapy, OT, PT, and special instruction.",
    eligibility: ["Child ages 0–3", "Developmental delay or established condition likely to cause delay"],
    howToApply: "Contact your state's Early Intervention program. Ask your pediatrician for a referral.",
    url: "https://www.cdc.gov/ncbddd/actearly/parents/states.html" },
  { id: "idea-special-ed", name: "Special Education (IDEA Part B)", region: "usa", category: "education",
    amount: "Free Appropriate Public Education (FAPE)", agency: "Local Education Agencies",
    summary: "Free special education and related services for eligible children ages 3–21 through an Individualized Education Program (IEP).",
    eligibility: ["Child ages 3–21", "Disability that adversely affects educational performance"],
    howToApply: "Request an evaluation in writing from your school district. The district must respond within 60 days.",
    url: "https://sites.ed.gov/idea/" },
  { id: "va-disability", name: "VA Disability Compensation", region: "usa", category: "income",
    amount: "$171–$3,737+/month depending on rating (2024)", agency: "Department of Veterans Affairs",
    summary: "Monthly tax-free compensation for veterans with service-connected disabilities.",
    eligibility: ["Veteran with honorable or general discharge", "Disability connected to military service"],
    howToApply: "File a claim at va.gov/disability or call 1-800-827-1000.",
    url: "https://www.va.gov/disability/" },
  // ── Canada ────────────────────────────────────────────────────────────────
  { id: "odsp", name: "Ontario Disability Support Program (ODSP)", region: "canada", category: "income",
    amount: "Up to $1,228/month (2024)", agency: "Ontario Ministry of Children, Community and Social Services",
    summary: "Income and employment support for Ontario residents with disabilities.",
    eligibility: ["Ontario resident", "Disability that is substantial and expected to last 1+ year", "Financial need"],
    howToApply: "Apply through your local ODSP office or online at ontario.ca.",
    url: "https://www.ontario.ca/page/ontario-disability-support-program" },
  { id: "rdsp", name: "Registered Disability Savings Plan (RDSP)", region: "canada", category: "tax",
    amount: "Up to $90,000 in government grants and bonds", agency: "Government of Canada",
    summary: "Long-term savings plan for Canadians with disabilities, with matching government grants and bonds.",
    eligibility: ["Canadian resident under age 60", "Eligible for the Disability Tax Credit"],
    howToApply: "Open an RDSP at a participating financial institution. Apply for the Disability Tax Credit first at canada.ca.",
    url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html" },
  { id: "disability-tax-credit", name: "Disability Tax Credit (DTC)", region: "canada", category: "tax",
    amount: "Up to $8,870 federal credit (2024)", agency: "Canada Revenue Agency",
    summary: "Non-refundable tax credit for Canadians with severe and prolonged impairments.",
    eligibility: ["Severe and prolonged physical or mental impairment", "Certified by a medical practitioner"],
    howToApply: "Complete Form T2201 with your doctor and submit to the CRA.",
    url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html" },
  { id: "canada-child-benefit-disability", name: "Child Disability Benefit (CDB)", region: "canada", category: "income",
    amount: "Up to $3,173/year (2024)", agency: "Canada Revenue Agency",
    summary: "Tax-free monthly payment for families caring for children under 18 with severe disabilities.",
    eligibility: ["Child under 18 with severe and prolonged impairment", "Eligible for the Disability Tax Credit", "Receiving Canada Child Benefit"],
    howToApply: "Apply for the Disability Tax Credit first, then the CDB is automatically assessed.",
    url: "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html" },
  // ── United Kingdom ────────────────────────────────────────────────────────
  { id: "pip", name: "Personal Independence Payment (PIP)", region: "uk", category: "income",
    amount: "£28.70–£184.30/week (2024)", agency: "Department for Work and Pensions",
    summary: "Benefit to help with extra costs caused by long-term ill-health or a disability for people aged 16–State Pension age.",
    eligibility: ["Age 16 to State Pension age", "Long-term physical or mental health condition or disability", "Difficulties with daily living or mobility for 3+ months"],
    howToApply: "Call DWP on 0800 917 2222 or apply online at gov.uk.",
    url: "https://www.gov.uk/pip" },
  { id: "dla", name: "Disability Living Allowance (DLA) for Children", region: "uk", category: "income",
    amount: "£28.70–£184.30/week (2024)", agency: "Department for Work and Pensions",
    summary: "Tax-free benefit for children under 16 who need extra care or have walking difficulties due to a disability.",
    eligibility: ["Child under 16", "Physical or mental disability requiring extra care or supervision", "Condition expected to last 3+ months"],
    howToApply: "Apply by calling 0800 121 4600 or download form DLA1 Child from gov.uk.",
    url: "https://www.gov.uk/disability-living-allowance-children" },
  { id: "universal-credit-disability", name: "Universal Credit — Disability Premium", region: "uk", category: "income",
    amount: "Additional £354.28/month (2024)", agency: "Department for Work and Pensions",
    summary: "Additional amounts within Universal Credit for people with limited capability for work due to disability.",
    eligibility: ["Receiving Universal Credit", "Limited capability for work assessed by DWP"],
    howToApply: "Apply for Universal Credit at gov.uk/universal-credit and report your disability.",
    url: "https://www.gov.uk/universal-credit" },
  { id: "access-to-work", name: "Access to Work", region: "uk", category: "employment",
    amount: "Up to £69,260/year (2024)", agency: "Department for Work and Pensions",
    summary: "Grant to help pay for practical support for people with disabilities in work, including assistive technology, support workers, and travel.",
    eligibility: ["In paid work or about to start work", "Disability or health condition affecting ability to work"],
    howToApply: "Apply online at gov.uk/access-to-work or call 0800 121 7479.",
    url: "https://www.gov.uk/access-to-work" },
  { id: "education-health-care-plan", name: "Education, Health and Care (EHC) Plan", region: "uk", category: "education",
    amount: "Funded support package", agency: "Local Authority",
    summary: "Legal document describing a child's special educational, health, and care needs and the support they will receive.",
    eligibility: ["Child or young person up to age 25", "Special educational needs that cannot be met by standard school support"],
    howToApply: "Request an EHC needs assessment from your local authority in writing.",
    url: "https://www.gov.uk/children-with-special-educational-needs/extra-SEN-help" },
  // ── Europe ────────────────────────────────────────────────────────────────
  { id: "eu-disability-card", name: "European Disability Card", region: "europe", category: "income",
    amount: "Discounts and access benefits across EU", agency: "European Commission",
    summary: "Card recognizing disability status across EU member states, providing access to discounts and services.",
    eligibility: ["Recognized disability in an EU member state", "Varies by country"],
    howToApply: "Apply through your national disability authority. See ec.europa.eu.",
    url: "https://ec.europa.eu/social/main.jsp?catId=1484" },
  { id: "germany-schwerbehindertenausweis", name: "Schwerbehindertenausweis (Germany)", region: "europe", category: "income",
    amount: "Tax relief, transport discounts, employment protections", agency: "Versorgungsamt",
    summary: "German severely disabled person's ID providing tax benefits, public transport discounts, and employment protections.",
    eligibility: ["German resident", "Disability degree (GdB) of 50 or higher"],
    howToApply: "Apply at your local Versorgungsamt (social welfare office).",
    url: "https://www.bmas.de/DE/Soziales/Rehabilitation-und-Teilhabe/Schwerbehindertenrecht/schwerbehindertenrecht.html" },
  { id: "france-aah", name: "Allocation aux Adultes Handicapés (AAH) — France", region: "europe", category: "income",
    amount: "Up to €971.37/month (2024)", agency: "MDPH (Maison Départementale des Personnes Handicapées)",
    summary: "French disability income benefit for adults with disabilities limiting their ability to work.",
    eligibility: ["French resident", "Disability rate of 80%+ (or 50–79% with employment restrictions)", "Age 20+"],
    howToApply: "Apply through your local MDPH.",
    url: "https://www.service-public.fr/particuliers/vosdroits/F12242" },
  // ── International ─────────────────────────────────────────────────────────
  { id: "un-crpd", name: "UN Convention on the Rights of Persons with Disabilities (CRPD)", region: "international", category: "legal",
    amount: "Legal framework — not a cash benefit", agency: "United Nations",
    summary: "International human rights treaty protecting the rights of people with disabilities in 185+ signatory countries.",
    eligibility: ["All persons with disabilities in signatory countries"],
    howToApply: "Know your rights under the CRPD. File complaints through your country's national human rights institution.",
    url: "https://www.un.org/development/desa/disabilities/convention-on-the-rights-of-persons-with-disabilities.html" },
  { id: "who-disability-resources", name: "WHO Global Disability Action Plan", region: "international", category: "healthcare",
    amount: "Policy framework — links to country programs", agency: "World Health Organization",
    summary: "WHO framework guiding countries to improve health outcomes and access for people with disabilities.",
    eligibility: ["All persons with disabilities globally"],
    howToApply: "Access country-specific resources through WHO regional offices at who.int.",
    url: "https://www.who.int/teams/noncommunicable-diseases/sensory-functions-disability-and-rehabilitation/disability-and-rehabilitation/who-disability-action-plan" },
  { id: "world-bank-disability", name: "World Bank Disability Inclusion Programs", region: "international", category: "income",
    amount: "Country-specific programs", agency: "World Bank",
    summary: "World Bank programs supporting disability-inclusive development in low- and middle-income countries.",
    eligibility: ["Varies by country program"],
    howToApply: "Contact your country's World Bank office or national disability authority.",
    url: "https://www.worldbank.org/en/topic/disability" },
];

const REGION_LABELS: Record<BenefitRegion, string> = {
  usa: "🇺🇸 United States",
  canada: "🇨🇦 Canada",
  uk: "🇬🇧 United Kingdom",
  europe: "🇪🇺 Europe",
  international: "🌍 International",
};

const CATEGORY_LABELS: Record<BenefitCategory, string> = {
  income: "Income Support",
  healthcare: "Healthcare",
  housing: "Housing",
  education: "Education",
  employment: "Employment",
  tax: "Tax Benefits",
  grants: "Grants",
  legal: "Legal Rights",
};

const CATEGORY_ICONS: Record<BenefitCategory, React.ElementType> = {
  income: DollarSign, healthcare: Heart, housing: Home, education: BookOpen,
  employment: Users, tax: Scale, grants: Shield, legal: Scale,
};

export default function FinancialBenefitsPage() {
  const [activeRegion, setActiveRegion] = useState<BenefitRegion | "all">("all");
  const [activeCategory, setActiveCategory] = useState<BenefitCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return BENEFITS.filter(b => {
      const matchRegion = activeRegion === "all" || b.region === activeRegion;
      const matchCat = activeCategory === "all" || b.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch = !q || b.name.toLowerCase().includes(q) || b.summary.toLowerCase().includes(q);
      return matchRegion && matchCat && matchSearch;
    });
  }, [activeRegion, activeCategory, search]);

  return (
    <>
    <SEO title="Financial Benefits Guide — Ability Village" description="Comprehensive guide to financial benefits, grants, and funding for people with disabilities including SSI, Medicaid waivers, and ABLE accounts." url="/financial-benefits" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign className="h-5 w-5 text-green-400" />
                <span className="text-green-300 text-sm font-semibold uppercase tracking-widest">Financial Benefits</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Benefits & Financial Assistance
              </h1>
              <p className="text-gray-300 text-lg mb-6">
                A comprehensive guide to financial support programs for individuals with disabilities and their families — covering the USA, Canada, UK, Europe, and international programs.
              </p>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input type="text" placeholder="Search benefits..." value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        <div className="container py-8">
          {/* Region tabs */}
          <div className="flex flex-wrap gap-2 mb-4">
            {(["all", "usa", "canada", "uk", "europe", "international"] as const).map(r => (
              <button key={r} onClick={() => setActiveRegion(r)}
                className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors ${activeRegion === r ? "bg-gray-900 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                {r === "all" ? "All Regions" : REGION_LABELS[r as BenefitRegion]}
              </button>
            ))}
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button onClick={() => setActiveCategory("all")}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${activeCategory === "all" ? "bg-green-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
              All Categories
            </button>
            {(Object.keys(CATEGORY_LABELS) as BenefitCategory[]).map(cat => {
              const Icon = CATEGORY_ICONS[cat];
              return (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${activeCategory === cat ? "bg-green-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                  <Icon className="h-3 w-3" />
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-gray-500 mb-4">{filtered.length} benefit{filtered.length !== 1 ? "s" : ""} found</p>

          <div className="space-y-3">
            {filtered.map(benefit => {
              const Icon = CATEGORY_ICONS[benefit.category];
              const isOpen = expandedId === benefit.id;
              return (
                <div key={benefit.id} className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                  <button onClick={() => setExpandedId(isOpen ? null : benefit.id)}
                    className="w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50 transition-colors">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50">
                      <Icon className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">{REGION_LABELS[benefit.region]}</span>
                        <span className="text-xs text-gray-500">{CATEGORY_LABELS[benefit.category]}</span>
                        {benefit.amount && <span className="text-xs font-semibold text-gray-700">{benefit.amount}</span>}
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm">{benefit.name}</h3>
                      {!isOpen && <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{benefit.summary}</p>}
                    </div>
                    {isOpen ? <ChevronUp className="h-4 w-4 text-gray-400 shrink-0" /> : <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-5 border-t border-gray-50">
                      <p className="text-sm text-gray-700 mt-3 mb-4 leading-relaxed">{benefit.summary}</p>
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Eligibility</h4>
                          <ul className="space-y-1">
                            {benefit.eligibility.map(e => (
                              <li key={e} className="flex items-start gap-2 text-xs text-gray-600">
                                <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 shrink-0" /> {e}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">How to Apply</h4>
                          <p className="text-xs text-gray-600 leading-relaxed">{benefit.howToApply}</p>
                        </div>
                      </div>
                      <a href={benefit.url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-white px-4 py-2 rounded-lg transition-colors"
                        style={{ backgroundColor: "oklch(0.55 0.15 140)" }}>
                        <ExternalLink className="h-4 w-4" /> Apply / Learn More at {benefit.agency}
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center">
              <DollarSign className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-700 mb-1">No benefits found</h3>
              <p className="text-sm text-gray-500">Try a different region or category.</p>
            </div>
          )}
        </div>

        <section className="py-10 border-t border-gray-100">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <BookOpen className="h-8 w-8 text-teal-500 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Grants Database</h3>
                <p className="text-sm text-gray-600 mb-3">Private foundation grants for therapy, equipment, and technology.</p>
                <Link href="/grants" className="text-sm font-semibold text-teal-600 hover:underline flex items-center gap-1">
                  Browse Grants <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <Scale className="h-8 w-8 text-blue-500 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Future Care Planning</h3>
                <p className="text-sm text-gray-600 mb-3">Plan for long-term financial security with our Future Care Plan tool.</p>
                <Link href="/future-care-plan" className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1">
                  Start Planning <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <Users className="h-8 w-8 text-orange-500 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Find an Advocate</h3>
                <p className="text-sm text-gray-600 mb-3">Benefits counselors and disability rights advocates near you.</p>
                <Link href="/advocates" className="text-sm font-semibold text-orange-600 hover:underline flex items-center gap-1">
                  Find Advocates <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    <div className="container pb-10">
      <SponsorPlacement
        context="Financial Benefits"
        targetAudience="families seeking disability benefits, financial advisors, and insurance professionals"
        variant="banner"
      />
    </div>
    <Footer />
    </div>
    </>
  );
}
