import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { GraduationCap, Baby, School, ClipboardList, Home, Globe, Cpu, ChevronRight } from "lucide-react";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Hub", href: "/education", icon: GraduationCap },
  { label: "Early Intervention (0–3)", href: "/education/early-intervention", icon: Baby },
  { label: "IEP Guide", href: "/education/iep", icon: ClipboardList },
  { label: "504 Plans", href: "/education/504", icon: School },
  { label: "College & Higher Ed", href: "/education/college", icon: GraduationCap },
  { label: "Vocational Training", href: "/education/vocational", icon: Cpu },
  { label: "Homeschooling", href: "/education/homeschooling", icon: Home },
  { label: "International Education", href: "/education/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.12 145)";
const HUB_BG = "oklch(0.97 0.02 145)";

export default function EducationInternational() {
  return (
    <HubLayout hubTitle="International Education Rights" hubTagline="Education rights for children with disabilities in the UK, Canada, Australia, Israel, and worldwide" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={EDUCATION_NAV} rootLabel="Education Hub" rootHref="/education">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Every child with a disability has the right to an education. The UN Convention on the Rights of Persons with Disabilities (Article 24) establishes the right to inclusive education worldwide. This guide covers the specific education rights and systems in the countries served by AbilityHub.</p>
      </div>
      {[
        { flag: "🇬🇧", country: "United Kingdom", system: "Education, Health and Care (EHC) Plan", desc: "The UK's equivalent of the IEP is the Education, Health and Care (EHC) Plan, introduced by the Children and Families Act 2014. EHC Plans cover children from birth to age 25 with special educational needs (SEN).", items: ["Request an EHC needs assessment from your local authority (LA)", "LA has 20 weeks to complete the assessment and issue the EHC Plan", "EHC Plan covers education, health, and social care needs", "Annual reviews required; you can request a review at any time", "Independent SEN Advice (IPSEA) provides free legal advice: ipsea.org.uk", "SEND Tribunal for appeals — free to use", "Special Educational Needs Coordinator (SENCO) in every school"] },
        { flag: "🇨🇦", country: "Canada", system: "Individual Education Plan (IEP)", desc: "Education is a provincial responsibility in Canada. Each province has its own special education legislation, but all provinces provide IEPs for students with identified exceptionalities.", items: ["Ontario: Individual Education Plan (IEP) under Education Act", "BC: Individual Education Plan under School Act", "Alberta: Program Planning for Students with Special Needs", "Quebec: Individualized Education Plan (Plan d'intervention)", "All provinces: right to appropriate education in least restrictive environment", "Canadian Association for Community Living (CACL): cacl.ca", "Learning Disabilities Association of Canada: ldac-acta.ca"] },
        { flag: "🇦🇺", country: "Australia", system: "Personalised Learning Plan (PLP)", desc: "Australian students with disabilities are supported under the Disability Standards for Education 2005. Schools must make reasonable adjustments to ensure students with disabilities can access education on the same basis as other students.", items: ["Disability Standards for Education 2005 — legally binding", "Personalised Learning Plans (PLPs) for students with disabilities", "NDIS can fund supports that complement school education", "Australian Disability Clearinghouse on Education and Training (ADCET): adcet.edu.au", "Every Student, Every School — NSW inclusive education policy", "State-based disability education units in each state/territory"] },
        { flag: "🇮🇱", country: "Israel", system: "Special Education Law (1988)", desc: "Israel's Special Education Law (1988) guarantees free, appropriate education for children with disabilities ages 3–21. The law emphasizes integration into mainstream settings where possible.", items: ["Special Education Law (1988) — right to education for ages 3–21", "Placement Committee (Va'adat Hashama) determines appropriate placement", "Individual Education Program (Tochnit Limudim Ishit) for each student", "Integration in mainstream schools with support (Shilluv)", "Special education schools for students with more intensive needs", "Ministry of Education Special Education Division: education.gov.il", "Yated (National Association for Children with Down Syndrome): yated.org.il"] },
        { flag: "🇨🇷", country: "Costa Rica", system: "Ley 7600 (Equal Opportunities for Persons with Disabilities)", desc: "Costa Rica's Ley 7600 (1996) guarantees equal access to education for people with disabilities. The Ministry of Education (MEP) provides special education services.", items: ["Ley 7600 — equal opportunities in education", "Centros de Educación Especial — special education centers", "Aulas Recurso — resource rooms in mainstream schools", "CNREE (National Council for Persons with Disabilities) — advocacy", "MEP Special Education Department — curriculum adaptations", "Early intervention services through CCSS and MEP"] },
      ].map(c => (
        <section key={c.country} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{c.flag} {c.country}</h2>
          <p className="text-sm font-semibold mb-2" style={{ color: HUB_COLOR }}>{c.system}</p>
          <p className="text-gray-600 mb-4 text-sm">{c.desc}</p>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <ul className="space-y-1.5">{c.items.map(i => <li key={i} className="text-sm text-gray-600 flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}</ul>
          </div>
        </section>
      ))}
      <GuideActions guideId="education-international" guideTitle="International Education Rights" guideHref="/education/international" hubName="Education Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "International Education Advocate", searchQuery: "special education advocate international", description: "Advocates who navigate international education systems" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "IEP Guide (USA)", description: "The US IEP process under IDEA.", href: "/education/iep" }, { title: "International Disability Rights", description: "UN CRPD and disability rights worldwide.", href: "/advocates/international" }, { title: "International Funding", description: "Disability funding programs worldwide.", href: "/funding/international" }, { title: "Directory — International", description: "Find disability organizations in your country.", href: "/directory" }]} />
    </HubLayout>
  );
}

