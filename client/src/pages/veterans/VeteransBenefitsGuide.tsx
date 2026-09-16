/* Ability Village — Veterans Benefits Guide
   Covers VA disability compensation, VA pension, Aid & Attendance, CHAMPVA,
   GI Bill, VR&E, housing grants, and state veterans benefits.
*/
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import { Link } from "wouter";
import {
  Shield, DollarSign, Heart, Home, BookOpen, Wrench,
  CheckCircle2, ArrowRight, ExternalLink, ChevronRight, AlertCircle, Star, Users, Phone
} from "lucide-react";

const NAVY = "oklch(0.35 0.12 260)";
const TEAL = "oklch(0.48 0.12 192)";
const ORANGE = "oklch(0.72 0.15 55)";
const GREEN = "oklch(0.55 0.15 140)";
const RED = "oklch(0.55 0.18 25)";

const BENEFITS = [
  {
    id: "disability-compensation",
    icon: Shield,
    color: NAVY,
    title: "VA Disability Compensation",
    subtitle: "Tax-free monthly payments for service-connected disabilities",
    amount: "$171/month (10%) to $3,737/month (100%) — 2024 rates; higher with dependents",
    eligibility: "Veteran with a disability incurred or aggravated during active military service; must have received an other-than-dishonorable discharge",
    howToApply: "Apply at va.gov/disability, call 1-800-827-1000, or visit your local VA regional office. Get a free VSO (Veterans Service Organization) to help — DAV, VFW, American Legion",
    keyFacts: [
      "Rated 0–100% in 10% increments based on severity; combined ratings use a 'whole person' formula",
      "100% P&T (Permanent and Total) veterans receive additional benefits including CHAMPVA for dependents",
      "TDIU (Total Disability based on Individual Unemployability) allows 100% pay if you can't work due to service-connected conditions",
      "Conditions presumed service-connected: Agent Orange exposure, Gulf War illness, burn pit exposure (PACT Act 2022)",
      "PACT Act (2022) expanded eligibility for toxic exposure veterans — if previously denied, reapply",
    ],
    link: "https://www.va.gov/disability/",
    linkLabel: "Apply for VA Disability at VA.gov",
  },
  {
    id: "va-pension",
    icon: DollarSign,
    color: "oklch(0.45 0.12 260)",
    title: "VA Pension (Non-Service-Connected)",
    subtitle: "Needs-based benefit for wartime veterans with limited income",
    amount: "Up to $1,562/month (single veteran, 2024); higher with dependents or Aid & Attendance",
    eligibility: "Wartime veteran (WWII, Korea, Vietnam, Gulf War) with limited income/assets; 90+ days active duty with at least one day during wartime; honorable discharge",
    howToApply: "Apply at va.gov/pension or through a VSO. Gather DD-214, financial records, and medical documentation",
    keyFacts: [
      "Different from disability compensation — does not require a service-connected disability",
      "Income and asset limits apply; VA looks at 'countable income' after medical expenses",
      "Aid & Attendance supplement: up to $2,642/month for veterans needing help with daily activities",
      "Housebound supplement: up to $1,910/month for veterans substantially confined to their home",
      "Survivors Pension (Death Pension) available to surviving spouses and dependent children",
    ],
    link: "https://www.va.gov/pension/",
    linkLabel: "VA Pension Information at VA.gov",
  },
  {
    id: "aid-attendance",
    icon: Heart,
    color: RED,
    title: "Aid & Attendance / Housebound",
    subtitle: "Additional pension benefit for veterans needing daily care assistance",
    amount: "Aid & Attendance: up to $2,642/month; Housebound: up to $1,910/month (2024)",
    eligibility: "Must already qualify for VA Pension; veteran must need help with daily activities (bathing, dressing, eating) OR be bedridden OR have severe visual impairment",
    howToApply: "Apply through your VSO or VA regional office; submit VA Form 21-2680 (Examination for Housebound Status or Permanent Need for Regular Aid and Attendance)",
    keyFacts: [
      "Can be used to pay family members for caregiving in some circumstances",
      "Nursing home residents automatically qualify for Aid & Attendance",
      "Assisted living costs can be deducted from countable income, increasing eligibility",
      "Beware of financial advisors who charge fees to apply — VSOs provide free assistance",
      "Processing typically takes 3–6 months; retroactive pay from date of application",
    ],
    link: "https://www.va.gov/pension/aid-attendance-housebound/",
    linkLabel: "Aid & Attendance at VA.gov",
  },
  {
    id: "champva",
    icon: Heart,
    color: GREEN,
    title: "CHAMPVA — Healthcare for Dependents",
    subtitle: "VA healthcare coverage for spouses and children of 100% P&T veterans",
    amount: "Covers 75% of allowable charges after $50 deductible; no monthly premium",
    eligibility: "Spouse or child of a veteran rated 100% P&T (Permanent and Total) disabled, or who died from a service-connected condition; must not be eligible for TRICARE",
    howToApply: "Submit VA Form 10-10d to the VA Health Administration Center; call 1-800-733-8387",
    keyFacts: [
      "Covers most medical services including mental health, prescriptions, and preventive care",
      "Meds through CHAS pharmacy: $9 copay for generic, $11 for brand-name",
      "CHAMPVA In-house Treatment Initiative (CITI): free care at VA facilities for eligible dependents",
      "Spina Bifida Health Care Benefits Program: separate program for children of Vietnam veterans with spina bifida",
      "Children covered until age 23 if full-time students; disabled children may be covered indefinitely",
    ],
    link: "https://www.va.gov/health-care/family-caregiver-benefits/champva/",
    linkLabel: "CHAMPVA at VA.gov",
  },
  {
    id: "housing-grants",
    icon: Home,
    color: TEAL,
    title: "VA Housing Grants & Home Loans",
    subtitle: "Specially Adapted Housing grants and VA home loans for veterans with disabilities",
    amount: "SAH Grant: up to $109,986; SHA Grant: up to $22,036; TRA Grant: up to $44,299 (2024)",
    eligibility: "SAH/SHA: veteran with certain service-connected disabilities (loss of limb, blindness, severe burns); VA Home Loan: any veteran with eligible service",
    howToApply: "SAH/SHA: apply at va.gov/housing-assistance/adaptive-housing-grants; VA Home Loan: apply through a VA-approved lender",
    keyFacts: [
      "SAH (Specially Adapted Housing): for veterans who need wheelchair-accessible home or need to build/buy adapted home",
      "SHA (Special Home Adaptation): for veterans who need adaptations to existing home",
      "TRA (Temporary Residence Adaptation): for veterans temporarily living in a family member's home",
      "VA Home Loan: no down payment required, no PMI, competitive interest rates; available to veterans, active duty, and surviving spouses",
      "HUD-VASH: combines HUD Section 8 vouchers with VA case management for homeless veterans",
    ],
    link: "https://www.va.gov/housing-assistance/",
    linkLabel: "VA Housing Assistance",
  },
  {
    id: "education-vr",
    icon: BookOpen,
    color: ORANGE,
    title: "GI Bill & Vocational Rehabilitation",
    subtitle: "Education benefits and career support for veterans with disabilities",
    amount: "Post-9/11 GI Bill: up to 100% tuition + $1,000/month housing; VR&E: up to 48 months of education/training",
    eligibility: "GI Bill: 90+ days active service after 9/10/2001; VR&E (Chapter 31): service-connected disability rating of 20%+ or memorandum rating",
    howToApply: "GI Bill: apply at va.gov/education; VR&E: apply at va.gov/careers-employment/vocational-rehabilitation",
    keyFacts: [
      "Post-9/11 GI Bill (Chapter 33): covers tuition, fees, housing allowance, and books for up to 36 months",
      "Montgomery GI Bill (Chapter 30): monthly stipend for education; can be used at more school types",
      "VR&E (Veteran Readiness and Employment, Chapter 31): helps veterans with service-connected disabilities prepare for, find, and maintain employment",
      "VR&E Independent Living track: for veterans with severe disabilities who cannot work — focuses on daily living skills",
      "Survivors' and Dependents' Educational Assistance (DEA, Chapter 35): education benefits for dependents of 100% P&T veterans",
    ],
    link: "https://www.va.gov/education/",
    linkLabel: "VA Education Benefits",
  },
  {
    id: "state-benefits",
    icon: Wrench,
    color: "oklch(0.60 0.15 30)",
    title: "State Veterans Benefits",
    subtitle: "Property tax exemptions, license plates, hunting/fishing licenses, and more",
    amount: "Varies by state — property tax exemptions can save $5,000–$50,000+/year",
    eligibility: "Varies by state; most require DD-214 and state residency",
    howToApply: "Contact your State Veterans Affairs agency; find your state agency at nasdva.us",
    keyFacts: [
      "Property tax exemptions: most states offer full or partial exemptions for disabled veterans (100% P&T often get full exemption)",
      "Vehicle registration discounts or free plates in most states for disabled veterans",
      "Free or discounted hunting and fishing licenses in most states",
      "State veterans homes: subsidized long-term care facilities in every state",
      "State tuition waivers: many states offer free college tuition for children of 100% P&T veterans",
    ],
    link: "https://nasdva.us/",
    linkLabel: "Find Your State Veterans Agency (NASDVA)",
  },
];

