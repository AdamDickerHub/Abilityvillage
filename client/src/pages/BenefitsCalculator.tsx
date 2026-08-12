/* Benefits Eligibility Calculator
 * 6-question form → personalized list of benefits the user likely qualifies for
 * with descriptions, amounts, and direct application links.
 */
import { useState, useMemo } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { conditions } from "@/data/conditions";
import {
  ChevronRight, ArrowRight, RotateCcw, DollarSign,
  CheckCircle, ExternalLink, AlertCircle, Loader2, ChevronDown
} from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────
interface CalcAnswers {
  country: string;
  age: string;
  condition: string;
  income: string;
  householdSize: string;
  hasDisabilityDoc: string;
}

interface Benefit {
  name: string;
  amount?: string;
  description: string;
  eligibility: string;
  applyUrl: string;
  region: string;
  category: "cash" | "healthcare" | "housing" | "education" | "tax" | "employment" | "savings";
  likelihood: "high" | "medium" | "check";
}

// ── Benefit database ──────────────────────────────────────────────────────────
const ALL_BENEFITS: Benefit[] = [
  // USA — Cash
  { name: "Supplemental Security Income (SSI)", amount: "Up to $943/month (2024)", description: "Monthly cash assistance for people with disabilities who have limited income and resources.", eligibility: "Disability + low income + limited assets", applyUrl: "https://ssa.gov/ssi", region: "usa", category: "cash", likelihood: "high" },
  { name: "Social Security Disability Insurance (SSDI)", amount: "Avg $1,537/month", description: "Monthly benefit based on work history for adults with disabilities. Also available for disabled adult children.", eligibility: "Disability + work history (or parent's work history)", applyUrl: "https://ssa.gov/disability", region: "usa", category: "cash", likelihood: "medium" },
  // USA — Healthcare
  { name: "Medicaid", amount: "Full health coverage", description: "Free or low-cost health insurance covering doctor visits, hospital stays, prescriptions, and more.", eligibility: "Low income + disability or age under 19", applyUrl: "https://healthcare.gov/medicaid-chip", region: "usa", category: "healthcare", likelihood: "high" },
  { name: "Medicaid HCBS Waiver", amount: "Varies by state", description: "Home and Community-Based Services waiver funds ABA therapy, respite care, assistive technology, supported living, and more.", eligibility: "Medicaid-eligible + specific disability diagnosis", applyUrl: "https://medicaid.gov/medicaid/home-community-based-services", region: "usa", category: "healthcare", likelihood: "high" },
  { name: "CHIP (Children's Health Insurance)", amount: "Low-cost coverage", description: "Low-cost health coverage for children in families that earn too much for Medicaid.", eligibility: "Child under 19 + family income above Medicaid limit", applyUrl: "https://healthcare.gov/medicaid-chip/childrens-health-insurance-program", region: "usa", category: "healthcare", likelihood: "medium" },
  { name: "Medicare", amount: "Full health coverage", description: "Federal health insurance for people 65+ or those who have received SSDI for 24+ months.", eligibility: "Age 65+ or SSDI recipient for 2+ years", applyUrl: "https://medicare.gov", region: "usa", category: "healthcare", likelihood: "medium" },
  // USA — Housing
  { name: "Section 8 Housing Choice Voucher", amount: "Pays portion of rent", description: "Rental assistance that helps pay for housing in the private market. Long waiting lists — apply early.", eligibility: "Low income + disability", applyUrl: "https://hud.gov/topics/housing_choice_voucher_program_section_8", region: "usa", category: "housing", likelihood: "medium" },
  { name: "HUD Section 811 Supportive Housing", amount: "Subsidized housing", description: "Affordable housing specifically for people with disabilities, with access to supportive services.", eligibility: "Adult with disability + very low income", applyUrl: "https://hud.gov/program_offices/housing/mfh/progdesc/disab811", region: "usa", category: "housing", likelihood: "check" },
  // USA — Education
  { name: "IDEA — Free Appropriate Public Education", amount: "Free services", description: "Every child with a disability is entitled to a free appropriate public education, including an IEP.", eligibility: "Child age 3–21 with qualifying disability", applyUrl: "https://sites.ed.gov/idea", region: "usa", category: "education", likelihood: "high" },
  { name: "Vocational Rehabilitation (VR)", amount: "Varies by state", description: "Job training, education, assistive technology, and employment support for people with disabilities.", eligibility: "Disability that impacts employment + desire to work", applyUrl: "https://rsa.ed.gov/about/states", region: "usa", category: "employment", likelihood: "high" },
  // USA — Tax & Savings
  { name: "ABLE Account", amount: "Up to $18,000/year tax-free", description: "Tax-advantaged savings account for people with disabilities. Funds can be used for education, housing, therapy, and more without affecting SSI.", eligibility: "Disability onset before age 26", applyUrl: "https://ablenrc.org", region: "usa", category: "savings", likelihood: "high" },
  { name: "Special Needs Trust (SNT)", amount: "Unlimited savings", description: "Legal trust that holds assets for a person with a disability without affecting SSI/Medicaid eligibility.", eligibility: "Any person with a disability", applyUrl: "https://specialneedsalliance.org", region: "usa", category: "savings", likelihood: "high" },
  { name: "Child and Dependent Care Tax Credit", amount: "Up to $3,000/child", description: "Federal tax credit for expenses paid for care of a child or dependent with a disability.", eligibility: "Parent/guardian with qualifying care expenses", applyUrl: "https://irs.gov/credits-deductions/individuals/child-and-dependent-care-credit-information", region: "usa", category: "tax", likelihood: "medium" },
  { name: "Earned Income Tax Credit (EITC)", amount: "Up to $7,430 (2023)", description: "Refundable tax credit for low-to-moderate income workers, including those with disabled dependents.", eligibility: "Low-moderate income + qualifying dependent", applyUrl: "https://irs.gov/credits-deductions/individuals/earned-income-tax-credit-eitc", region: "usa", category: "tax", likelihood: "medium" },
  // Canada
  { name: "Disability Tax Credit (DTC)", amount: "Up to $8,870/year", description: "Non-refundable tax credit that reduces income tax for Canadians with significant disabilities.", eligibility: "Significant disability certified by a medical professional", applyUrl: "https://canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html", region: "canada", category: "tax", likelihood: "high" },
  { name: "Registered Disability Savings Plan (RDSP)", amount: "Up to $90,000 in grants", description: "Long-term savings plan with government matching grants and bonds. Unlocked by the DTC.", eligibility: "DTC-eligible + Canadian resident", applyUrl: "https://canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html", region: "canada", category: "savings", likelihood: "high" },
  { name: "Canada Pension Plan Disability (CPP-D)", amount: "Avg $1,078/month", description: "Monthly benefit for Canadians with a severe and prolonged disability who have contributed to CPP.", eligibility: "Severe disability + CPP contributions", applyUrl: "https://canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit.html", region: "canada", category: "cash", likelihood: "medium" },
  { name: "Ontario Disability Support Program (ODSP)", amount: "Up to $1,228/month", description: "Income and employment support for Ontarians with disabilities.", eligibility: "Ontario resident + significant disability", applyUrl: "https://ontario.ca/page/ontario-disability-support-program", region: "canada", category: "cash", likelihood: "medium" },
  { name: "Child Disability Benefit (CDB)", amount: "Up to $264.41/month", description: "Tax-free monthly payment for families caring for a child under 18 with a severe disability.", eligibility: "Child under 18 + DTC-eligible + CCB recipient", applyUrl: "https://canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html", region: "canada", category: "cash", likelihood: "high" },
  // UK
  { name: "Personal Independence Payment (PIP)", amount: "Up to £172.75/week", description: "Benefit for people with long-term health conditions or disabilities who need help with daily activities or mobility.", eligibility: "Age 16–64 + disability affecting daily life", applyUrl: "https://gov.uk/pip", region: "uk", category: "cash", likelihood: "high" },
  { name: "Disability Living Allowance (DLA) for Children", amount: "Up to £108.55/week", description: "Benefit for children under 16 with care or mobility needs due to a disability.", eligibility: "Child under 16 + disability", applyUrl: "https://gov.uk/disability-living-allowance-children", region: "uk", category: "cash", likelihood: "high" },
  { name: "Employment and Support Allowance (ESA)", amount: "Up to £117.60/week", description: "Financial support for people who cannot work due to illness or disability.", eligibility: "Unable to work due to disability", applyUrl: "https://gov.uk/employment-support-allowance", region: "uk", category: "cash", likelihood: "medium" },
  { name: "Carer's Allowance", amount: "£76.75/week", description: "Benefit for people who spend at least 35 hours a week caring for someone with a disability.", eligibility: "Carer spending 35+ hours/week + earning under £151/week", applyUrl: "https://gov.uk/carers-allowance", region: "uk", category: "cash", likelihood: "medium" },
  { name: "NHS Continuing Healthcare", amount: "Full care funding", description: "Fully funded care package for people with complex, ongoing healthcare needs.", eligibility: "Complex ongoing healthcare needs", applyUrl: "https://nhs.uk/conditions/social-care-and-support-guide/money-work-and-benefits/nhs-continuing-healthcare", region: "uk", category: "healthcare", likelihood: "check" },
  // Europe
  { name: "EU Disability Card", amount: "Access to benefits", description: "Provides access to benefits and services in participating EU countries for people with disabilities.", eligibility: "Recognized disability in an EU member state", applyUrl: "https://ec.europa.eu/social/main.jsp?catId=1476", region: "europe", category: "cash", likelihood: "high" },
];

