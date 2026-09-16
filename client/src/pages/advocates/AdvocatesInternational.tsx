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

export default function AdvocatesInternational() {
  return (
    <>
    <SEO title="International Disability Rights" description="Disability rights laws and advocacy resources in Canada, UK, Australia, and globally." url="/advocates/international" 
        breadcrumbs={[
          { name: "Advocates & Legal Resource Hub", url: "https://abilityvillage.com/advocates" },
          { name: "International Disability Rights", url: "https://abilityvillage.com/advocates/international" },
        ]}
      />
<HubLayout hubTitle="International Disability Rights" hubTagline="Disability rights frameworks in Canada, UK, Australia, and the global CRPD" hubColor={COLOR} hubBg={BG} hubIcon={Globe} navItems={ADV_NAV} rootLabel="Advocates & Legal Resource Hub" rootHref="/advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>UN CRPD — The Global Framework</h2>
        <p className="text-gray-600 mb-5">The international standard for disability rights.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What is the CRPD?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What is the CRPD?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The UN Convention on the Rights of Persons with Disabilities is an international human rights treaty protecting the rights of people with disabilities. 185+ countries have ratified it.</p>
            </div>
            <div key="Key Articles" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Key Articles</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Article 12 (equal recognition before the law), Article 13 (access to justice), Article 19 (independent living), Article 24 (education), Article 27 (work and employment), Article 29 (participation in political life).</p>
            </div>
            <div key="Committee on the Rights of Persons with Disabilities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Committee on the Rights of Persons with Disabilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">UN body that monitors implementation of the CRPD. Countries must submit regular reports. The Committee issues recommendations.</p>
            </div>
            <div key="Optional Protocol" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Optional Protocol</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Allows individuals to submit complaints to the Committee if domestic remedies have been exhausted. 100+ countries have ratified the Optional Protocol.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada & 🇬🇧 UK</h2>
        <p className="text-gray-600 mb-5">Disability rights in Canada and the United Kingdom.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Canadian Human Rights Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Canadian Human Rights Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in federally regulated areas. The Canadian Human Rights Commission investigates complaints.</p>
            </div>
            <div key="Accessible Canada Act (2019)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Accessible Canada Act (2019)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Requires federally regulated organizations to identify, remove, and prevent barriers by 2040. Covers transportation, banking, telecommunications, and federal government.</p>
            </div>
            <div key="UK Equality Act 2010" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">UK Equality Act 2010</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in employment, education, and services. Requires reasonable adjustments. The Equality and Human Rights Commission enforces the Act.</p>
            </div>
            <div key="UK Disability Discrimination Act (historical)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">UK Disability Discrimination Act (historical)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Predecessor to the Equality Act. Established the framework for disability rights in the UK.</p>
            </div>
            <div key="Equality Advisory and Support Service (UK)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Equality Advisory and Support Service (UK)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free advice and support for people who have experienced discrimination. equalityadvisoryservice.com</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia & 🌍 Global Resources</h2>
        <p className="text-gray-600 mb-5">Disability rights in Australia and global advocacy resources.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Australia Disability Discrimination Act 1992" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Australia Disability Discrimination Act 1992</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in employment, education, accommodation, and access to premises. The Australian Human Rights Commission handles complaints.</p>
            </div>
            <div key="Australian Human Rights Commission" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Australian Human Rights Commission</h4>
              <p className="text-xs text-gray-500 leading-relaxed">humanrights.gov.au — Investigates discrimination complaints and promotes human rights.</p>
            </div>
            <div key="Disability Royal Commission (2019–2023)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Royal Commission (2019–2023)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Australia's landmark inquiry into violence, abuse, neglect and exploitation of people with disability. Produced 222 recommendations.</p>
            </div>
            <div key="International Disability Alliance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">International Disability Alliance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">internationaldisabilityalliance.org — Global network of disability organizations advocating for CRPD implementation.</p>
            </div>
            <div key="Disability Rights Fund" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Rights Fund</h4>
              <p className="text-xs text-gray-500 leading-relaxed">disabilityrightsfund.org — Funds disability rights organizations in developing countries.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