const PAA_ITEMS = [
  { question: "What is the difference between VA disability compensation and VA pension?", answer: "VA disability compensation is for veterans with service-connected disabilities — conditions caused or worsened by military service. It's not income-based. VA pension is for wartime veterans with limited income and assets, regardless of whether their disability is service-connected. You can receive both if you qualify, but pension is reduced by compensation amount." },
  { question: "How do I apply for VA disability compensation?", answer: "Apply online at va.gov/disability, call 1-800-827-1000, or visit your local VA regional office. Get a free Veterans Service Organization (VSO) like DAV, VFW, or American Legion to help — they're free and significantly improve approval rates. Gather medical records, service records, and buddy statements documenting your condition." },
  { question: "What is Aid and Attendance and who qualifies?", answer: "Aid & Attendance is an additional VA pension benefit for veterans who need help with daily activities like bathing, dressing, or eating; are bedridden; or have severe visual impairment. It adds up to $2,642/month (2024) to the base pension. Nursing home residents automatically qualify. Apply through a VSO with VA Form 21-2680." },
  { question: "Can my family get VA healthcare if I am 100% disabled?", answer: "Yes. CHAMPVA provides healthcare coverage to spouses and children of veterans rated 100% Permanent and Total (P&T) disabled, or who died from a service-connected condition. It covers 75% of allowable charges with a $50 deductible and no monthly premium. Apply with VA Form 10-10d or call 1-800-733-8387." },
  { question: "What housing benefits are available for veterans with disabilities?", answer: "The VA offers Specially Adapted Housing (SAH) grants up to $109,986 to build or modify a home for veterans with severe service-connected disabilities. VA Home Loans require no down payment and no PMI. HUD-VASH combines housing vouchers with VA case management for homeless veterans. Most states also offer property tax exemptions for disabled veterans." },
];

