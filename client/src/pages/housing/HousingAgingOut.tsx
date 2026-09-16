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

export default function HousingAgingOut() {
  return (
    <>
    <SEO title="Aging Out of Foster Care Housing" description="Housing resources for youth aging out of foster care — transitional housing, rapid rehousing, and independent living." url="/housing/aging-out" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Aging Out of Foster Care Housing", url: "https://abilityvillage.com/housing/aging-out" },
        ]}
      />
<HubLayout hubTitle="Housing for Youth Aging Out of Foster Care" hubTagline="Housing options, financial assistance, and support for young people with disabilities transitioning out of foster care" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={HOUSING_NAV} rootLabel="Housing Resource Hub" rootHref="/housing">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>The Housing Crisis for Youth Aging Out</h2>
        <p className="text-gray-600 mb-5">Young people leaving foster care face a severe housing crisis.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="The Scale of the Problem" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The Scale of the Problem</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each year, approximately 20,000 young people age out of foster care in the US. Within 2–3 years, 36% experience homelessness. Youth with disabilities face even greater challenges.</p>
            </div>
            <div key="Why Youth with Disabilities Are at Higher Risk" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Why Youth with Disabilities Are at Higher Risk</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Youth with disabilities may have fewer independent living skills, more complex support needs, and may lose disability services when they age out of foster care.</p>
            </div>
            <div key="Extended Foster Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Extended Foster Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Fostering Connections Act allows states to extend foster care to age 21. Youth with disabilities may be eligible for extended care. Contact your state's child welfare agency.</p>
            </div>
            <div key="Transition Planning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Transition Planning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">IDEA requires transition planning starting at age 16 for youth with disabilities in foster care. This should include housing planning.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Options for Youth Aging Out</h2>
        <p className="text-gray-600 mb-5">Programs and resources for housing.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Transitional Housing Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Transitional Housing Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Short-term housing with support services for youth aging out of foster care. Many programs specifically serve youth with disabilities. Contact your local child welfare agency or homeless youth services.</p>
            </div>
            <div key="Rapid Rehousing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Rapid Rehousing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Short-term rental assistance and support services to help homeless youth quickly obtain housing. Available through HUD-funded programs.</p>
            </div>
            <div key="Section 8 / Housing Choice Vouchers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 8 / Housing Choice Vouchers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have set-aside Section 8 vouchers for youth aging out of foster care. Contact your state's housing agency and PHA.</p>
            </div>
            <div key="Chafee Foster Care Independence Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Chafee Foster Care Independence Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal program providing funds to states for independent living services and housing assistance for youth aging out of foster care. Ask your caseworker about Chafee-funded programs in your state.</p>
            </div>
            <div key="Supported Living (for youth with disabilities)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supported Living (for youth with disabilities)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Youth with intellectual/developmental disabilities may be eligible for Medicaid-funded supported living. Apply for the HCBS waiver as early as possible.</p>
            </div>
            <div key="College Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">College Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many colleges have housing programs for students who were in foster care. Ask your college's financial aid office about foster care housing programs.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Assistance and Support</h2>
        <p className="text-gray-600 mb-5">Money and support to help you establish housing.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Education and Training Vouchers (ETV)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Education and Training Vouchers (ETV)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Up to $5,000/year for education and training expenses including housing for youth aging out of foster care. Ask your caseworker about ETV.</p>
            </div>
            <div key="Chafee Independent Living Funds" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Chafee Independent Living Funds</h4>
              <p className="text-xs text-gray-500 leading-relaxed">States receive federal Chafee funds for independent living services. Ask your caseworker what services are available in your state.</p>
            </div>
            <div key="SSI for Youth with Disabilities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SSI for Youth with Disabilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Youth with disabilities may be eligible for SSI ($943/month in 2024). Apply at age 18. SSI provides income for housing.</p>
            </div>
            <div key="Medicaid Transition" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid Transition</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Youth with disabilities who were on Medicaid in foster care should be able to continue Medicaid after aging out. Contact your state Medicaid agency.</p>
            </div>
            <div key="SNAP (Food Stamps)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SNAP (Food Stamps)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Youth aging out of foster care may be eligible for SNAP regardless of income for up to 1 year after leaving care in some states.</p>
            </div>
            <div key="211 — Local Resources" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">211 — Local Resources</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Call 211 for local housing resources, food assistance, and other support services.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
