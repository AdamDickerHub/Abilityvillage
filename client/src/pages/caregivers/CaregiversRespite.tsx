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

export default function CaregiversRespite() {
  return (
    <>
    <SEO title="Respite Care — Caregivers Resource Hub" description="Find respite care for caregivers — short-term relief, emergency respite, and funded respite programs." url="/caregivers/respite" 
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Respite Care", url: "https://abilityvillage.com/caregivers/respite" },
        ]}
      />
<HubLayout hubTitle="Respite Care Guide" hubTagline="Finding, funding, and using respite care — temporary relief for caregivers" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Coffee} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Resource Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>What is Respite Care?</h2>
        <p className="text-gray-600 mb-5">Respite care provides temporary relief for primary caregivers.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="In-Home Respite" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">In-Home Respite</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A trained caregiver comes to your home and provides care while you take a break. Can be a few hours per week or longer. Funded through Medicaid waivers, state programs, and nonprofit organizations.</p>
            </div>
            <div key="Out-of-Home Respite" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Out-of-Home Respite</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The person with a disability goes to a respite care facility, day program, or another caregiver's home. Provides a change of environment for both the caregiver and the person with a disability.</p>
            </div>
            <div key="Emergency Respite" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Emergency Respite</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Short-notice respite care for caregivers in crisis — illness, family emergency, or mental health crisis. Contact your state's crisis respite program or call 211.</p>
            </div>
            <div key="Planned Respite" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Planned Respite</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Scheduled, regular respite care that is built into the care plan. Research shows that regular, planned respite is more effective than crisis respite at preventing burnout.</p>
            </div>
            <div key="Camp Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Camp Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many disability-specific organizations offer summer camps and respite programs for children and adults with disabilities, providing extended respite for caregivers.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding and Funding Respite Care</h2>
        <p className="text-gray-600 mb-5">How to access and pay for respite care.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Medicaid HCBS Waivers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid HCBS Waivers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most states' Medicaid Home and Community-Based Services waivers include respite care as a covered service. Contact your state's Medicaid office or DD agency.</p>
            </div>
            <div key="ARCH National Respite Network" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ARCH National Respite Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">archrrespite.org — The most comprehensive directory of respite care programs in the US. Search by state and disability type.</p>
            </div>
            <div key="LIFESPAN Respite Care Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">LIFESPAN Respite Care Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have LIFESPAN Respite programs that provide vouchers or funding for respite care. Contact your state's aging and disability resource center.</p>
            </div>
            <div key="Nonprofit Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Nonprofit Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many disability-specific organizations (Easter Seals, The Arc, United Cerebral Palsy) provide or fund respite care. Contact your local chapter.</p>
            </div>
            <div key="VA Caregiver Support Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VA Caregiver Support Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provides up to 30 days of respite care per year for caregivers of eligible veterans. Contact your VA Caregiver Support Coordinator.</p>
            </div>
            <div key="State Caregiver Support Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Caregiver Support Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have caregiver support programs that include respite care funding. Contact your state's Area Agency on Aging or department of social services.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Making the Most of Respite</h2>
        <p className="text-gray-600 mb-5">How to use respite care effectively.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Use It Regularly" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Use It Regularly</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Don't wait until you're in crisis. Regular, planned respite is more effective than emergency respite at preventing burnout.</p>
            </div>
            <div key="Prepare the Respite Provider" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Prepare the Respite Provider</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Create a care guide with the person's routine, preferences, communication style, medications, and emergency contacts. This helps the respite provider provide quality care and gives you peace of mind.</p>
            </div>
            <div key="Actually Rest" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Actually Rest</h4>
              <p className="text-xs text-gray-500 leading-relaxed">During respite, do something restorative for yourself — sleep, exercise, socialize, pursue a hobby. Don't use the time to catch up on caregiving tasks.</p>
            </div>
            <div key="Start Small" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Start Small</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you or the person you care for is anxious about respite care, start with short periods and gradually increase. Build trust with the respite provider over time.</p>
            </div>
            <div key="Involve the Person You Care For" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Involve the Person You Care For</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Whenever possible, involve the person with a disability in choosing their respite care. Their comfort and preferences matter.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
