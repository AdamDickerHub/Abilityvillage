import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, HandHeart, Brain, Stethoscope } from "lucide-react";
import SEO from "@/components/SEO";

const FOSTER_NAV: HubNavItem[] = [
  { label: "Foster Care Resource Hub", href: "/foster-care", icon: Home },
  { label: "Becoming a Foster Parent", href: "/foster-care/parents", icon: Heart },
  { label: "Children with Disabilities", href: "/foster-care/children-disabilities", icon: Baby },
  { label: "Financial Support", href: "/foster-care/financial", icon: DollarSign },
  { label: "Agencies & Choosing", href: "/foster-care/agencies", icon: Building2 },
  { label: "Legal Rights", href: "/foster-care/legal", icon: Scale },
  { label: "Aging Out & Transition", href: "/foster-care/transition", icon: BookOpen },
  { label: "Foster-to-Adopt", href: "/foster-care/adoption", icon: Users },
  { label: "International Systems", href: "/foster-care/international", icon: Globe },
  { label: "Support & Respite Care", href: "/foster-care/support", icon: HandHeart },
  { label: "Trauma-Informed Parenting", href: "/foster-care/trauma", icon: Brain },
  { label: "Child Mental Health", href: "/foster-care/mental-health", icon: Stethoscope },
];
const HUB_COLOR = "oklch(0.55 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

export default function FosterCareFinancial() {
  return (
    <>
    <SEO title="Foster Care Financial Support" description="Financial support for foster parents — stipends, Medicaid, adoption assistance, and tax benefits." url="/foster-care/financial" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Foster Care Financial Support", url: "https://abilityvillage.com/foster-care/financial" },
        ]}
      />
