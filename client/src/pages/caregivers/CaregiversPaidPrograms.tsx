// Caregivers: Paid Caregiver Programs Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Brain, Leaf, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregivers", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Users },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Leaf },
  { label: "Respite Care", href: "/caregivers/respite", icon: Brain },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function CaregiversPaidPrograms() {
  return (
    <HubLayout hubTitle="Getting Paid to Be a Caregiver" hubTagline="Medicaid waivers, CDPAP, paid family caregiver programs, and state-specific options" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={DollarSign} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Many family caregivers don't know that they can be paid for the care they provide. Multiple programs allow family members — including spouses, adult children, and other relatives — to be compensated for caregiving. This guide covers every major program and how to access it.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Medicaid Self-Directed Programs</h2>
        <p className="text-gray-700 mb-4">Most states have Medicaid programs that allow people with disabilities to direct their own care — including hiring family members as paid caregivers. These programs go by different names in different states.</p>
        <div className="space-y-3 mb-4">
          {[
            { name: "Consumer Directed Personal Assistance Program (CDPAP) — New York", desc: "One of the most generous programs in the country. Allows Medicaid recipients to hire, train, and supervise their own personal assistants — including family members (except spouses). Pays $20-25/hour in most areas." },
            { name: "IHSS (In-Home Supportive Services) — California", desc: "Allows family members to be paid to provide personal care, domestic services, and paramedical services to eligible Medicaid recipients. Pay rates vary by county." },
            { name: "Community First Choice (CFC)", desc: "Federal Medicaid option that allows states to pay family caregivers. Available in multiple states. Check your state's Medicaid agency." },
            { name: "Home and Community-Based Services (HCBS) Waivers", desc: "Most states have HCBS waivers that include a self-direction option allowing family members to be paid. The specific rules vary by state and waiver." },
          ].map(p => (
            <div key={p.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{p.name}</h4>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>VA Programs for Veteran Caregivers</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Program of Comprehensive Assistance for Family Caregivers (PCAFC)</h4>
            <p className="text-sm text-gray-600 mb-2">Monthly stipend of up to $2,700+ for caregivers of eligible post-9/11 veterans (expanded to pre-9/11 in 2022). Also provides CHAMPVA health coverage, mental health services, and respite care.</p>
            <p className="text-xs text-gray-500">Apply: VA Form 10-10CG | VA Caregiver Support Line: 1-855-260-3274</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Aid & Attendance Benefit</h4>
            <p className="text-sm text-gray-600 mb-2">Additional pension benefit for veterans who need help with daily activities. Can be used to pay for in-home care, including family caregivers in some cases.</p>
            <p className="text-xs text-gray-500">Apply through VA or a VSO</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>State-Specific Paid Caregiver Programs</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">State</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Program</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Notes</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["New York", "CDPAP", "Most generous — family members except spouses can be paid"],
                ["California", "IHSS", "County-administered, pay varies by county"],
                ["Texas", "STAR+PLUS HCBS", "Self-direction option available"],
                ["Florida", "Medicaid Waiver Self-Direction", "Multiple waivers with self-direction options"],
                ["Pennsylvania", "Participant-Directed Services", "Available through multiple Medicaid waivers"],
                ["Ohio", "Individual Options Waiver", "Self-direction available for eligible individuals"],
                ["Illinois", "Home Services Program", "Allows family members to be paid caregivers"],
                ["Michigan", "MI Choice Waiver", "Self-direction option available"],
                ["Massachusetts", "PCA Program", "Personal Care Attendant program with self-direction"],
                ["Washington", "COPES Waiver", "Consumer-directed option available"],
              ].map(([state, program, notes]) => (
                <tr key={state} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{state}</td><td className="px-4 py-2 text-gray-600">{program}</td><td className="px-4 py-2 text-gray-500 text-xs">{notes}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500 mt-3">Contact your state's Medicaid agency or developmental disabilities agency to learn about programs in your state. Rules and eligibility vary significantly.</p>
      </section>
          <GuideActions
        guideId="caregivers-paid-programs"
        guideTitle="Getting Paid to Be a Caregiver"
        guideHref="/caregivers/paid-programs"
        hubName="Caregivers Hub"
        accentColor="oklch(0.55 0.15 200)"
    relatedProfessionals={[
      { label: "Medicaid Waiver Specialist", searchQuery: "Medicaid waiver self-direction", description: "Specialists who help families access self-directed Medicaid programs" },
      { label: "VA Caregiver Support Coordinator", searchQuery: "VA caregiver support coordinator", description: "VA staff who help caregivers of veterans access stipends" },
      { label: "Benefits Counselor", searchQuery: "benefits counselor Medicaid", description: "Counselors who help caregivers navigate paid caregiver programs" },
    ]}
      />
    </HubLayout>
  );
}
