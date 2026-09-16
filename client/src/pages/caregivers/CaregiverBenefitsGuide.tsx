/* Ability Village — Caregiver Benefits Guide
   Companion to the Disability Benefits Guide, focused on caregiver-specific benefits:
   FMLA, Medicaid self-direction, respite grants, caregiver tax credits, PACE, VA caregiver.
*/
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import { Link } from "wouter";
import {
  DollarSign, Shield, Heart, Clock, CheckCircle2, ArrowRight,
  ExternalLink, ChevronRight, AlertCircle, Star, Users
} from "lucide-react";

const TEAL = "oklch(0.48 0.12 192)";
const ORANGE = "oklch(0.72 0.15 55)";
const GREEN = "oklch(0.55 0.15 140)";

const BENEFITS = [
  {
    id: "fmla",
    icon: Clock,
    color: TEAL,
    title: "FMLA — Family and Medical Leave Act",
    subtitle: "Up to 12 weeks of unpaid, job-protected leave per year",
    amount: "12 weeks unpaid leave (some states offer paid leave)",
    eligibility: "Employed 12+ months at a company with 50+ employees; caring for a spouse, child, or parent with a serious health condition",
    howToApply: "Notify your employer in writing; request FMLA paperwork from HR; provide medical certification",
    keyFacts: [
      "Protects your job and health insurance during leave — employer must restore you to the same or equivalent position",
      "Can be taken intermittently (e.g., 2 hours/week for therapy appointments)",
      "Many states have expanded FMLA to cover more family members and smaller employers",
      "California, New Jersey, New York, Washington, and others offer paid family leave at 60–90% of wages",
      "ADA may provide additional protections if you have your own disability as a caregiver",
    ],
    link: "https://www.dol.gov/agencies/whd/fmla",
    linkLabel: "FMLA at DOL.gov",
  },
  {
    id: "medicaid-self-direction",
    icon: DollarSign,
    color: "oklch(0.45 0.12 260)",
    title: "Medicaid Self-Direction — Get Paid to Caregiving",
    subtitle: "Family members can be paid as personal care attendants through Medicaid",
    amount: "Varies by state — typically $12–$25/hour; some states pay $30+",
    eligibility: "Person with disability must qualify for Medicaid HCBS waiver; most states exclude spouses (some allow it)",
    howToApply: "Contact your state Medicaid agency or Independent Living Center; request self-directed services",
    keyFacts: [
      "Also called 'Consumer-Directed' or 'Cash and Counseling' programs",
      "Allows the person with a disability to hire and direct their own caregivers, including family members",
      "Spouses are excluded in most states, but adult children, parents, siblings, and friends can be paid",
      "Caregiver receives W-2 wages, Social Security credits, and may qualify for unemployment insurance",
      "Fiscal intermediary handles payroll — you don't need to set up a business",
    ],
    link: "https://www.medicaid.gov/medicaid/home-community-based-services/self-directed-services/index.html",
    linkLabel: "Medicaid Self-Direction Info",
  },
  {
    id: "respite",
    icon: Heart,
    color: GREEN,
    title: "Respite Care Funding",
    subtitle: "Temporary relief for caregivers — funded through multiple programs",
    amount: "Varies — from free community programs to $25–$35/hour funded care",
    eligibility: "Family caregivers of people with disabilities; varies by program",
    howToApply: "Contact ARCH National Respite Network (archrespite.org), your state Lifespan Respite program, or VA Caregiver Support",
    keyFacts: [
      "ARCH National Respite Network maintains a state-by-state respite locator at archrespite.org",
      "Lifespan Respite Care Program (federal) funds state respite programs — all 50 states participate",
      "Medicaid HCBS waivers often include respite care as a covered service",
      "VA Caregiver Support Program provides up to 30 days/year of respite for veteran caregivers",
      "Many disability-specific organizations (ARC, Easter Seals, autism organizations) offer free or subsidized respite",
    ],
    link: "https://archrespite.org/",
    linkLabel: "Find Respite Care (ARCH)",
  },
  {
    id: "tax",
    icon: Shield,
    color: ORANGE,
    title: "Caregiver Tax Benefits",
    subtitle: "Federal and state tax credits and deductions for family caregivers",
    amount: "Child and Dependent Care Credit: up to $3,000 ($6,000 for 2+); Dependent Care FSA: $5,000/year pre-tax",
    eligibility: "Must pay for care to work or look for work; dependent must be under 13 or unable to care for themselves",
    howToApply: "File IRS Form 2441 with your federal tax return; set up Dependent Care FSA through your employer",
    keyFacts: [
      "Child and Dependent Care Credit: 20–35% of up to $3,000 in care expenses ($6,000 for 2+ dependents)",
      "Dependent Care FSA: contribute up to $5,000/year pre-tax through your employer for care expenses",
      "Medical expense deduction: caregiving-related medical costs exceeding 7.5% of AGI are deductible",
      "Claiming a dependent with a disability: if you provide more than 50% of their support, you may claim them",
      "Many states offer additional caregiver tax credits — check your state tax agency",
    ],
    link: "https://www.irs.gov/taxtopics/tc602",
    linkLabel: "IRS Child & Dependent Care Credit",
  },
  {
    id: "va-caregiver",
    icon: Star,
    color: "oklch(0.45 0.12 260)",
    title: "VA Caregiver Support Program",
    subtitle: "Financial support, training, and respite for caregivers of veterans",
    amount: "Program of Comprehensive Assistance (PCAFC): monthly stipend + health insurance + respite",
    eligibility: "Caregiver of a veteran with a serious injury incurred or aggravated in the line of duty on or after May 7, 1975",
    howToApply: "Apply at caregiver.va.gov or call 1-855-260-3274",
    keyFacts: [
      "PCAFC provides monthly stipend (based on veteran's care needs), health insurance through CHAMPVA, respite care, and mental health services",
      "Program of General Caregiver Support Services (PGCSS): open to all veteran caregivers regardless of era",
      "PGCSS includes peer support, caregiver coaching, and referrals to community resources",
      "Caregiver Support Line: 1-855-260-3274 (M-F 8am-10pm, Sat 8am-5pm ET)",
      "Respite care: up to 30 days/year of in-home or facility-based respite funded by VA",
    ],
    link: "https://www.caregiver.va.gov/",
    linkLabel: "VA Caregiver Support Program",
  },
  {
    id: "national-family-caregiver",
    icon: Users,
    color: "oklch(0.60 0.15 30)",
    title: "National Family Caregiver Support Program",
    subtitle: "Federal program funding caregiver services through Area Agencies on Aging",
    amount: "Free or low-cost services — varies by area",
    eligibility: "Family caregivers of adults 60+ or adults with Alzheimer's; grandparents raising grandchildren with disabilities",
    howToApply: "Contact your local Area Agency on Aging (eldercare.acl.gov or 1-800-677-1116)",
    keyFacts: [
      "Funded by the Older Americans Act — available in every state and territory",
      "Services include information and referral, counseling, respite care, and supplemental services",
      "Caregiver Action Network (caregiveraction.org) provides free peer support and advocacy resources",
      "AARP Caregiver Resource Center offers free tools, guides, and community support",
      "Family Caregiver Alliance (caregiver.org) provides state-by-state fact sheets on caregiver benefits",
    ],
    link: "https://eldercare.acl.gov/",
    linkLabel: "Find Your Area Agency on Aging",
  },
];

