import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, CheckCircle, ExternalLink } from "lucide-react";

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

export default function AdvocatesADA() {
  return (
    <HubLayout hubTitle="ADA / Section 504 / IDEA" hubTagline="Understanding the three core US disability rights laws and how they protect you" hubColor={COLOR} hubBg={BG} hubIcon={Scale} navItems={ADV_NAV} rootLabel="Advocates & Legal Hub" rootHref="/advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Three federal laws form the foundation of disability rights in the United States. Understanding how they work together — and where each one applies — is essential for effective advocacy.</p>
      </div>

      {[
        {
          law: "Americans with Disabilities Act (ADA)", year: "1990", color: COLOR,
          overview: "The most comprehensive US disability rights law. Prohibits discrimination against people with disabilities in employment, state and local government, public accommodations, commercial facilities, transportation, and telecommunications.",
          titles: [
            { title: "Title I — Employment", desc: "Prohibits discrimination by employers with 15+ employees. Requires reasonable accommodations. Enforced by the EEOC." },
            { title: "Title II — State & Local Government", desc: "Requires state and local governments to make programs and services accessible. Covers public schools, courts, parks, and transportation." },
            { title: "Title III — Public Accommodations", desc: "Requires businesses open to the public (restaurants, hotels, theaters, stores) to be accessible and provide equal service." },
            { title: "Title IV — Telecommunications", desc: "Requires telephone and TV companies to provide relay services for people with hearing and speech disabilities." },
          ],
          howToFile: "File ADA complaints with the DOJ (justice.gov/ada), EEOC (eeoc.gov), or HUD (hud.gov) depending on the type of violation.",
          link: "https://ada.gov"
        },
        {
          law: "Section 504 of the Rehabilitation Act", year: "1973", color: "oklch(0.50 0.14 140)",
          overview: "Prohibits discrimination against people with disabilities in programs and activities receiving federal financial assistance. This includes public schools, universities, hospitals, and other federally funded programs.",
          titles: [
            { title: "Schools (K-12)", desc: "Students with disabilities who don't qualify for an IEP under IDEA may qualify for a 504 Plan, which provides accommodations and modifications." },
            { title: "Higher Education", desc: "Colleges and universities must provide reasonable accommodations for students with disabilities. Students must self-identify to the disability services office." },
            { title: "Healthcare", desc: "Hospitals and healthcare providers receiving federal funding must provide accessible services and effective communication." },
            { title: "Employment (Federal)", desc: "Federal agencies and federal contractors must provide reasonable accommodations and cannot discriminate based on disability." },
          ],
          howToFile: "File Section 504 complaints with the Office for Civil Rights (OCR) at the Department of Education (ed.gov/ocr) for education issues.",
          link: "https://hhs.gov/civil-rights/for-individuals/disability/index.html"
        },
        {
          law: "Individuals with Disabilities Education Act (IDEA)", year: "1975/2004", color: "oklch(0.55 0.15 30)",
          overview: "Guarantees children with disabilities (ages 3-21) the right to a free appropriate public education (FAPE) in the least restrictive environment (LRE). Requires individualized education programs (IEPs) and early intervention services.",
          titles: [
            { title: "Part C — Early Intervention (Ages 0-3)", desc: "Provides early intervention services for infants and toddlers with disabilities. Services are provided in natural environments (home, childcare). Families receive an IFSP (Individualized Family Service Plan)." },
            { title: "Part B — Special Education (Ages 3-21)", desc: "Provides special education and related services for eligible students. Schools must develop an IEP for each eligible student. Parents are equal members of the IEP team." },
            { title: "Key IDEA Rights", desc: "Right to FAPE, LRE, IEP, procedural safeguards, independent evaluation, prior written notice, and dispute resolution." },
            { title: "Transition Services", desc: "IEPs must include transition planning for post-secondary education, employment, and independent living starting at age 14-16." },
          ],
          howToFile: "File IDEA complaints with your state education agency. File due process requests through your school district.",
          link: "https://sites.ed.gov/idea"
        },
      ].map(law => (
        <section key={law.law} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{law.law}</h2>
          <p className="text-sm text-gray-500 mb-3">Enacted {law.year}</p>
          <p className="text-gray-700 mb-4">{law.overview}</p>
          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            {law.titles.map(t => (
              <div key={t.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-1">{t.title}</h4>
                <p className="text-sm text-gray-600">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-600">{law.howToFile}</span>
            <a href={law.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold shrink-0 hover:underline" style={{ color: COLOR }}>Official site <ExternalLink className="h-3 w-3" /></a>
          </div>
        </section>
      ))}

      <GuideActions
        guideId="advocates-ada-504-idea"
        guideTitle="ADA / Section 504 / IDEA Guide"
        guideHref="/advocates/ada"
        hubName="Advocates & Legal Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Disability Rights Attorney", searchQuery: "disability rights attorney ADA", description: "Attorneys specializing in ADA and disability rights law" },
          { label: "Special Education Attorney", searchQuery: "special education attorney IDEA", description: "Attorneys specializing in IDEA and special education law" },
          { label: "Protection & Advocacy Specialist", searchQuery: "protection advocacy disability", description: "Free legal advocates for people with disabilities" },
        ]}
      />
    </HubLayout>
  );
}
