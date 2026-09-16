import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, BookOpen, CheckCircle, ChevronRight, AlertCircle, Shield } from "lucide-react";
import SEO from "@/components/SEO";

const FUNDING_NAV: HubNavItem[] = [
  { label: "Funding Hub", href: "/funding", icon: DollarSign },
  { label: "Federal Benefits (USA)", href: "/funding/federal", icon: DollarSign },
  { label: "State-by-State (USA)", href: "/funding/states", icon: MapPin },
  { label: "Medicaid Waivers", href: "/funding/waivers", icon: Building2 },
  { label: "ABLE Accounts & Trusts", href: "/funding/able-trusts", icon: PiggyBank },
  { label: "Grants Database", href: "/funding/grants", icon: Gift },
  { label: "Canada — Provinces", href: "/funding/canada", icon: Globe },
  { label: "UK & Europe", href: "/funding/uk-europe", icon: BookOpen },
  { label: "International", href: "/funding/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.60 0.15 55)";
const HUB_BG = "oklch(0.98 0.02 55)";

export default function FundingAbleTrusts() {
  return (
    <>
    <SEO title="ABLE Accounts & Special Needs Trusts" description="Guide to ABLE accounts and special needs trusts — how they work, eligibility, and how to set them up." url="/funding/able-trusts" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "ABLE Accounts & Special Needs Trusts", url: "https://abilityvillage.com/funding/able-trusts" },
        ]}
      />
<HubLayout hubTitle="ABLE Accounts & Special Needs Trusts" hubTagline="Tax-advantaged savings and trusts that protect SSI/Medicaid eligibility" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={PiggyBank} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">People receiving SSI or Medicaid face strict resource limits ($2,000 for SSI). ABLE accounts and Special Needs Trusts are legal tools that allow people with disabilities to save money and receive gifts without losing their benefits. Understanding these tools is essential for long-term financial planning.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>ABLE Accounts (Achieving a Better Life Experience)</h2>
        <p className="text-gray-700 mb-4">ABLE accounts are tax-advantaged savings accounts for people with disabilities. Money in an ABLE account does not count toward SSI's $2,000 resource limit (up to $100,000). Earnings grow tax-free, and withdrawals for qualified disability expenses are tax-free.</p>
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>$18,000</div>
            <div className="text-xs text-gray-500">Annual contribution limit (2024)</div>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>$100,000</div>
            <div className="text-xs text-gray-500">Balance before SSI is affected</div>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>$27,000</div>
            <div className="text-xs text-gray-500">Extra if employed (ABLE to Work)</div>
          </div>
        </div>
        <h3 className="font-bold text-gray-900 mb-3">Qualified Disability Expenses (QDEs)</h3>
        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {["Education and training", "Housing and utilities", "Transportation", "Health and wellness", "Assistive technology and devices", "Personal support services", "Employment training and support", "Financial management", "Legal fees", "Funeral and burial expenses", "Basic living expenses", "Recreation and cultural activities"].map(e => (
            <div key={e} className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle className="h-4 w-4 text-green-500 shrink-0" />{e}</div>
          ))}
        </div>
        <h3 className="font-bold text-gray-900 mb-3">ABLE Account Eligibility</h3>
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm mb-4">
          <ul className="space-y-1 text-sm text-gray-600">
            {["Disability onset before age 26 (ABLE Age Adjustment Act raises this to age 46 starting January 1, 2026)", "Receiving SSI or SSDI based on disability, OR", "Have a disability certification from a licensed physician", "US citizen or resident alien", "One ABLE account per person (can roll over from another state's plan)"].map(i => <li key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
          </ul>
        </div>
        <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 mb-4">
          <h4 className="font-semibold text-amber-900 mb-1">Important: ABLE Age Adjustment Act</h4>
          <p className="text-sm text-amber-800">Starting January 1, 2026, the age-of-onset requirement increases from 26 to 46. This means millions more people with disabilities will become eligible for ABLE accounts. If you were previously ineligible due to the age limit, check again after January 2026.</p>
        </div>
        <p className="text-sm text-gray-600"><strong>How to open an ABLE account:</strong> Visit ABLEnow.com (national plan), or your state's ABLE plan. You don't have to use your own state's plan — compare plans at ablenrc.org.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Special Needs Trusts (SNTs)</h2>
        <p className="text-gray-700 mb-4">A Special Needs Trust (also called a Supplemental Needs Trust) holds assets for a person with a disability without affecting their SSI or Medicaid eligibility. The trust pays for "supplemental" needs — things that government benefits don't cover.</p>
        <div className="space-y-4 mb-6">
          {[
            { type: "First-Party SNT (Self-Settled)", desc: "Funded with the beneficiary's own assets — typically from a personal injury settlement, inheritance, or divorce settlement. Must be established by a parent, grandparent, legal guardian, or court. Medicaid payback provision required at death.", when: "When the person with a disability receives a large sum of money (lawsuit settlement, inheritance)" },
            { type: "Third-Party SNT", desc: "Funded with assets from family members or others — NOT the beneficiary's own assets. No Medicaid payback required. Most flexible type — can be created in a will or as a standalone trust. Ideal for parents planning for a child's future.", when: "When parents or family want to leave money to a person with a disability" },
            { type: "Pooled Trust", desc: "Managed by a nonprofit organization that pools the funds of many beneficiaries for investment purposes, while maintaining separate accounts for each. Lower cost than individual trusts — good for smaller amounts. Available in most states.", when: "When the amount is too small to justify an individual trust, or when a trustee is not available" },
          ].map(t => (
            <div key={t.type} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{t.type}</h4>
              <p className="text-sm text-gray-600 mb-2">{t.desc}</p>
              <p className="text-xs text-gray-400"><strong>Use when:</strong> {t.when}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-green-100 bg-green-50 p-4">
          <h4 className="font-semibold text-green-900 mb-2">ABLE vs. Special Needs Trust: Which Should You Use?</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead><tr style={{ backgroundColor: "oklch(0.90 0.05 145)" }}><th className="text-left px-3 py-2">Feature</th><th className="text-left px-3 py-2">ABLE Account</th><th className="text-left px-3 py-2">Special Needs Trust</th></tr></thead>
              <tbody className="divide-y divide-green-100">
                {[["Annual contribution limit", "$18,000 (2024)", "No limit"], ["Balance limit (SSI)", "$100,000", "No limit"], ["Setup cost", "Free / minimal", "$2,000–$5,000+ (attorney fees)"], ["Who can contribute", "Anyone", "Anyone (third-party SNT)"], ["Beneficiary control", "Yes (self-directed)", "Trustee controls distributions"], ["Best for", "Day-to-day expenses, smaller amounts", "Large amounts, long-term planning, inheritance"]].map(([f, a, s]) => (
                  <tr key={f} className="bg-white even:bg-green-50"><td className="px-3 py-2 font-medium">{f}</td><td className="px-3 py-2">{a}</td><td className="px-3 py-2">{s}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-green-800 mt-2"><strong>Recommendation:</strong> Use both — an ABLE account for day-to-day expenses and flexibility, and a Special Needs Trust for larger amounts and long-term planning.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>International Equivalents</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { country: "🇨🇦 Canada — RDSP", desc: "Registered Disability Savings Plan — tax-advantaged savings with government grants (up to $3,500/yr) and bonds (up to $1,000/yr). No annual contribution limit. Assets don't affect disability benefits in most provinces. Apply through any major bank." },
            { country: "🇬🇧 UK — Child Trust Fund (CTF)", desc: "Disabled children may have a Child Trust Fund. Junior ISAs are available for savings. Discretionary trusts are used for larger amounts. The Court of Protection manages funds for adults who lack mental capacity." },
            { country: "🇦🇺 Australia — NDIS", desc: "The NDIS provides individualized funding plans — not a savings account, but a government-funded support budget. Superannuation (retirement savings) is protected for people with disabilities. Specific disability trusts available." },
            { country: "🇮🇱 Israel", desc: "Long-term savings plans (Keren Hishtalmut) available. Disability pension is not means-tested for savings. Consult with a financial advisor familiar with Israeli disability law for trust planning." },
          ].map(c => (
            <div key={c.country} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{c.country}</h4>
              <p className="text-sm text-gray-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions guideId="funding-able-trusts" guideTitle="ABLE Accounts & Special Needs Trusts" guideHref="/funding/able-trusts" hubName="Funding & Grants Resource Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Special Needs Financial Planner", searchQuery: "special needs financial planner", description: "Financial planners specializing in disability planning" }, { label: "Special Needs Attorney", searchQuery: "special needs trust attorney", description: "Attorneys who draft special needs trusts" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Federal Benefits (SSI/SSDI)", description: "Understanding SSI resource limits and how ABLE accounts help.", href: "/funding/federal" }, { title: "Future Care Planning", description: "Comprehensive guide to planning for your child's future.", href: "/future-care-plan" }, { title: "Letter of Intent", description: "Document your wishes for your child's future care.", href: "/letter-of-intent" }, { title: "Planning Ahead", description: "Financial and legal planning for when you are no longer able to care for your loved one.", href: "/planning-ahead" }]} />
    </HubLayout>
    </>
  );
}