const CATEGORY_LABELS: Record<string, string> = {
  cash: "💰 Cash Assistance",
  healthcare: "🏥 Healthcare",
  housing: "🏠 Housing",
  education: "🎓 Education",
  employment: "💼 Employment",
  savings: "🏦 Savings & Tax",
  tax: "📋 Tax Credits",
};

const LIKELIHOOD_STYLES = {
  high: { label: "Likely Eligible", color: "oklch(0.55 0.15 140)", bg: "oklch(0.97 0.03 140)" },
  medium: { label: "May Qualify", color: "oklch(0.60 0.15 55)", bg: "oklch(0.97 0.03 55)" },
  check: { label: "Check Eligibility", color: "oklch(0.55 0.12 260)", bg: "oklch(0.97 0.02 260)" },
};

// ── Eligibility engine ────────────────────────────────────────────────────────
function calcBenefits(answers: CalcAnswers): Benefit[] {
  const { country, age, income, householdSize, hasDisabilityDoc } = answers;
  const ageNum = parseInt(age) || 0;
  const incomeNum = parseInt(income) || 0;
  const householdNum = parseInt(householdSize) || 1;
  const isChild = ageNum < 18;
  const isAdult = ageNum >= 18;
  const isLowIncome = incomeNum < 30000 || (householdNum >= 3 && incomeNum < 50000);
  const isVeryLowIncome = incomeNum < 15000;
  const hasDoc = hasDisabilityDoc === "yes";

  const eligibleBenefits = ALL_BENEFITS.filter(b => {
    if (b.region !== country && b.region !== "all") return false;

    // USA filters
    if (country === "usa") {
      if (b.name.startsWith("Supplemental Security Income") && !(isVeryLowIncome && hasDoc)) return false;
      if (b.name.startsWith("Social Security Disability Insurance") && isChild) return false;
      if (b.name.startsWith("CHIP") && !isChild) return false;
      if (b.name === "IDEA — Free Appropriate Public Education" && !isChild) return false;
    }

    // Canada filters
    if (country === "canada") {
      if (b.name === "Child Disability Benefit (CDB)" && !isChild) return false;
      if (b.name.startsWith("Canada Pension Plan Disability") && isChild) return false;
    }

    // UK filters
    if (country === "uk") {
      if (b.name.startsWith("Disability Living Allowance") && !isChild) return false;
      if (b.name.startsWith("Personal Independence Payment") && isChild) return false;
    }

    return true;
  });

  return eligibleBenefits.map((benefit) => {
    let likelihood = benefit.likelihood;
    if (country === "usa") {
      if (benefit.name === "Medicare" && ageNum < 65) likelihood = "check";
      if (!isLowIncome && ["Medicaid", "Section 8 Housing Choice Voucher"].includes(benefit.name)) likelihood = "check";
    }
    return { ...benefit, likelihood };
  }).sort((a, b) => {
    const order = { high: 0, medium: 1, check: 2 };
    return order[a.likelihood] - order[b.likelihood];
  });
}

