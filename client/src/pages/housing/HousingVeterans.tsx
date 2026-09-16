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

export default function HousingVeterans() {
  return (
    <>
    <SEO title="Veterans Housing — Housing Resource Hub" description="Housing resources for veterans with disabilities — HUD-VASH, VA adapted housing grants, and transitional housing." url="/housing/veterans" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Veterans Housing", url: "https://abilityvillage.com/housing/veterans" },
        ]}
      />
<HubLayout hubTitle="Veterans Housing Programs" hubTagline="VA housing benefits, HUD-VASH, adapted housing grants, and resources for homeless veterans" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Medal} navItems={HOUSING_NAV} rootLabel="Housing Resource Hub" rootHref="/housing">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>VA Home Loan Benefit</h2>
        <p className="text-gray-600 mb-5">One of the most valuable VA benefits for veteran homeowners.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="VA Home Loan Guarantee" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VA Home Loan Guarantee</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The VA guarantees a portion of home loans for eligible veterans, allowing them to purchase homes with no down payment, no private mortgage insurance (PMI), and competitive interest rates.</p>
            </div>
            <div key="Eligibility" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Eligibility</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Veterans with honorable discharge who meet service requirements. Surviving spouses of veterans who died in service or from service-connected disability may also be eligible.</p>
            </div>
            <div key="Specially Adapted Housing (SAH) Grant" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Specially Adapted Housing (SAH) Grant</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Up to $109,986 (2024) for veterans with certain service-connected disabilities to build or modify a home for independent living. Disabilities include loss of limbs, blindness, and severe burns.</p>
            </div>
            <div key="Special Home Adaptation (SHA) Grant" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Home Adaptation (SHA) Grant</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Up to $22,036 (2024) for veterans with less severe service-connected disabilities. For modifications to an existing home.</p>
            </div>
            <div key="Temporary Residence Adaptation (TRA) Grant" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Temporary Residence Adaptation (TRA) Grant</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Up to $40,983 (2024) for veterans temporarily living in a family member's home. For temporary modifications.</p>
            </div>
            <div key="Home Improvement and Structural Alterations (HISA) Grant" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Home Improvement and Structural Alterations (HISA) Grant</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Up to $6,800 for service-connected disabilities, $2,000 for non-service-connected. For home modifications needed for medical treatment.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>HUD-VASH and Homeless Veterans Programs</h2>
        <p className="text-gray-600 mb-5">Housing programs for homeless veterans.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="HUD-VASH (Veterans Affairs Supportive Housing)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HUD-VASH (Veterans Affairs Supportive Housing)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Combines HUD Section 8 vouchers with VA case management and supportive services for homeless veterans with disabilities. Apply through your local VA medical center.</p>
            </div>
            <div key="Grant and Per Diem (GPD) Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Grant and Per Diem (GPD) Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VA funds community agencies to provide transitional housing and supportive services for homeless veterans. Find programs at va.gov/homeless/gpd.html.</p>
            </div>
            <div key="Supportive Services for Veteran Families (SSVF)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supportive Services for Veteran Families (SSVF)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Rapid rehousing and homelessness prevention for very low-income veteran families. Provides rental assistance, security deposits, and case management.</p>
            </div>
            <div key="National Call Center for Homeless Veterans" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Call Center for Homeless Veterans</h4>
              <p className="text-xs text-gray-500 leading-relaxed">1-877-4AID-VET (1-877-424-3838) — 24/7 hotline connecting homeless veterans with VA services.</p>
            </div>
            <div key="Veterans Crisis Line" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Veterans Crisis Line</h4>
              <p className="text-xs text-gray-500 leading-relaxed">1-800-273-8255 (Press 1) — 24/7 crisis line for veterans in mental health crisis, including housing crises.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>VA Healthcare and Housing</h2>
        <p className="text-gray-600 mb-5">How VA healthcare connects to housing stability.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="VA Medical Foster Home Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VA Medical Foster Home Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Alternative to nursing home care for veterans who need assistance with daily activities. Veterans live in a private home with a trained caregiver. VA provides oversight and healthcare.</p>
            </div>
            <div key="VA Community Living Centers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VA Community Living Centers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VA-operated nursing homes for veterans who need skilled nursing care. Available to veterans with service-connected disabilities and low-income veterans.</p>
            </div>
            <div key="VA Home-Based Primary Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VA Home-Based Primary Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VA healthcare team comes to the veteran's home. For veterans with complex medical needs who have difficulty traveling to VA facilities.</p>
            </div>
            <div key="VA Caregiver Support Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VA Caregiver Support Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Support for caregivers of veterans including the Program of Comprehensive Assistance for Family Caregivers (PCAFC) with stipends up to $2,400/month.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
