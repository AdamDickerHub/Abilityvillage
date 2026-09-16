import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Building2, Users, Heart, Medal, Wrench, Globe, CheckCircle, ExternalLink, DollarSign, Phone } from "lucide-react";
import SEO from "@/components/SEO";

const HOUSING_NAV: HubNavItem[] = [
  { label: "Housing Resource Hub", href: "/housing", icon: Home },
  { label: "Section 8 & HUD", href: "/housing/section-8", icon: Building2 },
  { label: "Supported Living", href: "/housing/supported-living", icon: Home },
  { label: "Group Homes", href: "/housing/group-homes", icon: Users },
  { label: "Aging Out of Foster Care", href: "/housing/aging-out", icon: Heart },
  { label: "Veterans Housing", href: "/housing/veterans", icon: Medal },
  { label: "Senior Housing", href: "/housing/senior", icon: Heart },
  { label: "Home Modifications", href: "/housing/modifications", icon: Wrench },
  { label: "International Housing", href: "/housing/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.15 145)";
const HUB_BG = "oklch(0.97 0.02 145)";

export default function HousingGroupHomes() {
  return (
    <>
    <SEO title="Group Homes & Residential Programs" description="Guide to group homes and residential programs for people with disabilities — types, funding, and how to find them." url="/housing/group-homes" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Group Homes & Residential Programs", url: "https://abilityvillage.com/housing/group-homes" },
        ]}
      />
<HubLayout hubTitle="Group Homes & Residential Facilities" hubTagline="Understanding group homes, ICFs, and residential facilities — rights, quality indicators, and alternatives" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={HOUSING_NAV} rootLabel="Housing Resource Hub" rootHref="/housing">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Residential Settings</h2>
        <p className="text-gray-600 mb-5">Understanding the different types of group living arrangements.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Group Homes (CRFs)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Group Homes (CRFs)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Community Residential Facilities typically house 3–8 people with disabilities. Staff provide 24-hour support. Owned and operated by a provider agency. Funded through Medicaid HCBS waivers.</p>
            </div>
            <div key="Intermediate Care Facilities (ICF/IID)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Intermediate Care Facilities (ICF/IID)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Larger institutional settings (typically 4+ people) providing 24-hour nursing and support services. Funded through Medicaid ICF/IID benefit. More restrictive than HCBS settings.</p>
            </div>
            <div key="Assisted Living Facilities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Assisted Living Facilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Residential settings providing personal care and some health services. Not specifically designed for people with intellectual/developmental disabilities. Funded through private pay, Medicaid waivers, or long-term care insurance.</p>
            </div>
            <div key="Nursing Facilities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Nursing Facilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provide skilled nursing care. Appropriate for people with significant medical needs. Medicaid-funded. The Olmstead decision requires states to offer community alternatives.</p>
            </div>
            <div key="Host Home / Shared Living" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Host Home / Shared Living</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A person with a disability lives with a family or individual in their home. The host family receives compensation. More homelike than group homes.</p>
            </div>
            <div key="Intentional Communities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Intentional Communities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Planned communities where people with and without disabilities live together. Examples: L'Arche communities, Camphill communities.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Rights in Residential Settings</h2>
        <p className="text-gray-600 mb-5">Your rights as a resident of a group home or residential facility.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Right to Privacy" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Privacy</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to privacy in your room, in communications, and in personal matters. Staff must knock before entering your room.</p>
            </div>
            <div key="Right to Make Decisions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Make Decisions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to make decisions about your daily life including what you eat, when you sleep, and how you spend your time, within the limits of your support plan.</p>
            </div>
            <div key="Right to Relationships" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Relationships</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to have visitors, make phone calls, and maintain relationships with family and friends.</p>
            </div>
            <div key="Right to Complain" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Complain</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to complain about your care without fear of retaliation. Every facility must have a grievance process.</p>
            </div>
            <div key="Right to Leave" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Leave</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to leave a residential facility if you choose. Involuntary confinement requires legal authorization.</p>
            </div>
            <div key="Protection from Abuse and Neglect" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Protection from Abuse and Neglect</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to be free from abuse, neglect, and exploitation. Report concerns to your state's Protection & Advocacy organization or Adult Protective Services.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Quality Indicators and Alternatives</h2>
        <p className="text-gray-600 mb-5">How to evaluate residential settings and explore alternatives.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Signs of a Quality Group Home" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Signs of a Quality Group Home</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Person-centered care, individualized schedules, community integration, staff stability, responsive management, clean and homelike environment, residents who appear happy and engaged.</p>
            </div>
            <div key="Red Flags" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Red Flags</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Institutional routines, staff who speak about residents disrespectfully, residents who appear fearful or withdrawn, poor physical conditions, high staff turnover, limited community access.</p>
            </div>
            <div key="Olmstead and Your Right to Community Living" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Olmstead and Your Right to Community Living</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you are in a group home or institution and want to live in the community, the Olmstead decision may require your state to provide community-based alternatives. Contact your state's P&A organization.</p>
            </div>
            <div key="Transition to Community Living" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Transition to Community Living</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Moving from a group home to supported living is possible with planning. Contact your state's DD agency and an independent living center for help with transition planning.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
