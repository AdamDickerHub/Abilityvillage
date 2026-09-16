/* Ability Village — Disability Benefits Guide
   High-intent SEO landing page for "disability benefits guide" searches.
   Covers SSI, SSDI, Medicaid, ABLE, Special Needs Trusts, and state resources.
   Includes FAQPage JSON-LD and HowTo JSON-LD for rich snippets.
*/
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import { Link } from "wouter";
import {
  DollarSign, Shield, Heart, BookOpen, CheckCircle2, ArrowRight,
  ExternalLink, ChevronRight, AlertCircle, Star, Users, Globe, Mail, Check
} from "lucide-react";

const TEAL = "oklch(0.48 0.12 192)";
const ORANGE = "oklch(0.72 0.15 55)";
const DARK = "oklch(0.22 0.06 240)";

const BENEFITS = [
  {
    id: "ssi",
    icon: DollarSign,
    color: TEAL,
    title: "SSI — Supplemental Security Income",
    subtitle: "Monthly cash assistance for children and adults with disabilities",
    amount: "Up to $943/month (2024)",
    eligibility: "Limited income and resources; disability onset any age for children, before 22 for adults",
    howToApply: "Apply at SSA.gov, call 1-800-772-1213, or visit your local Social Security office",
    keyFacts: [
      "Children with disabilities may qualify if family income/resources are below SSA limits",
      "Adults must have income below ~$1,971/month and resources below $2,000",
      "SSI recipients automatically qualify for Medicaid in most states",
      "ABLE accounts and Special Needs Trusts do not count as resources for SSI",
      "SSI payments can be reduced if you have other income or live with family",
    ],
    link: "https://www.ssa.gov/ssi/",
    linkLabel: "Apply at SSA.gov",
  },
  {
    id: "ssdi",
    icon: Shield,
    color: "oklch(0.45 0.12 260)",
    title: "SSDI — Social Security Disability Insurance",
    subtitle: "Work-based disability benefits for adults with sufficient work history",
    amount: "Average $1,537/month (2024); max ~$3,822/month",
    eligibility: "Must have worked and paid Social Security taxes; disability must prevent substantial gainful activity",
    howToApply: "Apply at SSA.gov, call 1-800-772-1213, or visit your local Social Security office",
    keyFacts: [
      "Based on your work history and earnings record — not income or resources",
      "Must have earned enough 'work credits' (typically 40 credits, 20 in last 10 years)",
      "After 24 months of SSDI, you automatically qualify for Medicare",
      "Childhood Disability Benefits (CDB) available for adults disabled before age 22",
      "Trial Work Period allows you to test working while keeping SSDI for 9 months",
    ],
    link: "https://www.ssa.gov/disability/",
    linkLabel: "Apply at SSA.gov",
  },
  {
    id: "medicaid",
    icon: Heart,
    color: "oklch(0.55 0.15 140)",
    title: "Medicaid — Health Coverage & HCBS Waivers",
    subtitle: "Free or low-cost health coverage plus home and community-based services",
    amount: "Full health coverage + waiver services (varies by state)",
    eligibility: "SSI recipients qualify automatically; others based on income, disability, and state rules",
    howToApply: "Apply through your state Medicaid agency or at Healthcare.gov; HCBS waivers through state DD agency",
    keyFacts: [
      "HCBS (Home and Community-Based Services) waivers fund personal care, respite, day programs, and supported employment",
      "Waiver waitlists can be 5–15 years — apply as early as possible",
      "Katie Beckett / TEFRA option allows children with disabilities to qualify based on their own income, not parents'",
      "Medicaid covers assistive technology, therapy, and behavioral health services",
      "Medicaid self-direction programs allow family members to be paid as caregivers",
    ],
    link: "https://www.medicaid.gov/",
    linkLabel: "Find Your State Medicaid",
  },
  {
    id: "able",
    icon: BookOpen,
    color: ORANGE,
    title: "ABLE Accounts — Tax-Free Disability Savings",
    subtitle: "Save money without losing SSI or Medicaid eligibility",
    amount: "Up to $18,000/year contributions (2024); $100,000 balance before SSI impact",
    eligibility: "Disability onset before age 26; must have a qualifying disability",
    howToApply: "Open an account at your state's ABLE program or ABLEnow.org (available in all states)",
    keyFacts: [
      "Contributions grow tax-free; withdrawals for qualified disability expenses are tax-free",
      "Qualified expenses include education, housing, transportation, AT, health, and employment",
      "ABLE to Work Act: employed ABLE account holders can contribute an additional $14,580/year (2024)",
      "Rollovers from 529 education plans to ABLE accounts are permitted",
      "ABLE accounts do not affect Medicaid eligibility at any balance level",
    ],
    link: "https://www.ablenrc.org/",
    linkLabel: "Find Your State ABLE Program",
  },
  {
    id: "snt",
    icon: Shield,
    color: "oklch(0.55 0.15 260)",
    title: "Special Needs Trusts — Protect Benefits While Saving",
    subtitle: "Hold assets for a person with a disability without affecting SSI or Medicaid",
    amount: "No contribution limit; assets held in trust don't count for SSI/Medicaid",
    eligibility: "Person with a disability; trust must be properly structured by an attorney",
    howToApply: "Work with a special needs attorney; find one at specialneedsalliance.org",
    keyFacts: [
      "First-party SNT: funded with the beneficiary's own assets (lawsuit settlement, inheritance)",
      "Third-party SNT: funded by family members — most common for estate planning",
      "Pooled trust: managed by a nonprofit; good option for smaller amounts",
      "SNT funds can pay for anything not covered by SSI/Medicaid: travel, electronics, recreation",
      "Without an SNT, an inheritance over $2,000 can eliminate SSI and Medicaid benefits",
    ],
    link: "https://www.specialneedsalliance.org/",
    linkLabel: "Find a Special Needs Attorney",
  },
  {
    id: "state",
    icon: Globe,
    color: "oklch(0.60 0.15 30)",
    title: "State-Specific Programs",
    subtitle: "Additional benefits available in your state beyond federal programs",
    amount: "Varies by state",
    eligibility: "Varies by state and program",
    howToApply: "Contact your state's developmental disability agency or department of health",
    keyFacts: [
      "State disability cash assistance programs supplement federal SSI in many states",
      "State pharmaceutical assistance programs help with medication costs",
      "State AT programs provide device loans, demonstrations, and funding assistance",
      "State vocational rehabilitation (VR) funds education, training, and job placement",
      "State housing programs include accessible housing funds and rental assistance beyond Section 8",
    ],
    link: "/funding/states",
    linkLabel: "View State-by-State Guide",
  },
];

