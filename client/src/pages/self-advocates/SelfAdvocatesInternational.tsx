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

export default function SelfAdvocatesInternational() {
  return (
    <>
    <SEO title="International Self-Advocacy Resources" description="Self-advocacy resources for people with disabilities in Canada, UK, Australia, and globally." url="/self-advocates/international" 
        breadcrumbs={[
          { name: "Self-Advocates Resource Hub", url: "https://abilityvillage.com/self-advocates" },
          { name: "International Self-Advocacy Resources", url: "https://abilityvillage.com/self-advocates/international" },
        ]}
      />
<HubLayout hubTitle="International Disability Rights" hubTagline="Disability rights in Canada, UK, Australia, and the global framework under the CRPD" hubColor={COLOR} hubBg={BG} hubIcon={Globe} navItems={SA_NAV} rootLabel="Self-Advocates Resource Hub" rootHref="/self-advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>UN Convention on the Rights of Persons with Disabilities (CRPD)</h2>
        <p className="text-gray-600 mb-5">The global framework for disability rights.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What is the CRPD?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What is the CRPD?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The UN Convention on the Rights of Persons with Disabilities (CRPD) is an international human rights treaty that protects the rights of people with disabilities. Adopted in 2006, ratified by 185+ countries.</p>
            </div>
            <div key="Key Principles" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Key Principles</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The CRPD is based on principles of dignity, autonomy, non-discrimination, full participation, accessibility, equality, and respect for difference.</p>
            </div>
            <div key="Key Rights" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Key Rights</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The CRPD protects rights including: equal recognition before the law, access to justice, liberty and security, freedom from exploitation and abuse, accessibility, education, health, work, and participation in political life.</p>
            </div>
            <div key="How to Use the CRPD" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How to Use the CRPD</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Even in countries that have ratified the CRPD, implementation varies. Use the CRPD to advocate for your rights by citing it in communications with government agencies and courts.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada</h2>
        <p className="text-gray-600 mb-5">Disability rights in Canada.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Canadian Human Rights Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Canadian Human Rights Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits discrimination based on disability in federally regulated areas including banking, telecommunications, and interprovincial transportation.</p>
            </div>
            <div key="Accessible Canada Act (2019)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Accessible Canada Act (2019)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Landmark federal legislation requiring federally regulated organizations to identify, remove, and prevent barriers for people with disabilities by 2040.</p>
            </div>
            <div key="Provincial Human Rights Codes" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Provincial Human Rights Codes</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each province has its own human rights legislation prohibiting disability discrimination in employment, housing, and services.</p>
            </div>
            <div key="Duty to Accommodate" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Duty to Accommodate</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Employers and service providers in Canada have a duty to accommodate people with disabilities to the point of undue hardship.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom & 🇦🇺 Australia</h2>
        <p className="text-gray-600 mb-5">Disability rights in the UK and Australia.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="UK Equality Act 2010" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">UK Equality Act 2010</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in employment, education, and services. Requires reasonable adjustments. The Equality and Human Rights Commission enforces the Act.</p>
            </div>
            <div key="UK Disability Discrimination Act (historical)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">UK Disability Discrimination Act (historical)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Predecessor to the Equality Act. Many cases still reference DDA principles.</p>
            </div>
            <div key="Australia Disability Discrimination Act 1992" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Australia Disability Discrimination Act 1992</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in employment, education, accommodation, and access to premises. The Australian Human Rights Commission handles complaints.</p>
            </div>
            <div key="Australia NDIS" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Australia NDIS</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The National Disability Insurance Scheme provides individualized funding for supports and services for Australians with significant disabilities.</p>
            </div>
            <div key="Disability Royal Commission (Australia)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Royal Commission (Australia)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Australia's Royal Commission into Violence, Abuse, Neglect and Exploitation of People with Disability (2019–2023) produced landmark recommendations for reform.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