<HubLayout hubTitle="Foster Care Financial Support" hubTagline="Monthly stipends, clothing allowances, Medicaid, adoption subsidies, tax benefits, and state-by-state guides" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={DollarSign} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Foster parents should <strong>never be out of pocket for the basic care of a foster child</strong>. The foster care system provides financial support specifically designed to cover the costs of caring for a child. This guide explains every financial benefit available — from monthly stipends to tax credits to adoption subsidies.</p>
      </div>

      {/* Key Principle */}
      <div className="rounded-2xl p-5 mb-10 border border-green-100 bg-green-50">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-green-800 mb-1">The Core Principle</h4>
            <p className="text-sm text-green-700">Foster care stipends are <strong>not income for the foster parent</strong> — they are reimbursements for the cost of caring for the child. They are generally not taxable and do not count as income for most benefit calculations. You are not expected to profit from fostering, but you should not lose money either.</p>
          </div>
        </div>
      </div>

      {/* Monthly Stipend */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Monthly Foster Care Stipend</h2>
        <p className="text-gray-600 mb-5">Every licensed foster parent receives a monthly stipend for each child in their care. Amounts vary significantly by state, age of child, and level of care needed.</p>
        <div className="overflow-x-auto mb-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Care Level</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Typical Monthly Range</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Who Qualifies</th>
              </tr>
            </thead>
            <tbody>
              {[
                { level: "Basic / Standard", range: "$400 – $800/month", who: "Children without significant special needs" },
                { level: "Enhanced / Specialized", range: "$800 – $1,500/month", who: "Children with moderate behavioral or medical needs" },
                { level: "Therapeutic (TFC)", range: "$1,500 – $3,000+/month", who: "Children with significant mental health or behavioral needs" },
                { level: "Medically Complex", range: "$2,000 – $5,000+/month", who: "Children requiring nursing-level medical care" },
                { level: "Kinship Care", range: "$400 – $700/month", who: "Relatives who are licensed foster parents" },
              ].map((r, i) => (
                <tr key={r.level} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="py-3 px-4 font-medium text-gray-900">{r.level}</td>
                  <td className="py-3 px-4 text-gray-700">{r.range}</td>
                  <td className="py-3 px-4 text-gray-600">{r.who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400">* Amounts vary by state. California, New York, and Massachusetts have the highest rates. Mississippi and Alabama have the lowest. Check your state child welfare agency for exact rates.</p>
      </section>

      {/* What Stipend Covers */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>What the Stipend Is Meant to Cover</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Food & Nutrition", desc: "Groceries, school lunches, and special dietary needs. The stipend is calculated to cover the USDA's estimated cost of feeding a child at each age." },
            { title: "Clothing", desc: "Many states provide a separate clothing allowance ($200–$500/year) for each foster child, in addition to the monthly stipend." },
            { title: "Personal Care", desc: "Toiletries, haircuts, hygiene products, and other personal care items." },
            { title: "School Supplies", desc: "Backpacks, notebooks, pencils, and other educational materials. Many states provide a separate school supply allowance." },
            { title: "Transportation", desc: "Getting the child to school, medical appointments, therapy, and visits with birth family. Mileage reimbursement is available in most states." },
            { title: "Recreation & Activities", desc: "Sports, clubs, extracurricular activities, and social experiences. Children in foster care deserve the same enrichment opportunities as other children." },
          ].map(c => (
            <div key={c.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{c.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Medicaid */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Medicaid Coverage for Foster Children</h2>
        <p className="text-gray-600 mb-5">All children in foster care are automatically enrolled in Medicaid — regardless of the foster family's income. This is one of the most valuable benefits in the system.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">What Medicaid Covers</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["All medical and dental care (no co-pays)", "Mental health therapy and psychiatric services", "Prescription medications", "Vision care and glasses", "Physical, occupational, and speech therapy", "Specialty medical care and hospitalizations", "Early intervention services (ages 0–3)", "Durable medical equipment (wheelchairs, hearing aids, etc.)"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">EPSDT — The Comprehensive Benefit</h4>
            <p className="text-sm text-gray-600 mb-3">The Early and Periodic Screening, Diagnostic, and Treatment (EPSDT) benefit requires Medicaid to cover <strong>any medically necessary service</strong> for children under 21 — even if it's not normally covered by Medicaid for adults.</p>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Comprehensive developmental screenings", "Vision and hearing screenings", "Lead screening", "Behavioral health assessments", "Dental exams and treatment", "Immunizations"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Additional Financial Benefits</h2>
        <div className="space-y-3">
          {[
            { title: "Clothing Allowance", desc: "Most states provide a one-time clothing allowance when a child is first placed ($200–$500) and an annual clothing allowance thereafter. Some agencies also have clothing closets with donated items.", badge: "Annual" },
            { title: "Respite Care Reimbursement", desc: "Foster parents are entitled to periodic respite care — temporary care by another licensed provider. Most states reimburse respite care costs or provide a set number of respite days per year.", badge: "Self-Care" },
            { title: "Mileage Reimbursement", desc: "Foster parents are reimbursed for mileage driven for the foster child's appointments, visits, school, and activities. Rates vary by state (typically $0.30–$0.67/mile).", badge: "Transportation" },
            { title: "Child Tax Credit", desc: "Foster parents can claim the Child Tax Credit ($2,000 per child) for foster children who live with them for more than half the year. Consult a tax professional for specifics.", badge: "Tax Benefit" },
            { title: "Dependent Care FSA", desc: "Foster parents who pay for childcare so they can work may be able to use a Dependent Care Flexible Spending Account to pay for those costs with pre-tax dollars.", badge: "Tax Benefit" },
            { title: "SNAP / WIC", desc: "Foster children's needs are counted when calculating SNAP (food stamps) eligibility. Infants in foster care are eligible for WIC benefits.", badge: "Food Assistance" },
            { title: "Adoption Assistance / Title IV-E", desc: "If you adopt a foster child who was in the Title IV-E program, you may receive ongoing monthly adoption assistance payments, Medicaid continuation, and a one-time adoption expense reimbursement.", badge: "If Adopting" },
            { title: "College Tuition Waivers", desc: "Many states offer free or reduced tuition at public colleges for youth who were in foster care. The federal Chafee Education and Training Voucher (ETV) program provides up to $5,000/year for post-secondary education.", badge: "Youth Benefit" },
          ].map(b => (
            <div key={b.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{b.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{b.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tax Section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Tax Implications of Foster Care</h2>
        <p className="text-gray-600 mb-5">Foster care has unique tax implications. Here's what you need to know.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
            <h4 className="font-semibold text-green-800 mb-3">Generally NOT Taxable</h4>
            <ul className="space-y-2 text-sm text-green-700">
              {["Monthly foster care stipends (reimbursements)", "Clothing allowances", "Mileage reimbursements", "Respite care reimbursements", "Adoption assistance payments (in most cases)"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <h4 className="font-semibold text-blue-800 mb-3">Potential Tax Benefits</h4>
            <ul className="space-y-2 text-sm text-blue-700">
              {["Child Tax Credit (if child lives with you 6+ months)", "Dependent Care Credit (for childcare costs)", "Adoption Tax Credit (up to $15,950 per child adopted from foster care)", "Charitable deduction for unreimbursed foster care expenses"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-4 p-4 rounded-xl border border-amber-100 bg-amber-50">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700"><strong>Always consult a tax professional</strong> familiar with foster care. Tax rules vary by state and individual situation. The IRS Publication 501 covers dependency rules for foster children.</p>
          </div>
        </div>
      </section>

      {/* State Resources */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Find Your State's Rates & Benefits</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Child Welfare Information Gateway — State Resources", url: "https://childwelfare.gov/topics/outofhome/foster-care/foster-parents/", desc: "Links to every state's foster care program with contact information and benefit details." },
            { title: "National Foster Parent Association", url: "https://nfpaonline.org/page/financialassistance", desc: "State-by-state financial assistance guide for foster families." },
            { title: "AdoptUSKids — Financial Resources", url: "https://adoptuskids.org/for-families/support-for-families/financial-assistance", desc: "Comprehensive guide to financial assistance for foster and adoptive families." },
            { title: "IRS — Foster Care Tax Guide", url: "https://www.irs.gov/taxtopics/tc102", desc: "IRS guidance on the tax treatment of foster care payments." },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <ExternalLink className="h-4 w-4 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
              <div><div className="font-semibold text-sm text-gray-900 group-hover:underline">{r.title}</div><div className="text-xs text-gray-500 mt-0.5">{r.desc}</div></div>
            </a>
          ))}
        </div>
      </section>
    </HubLayout>
    </>
  );
}
