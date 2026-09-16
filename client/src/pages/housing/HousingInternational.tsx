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

export default function HousingInternational() {
  return (
    <>
    <SEO title="International Disability Housing" description="Disability housing resources in Canada, UK, Australia, and globally." url="/housing/international" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "International Disability Housing", url: "https://abilityvillage.com/housing/international" },
        ]}
      />
<HubLayout hubTitle="International Disability Housing" hubTagline="Housing rights and programs for people with disabilities in Canada, UK, Australia, and globally" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={HOUSING_NAV} rootLabel="Housing Resource Hub" rootHref="/housing">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada</h2>
        <p className="text-gray-600 mb-5">Housing rights and programs in Canada.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Canada Mortgage and Housing Corporation (CMHC)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Canada Mortgage and Housing Corporation (CMHC)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal agency providing affordable housing programs. CMHC funds social housing, home renovation programs, and housing for people with disabilities. cmhc-schl.gc.ca</p>
            </div>
            <div key="Residential Rehabilitation Assistance Program (RRAP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Residential Rehabilitation Assistance Program (RRAP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">CMHC program providing forgivable loans for home modifications for people with disabilities. Contact your provincial housing agency.</p>
            </div>
            <div key="Provincial Social Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Provincial Social Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each province has social housing programs for low-income people with disabilities. Contact your provincial housing corporation.</p>
            </div>
            <div key="Disability Tax Credit (DTC)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Tax Credit (DTC)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal tax credit for people with disabilities. Can be used to fund home modifications and disability-related expenses.</p>
            </div>
            <div key="RDSP (Registered Disability Savings Plan)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">RDSP (Registered Disability Savings Plan)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Tax-advantaged savings plan for people with disabilities. Can be used for housing and other disability-related expenses.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom</h2>
        <p className="text-gray-600 mb-5">Housing rights and programs in the UK.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Disabled Facilities Grant (DFG)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disabled Facilities Grant (DFG)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Mandatory grant from local councils for home adaptations for people with disabilities. Up to £30,000 in England. Covers ramps, stairlifts, accessible bathrooms, and more.</p>
            </div>
            <div key="Social Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Social Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Council housing and housing association properties for people with low incomes. People with disabilities may receive priority. Contact your local council.</p>
            </div>
            <div key="Housing Benefit" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Housing Benefit</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Financial assistance with rent for low-income people. Being replaced by Universal Credit. gov.uk/housing-benefit</p>
            </div>
            <div key="Care and Repair England" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Care and Repair England</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Network of local agencies providing home adaptations and repairs for older and disabled people. careandrepair-england.org.uk</p>
            </div>
            <div key="Equality Act 2010 — Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Equality Act 2010 — Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Landlords must make reasonable adjustments for disabled tenants and cannot refuse to let a property to someone because of their disability.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia & 🌍 Global</h2>
        <p className="text-gray-600 mb-5">Housing in Australia and global resources.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="NDIS (National Disability Insurance Scheme)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NDIS (National Disability Insurance Scheme)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Funds Specialist Disability Accommodation (SDA) for NDIS participants with extreme functional impairment or very high support needs. ndis.gov.au</p>
            </div>
            <div key="Specialist Disability Accommodation (SDA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Specialist Disability Accommodation (SDA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Purpose-built accessible housing funded by the NDIS. Four design categories: Improved Liveability, Fully Accessible, Robust, and High Physical Support.</p>
            </div>
            <div key="Supported Independent Living (SIL)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supported Independent Living (SIL)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">NDIS-funded support for people with disabilities to live as independently as possible. Can be in their own home or shared accommodation.</p>
            </div>
            <div key="State Social Housing (Australia)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Social Housing (Australia)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each state and territory has social housing for low-income people with disabilities. Contact your state's housing authority.</p>
            </div>
            <div key="UN CRPD Article 19" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">UN CRPD Article 19</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The right to live independently and be included in the community. Requires states to ensure people with disabilities can choose where and with whom they live.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