const PAA_ITEMS = [
  { question: "Can I get paid to care for a family member with a disability?", answer: "Yes, through Medicaid self-direction programs. Most states allow adult children, parents, siblings, and friends (but not spouses in most states) to be paid as personal care attendants. Contact your state Medicaid agency or Independent Living Center to apply. Rates typically range from $12–$30/hour depending on the state." },
  { question: "What is FMLA and does it apply to disability caregivers?", answer: "FMLA (Family and Medical Leave Act) provides up to 12 weeks of unpaid, job-protected leave per year to care for a spouse, child, or parent with a serious health condition. It applies to employees who have worked 12+ months at companies with 50+ employees. Many states offer expanded paid family leave programs." },
  { question: "What respite care funding is available for family caregivers?", answer: "Respite funding sources include Medicaid HCBS waivers, the Lifespan Respite Care Program (all 50 states), VA Caregiver Support Program (for veteran caregivers), and disability-specific organizations like ARC and Easter Seals. Contact ARCH National Respite Network at archrespite.org for a state-by-state locator." },
  { question: "What tax benefits are available to family caregivers?", answer: "The Child and Dependent Care Credit covers 20–35% of up to $3,000 in care expenses. A Dependent Care FSA allows $5,000/year in pre-tax contributions. If you provide more than 50% of a disabled family member's support, you may claim them as a dependent. Many states offer additional caregiver tax credits." },
  { question: "What support is available for caregivers of veterans with disabilities?", answer: "The VA Caregiver Support Program offers a monthly stipend, health insurance (CHAMPVA), and up to 30 days of respite care for caregivers of eligible veterans. The Program of General Caregiver Support Services is open to all veteran caregivers. Call the Caregiver Support Line at 1-855-260-3274." },
];