export default function VeteransBenefitsGuidePage() {
  return (
    <>
      <SEO
        title="Veterans Benefits Guide — VA Disability, Pension & More"
        description="Complete guide to VA disability compensation, VA pension, Aid & Attendance, CHAMPVA, GI Bill, housing grants, and state veterans benefits. Know what you've earned."
        url="https://abilityvillage.com/veterans/benefits-guide"
        keywords="VA disability compensation, VA pension, Aid and Attendance, CHAMPVA, GI Bill, veterans benefits guide, 100% P&T veteran"
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Veterans Benefits Guide", url: "https://abilityvillage.com/veterans/benefits-guide" },
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": PAA_ITEMS.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": { "@type": "Answer", "text": item.answer },
          })),
        }}
      />
      <Header />
      <main className="min-h-screen pt-[88px]">

        {/* Hero */}
        <div className="py-14" style={{ background: `linear-gradient(135deg, oklch(0.20 0.10 260) 0%, oklch(0.30 0.12 240) 100%)` }}>
          <div className="container max-w-4xl">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.65 0.06 240)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/veterans" className="hover:text-white transition-colors">Veterans Resource Hub</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Benefits Guide</span>
            </nav>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-3" style={{ backgroundColor: RED }}>For Veterans & Families</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Veterans Benefits Guide
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mb-6">
              You earned these benefits through your service. Here's a complete guide to VA disability compensation, pension, Aid & Attendance, CHAMPVA, housing grants, and state benefits — and how to claim every dollar you deserve.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              {["Disability Comp", "VA Pension", "Aid & Attendance", "CHAMPVA", "Housing Grants", "GI Bill", "State Benefits"].map(tag => (
                <a key={tag} href={`#${tag.toLowerCase().replace(/[\s&]+/g, "-")}`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full text-white border border-white/30 hover:bg-white/10 transition-colors">
                  {tag}
                </a>
              ))}
            </div>
            {/* Crisis line */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-white/20 bg-white/10 max-w-sm">
              <Phone className="h-5 w-5 text-white flex-shrink-0" />
              <div>
                <div className="text-white font-semibold text-sm">Veterans Crisis Line</div>
                <div className="text-white/70 text-xs">Call or text 988, then press 1 — 24/7</div>
              </div>
            </div>
          </div>
        </div>

        <div className="container max-w-4xl py-12 space-y-16">

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "$3,737/mo", label: "Max Disability (100%)", color: NAVY },
              { value: "$2,642/mo", label: "Aid & Attendance Max", color: RED },
              { value: "$109,986", label: "SAH Housing Grant", color: TEAL },
              { value: "36 months", label: "Post-9/11 GI Bill", color: ORANGE },
            ].map(({ value, label, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-gray-100 p-4 text-center shadow-sm">
                <div className="text-xl font-bold mb-1" style={{ color, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>

          {/* Important note */}
          <div className="flex gap-3 p-5 rounded-2xl border border-blue-100 bg-blue-50">
            <Star className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: NAVY }} />
            <p className="text-sm leading-relaxed" style={{ color: "oklch(0.30 0.10 260)" }}>
              <strong>Get a free VSO.</strong> Veterans Service Organizations (VSOs) like DAV, VFW, American Legion, and Disabled American Veterans provide free claims assistance. Studies show veterans who use VSOs have significantly higher approval rates. Find a VSO at <a href="https://www.va.gov/ogc/apps/accreditation/index.asp" target="_blank" rel="noopener noreferrer" className="underline">va.gov/ogc/accreditation</a>.
            </p>
          </div>

          {/* Benefits deep dives */}
          {BENEFITS.map(benefit => {
            const Icon = benefit.icon;
            return (
              <section key={benefit.id} id={benefit.id}>
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${benefit.color.replace(")", " / 0.12)")}` }}>
                    <Icon className="h-6 w-6" style={{ color: benefit.color }} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{benefit.title}</h2>
                    <p className="text-gray-500 text-sm mt-0.5">{benefit.subtitle}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-5">
                  <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                    <div className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">Benefit Amount</div>
                    <div className="text-sm font-semibold text-gray-900">{benefit.amount}</div>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                    <div className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">Who Qualifies</div>
                    <div className="text-sm text-gray-700">{benefit.eligibility}</div>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                    <div className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">How to Apply</div>
                    <div className="text-sm text-gray-700">{benefit.howToApply}</div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm mb-4">
                  <h3 className="font-semibold text-gray-900 mb-3 text-sm">Key Facts</h3>
                  <ul className="space-y-2">
                    {benefit.keyFacts.map((fact, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: benefit.color }} />
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>

                <a href={benefit.link} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ backgroundColor: benefit.color }}>
                  {benefit.linkLabel} <ExternalLink className="h-4 w-4" />
                </a>
              </section>
            );
          })}

          {/* PAA section */}
          <PeopleAlsoAsk
            accentColor={NAVY}
            title="Frequently Asked Questions About Veterans Benefits"
            items={PAA_ITEMS}
          />

          {/* Cross-links */}
          <section className="grid sm:grid-cols-2 gap-4">
            <Link href="/veterans" className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <Shield className="h-6 w-6 mb-3" style={{ color: NAVY }} />
              <h3 className="font-bold text-gray-900 mb-1">Veterans Resource Hub</h3>
              <p className="text-sm text-gray-500 mb-3">Mental health, housing, transportation, crisis resources, and comprehensive veteran support.</p>
              <span className="text-sm font-semibold flex items-center gap-1" style={{ color: NAVY }}>Explore Hub <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
            <Link href="/benefits-guide" className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <DollarSign className="h-6 w-6 mb-3" style={{ color: TEAL }} />
              <h3 className="font-bold text-gray-900 mb-1">Disability Benefits Guide</h3>
              <p className="text-sm text-gray-500 mb-3">SSI, SSDI, Medicaid, ABLE accounts, and Special Needs Trusts for civilians and veterans alike.</p>
              <span className="text-sm font-semibold flex items-center gap-1" style={{ color: TEAL }}>View Guide <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
          </section>

          {/* Disclaimer */}
          <div className="flex gap-3 p-5 rounded-2xl border border-amber-100 bg-amber-50">
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Disclaimer:</strong> Benefit amounts shown are 2024 VA rates and are subject to annual adjustment. Eligibility rules are complex and individual circumstances vary. Always verify current information at va.gov or with a free VSO before making decisions. This guide is for informational purposes only and does not constitute legal or financial advice.
            </p>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
