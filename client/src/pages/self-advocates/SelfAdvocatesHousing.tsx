import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, CheckCircle, ChevronRight, ExternalLink, Phone, Shield, Users, FileText } from "lucide-react";
import SEO from "@/components/SEO";

const SA_NAV: HubNavItem[] = [
  { label: "Self-Advocates Resource Hub", href: "/self-advocates", icon: Home },
  { label: "Know Your Rights", href: "/self-advocates/rights", icon: Scale },
  { label: "Employment", href: "/self-advocates/employment", icon: Briefcase },
  { label: "Housing", href: "/self-advocates/housing", icon: Building },
  { label: "Healthcare Decisions", href: "/self-advocates/healthcare", icon: Heart },
  { label: "Voting", href: "/self-advocates/voting", icon: Vote },
  { label: "College & Higher Ed", href: "/self-advocates/college", icon: GraduationCap },
  { label: "International Rights", href: "/self-advocates/international", icon: Globe },
];
const COLOR = "oklch(0.48 0.12 192)";
const BG = "oklch(0.97 0.02 192)";

export default function SelfAdvocatesHousing() {
  return (
    <>
    <SEO title="Housing for Self-Advocates" description="Housing rights and resources for people with disabilities — Section 8, supported living, and independent living." url="/self-advocates/housing" 
        breadcrumbs={[
          { name: "Self-Advocates Resource Hub", url: "https://abilityvillage.com/self-advocates" },
          { name: "Housing for Self-Advocates", url: "https://abilityvillage.com/self-advocates/housing" },
        ]}
      />
<HubLayout hubTitle="Housing Rights for Self-Advocates" hubTagline="Fair housing rights, finding accessible housing, Section 8 vouchers, and living independently" hubColor={COLOR} hubBg={BG} hubIcon={Building} navItems={SA_NAV} rootLabel="Self-Advocates Resource Hub" rootHref="/self-advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your Housing Rights</h2>
        <p className="text-gray-600 mb-5">Federal law protects you from housing discrimination.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Fair Housing Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Fair Housing Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits discrimination based on disability in the sale, rental, and financing of housing. Applies to most housing. Landlords must provide reasonable accommodations and allow reasonable modifications.</p>
            </div>
            <div key="Reasonable Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reasonable Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Changes in rules, policies, practices, or services that allow a person with a disability to have equal opportunity to use and enjoy housing. Examples: allowing a service animal despite a no-pets policy, reserved accessible parking, first-floor unit.</p>
            </div>
            <div key="Reasonable Modifications" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reasonable Modifications</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Physical changes to the unit or common areas that allow a person with a disability to use the housing. Examples: grab bars, ramps, wider doorways. Tenants typically pay for modifications.</p>
            </div>
            <div key="Section 504 (Federally Funded Housing)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 (Federally Funded Housing)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">In housing that receives federal funding, the landlord must make reasonable accommodations at their own expense and provide accessible units.</p>
            </div>
            <div key="ADA Title II (Public Housing)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Title II (Public Housing)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Public housing authorities must comply with the ADA and make their programs accessible to people with disabilities.</p>
            </div>
            <div key="Filing a Fair Housing Complaint" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Filing a Fair Housing Complaint</h4>
              <p className="text-xs text-gray-500 leading-relaxed">File a complaint with HUD within one year of the discriminatory act at hud.gov/program_offices/fair_housing_equal_opp/online-complaint. Or contact your local fair housing organization.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Housing</h2>
        <p className="text-gray-600 mb-5">Options for people with disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Section 8 / Housing Choice Voucher" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 8 / Housing Choice Voucher</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal rental assistance program. Voucher pays the difference between 30% of your income and the fair market rent. Apply through your local Public Housing Authority (PHA). Waitlists can be years long — apply now.</p>
            </div>
            <div key="HUD Disability Housing Resources" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HUD Disability Housing Resources</h4>
              <p className="text-xs text-gray-500 leading-relaxed">HUD has specific programs for people with disabilities including Section 811 (supportive housing) and HOME program. hud.gov/program_offices/housing/mfh/progdesc/disab811</p>
            </div>
            <div key="Supportive Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supportive Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Combines affordable housing with support services for people with disabilities. Available through state DD agencies, mental health agencies, and nonprofits.</p>
            </div>
            <div key="Group Homes / ICFs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Group Homes / ICFs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Residential settings for people with disabilities who need 24-hour support. Funded through Medicaid. Contact your state's DD agency.</p>
            </div>
            <div key="Supported Living" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supported Living</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Live in your own home or apartment with individualized support services. Funded through Medicaid waivers. More independence than group homes.</p>
            </div>
            <div key="Independent Living Centers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Independent Living Centers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Nonprofit organizations run by and for people with disabilities. Provide housing assistance, peer support, and independent living skills training. ilru.org</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Living Independently</h2>
        <p className="text-gray-600 mb-5">Skills and resources for independent living.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Independent Living Skills Training" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Independent Living Skills Training</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many Independent Living Centers offer training in cooking, budgeting, transportation, and other daily living skills. Free or low-cost.</p>
            </div>
            <div key="Personal Care Attendants (PCAs)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Personal Care Attendants (PCAs)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you need help with daily activities, you may be able to hire a PCA through Medicaid self-direction programs. You choose who helps you.</p>
            </div>
            <div key="Assistive Technology" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Assistive Technology</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Technology that helps you live more independently — from smart home devices to AAC devices to mobility aids. Ask your state's AT program about free loans and funding.</p>
            </div>
            <div key="Transportation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Transportation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Paratransit services, accessible public transit, and ride-sharing programs can help you get around. Contact your local transit authority for accessible transportation options.</p>
            </div>
            <div key="Emergency Planning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Emergency Planning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Create an emergency plan that accounts for your disability. Register with your local emergency management office if you may need assistance during evacuations.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
