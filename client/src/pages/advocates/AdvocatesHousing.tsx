import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, CheckCircle, ExternalLink, ChevronRight, Phone, Shield } from "lucide-react";
import SEO from "@/components/SEO";

const ADV_NAV: HubNavItem[] = [
  { label: "Advocates & Legal Resource Hub", href: "/advocates", icon: Home },
  { label: "IEP Advocacy", href: "/advocates/iep", icon: GraduationCap },
  { label: "ADA / 504 / IDEA", href: "/advocates/ada", icon: Scale },
  { label: "Employment Rights", href: "/advocates/employment", icon: Briefcase },
  { label: "Housing Rights", href: "/advocates/housing", icon: Building },
  { label: "Legal Aid", href: "/advocates/legal-aid", icon: FileText },
  { label: "International Rights", href: "/advocates/international", icon: Globe },
];
const COLOR = "oklch(0.45 0.14 260)";
const BG = "oklch(0.97 0.02 260)";

export default function AdvocatesHousing() {
  return (
    <>
    <SEO title="Disability Housing Rights — Advocates Hub" description="Fair Housing Act rights for people with disabilities — reasonable modifications, accommodations, and enforcement." url="/advocates/housing" 
        breadcrumbs={[
          { name: "Advocates & Legal Resource Hub", url: "https://abilityvillage.com/advocates" },
          { name: "Disability Housing Rights", url: "https://abilityvillage.com/advocates/housing" },
        ]}
      />
<HubLayout hubTitle="Housing Rights & Advocacy" hubTagline="Fair housing rights, reasonable accommodations, filing complaints, and finding housing advocates" hubColor={COLOR} hubBg={BG} hubIcon={Building} navItems={ADV_NAV} rootLabel="Advocates & Legal Resource Hub" rootHref="/advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Fair Housing Rights</h2>
        <p className="text-gray-600 mb-5">Federal law prohibits disability discrimination in housing.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Fair Housing Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Fair Housing Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits discrimination based on disability in the sale, rental, and financing of housing. Applies to most housing with 4+ units, single-family homes sold or rented through a broker, and housing with federal assistance.</p>
            </div>
            <div key="Reasonable Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reasonable Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Changes in rules, policies, practices, or services that allow a person with a disability to have equal opportunity to use and enjoy housing. Examples: allowing a service animal, reserved accessible parking, first-floor unit.</p>
            </div>
            <div key="Reasonable Modifications" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reasonable Modifications</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Physical changes to the unit or common areas. Tenants typically pay for modifications in private housing. In federally funded housing, the landlord pays.</p>
            </div>
            <div key="Design and Construction Requirements" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Design and Construction Requirements</h4>
              <p className="text-xs text-gray-500 leading-relaxed">New multifamily housing (4+ units) built after 1991 must meet Fair Housing Act accessibility requirements including accessible entrances, wider doorways, and accessible common areas.</p>
            </div>
            <div key="Section 504 in Federally Funded Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 in Federally Funded Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">In housing receiving federal funding, landlords must make reasonable accommodations at their own expense and provide accessible units to people with disabilities.</p>
            </div>
            <div key="ADA in Public Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA in Public Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Public housing authorities must comply with the ADA and make their programs accessible to people with disabilities.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Filing a Fair Housing Complaint</h2>
        <p className="text-gray-600 mb-5">How to assert your housing rights.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="File with HUD" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File with HUD</h4>
              <p className="text-xs text-gray-500 leading-relaxed">File a complaint with the Department of Housing and Urban Development (HUD) within one year of the discriminatory act. hud.gov/program_offices/fair_housing_equal_opp/online-complaint | 1-800-669-9777</p>
            </div>
            <div key="File with Your State Agency" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File with Your State Agency</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have their own fair housing agencies. File with both HUD and your state agency for maximum protection.</p>
            </div>
            <div key="File with a Local Fair Housing Organization" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File with a Local Fair Housing Organization</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many cities have local fair housing organizations that can investigate complaints and provide legal assistance.</p>
            </div>
            <div key="File a Lawsuit" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File a Lawsuit</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You can file a lawsuit in federal or state court within 2 years of the discriminatory act. Consider consulting an attorney.</p>
            </div>
            <div key="Document Everything" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Document Everything</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Keep records of all communications with your landlord, including requests for accommodations, responses, and any incidents of discrimination.</p>
            </div>
            <div key="HUD Enforcement" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HUD Enforcement</h4>
              <p className="text-xs text-gray-500 leading-relaxed">HUD can investigate, mediate, and refer cases to the DOJ for litigation. HUD can also award damages and civil penalties.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Housing Advocacy Help</h2>
        <p className="text-gray-600 mb-5">Organizations that can help you assert your housing rights.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="HUD Fair Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HUD Fair Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">hud.gov/fairhousing | 1-800-669-9777 — File complaints, find local fair housing organizations.</p>
            </div>
            <div key="National Fair Housing Alliance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Fair Housing Alliance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">nationalfairhousing.org — Network of fair housing organizations across the US.</p>
            </div>
            <div key="State Protection & Advocacy Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Protection & Advocacy Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free legal help for disability discrimination in housing. Find yours at ndrn.org.</p>
            </div>
            <div key="Legal Aid Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Legal Aid Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many legal aid organizations handle housing discrimination cases. Find yours at lawhelp.org.</p>
            </div>
            <div key="Independent Living Centers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Independent Living Centers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provide housing assistance and advocacy for people with disabilities. Find yours at ilru.org.</p>
            </div>
            <div key="Disability Rights Advocates" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Rights Advocates</h4>
              <p className="text-xs text-gray-500 leading-relaxed">dralegal.org — Nonprofit law firm litigating disability rights cases including housing.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