export default function CaregiverBenefitsGuidePage() {
  return (
    <>
      <SEO
        title="Caregiver Benefits Guide — FMLA, Medicaid Pay & Respite"
        description="Complete guide to caregiver benefits: FMLA leave, Medicaid self-direction pay, respite care funding, caregiver tax credits, and VA caregiver support. Know what you're entitled to."
        url="https://abilityvillage.com/caregivers/benefits-guide"
        keywords="caregiver benefits, FMLA caregiver, Medicaid self-direction, get paid to care for family member, respite care funding, caregiver tax credit"
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Caregiver Benefits Guide", url: "https://abilityvillage.com/caregivers/benefits-guide" },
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
        <div className="py-14" style={{ background: `linear-gradient(135deg, oklch(0.22 0.08 140) 0%, oklch(0.28 0.10 192) 100%)` }}>
          <div className="container max-w-4xl">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.70 0.06 140)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/caregivers" className="hover:text-white transition-colors">Caregivers Resource Hub</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Benefits Guide</span>
            </nav>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-3" style={{ backgroundColor: GREEN }}>For Caregivers</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Caregiver Benefits Guide
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mb-6">
              You give everything to the person you care for. Here's what you're entitled to in return — FMLA job protection, Medicaid pay, respite funding, tax credits, and more.
            </p>
            <div className="flex flex-wrap gap-3">
              {["FMLA", "Medicaid Pay", "Respite Care", "Tax Credits", "VA Caregiver", "National Programs"].map(tag => (
                <a key={tag} href={`#${tag.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full text-white border border-white/30 hover:bg-white/10 transition-colors">
                  {tag}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container max-w-4xl py-12 space-y-16">

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "12 weeks", label: "FMLA Job Protection", color: TEAL },
              { value: "$5,000/yr", label: "Dependent Care FSA", color: ORANGE },
              { value: "30 days", label: "VA Respite/Year", color: "oklch(0.45 0.12 260)" },
              { value: "$25+/hr", label: "Medicaid Self-Direction", color: GREEN },
            ].map(({ value, label, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-gray-100 p-4 text-center shadow-sm">
                <div className="text-xl font-bold mb-1" style={{ color, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>

          {/* Important note */}
          <div className="flex gap-3 p-5 rounded-2xl border border-teal-100 bg-teal-50">
            <Heart className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
            <p className="text-sm leading-relaxed" style={{ color: "oklch(0.35 0.08 192)" }}>
              <strong>You are not alone.</strong> Over 53 million Americans provide unpaid care to a family member with a disability or chronic condition. Most caregivers leave significant financial benefits unclaimed simply because they don't know they exist. This guide covers what you're entitled to.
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
            accentColor={GREEN}
            title="Frequently Asked Questions About Caregiver Benefits"
            items={PAA_ITEMS}
          />

          {/* Cross-links */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/benefits-guide" className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <DollarSign className="h-6 w-6 mb-3" style={{ color: TEAL }} />
              <h3 className="font-bold text-gray-900 mb-1">Disability Benefits Guide</h3>
              <p className="text-sm text-gray-500 mb-3">Benefits for the person you care for — SSI, SSDI, Medicaid, ABLE, and Special Needs Trusts.</p>
              <span className="text-sm font-semibold flex items-center gap-1" style={{ color: TEAL }}>View Guide <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
            <Link href="/caregivers" className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <Users className="h-6 w-6 mb-3" style={{ color: GREEN }} />
              <h3 className="font-bold text-gray-900 mb-1">Caregivers Resource Hub</h3>
              <p className="text-sm text-gray-500 mb-3">Support, training, burnout prevention, and community for family and professional caregivers.</p>
              <span className="text-sm font-semibold flex items-center gap-1" style={{ color: GREEN }}>Explore Hub <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
            <Link href="/veterans/benefits-back-pay" className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <DollarSign className="h-6 w-6 mb-3" style={{ color: TEAL }} />
              <h3 className="font-bold text-gray-900 mb-1">Veterans Benefits &amp; Back Pay for a Child</h3>
              <p className="text-sm text-gray-500 mb-3">A careful planning guide for families using a veteran benefit award or child SSI back pay to support care, access, education, and future needs.</p>
              <span className="text-sm font-semibold flex items-center gap-1" style={{ color: TEAL }}>Open Guide <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
          </section>

          {/* Disclaimer */}
          <div className="flex gap-3 p-5 rounded-2xl border border-amber-100 bg-amber-50">
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Disclaimer:</strong> This guide provides general information only. Benefit amounts, eligibility rules, and program details change frequently. Always verify current information with your state Medicaid agency, employer HR department, or a qualified benefits counselor before making financial decisions.
            </p>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
