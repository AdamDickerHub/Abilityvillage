import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, CheckCircle } from "lucide-react";

const ADV_NAV: HubNavItem[] = [
  { label: "Advocates & Legal Hub", href: "/advocates", icon: Home },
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
    <HubLayout hubTitle="Housing Rights" hubTagline="Fair Housing Act protections, accessible housing requirements, and how to fight housing discrimination" hubColor={COLOR} hubBg={BG} hubIcon={Building} navItems={ADV_NAV} rootLabel="Advocates & Legal Hub" rootHref="/advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">The Fair Housing Act (FHA) prohibits housing discrimination based on disability. The ADA and Section 504 provide additional protections. Together, these laws ensure that people with disabilities have equal access to housing and the right to reasonable accommodations and modifications.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Fair Housing Act Protections</h2>
        <div className="space-y-3">
          {[
            { prot: "Prohibition on Discrimination", desc: "Landlords, sellers, and real estate agents cannot refuse to sell, rent, or negotiate housing because of disability. They cannot set different terms or conditions, provide different services, or falsely deny that housing is available." },
            { prot: "Reasonable Accommodations", desc: "Landlords must make reasonable accommodations in rules, policies, practices, or services when necessary to give a person with a disability equal opportunity to use and enjoy housing. Examples: reserved parking, permission for service animal, accessible unit transfer." },
            { prot: "Reasonable Modifications", desc: "Tenants with disabilities have the right to make reasonable modifications to their unit at their own expense. Landlords must permit modifications but can require restoration at move-out." },
            { prot: "Accessible Design Requirements", desc: "New multifamily housing with 4+ units built after March 1991 must meet accessibility design requirements: accessible common areas, accessible entrances, and adaptable units." },
            { prot: "Service and Assistance Animals", desc: "Landlords must allow service animals and emotional support animals as a reasonable accommodation. They cannot charge pet deposits or fees for service animals." },
          ].map(p => (
            <div key={p.prot} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{p.prot}</h4>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to File a Housing Discrimination Complaint</h2>
        <div className="space-y-3">
          {[
            { step: "1", title: "Document the discrimination", desc: "Keep records of all communications, denials, and incidents. Note dates, times, names, and what was said. Save emails and letters." },
            { step: "2", title: "File with HUD within 1 year", desc: "File a complaint with the US Department of Housing and Urban Development (HUD) within 1 year of the discriminatory act. File at hud.gov/program_offices/fair_housing_equal_opp or call 1-800-669-9777." },
            { step: "3", title: "File with your state agency", desc: "Many states have their own fair housing agencies with shorter deadlines. Filing with the state agency may be faster." },
            { step: "4", title: "Contact a fair housing organization", desc: "Local fair housing organizations provide free assistance with complaints, testing (to document discrimination), and legal referrals." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="advocates-housing-rights"
        guideTitle="Housing Rights Guide"
        guideHref="/advocates/housing"
        hubName="Advocates & Legal Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Fair Housing Specialist", searchQuery: "fair housing specialist disability", description: "Specialists who help people with disabilities assert fair housing rights" },
          { label: "Housing Discrimination Attorney", searchQuery: "housing discrimination attorney disability", description: "Attorneys specializing in housing discrimination cases" },
          { label: "Independent Living Specialist", searchQuery: "independent living specialist", description: "Specialists who help people with disabilities live independently" },
        ]}
      />
    </HubLayout>
  );
}
