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

export default function CaregiversPaidPrograms() {
  return (
    <>
    <SEO title="Paid Caregiver Programs — Caregivers Resource Hub" description="Get paid to care for a family member with a disability — Medicaid self-direction, CDPAP, and state programs." url="/caregivers/paid-programs" 
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Paid Caregiver Programs", url: "https://abilityvillage.com/caregivers/paid-programs" },
        ]}
      />
<HubLayout hubTitle="Paid Caregiver Programs" hubTagline="How family members can get paid for caregiving through Medicaid, VA, and state programs" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={DollarSign} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Resource Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Medicaid Self-Direction Programs</h2>
        <p className="text-gray-600 mb-5">The most common way family members get paid for caregiving.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What is Self-Direction?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What is Self-Direction?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Self-directed Medicaid programs allow people with disabilities to manage their own care, including hiring and paying their own caregivers — including family members. Available in most states through Medicaid HCBS waivers.</p>
            </div>
            <div key="Consumer-Directed Personal Assistance (CDPA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Consumer-Directed Personal Assistance (CDPA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A specific type of self-direction program that allows people with disabilities to hire family members (except spouses in most states) as paid personal care aides. The family member receives an hourly wage funded by Medicaid.</p>
            </div>
            <div key="How to Access Self-Direction" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How to Access Self-Direction</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contact your state's Medicaid office or DD agency and ask about self-directed services. You'll need to complete an assessment, develop a care plan, and enroll in the self-direction program. A fiscal intermediary handles payroll.</p>
            </div>
            <div key="Fiscal Intermediaries" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Fiscal Intermediaries</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Fiscal intermediaries are organizations that handle the administrative tasks of self-direction — payroll, taxes, and compliance. They work on behalf of the person with a disability.</p>
            </div>
            <div key="Limitations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Limitations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most states do not allow spouses to be paid caregivers under self-direction. Some states have other restrictions. Contact your state's program for specific rules.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>VA Caregiver Programs</h2>
        <p className="text-gray-600 mb-5">Programs for family members caring for veterans.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="PCAFC Monthly Stipend" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">PCAFC Monthly Stipend</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Program of Comprehensive Assistance for Family Caregivers provides a monthly stipend of approximately $700–$2,400 to eligible caregivers of veterans with serious service-connected disabilities.</p>
            </div>
            <div key="CHAMPVA Health Insurance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">CHAMPVA Health Insurance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">PCAFC caregivers who are not otherwise covered by health insurance are eligible for CHAMPVA, the VA's health insurance program for family members.</p>
            </div>
            <div key="Respite Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Respite Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">PCAFC provides up to 30 days of respite care per year for eligible caregivers.</p>
            </div>
            <div key="How to Apply for PCAFC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How to Apply for PCAFC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contact your local VA Caregiver Support Coordinator or call 1-855-260-3274. Apply online at va.gov/family-member-benefits/comprehensive-assistance-for-family-caregivers/</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>State-Specific Programs</h2>
        <p className="text-gray-600 mb-5">Many states have additional paid caregiver programs.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="In-Home Supportive Services (IHSS) — California" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">In-Home Supportive Services (IHSS) — California</h4>
              <p className="text-xs text-gray-500 leading-relaxed">California's IHSS program allows family members to be paid for providing personal care services. One of the most generous programs in the country.</p>
            </div>
            <div key="Personal Care Attendant (PCA) Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Personal Care Attendant (PCA) Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have PCA programs that allow family members to be paid caregivers. Requirements and payment rates vary significantly by state.</p>
            </div>
            <div key="Traumatic Brain Injury (TBI) Waiver Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Traumatic Brain Injury (TBI) Waiver Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Several states have specific waiver programs for people with TBI that include family caregiver payment options.</p>
            </div>
            <div key="How to Find Your State's Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How to Find Your State's Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contact your state's Medicaid office, DD agency, or Area Agency on Aging. Ask specifically about 'self-directed services,' 'consumer-directed care,' or 'family caregiver payment programs.'</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
