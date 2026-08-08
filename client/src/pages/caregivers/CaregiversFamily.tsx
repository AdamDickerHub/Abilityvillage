import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, Briefcase, Brain, Scale, DollarSign, BookOpen, Globe, Coffee, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone, Users } from "lucide-react";
import SEO from "@/components/SEO";

const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Hub", href: "/caregivers", icon: Home },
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

export default function CaregiversFamily() {
  return (
    <>
    <SEO title="Family Caregiver Guide — Caregivers Hub" description="Complete guide for family caregivers of people with disabilities — getting started, legal rights, and financial support." url="/caregivers/family" 
        breadcrumbs={[
          { name: "Caregivers Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Family Caregiver Guide", url: "https://abilityvillage.com/caregivers/family" },
        ]}
      />
<HubLayout hubTitle="Family Caregiver Guide" hubTagline="Everything you need to know as a family member caring for someone with a disability" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding Your Role</h2>
        <p className="text-gray-600 mb-5">Family caregivers provide an estimated $470 billion in unpaid care annually in the US alone.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Who is a Family Caregiver?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Who is a Family Caregiver?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A family caregiver is anyone who provides unpaid care to a family member or friend with a disability, chronic illness, or age-related condition. You may be a parent, spouse, adult child, sibling, or friend.</p>
            </div>
            <div key="What Family Caregivers Do" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What Family Caregivers Do</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Family caregivers provide personal care (bathing, dressing, feeding), medical care (medications, wound care, medical equipment), emotional support, transportation, advocacy, household management, and financial management.</p>
            </div>
            <div key="The Physical and Emotional Toll" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The Physical and Emotional Toll</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Caregiving is one of the most demanding roles a person can take on. Without adequate support, caregivers are at high risk for burnout, depression, anxiety, and physical health problems.</p>
            </div>
            <div key="You Are Not Alone" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">You Are Not Alone</h4>
              <p className="text-xs text-gray-500 leading-relaxed">More than 53 million Americans provide unpaid care to an adult or child with a disability. There is a large community of caregivers who understand your experience.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Getting Started — Practical Steps</h2>
        <p className="text-gray-600 mb-5">When you first take on a caregiving role, these steps will help you get organized.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Assess the Person's Needs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Assess the Person's Needs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Create a comprehensive picture of the person's needs: medical conditions, medications, daily care needs, behavioral support needs, communication needs, and safety concerns.</p>
            </div>
            <div key="Build a Care Team" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Build a Care Team</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Identify all the professionals involved in the person's care: doctors, therapists, case managers, and other providers. Get their contact information and understand each person's role.</p>
            </div>
            <div key="Organize Medical Information" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Organize Medical Information</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Create a medical binder or digital folder with: diagnosis history, medication list, insurance information, advance directives, emergency contacts, and care instructions.</p>
            </div>
            <div key="Apply for Benefits and Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Apply for Benefits and Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Apply for all relevant benefits: Medicaid, SSI, Medicaid waiver programs, state disability services, and caregiver-specific programs. Waitlists can be years long — apply now.</p>
            </div>
            <div key="Set Up Legal Documents" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Set Up Legal Documents</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Ensure appropriate legal documents are in place: power of attorney, healthcare proxy, guardianship (if needed), and advance directives.</p>
            </div>
            <div key="Connect with a Case Manager" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Connect with a Case Manager</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A case manager or social worker can help you navigate the service system, apply for benefits, and coordinate care. Ask your doctor, hospital, or state DD agency for a referral.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <p className="text-gray-600 mb-5">Essential resources for family caregivers.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="ARCH National Respite Network" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ARCH National Respite Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">archrrespite.org — Find respite care programs in your area.</p>
            </div>
            <div key="Caregiver Action Network" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Caregiver Action Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">caregiveraction.org — National organization supporting family caregivers.</p>
            </div>
            <div key="Family Caregiver Alliance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Family Caregiver Alliance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">caregiver.org — Comprehensive resources, fact sheets, and support for family caregivers.</p>
            </div>
            <div key="AARP Caregiving Resource Center" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AARP Caregiving Resource Center</h4>
              <p className="text-xs text-gray-500 leading-relaxed">aarp.org/caregiving — Tools, guides, and community for caregivers.</p>
            </div>
            <div key="211" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">211</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Call 211 or visit 211.org to find local caregiver support services.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
