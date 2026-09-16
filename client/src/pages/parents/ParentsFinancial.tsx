import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Resource Hub", href: "/parents", icon: Home },
  { label: "Newly Diagnosed", href: "/parents/newly-diagnosed", icon: Baby },
  { label: "School & IEP Rights", href: "/parents/school-rights", icon: BookOpen },
  { label: "Therapy Guide", href: "/parents/therapy", icon: Brain },
  { label: "Financial Resources", href: "/parents/financial", icon: DollarSign },
  { label: "Emotional Support", href: "/parents/emotional", icon: Heart },
  { label: "Sibling Support", href: "/parents/siblings", icon: Users },
  { label: "Single Parents", href: "/parents/single-parents", icon: Scale },
  { label: "International Resources", href: "/parents/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 140)";
const HUB_BG = "oklch(0.97 0.02 140)";

export default function ParentsFinancial() {
  return (
    <>
    <SEO title="Financial Support for Parents — Parents Resource Hub" description="Financial benefits and funding for families of children with disabilities — SSI, Medicaid waivers, ABLE accounts." url="/parents/financial" 
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "Financial Support for Parents", url: "https://abilityvillage.com/parents/financial" },
        ]}
      />
<HubLayout hubTitle="Financial Resources for Parents" hubTagline="SSI, Medicaid waivers, ABLE accounts, tax credits, grants, and every financial benefit available to families" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={DollarSign} navItems={PARENTS_NAV} rootLabel="Parents Resource Hub" rootHref="/parents">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Government Benefits</h2>
        <p className="text-gray-600 mb-5">Federal and state programs that provide financial support.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Supplemental Security Income (SSI)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supplemental Security Income (SSI)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly cash payments for children with disabilities whose families have limited income and resources. Up to $943/month (2024). Apply at your local Social Security office or online at ssa.gov.</p>
            </div>
            <div key="Medicaid" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free health insurance for children who qualify based on income or disability. Covers medical, dental, vision, mental health, therapy, and more. Apply through your state's Medicaid office.</p>
            </div>
            <div key="Medicaid Home and Community-Based Services (HCBS) Waivers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid Home and Community-Based Services (HCBS) Waivers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Fund in-home and community services including respite care, personal care, therapies, and assistive technology. Waitlists can be years long — apply now.</p>
            </div>
            <div key="CHIP — Children's Health Insurance Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">CHIP — Children's Health Insurance Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Low-cost health coverage for children in families that earn too much for Medicaid but can't afford private insurance. Apply at healthcare.gov.</p>
            </div>
            <div key="Social Security Disability Insurance (SSDI)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Social Security Disability Insurance (SSDI)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For adults with disabilities who have worked and paid Social Security taxes. Children of disabled, retired, or deceased workers may also qualify for benefits.</p>
            </div>
            <div key="State Disability Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Disability Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have additional financial assistance programs for families of children with disabilities. Contact your state's developmental disability agency.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Tax Benefits</h2>
        <p className="text-gray-600 mb-5">Federal tax credits and deductions for families.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Child and Dependent Care Tax Credit" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Child and Dependent Care Tax Credit</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Up to $3,000 for one child, $6,000 for two or more. Covers childcare expenses that allow you to work, including special needs programs.</p>
            </div>
            <div key="Medical Expense Deduction" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medical Expense Deduction</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You can deduct medical expenses exceeding 7.5% of your adjusted gross income. Includes therapy, medical equipment, and special education tuition.</p>
            </div>
            <div key="Earned Income Tax Credit (EITC)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Earned Income Tax Credit (EITC)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Refundable tax credit for low-to-moderate income families. A child with a disability may qualify as a dependent regardless of age.</p>
            </div>
            <div key="Special Education Tuition Deduction" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Education Tuition Deduction</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Tuition paid to a special education school may be deductible as a medical expense if the school is primarily for the treatment of the disability.</p>
            </div>
            <div key="ABLE Account Contributions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ABLE Account Contributions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contributions to an ABLE account are not tax-deductible federally, but many states offer state income tax deductions for contributions.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>ABLE Accounts and Special Needs Trusts</h2>
        <p className="text-gray-600 mb-5">Long-term financial planning tools.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="ABLE Account (Achieving a Better Life Experience)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ABLE Account (Achieving a Better Life Experience)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Tax-advantaged savings account for people with disabilities. Up to $18,000/year (2024). Doesn't affect SSI eligibility up to $100,000. Can be used for disability-related expenses. Open at your state's ABLE program.</p>
            </div>
            <div key="Special Needs Trust (SNT)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Needs Trust (SNT)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Legal trust that holds assets for a person with a disability without affecting government benefits eligibility. Essential for families with significant assets or expecting an inheritance. Requires an attorney to establish.</p>
            </div>
            <div key="ABLE vs. SNT" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ABLE vs. SNT</h4>
              <p className="text-xs text-gray-500 leading-relaxed">ABLE accounts are simpler and cheaper to set up but have contribution limits. SNTs can hold unlimited assets but require legal setup and ongoing administration. Many families use both.</p>
            </div>
            <div key="Pooled Special Needs Trust" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Pooled Special Needs Trust</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Managed by a nonprofit organization. Lower cost than a private SNT. Good option for families without large assets or who don't want to manage a trust themselves.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
