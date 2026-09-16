import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, Briefcase, Brain, Scale, DollarSign, BookOpen, Globe, Coffee, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone, Users } from "lucide-react";
import SEO from "@/components/SEO";

const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Resource Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregiver Guide", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Briefcase },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Brain },
  { label: "Respite Care", href: "/caregivers/respite", icon: Coffee },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life Planning", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.12 192)";
const HUB_BG = "oklch(0.97 0.02 192)";

export default function CaregiversLegalFinancial() {
  return (
    <>
    <SEO title="Caregiver Legal & Financial Rights" description="Legal protections and financial benefits for caregivers — FMLA, Medicaid self-direction, caregiver tax credits." url="/caregivers/legal-financial" 
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Caregiver Legal & Financial Rights", url: "https://abilityvillage.com/caregivers/legal-financial" },
        ]}
      />
<HubLayout hubTitle="Legal & Financial Planning for Caregivers" hubTagline="Power of attorney, guardianship, benefits planning, and protecting your financial future as a caregiver" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Scale} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Resource Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Essential Legal Documents</h2>
        <p className="text-gray-600 mb-5">Every caregiving situation requires certain legal documents.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Power of Attorney (POA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Power of Attorney (POA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Authorizes someone to make financial and legal decisions on behalf of another person. A durable POA remains in effect if the person becomes incapacitated. Essential for managing finances, paying bills, and handling legal matters.</p>
            </div>
            <div key="Healthcare Proxy / Medical Power of Attorney" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Healthcare Proxy / Medical Power of Attorney</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Authorizes someone to make medical decisions on behalf of another person if they cannot make decisions themselves. Different from a living will — it designates a decision-maker rather than specifying decisions.</p>
            </div>
            <div key="Guardianship" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Guardianship</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A court-ordered legal relationship in which one person (the guardian) is given the legal authority to make decisions for another person (the ward) who has been found legally incapacitated. A significant step — consider less restrictive alternatives first.</p>
            </div>
            <div key="Supported Decision-Making Agreement" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supported Decision-Making Agreement</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A less restrictive alternative to guardianship. The person with a disability retains their legal rights but gets support from trusted people in making decisions. Recognized in many states.</p>
            </div>
            <div key="Special Needs Trust" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Needs Trust</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A legal trust that holds assets for a person with a disability without affecting their eligibility for government benefits. Essential for families with significant assets or expecting an inheritance.</p>
            </div>
            <div key="Advance Directives / Living Will" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Advance Directives / Living Will</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Documents that specify a person's wishes for medical treatment if they cannot communicate. Includes DNR orders, preferences for life-sustaining treatment, and organ donation.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Planning for Caregivers</h2>
        <p className="text-gray-600 mb-5">Protecting your own financial future while caregiving.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="The Financial Impact of Caregiving" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The Financial Impact of Caregiving</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many caregivers reduce their work hours or leave the workforce entirely, resulting in lost wages, reduced retirement savings, and lost Social Security credits. The average caregiver loses $324,000 in wages, pension, and Social Security benefits over their lifetime.</p>
            </div>
            <div key="FMLA — Family and Medical Leave Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">FMLA — Family and Medical Leave Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provides up to 12 weeks of unpaid, job-protected leave per year for caregiving. Military caregivers get up to 26 weeks. Applies to employers with 50+ employees.</p>
            </div>
            <div key="Paid Family Leave" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Paid Family Leave</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states now have paid family leave programs that provide partial wage replacement during caregiving leave. Check your state's program.</p>
            </div>
            <div key="Social Security Credits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Social Security Credits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you leave the workforce to provide care, you may lose Social Security credits. Consider whether you can maintain some work to preserve credits.</p>
            </div>
            <div key="Retirement Planning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Retirement Planning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you reduce your work hours or leave the workforce, adjust your retirement savings strategy. Consider an IRA if you're not contributing to an employer plan.</p>
            </div>
            <div key="Caregiver Tax Benefits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Caregiver Tax Benefits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You may be able to claim the person you care for as a dependent, deduct medical expenses, and claim the Dependent Care Tax Credit. Consult a tax professional.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Benefits for Caregivers</h2>
        <p className="text-gray-600 mb-5">Financial support specifically for caregivers.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="PCAFC — VA Caregiver Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">PCAFC — VA Caregiver Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provides monthly stipend, health insurance, respite care, and mental health services for caregivers of eligible veterans. Apply at va.gov/family-member-benefits.</p>
            </div>
            <div key="Medicaid Self-Direction Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid Self-Direction Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states allow people with disabilities to hire and manage their own caregivers, including family members. The family member receives payment for their caregiving. Contact your state's Medicaid office.</p>
            </div>
            <div key="Consumer-Directed Personal Assistance (CDPA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Consumer-Directed Personal Assistance (CDPA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Similar to self-direction — allows people with disabilities to hire family members as paid caregivers. Available in many states through Medicaid waivers.</p>
            </div>
            <div key="Supplemental Security Income (SSI)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supplemental Security Income (SSI)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you have a disability yourself, you may qualify for SSI. Caregiving responsibilities don't affect SSI eligibility.</p>
            </div>
            <div key="State Caregiver Support Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Caregiver Support Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have programs that provide financial assistance, training, and support to family caregivers. Contact your state's Area Agency on Aging.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
