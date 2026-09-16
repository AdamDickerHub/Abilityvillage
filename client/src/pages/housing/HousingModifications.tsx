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

export default function HousingModifications() {
  return (
    <>
    <SEO title="Home Modifications — Housing Resource Hub" description="Guide to home modifications for people with disabilities — ramps, grab bars, widened doorways, and funding sources." url="/housing/modifications" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Home Modifications", url: "https://abilityvillage.com/housing/modifications" },
        ]}
      />
<HubLayout hubTitle="Home Modifications for Accessibility" hubTagline="Making your home accessible — types of modifications, funding sources, and contractors who specialize in accessibility" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Wrench} navItems={HOUSING_NAV} rootLabel="Housing Resource Hub" rootHref="/housing">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Home Modifications</h2>
        <p className="text-gray-600 mb-5">Common accessibility modifications for people with disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Entrance Accessibility" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Entrance Accessibility</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Ramps, zero-step entries, widened doorways (minimum 32 inches clear), lever door handles, accessible doorbells and intercoms.</p>
            </div>
            <div key="Bathroom Modifications" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Bathroom Modifications</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Roll-in showers, grab bars (toilet, shower, tub), raised toilet seats, comfort height toilets, handheld showerheads, fold-down shower seats, non-slip flooring.</p>
            </div>
            <div key="Kitchen Modifications" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Kitchen Modifications</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Lowered countertops, pull-out shelves, lever faucets, side-opening ovens, accessible storage, roll-under workspace.</p>
            </div>
            <div key="Stair Solutions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Stair Solutions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Stair lifts, vertical platform lifts, residential elevators. For multi-story homes when a single-story option is not available.</p>
            </div>
            <div key="Flooring" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Flooring</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Remove thick carpets, add non-slip surfaces, create smooth transitions between flooring types.</p>
            </div>
            <div key="Smart Home Technology" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Smart Home Technology</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Voice-controlled lights, thermostats, door locks, and appliances. Automated window shades. Video doorbells. Smart home technology can significantly increase independence.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Funding Home Modifications</h2>
        <p className="text-gray-600 mb-5">How to pay for accessibility modifications.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Medicaid HCBS Waivers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid HCBS Waivers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states' Medicaid waivers cover home modifications. Contact your state's Medicaid office or DD agency. Requires documentation of medical necessity.</p>
            </div>
            <div key="VA Home Modification Grants" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VA Home Modification Grants</h4>
              <p className="text-xs text-gray-500 leading-relaxed">SAH grant (up to $109,986), SHA grant (up to $22,036), TRA grant, and HISA grant for eligible veterans. Apply through your VA regional office.</p>
            </div>
            <div key="USDA Section 504 Home Repair Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">USDA Section 504 Home Repair Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Loans and grants for low-income rural homeowners to repair, improve, or modernize their homes. Grants up to $10,000 for elderly homeowners. usda.gov</p>
            </div>
            <div key="Community Development Block Grants (CDBG)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Community Development Block Grants (CDBG)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal grants to local governments for housing rehabilitation including accessibility modifications. Contact your local government.</p>
            </div>
            <div key="State and Local Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State and Local Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states and localities have home modification programs. Contact your state's housing agency, Area Agency on Aging, or Center for Independent Living.</p>
            </div>
            <div key="Nonprofit Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Nonprofit Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Rebuilding Together, Habitat for Humanity, and many local nonprofits provide free home modifications for low-income homeowners with disabilities.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Contractors</h2>
        <p className="text-gray-600 mb-5">How to find qualified contractors for accessibility modifications.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Certified Aging-in-Place Specialists (CAPS)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Certified Aging-in-Place Specialists (CAPS)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">NAHB-certified contractors with training in aging-in-place and accessibility modifications. Find one at nahb.org/caps.</p>
            </div>
            <div key="National Aging in Place Council" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Aging in Place Council</h4>
              <p className="text-xs text-gray-500 leading-relaxed">naipc.org — Directory of professionals specializing in aging-in-place services including contractors, occupational therapists, and designers.</p>
            </div>
            <div key="Occupational Therapist (OT) Assessment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Occupational Therapist (OT) Assessment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">An OT can assess your home and recommend specific modifications. Many home health agencies and hospitals have OTs who specialize in home assessments.</p>
            </div>
            <div key="Get Multiple Bids" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Get Multiple Bids</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Always get at least 3 bids for major modifications. Check references, verify licenses and insurance, and get everything in writing.</p>
            </div>
            <div key="Universal Design Principles" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Universal Design Principles</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Universal design creates spaces that are accessible to everyone. Look for contractors familiar with universal design principles.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
