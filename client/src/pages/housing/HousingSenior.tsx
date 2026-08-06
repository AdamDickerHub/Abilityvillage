import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { Home, Building2, Users, Heart, Globe, Medal, Wrench, CheckCircle, ChevronRight } from "lucide-react";

const HOUSING_NAV: HubNavItem[] = [
  { label: "Housing Hub", href: "/housing", icon: Home },
  { label: "Section 8 & HUD", href: "/housing/section-8", icon: Building2 },
  { label: "Supported Living", href: "/housing/supported-living", icon: Home },
  { label: "Group Homes", href: "/housing/group-homes", icon: Users },
  { label: "Aging Out of Foster Care", href: "/housing/aging-out", icon: Heart },
  { label: "Veterans Housing", href: "/housing/veterans", icon: Medal },
  { label: "Senior Housing", href: "/housing/senior", icon: Heart },
  { label: "Home Modifications", href: "/housing/modifications", icon: Wrench },
  { label: "International Housing", href: "/housing/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 10)";
const HUB_BG = "oklch(0.98 0.02 10)";

export default function HousingSenior() {
  return (
    <HubLayout hubTitle="Senior Housing & Aging with a Disability" hubTagline="Assisted living, memory care, PACE, aging in place, and housing options for seniors with disabilities" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={HOUSING_NAV} rootLabel="Housing Hub" rootHref="/housing">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">As people with disabilities age, their housing needs change. Seniors with disabilities face the intersection of aging and disability — navigating Medicare, Medicaid, long-term care, and housing options that can support increasing needs while preserving independence and dignity. This guide covers every housing option for seniors with disabilities.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Options for Seniors with Disabilities</h2>
        <div className="space-y-3">
          {[
            { name: "Aging in Place (Home with Support)", desc: "Remaining in one's own home with support services — home health aides, personal care attendants, meal delivery, transportation, and home modifications. Most preferred option for most seniors.", funding: "Medicare, Medicaid, HCBS waiver, private pay" },
            { name: "Independent Living Communities (55+)", desc: "Age-restricted communities for active seniors who don't need personal care. Offer amenities, social activities, and maintenance-free living. Not licensed care facilities.", funding: "Private pay, some Section 8 units" },
            { name: "Assisted Living Facilities (ALF)", desc: "Residential facilities providing personal care, meals, activities, and 24-hour supervision. For seniors who need help with daily activities but not skilled nursing care.", funding: "Private pay, Medicaid waiver in some states, long-term care insurance" },
            { name: "Memory Care", desc: "Specialized assisted living for people with Alzheimer's and dementia. Secured units, specialized programming, and staff trained in dementia care.", funding: "Private pay, Medicaid waiver in some states, long-term care insurance" },
            { name: "Skilled Nursing Facility (Nursing Home)", desc: "24/7 skilled nursing care for people with complex medical needs. For short-term rehabilitation or long-term care. Medicaid pays for long-term nursing home care for those who qualify.", funding: "Medicare (short-term), Medicaid (long-term), private pay" },
            { name: "PACE (Program of All-Inclusive Care for the Elderly)", desc: "Comprehensive medical and social services for nursing-home-eligible seniors who want to remain in the community. Covers all Medicare and Medicaid services. Available in most states.", funding: "Medicare and Medicaid — no out-of-pocket costs if eligible" },
            { name: "Continuing Care Retirement Communities (CCRC)", desc: "Offer a continuum of care from independent living to skilled nursing on one campus. Allow seniors to age in place as needs increase. Usually require a large entrance fee.", funding: "Private pay, long-term care insurance" },
          ].map(h => (
            <div key={h.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{h.name}</h4>
                <span className="text-xs px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: `${HUB_COLOR}15`, color: HUB_COLOR }}>Funding: {h.funding}</span>
              </div>
              <p className="text-sm text-gray-600">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Financial Programs for Senior Housing</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Medicaid Long-Term Care", desc: "Medicaid pays for nursing home care and HCBS waiver services for seniors who meet income and asset limits. Medicaid planning with an elder law attorney can help protect assets." },
            { name: "Medicare Home Health", desc: "Medicare covers skilled nursing, physical therapy, occupational therapy, and home health aide services for homebound seniors after a qualifying hospital stay." },
            { name: "PACE Program", desc: "All-inclusive care for nursing-home-eligible seniors who want to stay in the community. Covers all Medicare and Medicaid services with no copays." },
            { name: "Section 202 Supportive Housing for the Elderly", desc: "HUD program providing affordable housing with supportive services for very low-income seniors. Apply through local PHAs." },
          ].map(p => (
            <div key={p.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{p.name}</h4>
              <p className="text-xs text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <GuideActions guideId="housing-senior" guideTitle="Senior Housing Guide" guideHref="/housing/senior" hubName="Housing Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Elder Law Attorney", searchQuery: "elder law attorney Medicaid planning", description: "Attorneys who specialize in elder law and Medicaid planning" }, { label: "Geriatric Care Manager", searchQuery: "geriatric care manager", description: "Care managers who help seniors navigate housing options" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Playbook: Senior (55+)", description: "Comprehensive guide to aging with a disability.", href: "/playbooks/senior" }, { title: "Caregivers: End of Life Care", description: "End of life care planning and resources.", href: "/caregivers/end-of-life" }, { title: "Home Modifications", description: "Grants for accessible home modifications.", href: "/housing/modifications" }, { title: "Funding: Federal Benefits", description: "Medicare, Medicaid, and federal benefits.", href: "/funding/federal" }]} />
    </HubLayout>
  );
}
