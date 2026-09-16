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

export default function AdvocatesADA() {
  return (
    <>
    <SEO title="ADA Rights & Accommodations — Advocates Hub" description="Know your rights under the Americans with Disabilities Act — reasonable accommodations, accessibility, and enforcement." url="/advocates/ada" 
        breadcrumbs={[
          { name: "Advocates & Legal Resource Hub", url: "https://abilityvillage.com/advocates" },
          { name: "ADA Rights & Accommodations", url: "https://abilityvillage.com/advocates/ada" },
        ]}
      />
<HubLayout hubTitle="ADA / Section 504 / IDEA" hubTagline="Understanding the three core US disability rights laws and how they protect you in every area of life" hubColor={COLOR} hubBg={BG} hubIcon={Scale} navItems={ADV_NAV} rootLabel="Advocates & Legal Resource Hub" rootHref="/advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Americans with Disabilities Act (ADA)</h2>
        <p className="text-gray-600 mb-5">The most comprehensive US disability rights law.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="ADA Title I — Employment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Title I — Employment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in hiring, firing, pay, and all employment terms. Applies to employers with 15+ employees. Requires reasonable accommodations. File complaints with the EEOC.</p>
            </div>
            <div key="ADA Title II — State and Local Government" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Title II — State and Local Government</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination by state and local governments including courts, public schools, parks, and transportation. File complaints with the DOJ.</p>
            </div>
            <div key="ADA Title III — Public Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Title III — Public Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in businesses open to the public: restaurants, hotels, theaters, stores, doctors' offices. Requires accessible facilities and effective communication.</p>
            </div>
            <div key="ADA Title IV — Telecommunications" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Title IV — Telecommunications</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Requires telephone and internet companies to provide relay services for people with hearing or speech disabilities.</p>
            </div>
            <div key="ADA Title V — Miscellaneous" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Title V — Miscellaneous</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Includes anti-retaliation provisions, relationship to other laws, and insurance provisions.</p>
            </div>
            <div key="ADA Amendments Act (2008)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Amendments Act (2008)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Broadened the definition of disability to cover more conditions. Overturned Supreme Court decisions that had narrowed ADA coverage.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Section 504 of the Rehabilitation Act</h2>
        <p className="text-gray-600 mb-5">Protections in federally funded programs.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What Section 504 Covers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What Section 504 Covers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in any program or activity receiving federal financial assistance. Includes public schools, colleges, hospitals, and many nonprofits.</p>
            </div>
            <div key="Section 504 in Schools" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 in Schools</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Students who don't qualify for an IEP may qualify for a 504 Plan providing accommodations. Broader eligibility than IDEA — any disability that substantially limits a major life activity.</p>
            </div>
            <div key="Section 504 in Healthcare" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 in Healthcare</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Hospitals and healthcare providers receiving Medicare or Medicaid must provide accessible care and effective communication.</p>
            </div>
            <div key="Section 504 in Housing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 in Housing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Housing programs receiving federal funding must provide reasonable accommodations and accessible units.</p>
            </div>
            <div key="Filing a Section 504 Complaint" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Filing a Section 504 Complaint</h4>
              <p className="text-xs text-gray-500 leading-relaxed">File with the relevant federal agency (Dept. of Education for schools, HHS for healthcare, HUD for housing) within 180 days of the discriminatory act.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>IDEA — Individuals with Disabilities Education Act</h2>
        <p className="text-gray-600 mb-5">Special education rights for children.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="IDEA Part C — Early Intervention (Ages 0–3)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IDEA Part C — Early Intervention (Ages 0–3)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free early intervention services for infants and toddlers with developmental delays or disabilities. Services provided in natural environments (home, childcare).</p>
            </div>
            <div key="IDEA Part B — Special Education (Ages 3–21)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IDEA Part B — Special Education (Ages 3–21)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free appropriate public education (FAPE) in the least restrictive environment. Requires an IEP for eligible students.</p>
            </div>
            <div key="13 Disability Categories" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">13 Disability Categories</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Autism, deaf-blindness, deafness, emotional disturbance, hearing impairment, intellectual disability, multiple disabilities, orthopedic impairment, other health impairment, specific learning disability, speech/language impairment, traumatic brain injury, visual impairment.</p>
            </div>
            <div key="Procedural Safeguards" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Procedural Safeguards</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Parents have extensive rights under IDEA including prior written notice, consent, access to records, mediation, and due process hearings.</p>
            </div>
            <div key="IDEA vs. Section 504" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IDEA vs. Section 504</h4>
              <p className="text-xs text-gray-500 leading-relaxed">IDEA provides more comprehensive services but has stricter eligibility. Section 504 has broader eligibility but provides accommodations only, not specialized instruction.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
