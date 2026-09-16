import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { GraduationCap, Baby, ClipboardList, School, Cpu, Home, Globe, CheckCircle, ExternalLink, ChevronRight, BookOpen, DollarSign } from "lucide-react";
import SEO from "@/components/SEO";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Resource Hub", href: "/education", icon: GraduationCap },
  { label: "Early Intervention (0–3)", href: "/education/early-intervention", icon: Baby },
  { label: "IEP Guide", href: "/education/iep", icon: ClipboardList },
  { label: "504 Plans", href: "/education/504", icon: School },
  { label: "College & Higher Ed", href: "/education/college", icon: GraduationCap },
  { label: "Vocational Training", href: "/education/vocational", icon: Cpu },
  { label: "Homeschooling", href: "/education/homeschooling", icon: Home },
  { label: "International Education", href: "/education/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.18 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function EducationInternational() {
  return (
    <>
    <SEO title="International Special Education Rights" description="Special education rights and resources in Canada, UK, Australia, and globally." url="/education/international" 
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "International Special Education Rights", url: "https://abilityvillage.com/education/international" },
        ]}
      />
<HubLayout hubTitle="International Special Education" hubTagline="Special education rights and systems in Canada, UK, Australia, and globally" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={EDUCATION_NAV} rootLabel="Education Resource Hub" rootHref="/education">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada</h2>
        <p className="text-gray-600 mb-5">Special education in Canada.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Provincial Responsibility" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Provincial Responsibility</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Education in Canada is a provincial responsibility. Each province has its own special education legislation and policies. There is no federal equivalent to IDEA.</p>
            </div>
            <div key="Individual Education Plans (IEPs)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Individual Education Plans (IEPs)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">All provinces require IEPs for students with identified exceptionalities. The process and requirements vary by province.</p>
            </div>
            <div key="Ontario Special Education" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ontario Special Education</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Ontario's special education system includes identification, placement, and review committees (IPRCs) and IEPs. Parents have rights to appeal placement decisions.</p>
            </div>
            <div key="BC Special Education" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">BC Special Education</h4>
              <p className="text-xs text-gray-500 leading-relaxed">BC provides special education services through Individual Education Plans. Funding is provided to school districts based on student needs.</p>
            </div>
            <div key="Early Childhood Intervention" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Early Childhood Intervention</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most provinces have early childhood intervention programs for children with disabilities ages 0–5. Contact your provincial ministry of education or health.</p>
            </div>
            <div key="Autism Funding (Canada)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Autism Funding (Canada)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Several provinces provide direct funding to families for autism services. Ontario's Ontario Autism Program, BC's Autism Funding Program, and others.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom</h2>
        <p className="text-gray-600 mb-5">Special education in the UK.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Education, Health and Care (EHC) Plans" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Education, Health and Care (EHC) Plans</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The UK equivalent of an IEP. For children and young people ages 0–25 with complex needs. Legally binding. Replaces Statements of Special Educational Needs.</p>
            </div>
            <div key="SEND — Special Educational Needs and Disability" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SEND — Special Educational Needs and Disability</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The UK framework for supporting students with disabilities. Schools must make reasonable adjustments and provide SEN support.</p>
            </div>
            <div key="SEN Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SEN Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For students who need support but don't require an EHC plan. Schools provide a graduated approach: assess, plan, do, review.</p>
            </div>
            <div key="Local Offer" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Local Offer</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each local authority must publish a 'Local Offer' describing the services available for children with SEND. Find your local authority's Local Offer online.</p>
            </div>
            <div key="IPSEA (Independent Provider of Special Education Advice)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IPSEA (Independent Provider of Special Education Advice)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">ipsea.org.uk — Free legal advice and support for families navigating the SEND system.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia & 🌍 Global</h2>
        <p className="text-gray-600 mb-5">Special education in Australia and globally.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Disability Standards for Education (Australia)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Standards for Education (Australia)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal standards requiring education providers to make reasonable adjustments for students with disabilities. Apply to all schools, universities, and training providers.</p>
            </div>
            <div key="NDIS and Education" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NDIS and Education</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The NDIS funds supports that help children with disabilities participate in education. NDIS does not fund education itself — that is the school's responsibility.</p>
            </div>
            <div key="Inclusive Education (Australia)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Inclusive Education (Australia)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Australia is moving toward inclusive education for all students with disabilities. Each state and territory has its own policies.</p>
            </div>
            <div key="UN CRPD Article 24" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">UN CRPD Article 24</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The right to inclusive education at all levels. Requires states to ensure that people with disabilities can access inclusive, quality, free primary and secondary education.</p>
            </div>
            <div key="UNESCO Inclusive Education" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">UNESCO Inclusive Education</h4>
              <p className="text-xs text-gray-500 leading-relaxed">UNESCO promotes inclusive education globally. Resources at en.unesco.org/themes/inclusion-in-education.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