// ── Quiz step ─────────────────────────────────────────────────────────────────
function Step({ step, total, title, subtitle, children }: { step: number; total: number; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className="h-1.5 flex-1 rounded-full transition-all duration-300" style={{ backgroundColor: i < step ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }} />
        ))}
        <span className="text-xs text-gray-400 font-medium flex-shrink-0">{step}/{total}</span>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
      {subtitle && <p className="text-gray-500 text-sm mb-6">{subtitle}</p>}
      {!subtitle && <div className="mb-6" />}
      {children}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function BenefitsCalculatorPage() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Partial<CalcAnswers>>({});
  const [conditionSearch, setConditionSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filteredConditions = useMemo(() =>
    conditionSearch.length < 2 ? [] :
    conditions.filter(c => c.name.toLowerCase().includes(conditionSearch.toLowerCase())).slice(0, 8),
    [conditionSearch]
  );

  const set = (key: keyof CalcAnswers, value: string) => setAnswers(a => ({ ...a, [key]: value }));
  const next = () => setStep(s => s + 1);

  const results = step === 7 ? calcBenefits(answers as CalcAnswers) : [];
  const grouped = useMemo(() => {
    const g: Record<string, Benefit[]> = {};
    results.forEach(b => { (g[b.category] = g[b.category] ?? []).push(b); });
    return g;
  }, [results]);

  const visibleResults = showAll ? results : results.slice(0, 8);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="Benefits Eligibility Calculator"
        description="Answer 6 quick questions and get a personalized list of disability benefits, grants, and programs you likely qualify for — with direct application links."
        url="https://abilityvillage.com/benefits-calculator"
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-14" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/funding" className="hover:text-white transition-colors">Funding Hub</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Benefits Calculator</span>
            </nav>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-3" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>Free Tool</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Benefits Eligibility Calculator</h1>
            <p className="text-gray-300 text-lg max-w-xl">Answer 6 quick questions and get a personalized list of disability benefits, grants, and programs you likely qualify for — with direct application links.</p>
          </div>
        </section>

        <div className="container py-12">
          {/* Step 1: Country */}
          {step === 1 && (
            <Step step={1} total={6} title="Where do you live?">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { value: "usa", label: "🇺🇸 United States" },
                  { value: "canada", label: "🇨🇦 Canada" },
                  { value: "uk", label: "🇬🇧 United Kingdom" },
                  { value: "europe", label: "🇪🇺 Europe" },
                ].map(c => (
                  <button key={c.value} onClick={() => { set("country", c.value); next(); }}
                    className="p-4 rounded-2xl border-2 bg-white text-sm font-semibold text-gray-700 hover:border-teal-400 hover:shadow-sm transition-all active:scale-[0.97]"
                    style={{ borderColor: answers.country === c.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >{c.label}</button>
                ))}
              </div>
            </Step>
          )}

          {/* Step 2: Age */}
          {step === 2 && (
            <Step step={2} total={6} title="What is the age of the person with a disability?" subtitle="This helps us filter age-specific programs.">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { value: "0", label: "Under 3" },
                  { value: "5", label: "3–12 years" },
                  { value: "15", label: "13–17 years" },
                  { value: "22", label: "18–25 years" },
                  { value: "40", label: "26–64 years" },
                  { value: "70", label: "65 or older" },
                ].map(a => (
                  <button key={a.value} onClick={() => { set("age", a.value); next(); }}
                    className="p-4 rounded-2xl border-2 bg-white text-sm font-semibold text-gray-700 hover:border-teal-400 hover:shadow-sm transition-all active:scale-[0.97]"
                    style={{ borderColor: answers.age === a.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >{a.label}</button>
                ))}
              </div>
            </Step>
          )}

          {/* Step 3: Condition */}
          {step === 3 && (
            <Step step={3} total={6} title="What is the primary disability or condition?">
              <div className="relative mb-4">
                <input autoFocus type="text" placeholder="Search conditions (e.g. Autism, ADHD, Cerebral Palsy...)" value={conditionSearch} onChange={e => { setConditionSearch(e.target.value); }}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white" />
              </div>
              {filteredConditions.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                  {filteredConditions.map(c => (
                    <button key={c.slug} onClick={() => { set("condition", c.slug); setConditionSearch(c.name); next(); }}
                      className="flex items-center gap-3 p-3 rounded-xl border-2 bg-white hover:border-teal-400 hover:shadow-sm transition-all text-left"
                      style={{ borderColor: "oklch(0.90 0.01 240)" }}
                    >
                      <span className="text-sm font-medium text-gray-800">{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
              <button onClick={() => { set("condition", "other"); next(); }} className="text-sm text-gray-400 hover:text-gray-600 transition-colors underline">My condition isn't listed / Skip</button>
            </Step>
          )}

          {/* Step 4: Income */}
          {step === 4 && (
            <Step step={4} total={6} title="What is the approximate annual household income?" subtitle="Used to determine income-based program eligibility. Not stored.">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { value: "0", label: "No income / $0" },
                  { value: "10000", label: "Under $15,000" },
                  { value: "20000", label: "$15,000 – $30,000" },
                  { value: "40000", label: "$30,000 – $50,000" },
                  { value: "70000", label: "$50,000 – $100,000" },
                  { value: "150000", label: "Over $100,000" },
                ].map(i => (
                  <button key={i.value} onClick={() => { set("income", i.value); next(); }}
                    className="p-4 rounded-2xl border-2 bg-white text-sm font-semibold text-gray-700 hover:border-teal-400 hover:shadow-sm transition-all active:scale-[0.97] text-left"
                    style={{ borderColor: answers.income === i.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >{i.label}</button>
                ))}
              </div>
            </Step>
          )}

          {/* Step 5: Household size */}
          {step === 5 && (
            <Step step={5} total={6} title="How many people are in your household?">
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {["1", "2", "3", "4", "5", "6+"].map(n => (
                  <button key={n} onClick={() => { set("householdSize", n === "6+" ? "6" : n); next(); }}
                    className="p-4 rounded-2xl border-2 bg-white text-lg font-bold text-gray-700 hover:border-teal-400 hover:shadow-sm transition-all active:scale-[0.97]"
                    style={{ borderColor: answers.householdSize === (n === "6+" ? "6" : n) ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >{n}</button>
                ))}
              </div>
            </Step>
          )}

          {/* Step 6: Documentation */}
          {step === 6 && (
            <Step step={6} total={6} title="Do you have documentation of the disability?" subtitle="A diagnosis letter, medical records, or official disability certification.">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { value: "yes", label: "✅ Yes, I have documentation" },
                  { value: "pending", label: "⏳ In progress / getting evaluated" },
                  { value: "no", label: "❌ Not yet" },
                ].map(d => (
                  <button key={d.value} onClick={() => { set("hasDisabilityDoc", d.value); setStep(7); }}
                    className="p-4 rounded-2xl border-2 bg-white text-sm font-semibold text-gray-700 hover:border-teal-400 hover:shadow-sm transition-all active:scale-[0.97] text-left"
                    style={{ borderColor: "oklch(0.90 0.01 240)" }}
                  >{d.label}</button>
                ))}
              </div>
            </Step>
          )}

          {/* Step 7: Results */}
          {step === 7 && (
            <div>
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {results.length} Benefits Found
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">Based on your answers — review each and apply for those that fit.</p>
                </div>
                <button onClick={() => { setStep(1); setAnswers({}); setConditionSearch(""); setShowAll(false); }} className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors px-3 py-2 rounded-xl hover:bg-gray-100">
                  <RotateCcw className="h-4 w-4" /> Start Over
                </button>
              </div>

              {/* Disclaimer */}
              <div className="flex items-start gap-3 p-4 rounded-2xl mb-6" style={{ backgroundColor: "oklch(0.97 0.02 55)", border: "1px solid oklch(0.88 0.06 55)" }}>
                <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.15 55)" }} />
                <p className="text-sm text-gray-700"><strong>Important:</strong> This tool provides general guidance only. Actual eligibility depends on your specific circumstances. Always verify with the official program before applying.</p>
              </div>

              {/* Benefits list */}
              <div className="space-y-4">
                {visibleResults.map(b => {
                  const style = LIKELIHOOD_STYLES[b.likelihood];
                  return (
                    <div key={b.name} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg" style={{ backgroundColor: style.bg }}>
                          {b.category === "cash" ? "💰" : b.category === "healthcare" ? "🏥" : b.category === "housing" ? "🏠" : b.category === "education" ? "🎓" : b.category === "employment" ? "💼" : b.category === "savings" ? "🏦" : "📋"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
                            <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{b.name}</h3>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: style.bg, color: style.color }}>{style.label}</span>
                          </div>
                          {b.amount && <p className="text-sm font-semibold mb-1" style={{ color: "oklch(0.48 0.12 192)" }}>{b.amount}</p>}
                          <p className="text-sm text-gray-600 leading-relaxed mb-2">{b.description}</p>
                          <p className="text-xs text-gray-400 mb-3"><strong>Eligibility:</strong> {b.eligibility}</p>
                          <a href={b.applyUrl} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white transition-all hover:opacity-90"
                            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                          >
                            Apply / Learn More <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {results.length > 8 && !showAll && (
                <button onClick={() => setShowAll(true)} className="w-full mt-4 py-3 rounded-2xl border-2 border-dashed border-gray-200 text-sm font-medium text-gray-500 hover:border-teal-400 hover:text-teal-600 transition-colors flex items-center justify-center gap-2">
                  <ChevronDown className="h-4 w-4" /> Show {results.length - 8} more benefits
                </button>
              )}

              {/* CTA */}
              <div className="mt-8 p-6 rounded-2xl text-center" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
                <p className="text-white font-semibold mb-2">Need help applying?</p>
                <p className="text-gray-400 text-sm mb-4">Find a disability advocate or social worker in our directory who can help you navigate the application process.</p>
                <Link href="/directory?category=Disability+Services" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "white" }}>
                  Find an Advocate <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
