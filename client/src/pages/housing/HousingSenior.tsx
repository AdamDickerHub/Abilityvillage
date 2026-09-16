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

export default function HousingSenior() {
  return (
    <>
    <SEO title="Senior Housing — Housing Resource Hub" description="Housing options for seniors with disabilities — assisted living, memory care, and aging in place." url="/housing/senior" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Senior Housing", url: "https://abilityvillage.com/housing/senior" },
        ]}
      />
<HubLayout hubTitle="Senior Housing & Disability" hubTagline="Housing options for older adults with disabilities — aging in place, assisted living, memory care, and nursing homes" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={HOUSING_NAV} rootLabel="Housing Resource Hub" rootHref="/housing">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Aging in Place</h2>
        <p className="text-gray-600 mb-5">Most older adults want to remain in their own homes as long as possible.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Home Modifications" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Home Modifications</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Grab bars, ramps, wider doorways, roll-in showers, stair lifts, and other modifications can make a home safer and more accessible. Funded through Medicaid waivers, CDBG grants, and nonprofit programs.</p>
            </div>
            <div key="Home Health Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Home Health Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">In-home nursing, therapy, and personal care services covered by Medicare (for homebound patients) and Medicaid. Allows people to receive medical care at home.</p>
            </div>
            <div key="Personal Care / Home Health Aides" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Personal Care / Home Health Aides</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Assistance with bathing, dressing, meals, and other daily activities. Funded through Medicaid, Medicaid waivers, and private pay.</p>
            </div>
            <div key="PACE — Program of All-Inclusive Care for the Elderly" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">PACE — Program of All-Inclusive Care for the Elderly</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Comprehensive medical and social services for people 55+ who need nursing home level of care but want to remain in the community. Funded by Medicare and Medicaid.</p>
            </div>
            <div key="Area Agencies on Aging (AAA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Area Agencies on Aging (AAA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Local agencies providing services to older adults including home-delivered meals, transportation, caregiver support, and housing assistance. Find yours at eldercare.acl.gov.</p>
            </div>
            <div key="AARP HomeFit Guide" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AARP HomeFit Guide</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free guide for making your home more accessible as you age. aarp.org/homefit</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Senior Housing Options</h2>
        <p className="text-gray-600 mb-5">When aging in place is no longer possible.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Independent Living Communities (55+)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Independent Living Communities (55+)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Age-restricted communities for active older adults. Typically no personal care services. May have amenities like dining, fitness, and activities.</p>
            </div>
            <div key="Assisted Living Facilities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Assisted Living Facilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Residential settings providing personal care, meals, and some health services. Appropriate for people who need help with daily activities but not skilled nursing care. Medicaid waiver funding available in some states.</p>
            </div>
            <div key="Memory Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Memory Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Specialized assisted living for people with dementia. Secure environment, specialized programming, and staff trained in dementia care.</p>
            </div>
            <div key="Continuing Care Retirement Communities (CCRCs)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Continuing Care Retirement Communities (CCRCs)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Offer a continuum of care from independent living to skilled nursing on one campus. Typically require a large entrance fee.</p>
            </div>
            <div key="Skilled Nursing Facilities (Nursing Homes)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Skilled Nursing Facilities (Nursing Homes)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provide 24-hour skilled nursing care. Covered by Medicare (short-term) and Medicaid (long-term). The last resort — explore all community alternatives first.</p>
            </div>
            <div key="Small Group Homes for Seniors" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Small Group Homes for Seniors</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Small residential settings (typically 6 or fewer residents) providing personalized care. Often called adult family homes or residential care homes.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Assistance for Senior Housing</h2>
        <p className="text-gray-600 mb-5">How to pay for senior housing and care.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Medicare" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicare</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Covers short-term skilled nursing facility care (up to 100 days) after a qualifying hospital stay. Does not cover long-term nursing home care.</p>
            </div>
            <div key="Medicaid Long-Term Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid Long-Term Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Covers long-term nursing home care and HCBS waiver services for people who meet income and asset limits. Medicaid planning with an elder law attorney can help protect assets.</p>
            </div>
            <div key="Long-Term Care Insurance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Long-Term Care Insurance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Private insurance that covers nursing home care, assisted living, and home care. Best purchased before age 65. Benefits vary widely.</p>
            </div>
            <div key="Veterans Benefits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Veterans Benefits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Veterans may be eligible for VA nursing home care, Aid and Attendance pension benefit (up to $2,727/month for a veteran and spouse in 2024), and other housing benefits.</p>
            </div>
            <div key="Reverse Mortgage" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reverse Mortgage</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Allows homeowners 62+ to convert home equity to cash. Can fund home modifications or in-home care. Complex — consult a HUD-approved housing counselor.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