const STEPS = [
  { step: "1", title: "Apply for SSI/SSDI first", desc: "SSI and SSDI are the foundation. SSI approval automatically qualifies you for Medicaid in most states. Apply at SSA.gov or call 1-800-772-1213. Expect 3–6 months for a decision; appeals can take 1–2 years." },
  { step: "2", title: "Get on Medicaid waiver waitlists immediately", desc: "HCBS waiver waitlists are often 5–15 years long. Apply the moment your child is diagnosed or you receive a disability determination. Contact your state's developmental disability agency to apply." },
  { step: "3", title: "Open an ABLE account", desc: "Open an ABLE account as soon as possible to start building tax-free savings without affecting SSI or Medicaid. Contribute any amount — even $25/month adds up. Find your state's program at ABLEnow.org." },
  { step: "4", title: "Create a Special Needs Trust", desc: "Work with a special needs attorney to create an SNT before receiving any inheritance, lawsuit settlement, or large gift. Without an SNT, assets over $2,000 can eliminate SSI and Medicaid benefits." },
  { step: "5", title: "Apply for state programs", desc: "Contact your state's developmental disability agency, vocational rehabilitation office, and housing authority for additional state-specific benefits. Many families leave significant state benefits unclaimed." },
];

const PAA_ITEMS = [
  { question: "What is the difference between SSI and SSDI?", answer: "SSI (Supplemental Security Income) is based on financial need — limited income and resources. SSDI (Social Security Disability Insurance) is based on work history — you must have paid Social Security taxes. SSI qualifies you for Medicaid; SSDI qualifies you for Medicare after 24 months. Both can be received simultaneously." },
  { question: "How much money can a person with a disability receive from SSI?", answer: "The 2024 federal SSI maximum is $943/month for an individual and $1,415/month for a couple. Many states add a supplemental payment on top of the federal amount. Your actual payment may be lower if you have other income, live with family, or receive in-kind support." },
  { question: "Does having a disability automatically qualify you for Medicaid?", answer: "SSI recipients automatically qualify for Medicaid in most states. Others can qualify through Medicaid disability pathways based on income and disability status. The Katie Beckett option allows children with significant disabilities to qualify based on their own income, not their parents'." },
  { question: "Can I save money without losing my SSI or Medicaid benefits?", answer: "Yes, through ABLE accounts and Special Needs Trusts. ABLE accounts allow up to $18,000/year in contributions without affecting SSI or Medicaid. Special Needs Trusts hold unlimited assets without counting toward SSI's $2,000 resource limit. Both tools are essential for long-term financial planning." },
  { question: "What is a Medicaid HCBS waiver and how do I apply?", answer: "HCBS (Home and Community-Based Services) waivers fund personal care, respite, day programs, and supported employment for people who would otherwise need institutional care. Apply through your state's developmental disability agency. Waitlists are often 5–15 years, so apply immediately after diagnosis or disability determination." },
];

