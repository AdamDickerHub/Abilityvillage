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

export default function HousingSection8() {
  return (
    <>
    <SEO title="Section 8 & HUD Housing — Housing Resource Hub" description="Guide to Section 8 vouchers and HUD housing programs for people with disabilities." url="/housing/section-8" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Section 8 & HUD Housing", url: "https://abilityvillage.com/housing/section-8" },
        ]}
      />
<HubLayout hubTitle="Section 8 & HUD Housing Programs" hubTagline="Housing Choice Vouchers, public housing, HUD grants, and how to apply for rental assistance" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Building2} navItems={HOUSING_NAV} rootLabel="Housing Resource Hub" rootHref="/housing">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Choice Voucher Program (Section 8)</h2>
        <p className="text-gray-600 mb-5">The largest federal rental assistance program in the US.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="How Section 8 Works" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How Section 8 Works</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Housing Choice Voucher program pays the difference between 30% of your income and the fair market rent for your area. You find your own housing that meets HUD quality standards. The voucher goes with you if you move.</p>
            </div>
            <div key="Eligibility" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Eligibility</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Income must be below 50% of the area median income (AMI). Priority given to families below 30% AMI, homeless families, and families in substandard housing. Disability is not a separate eligibility criterion but may qualify you for priority.</p>
            </div>
            <div key="How to Apply" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How to Apply</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Apply through your local Public Housing Authority (PHA). Find your PHA at hud.gov/program_offices/public_indian_housing/pha/contacts. Waitlists are often years long — apply now even if you don't need housing immediately.</p>
            </div>
            <div key="Disability-Related Preferences" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability-Related Preferences</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many PHAs give preference to people with disabilities. Ask your PHA about disability preferences and reasonable accommodations in the application process.</p>
            </div>
            <div key="Reasonable Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reasonable Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">PHAs must provide reasonable accommodations for people with disabilities including accessible application processes, accessible housing units, and modified lease terms.</p>
            </div>
            <div key="Section 8 Voucher Portability" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 8 Voucher Portability</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You can use your voucher in any area of the country that has a PHA. This is called portability. Useful if you need to move to be near family or medical care.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>HUD Programs for People with Disabilities</h2>
        <p className="text-gray-600 mb-5">Specialized HUD programs beyond Section 8.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Section 811 — Supportive Housing for Persons with Disabilities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 811 — Supportive Housing for Persons with Disabilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">HUD program providing affordable housing with supportive services for very low-income adults with disabilities. Contact your state housing agency for Section 811 properties.</p>
            </div>
            <div key="HUD-VASH (Veterans Affairs Supportive Housing)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HUD-VASH (Veterans Affairs Supportive Housing)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Combines HUD Section 8 vouchers with VA supportive services for homeless veterans with disabilities. Apply through your local VA medical center.</p>
            </div>
            <div key="HOME Investment Partnerships Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HOME Investment Partnerships Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal block grant to states and localities for affordable housing. Many HOME-funded properties have units set aside for people with disabilities.</p>
            </div>
            <div key="Community Development Block Grant (CDBG)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Community Development Block Grant (CDBG)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal grants to communities for housing rehabilitation, accessibility modifications, and community development. Contact your local government for CDBG-funded programs.</p>
            </div>
            <div key="Fair Housing Assistance Program (FHAP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Fair Housing Assistance Program (FHAP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">HUD funds state and local fair housing agencies to investigate housing discrimination complaints. File complaints at hud.gov/fairhousing.</p>
            </div>
            <div key="HUD Housing Counseling" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HUD Housing Counseling</h4>
              <p className="text-xs text-gray-500 leading-relaxed">HUD-approved housing counselors provide free or low-cost advice on renting, buying, and avoiding foreclosure. Find a counselor at hud.gov/housingcounseling.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Applying for Housing Assistance</h2>
        <p className="text-gray-600 mb-5">Step-by-step guide to accessing housing assistance.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Step 1: Find Your Local PHA" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 1: Find Your Local PHA</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Go to hud.gov/program_offices/public_indian_housing/pha/contacts to find your local Public Housing Authority.</p>
            </div>
            <div key="Step 2: Check Waitlist Status" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 2: Check Waitlist Status</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many PHAs have closed waitlists. Check the PHA website or call to find out if the waitlist is open. Sign up for waitlist opening notifications.</p>
            </div>
            <div key="Step 3: Apply When the Waitlist Opens" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 3: Apply When the Waitlist Opens</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Apply immediately when the waitlist opens. Waitlists often close within days. Have all required documents ready.</p>
            </div>
            <div key="Step 4: Request Reasonable Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 4: Request Reasonable Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you have a disability, request reasonable accommodations in the application process and for the housing unit itself.</p>
            </div>
            <div key="Step 5: Maintain Your Application" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 5: Maintain Your Application</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Keep your contact information updated with the PHA. Respond promptly to any correspondence. Missing a letter can result in removal from the waitlist.</p>
            </div>
            <div key="Step 6: Find Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 6: Find Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Once you receive a voucher, you have 60–120 days to find housing. The housing must pass HUD quality standards inspection.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