export default function DisabilityBenefitsGuidePage() {
  const CHECKLIST_ITEMS = [
    { benefit: "SSI (Supplemental Security Income)", color: TEAL, steps: ["Gather medical records documenting your disability", "Collect proof of income and resources (bank statements, property records)", "Apply at SSA.gov or call 1-800-772-1213", "If denied, file an appeal within 60 days", "Consider hiring a disability attorney (paid only if you win)"] },
    { benefit: "SSDI (Social Security Disability Insurance)", color: "oklch(0.45 0.12 260)", steps: ["Verify you have enough work credits at SSA.gov (My Social Security)", "Gather medical records and work history documentation", "Apply at SSA.gov or call 1-800-772-1213", "If denied, request reconsideration within 60 days", "After 24 months of SSDI, enroll in Medicare"] },
    { benefit: "Medicaid & HCBS Waivers", color: "oklch(0.55 0.15 140)", steps: ["Apply for Medicaid through your state agency or Healthcare.gov", "Ask about the Katie Beckett / TEFRA option for children", "Contact your state\'s developmental disability agency", "Apply for HCBS waiver waitlist immediately (waitlists are years long)", "Request a needs assessment to determine waiver eligibility"] },
    { benefit: "ABLE Account", color: ORANGE, steps: ["Confirm disability onset was before age 26", "Find your state\'s ABLE program at ABLEnow.org", "Open an account (takes 15-30 minutes online)", "Set up automatic monthly contributions", "Use funds only for qualified disability expenses"] },
    { benefit: "Special Needs Trust (SNT)", color: "oklch(0.55 0.15 260)", steps: ["Find a special needs attorney at specialneedsalliance.org", "Decide: first-party SNT (own assets) or third-party SNT (family funds)", "Have attorney draft the trust document", "Fund the trust (do NOT give money directly to the person with a disability)", "Update your will to direct any inheritance to the SNT"] },
    { benefit: "State Programs", color: "oklch(0.60 0.15 30)", steps: ["Contact your state\'s developmental disability agency", "Apply for state vocational rehabilitation (VR) services", "Ask about state AT (assistive technology) loan programs", "Check for state pharmaceutical assistance programs", "Inquire about state housing assistance beyond Section 8"] },
  ];
  const totalSteps = CHECKLIST_ITEMS.reduce((acc, b) => acc + b.steps.length, 0);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [showPdfGate, setShowPdfGate] = useState(false);

  const toggleCheck = (key: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubmitted(true);
    setTimeout(() => {
      document.title = "Disability-Benefits-Checklist-AbilityVillage";
      window.print();
      setTimeout(() => { document.title = "Disability Benefits Guide | Ability Village"; }, 500);
    }, 300);
  };

  const completedCount = checkedItems.size;
  const progressPct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  return (
    <>
      <SEO
        title="Disability Benefits Guide — SSI, SSDI, Medicaid & ABLE"
        description="Complete guide to disability benefits: SSI, SSDI, Medicaid waivers, ABLE accounts, and Special Needs Trusts. Learn who qualifies, how to apply, and how to maximize your benefits."
        url="https://abilityvillage.com/benefits-guide"
        keywords="disability benefits guide, SSI disability, SSDI, Medicaid waiver, ABLE account, special needs trust, disability financial assistance"
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "Disability Benefits Guide", url: "https://abilityvillage.com/benefits-guide" },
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
        <div className="py-14" style={{ background: `linear-gradient(135deg, oklch(0.22 0.08 192) 0%, oklch(0.28 0.10 240) 100%)` }}>
          <div className="container max-w-4xl">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/funding" className="hover:text-white transition-colors">Funding Hub</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Benefits Guide</span>
            </nav>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-3" style={{ backgroundColor: ORANGE }}>Free Guide</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Disability Benefits Guide
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mb-6">
              A complete guide to SSI, SSDI, Medicaid, ABLE accounts, and Special Needs Trusts — who qualifies, how to apply, and how to maximize every dollar available to you.
            </p>
            <div className="flex flex-wrap gap-3">
              {["SSI", "SSDI", "Medicaid", "ABLE Accounts", "Special Needs Trusts", "State Programs"].map(tag => (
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
              { value: "$943/mo", label: "Max SSI (2024)", color: TEAL },
              { value: "$3,822/mo", label: "Max SSDI (2024)", color: "oklch(0.45 0.12 260)" },
              { value: "$18K/yr", label: "ABLE Contribution", color: ORANGE },
              { value: "Unlimited", label: "SNT Assets", color: "oklch(0.55 0.15 140)" },
            ].map(({ value, label, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-gray-100 p-4 text-center shadow-sm">
                <div className="text-xl font-bold mb-1" style={{ color, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>

          {/* Step-by-step guide */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: TEAL }} />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>5 Steps to Maximize Your Benefits</h2>
            </div>
            <div className="space-y-4">
              {STEPS.map(({ step, title, desc }) => (
                <div key={step} className="flex gap-4 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ backgroundColor: TEAL }}>{step}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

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

                <a href={benefit.link} target={benefit.link.startsWith("http") ? "_blank" : undefined}
                  rel={benefit.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ backgroundColor: benefit.color }}>
                  {benefit.linkLabel} <ExternalLink className="h-4 w-4" />
                </a>
              </section>
            );
          })}

          {/* PAA section */}
          <PeopleAlsoAsk
            accentColor={TEAL}
            title="Frequently Asked Questions About Disability Benefits"
            items={PAA_ITEMS}
          />

          {/* Related tools CTA */}
          <section className="grid sm:grid-cols-2 gap-4">
            <Link href="/benefits-calculator" className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <Star className="h-6 w-6 mb-3" style={{ color: ORANGE }} />
              <h3 className="font-bold text-gray-900 mb-1">Benefits Eligibility Calculator</h3>
              <p className="text-sm text-gray-500 mb-3">Find out which benefits you may qualify for based on your situation.</p>
              <span className="text-sm font-semibold flex items-center gap-1" style={{ color: TEAL }}>Try the Calculator <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
            <Link href="/funding" className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <Users className="h-6 w-6 mb-3" style={{ color: TEAL }} />
              <h3 className="font-bold text-gray-900 mb-1">Funding & Grants Resource Hub</h3>
              <p className="text-sm text-gray-500 mb-3">Explore grants, state programs, and international funding sources.</p>
              <span className="text-sm font-semibold flex items-center gap-1" style={{ color: TEAL }}>Explore Funding <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
          </section>


          {/* Benefits Checklist — printable */}
          <section id="checklist" className="bg-white rounded-2xl border-2 p-6 shadow-sm" style={{ borderColor: TEAL }}>
            <div className="flex items-center justify-between mb-4 print:hidden">
              <div className="flex items-center gap-3">
                <div className="h-1 w-8 rounded-full" style={{ backgroundColor: TEAL }} />
                <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Benefits Checklist</h2>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ backgroundColor: TEAL }}
                >
                  🖨️ Print Checklist
                </button>
                <button
                  onClick={() => setShowPdfGate(g => !g)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5"
                  style={{ borderColor: ORANGE, color: ORANGE }}
                >
                  📄 Download PDF
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-5 print:hidden">Use this checklist at your attorney meeting or with a benefits counselor. Check off each item as you apply or complete it.</p>
            <div className="hidden print:block mb-6 pb-4 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">Disability Benefits Checklist</h1>
              <p className="text-sm text-gray-500 mt-1">Ability Village — abilityvillage.com/benefits-guide</p>
            </div>
            {/* Progress bar */}
            <div className="mb-5 print:hidden">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-gray-500">{completedCount} of {totalSteps} steps completed</span>
                <span className="text-xs font-bold" style={{ color: TEAL }}>{progressPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progressPct}%`, backgroundColor: TEAL }} />
              </div>
            </div>

            <div className="space-y-5">
              {CHECKLIST_ITEMS.map(({ benefit, color, steps }) => (
                <div key={benefit} className="border border-gray-100 rounded-xl p-4">
                  <h3 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ color }}>
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                    {benefit}
                  </h3>
                  <ul className="space-y-2">
                    {steps.map((step, i) => {
                      const key = `${benefit}-${i}`;
                      const checked = checkedItems.has(key);
                      return (
                        <li key={i}
                          className="flex items-start gap-2.5 text-sm cursor-pointer group"
                          onClick={() => toggleCheck(key)}
                        >
                          <span className={`w-4 h-4 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center transition-all print:border-gray-400 ${checked ? "border-transparent" : "border-gray-300 group-hover:border-[oklch(0.48_0.12_192)]"}`}
                            style={checked ? { backgroundColor: color } : {}}>
                            {checked && <Check className="w-3 h-3 text-white" />}
                          </span>
                          <span className={`transition-colors ${checked ? "line-through text-gray-400" : "text-gray-700"}`}>{step}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Newsletter gate for PDF download */}
            {!newsletterSubmitted ? (
              <div className="mt-6 p-5 rounded-2xl border-2 print:hidden" style={{ borderColor: TEAL, backgroundColor: "oklch(0.97 0.02 192)" }}>
                <div className="flex items-start gap-3 mb-3">
                  <Mail className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Download this checklist as a PDF</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Enter your email to download — we'll also send you weekly disability resources and tips.</p>
                  </div>
                </div>
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={newsletterEmail}
                    onChange={e => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                    style={{ "--tw-ring-color": TEAL } as React.CSSProperties}
                  />
                  <button type="submit"
                    className="px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all hover:-translate-y-0.5"
                    style={{ backgroundColor: TEAL }}>
                    Download PDF
                  </button>
                </form>
                <p className="text-xs text-gray-400 mt-2">No spam. Unsubscribe anytime. Or <button onClick={() => { document.title = "Disability-Benefits-Checklist-AbilityVillage"; window.print(); setTimeout(() => { document.title = "Disability Benefits Guide | Ability Village"; }, 500); }} className="underline hover:no-underline">print without subscribing</button>.</p>
              </div>
            ) : (
              <div className="mt-6 p-4 rounded-2xl border border-green-200 bg-green-50 flex items-center gap-3 print:hidden">
                <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-green-800">Thanks! Your PDF is downloading now.</p>
                  <p className="text-xs text-green-600">We'll send helpful disability resources to {newsletterEmail}.</p>
                </div>
              </div>
            )}
            <p className="text-xs text-gray-400 mt-5">Printed from abilityvillage.com/benefits-guide — Free disability benefits resource. Not legal or financial advice.</p>
          </section>

          <section className="rounded-2xl border border-teal-100 bg-teal-50 p-6 print:hidden">
            <h2 className="text-xl font-bold text-teal-950">Looking at benefits and school support together?</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-teal-900">A medical diagnosis, a benefits application, an IEP, and a 504 Plan answer different questions. Use our parent guide to understand how health, school eligibility, access, and family planning can fit together.</p>
            <Link href="/guides/medical-vs-educational-disability" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-teal-800 shadow-sm">
              Open the parent guide <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/veterans/benefits-back-pay" className="mt-4 ml-0 inline-flex items-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm sm:ml-3">
              Veterans Benefits &amp; Back Pay for a Child <ArrowRight className="h-4 w-4" />
            </Link>
          </section>

          {/* Disclaimer */}
          <div className="flex gap-3 p-5 rounded-2xl border border-amber-100 bg-amber-50">
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Disclaimer:</strong> This guide provides general information only. Benefit amounts, eligibility rules, and program details change frequently. Always verify current information at SSA.gov, Medicaid.gov, or with a qualified disability benefits counselor or attorney before making financial decisions.
            </p>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
