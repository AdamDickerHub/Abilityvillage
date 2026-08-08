/* Ability Village Advocates Page — Enhanced with Accordion, PrintShare, OrgFilter */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import AccordionList from "@/components/AccordionList";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import {
  Shield, Users, Scale, ChevronRight,
  GraduationCap, Building2, ArrowRight, Heart,
} from "lucide-react";
import SponsorPlacement from "@/components/SponsorPlacement";
import RelatedResources from "@/components/RelatedResources";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";


const navy = "oklch(0.22 0.06 240)";
const purple = "oklch(0.48 0.12 192)";
const orange = "oklch(0.72 0.15 55)";

const advocacyTypes = [
  { icon: Scale, title: "Legal Advocates", desc: "Attorneys and paralegals specializing in disability law — ADA compliance, SSI/SSDI appeals, housing discrimination, and employment rights.", color: purple },
  { icon: GraduationCap, title: "IEP & Education Advocates", desc: "Specialists who attend IEP meetings, review evaluations, and fight for appropriate educational placements and services for children with disabilities.", color: orange },
  { icon: Shield, title: "Disability Rights Advocates", desc: "Professionals and volunteers who advocate for systemic change — fighting discrimination, promoting inclusion, and holding institutions accountable.", color: purple },
  { icon: Building2, title: "Benefits Advocates", desc: "Experts who help individuals navigate SSI, SSDI, Medicaid, housing benefits, and other government programs — maximizing entitlements and appealing denials.", color: orange },
  { icon: Heart, title: "Healthcare Advocates", desc: "Patient advocates who help individuals with disabilities navigate complex medical systems, insurance denials, and treatment decisions.", color: purple },
  { icon: Users, title: "Self-Advocacy Coaches", desc: "Coaches who teach people with disabilities to advocate for themselves — building communication skills, confidence, and knowledge of their rights.", color: orange },
];

const keyLaws = [
  { label: "Americans with Disabilities Act (ADA)", badge: "🇺🇸 USA · 1990/2008", desc: "Prohibits discrimination against people with disabilities in employment, public accommodations, transportation, and government services. Titles I–V cover different sectors. Visit ada.gov for full text and guidance." },
  { label: "Individuals with Disabilities Education Act (IDEA)", badge: "🇺🇸 USA · 1975/2004", desc: "Guarantees children with disabilities a free appropriate public education (FAPE) in the least restrictive environment, with an Individualized Education Program (IEP). Covers ages 3–21." },
  { label: "Section 504 of the Rehabilitation Act", badge: "🇺🇸 USA · 1973", desc: "Prohibits disability discrimination in programs receiving federal funding — applies to schools, universities, and healthcare providers. Broader than IDEA; covers any physical or mental impairment that substantially limits a major life activity." },
  { label: "Accessibility for Ontarians with Disabilities Act (AODA)", badge: "🇨🇦 Canada · 2005", desc: "Ontario law requiring organizations to identify, remove, and prevent barriers for people with disabilities across customer service, employment, and public spaces. Full compliance required by 2025." },
  { label: "Equality Act 2010", badge: "🇬🇧 UK · 2010", desc: "UK law protecting people with disabilities from discrimination in employment, education, housing, and services. Requires reasonable adjustments by employers and service providers. Disability is one of 9 protected characteristics." },
  { label: "UN Convention on the Rights of Persons with Disabilities (CRPD)", badge: "🌍 International · 2006", desc: "International human rights treaty ratified by 185+ countries, establishing the rights of people with disabilities and obligations of signatory states. Covers education, employment, health, and political participation." },
];

const iepGuide = [
  { step: "1", title: "Request an Evaluation", desc: "Parents can request a special education evaluation in writing at any time. The school has 60 days to respond (varies by state). You do not need a doctor's referral." },
  { step: "2", title: "Attend the IEP Meeting", desc: "You have the right to attend, bring an advocate, record the meeting (check state law), and disagree with proposed placements. Request an agenda in advance." },
  { step: "3", title: "Review the IEP Document", desc: "Check that goals are measurable, services are specific, placement is appropriate, and accommodations are clearly listed. You have 10 days to review before signing." },
  { step: "4", title: "Exercise Your Rights", desc: "You can request changes, refuse consent for evaluations, file a state complaint, or request mediation or due process. Keep copies of all correspondence." },
];

const advocacyOrganizations: OrgItem[] = [
  { name: "Disability Rights Advocates (DRA)", region: "🇺🇸 USA — California", desc: "National nonprofit law firm fighting for the rights of people with all types of disabilities through impact litigation.", url: "https://dralegal.org", tags: ["Legal", "Litigation"] },
  { name: "National Disability Rights Network (NDRN)", region: "🇺🇸 USA — DC", desc: "Largest voluntary membership organization of disability rights agencies in the US — Protection & Advocacy systems in every state.", url: "https://ndrn.org", tags: ["P&A", "National"] },
  { name: "Council of Parent Attorneys and Advocates (COPAA)", region: "🇺🇸 USA — DC", desc: "National organization of attorneys, advocates, and parents protecting the legal and civil rights of students with disabilities.", url: "https://copaa.org", tags: ["IEP", "Education"] },
  { name: "Disability Rights UK", region: "🇬🇧 UK — England", desc: "UK's leading disability charity run by and for disabled people — policy, legal rights, and individual advocacy support.", url: "https://disabilityrightsuk.org", tags: ["Rights", "Policy"] },
  { name: "ARCH Disability Law Centre", region: "🇨🇦 Canada", desc: "Ontario-based legal clinic providing legal services, advocacy, and education to people with disabilities.", url: "https://archdisabilitylaw.ca", tags: ["Legal", "Ontario"] },
  { name: "European Disability Forum (EDF)", region: "🇪🇺 Europe", desc: "European umbrella organization representing 100+ million people with disabilities — EU policy advocacy and CRPD implementation.", url: "https://edf-feph.org", tags: ["EU", "Policy"] },
];

export default function AdvocatesPage() {
  return (
    <>
      <SEO
        title="Disability Advocates & Legal Rights Hub"
        description="Disability rights advocates, IEP specialists, and legal aid. Know your rights under ADA, IDEA, and international disability law."
        url="/advocates"
        keywords="disability rights advocacy, IEP advocate, ADA rights, disability legal aid, IDEA rights"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What does the ADA protect and who does it cover?", "acceptedAnswer": { "@type": "Answer", "text": "The Americans with Disabilities Act (ADA) prohibits discrimination against people with disabilities in employment (Title I), state and local government services (Title II), and public accommodations (Title III). It covers people with physical or mental impairments that substantially limit a major life activity." } },
            { "@type": "Question", "name": "How do I file an ADA complaint?", "acceptedAnswer": { "@type": "Answer", "text": "File with the U.S. Department of Justice (ADA.gov) for Title II/III violations, the EEOC (eeoc.gov) for employment discrimination, or the U.S. Department of Education's Office for Civil Rights for school-related violations. Complaints are free. You have 180 days from the discriminatory act to file with the EEOC." } },
            { "@type": "Question", "name": "What is IDEA and what rights does it give families?", "acceptedAnswer": { "@type": "Answer", "text": "IDEA (Individuals with Disabilities Education Act) guarantees children with disabilities ages 3-21 a free appropriate public education (FAPE) in the least restrictive environment (LRE). It gives parents the right to participate in all decisions, receive prior written notice, request independent evaluations, and dispute decisions through mediation or due process." } }
          ]
        }}
      />
    <PageLayout section="community"
      title="Advocates & Legal Rights"
      subtitle="Disability rights advocates, IEP specialists, legal aid, and organizations fighting for inclusion and equality across the USA, Canada, UK, and Europe."
      heroImage="/manus-storage/section-advocates_a6dce518.jpg"
      heroColor="oklch(0.48 0.12 192)"
      badge="Legal · IEP · Rights · Policy"
      breadcrumb={[{ label: "Advocates", href: "/advocates" }]}
    >
      <div className="py-16">
        <div className="container space-y-20">

          {/* TYPES OF ADVOCATES */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Types of Advocacy</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              What Kind of Advocate Do You Need?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Advocacy takes many forms. Understanding the type of support you need is the first step to finding the right advocate.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {advocacyTypes.map(({ icon: Icon, title, desc, color }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${color}15` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* KEY LAWS — ACCORDION */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: purple }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: purple }}>Know Your Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Key Disability Laws by Country
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              Understanding the legal framework is the foundation of effective advocacy. Tap any law to expand its details.
            </p>
            <AccordionList items={keyLaws} accentColor={purple} showCheck={false} />
          </section>

          {/* IEP GUIDE — with PrintShareBar */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Education Rights</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                IEP Advocacy: A Parent's Guide
              </h2>
              <PrintShareBar title="IEP Advocacy: A Parent's Guide" accentColor={purple} />
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              The IEP process can be overwhelming. Here's a simplified roadmap to advocating effectively for your child's education.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {iepGuide.map(({ step, title, desc }) => (
                <div key={step} className="bg-white rounded-xl p-5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm mb-3" style={{ backgroundColor: purple }}>{step}</div>
                  <h3 className="font-bold text-gray-900 mb-2 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link href="/directory?q=iep+advocate" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: purple }}>
                Find an IEP Advocate <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="https://copaa.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 font-semibold text-sm transition-colors hover:bg-white" style={{ borderColor: purple, color: purple }}>
                COPAA Directory
              </a>
            </div>
          </section>

                    <RelatedResources
            currentPage="advocates"
            topicTags={["legal", "iep", "rights", "advocacy", "disability", "education", "policy"]}
            accentColor="oklch(0.48 0.12 192)"
          />
          {/* ORGANIZATIONS — with OrgFilterBar */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: purple }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: purple }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Disability Rights Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              These organizations provide legal representation, policy advocacy, and direct support to people with disabilities and their families.
            </p>
            <OrgFilterBar orgs={advocacyOrganizations} accentColor={purple} />
          </section>

          {/* DIRECTORY LINKS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Find Local Help</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find an Advocate Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Disability Rights Attorneys", href: "/directory?q=disability+rights+attorney", icon: Scale },
                { label: "IEP & Education Advocates", href: "/directory?q=iep+education+advocate", icon: GraduationCap },
                { label: "Benefits Counselors", href: "/directory?q=disability+benefits+counselor", icon: Shield },
                { label: "Legal Aid Organizations", href: "/directory?q=disability+legal+aid", icon: Building2 },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.48_0.12_192)] bg-white hover:bg-[oklch(0.97_0.02_192)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                    <Icon className="h-4 w-4" style={{ color: purple }} />
                  </div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" />
                </Link>
              ))}
            </div>
          </section>

          
      <PeopleAlsoAsk
        accentColor="oklch(0.48 0.12 192)"
        items={[
        { question: "What does the ADA protect and who does it cover?", answer: "The Americans with Disabilities Act (ADA) prohibits discrimination against people with disabilities in employment (Title I), state and local government services (Title II), and public accommodations (Title III). It covers people with physical or mental impairments that substantially limit a major life activity, including those with a history of disability." },
        { question: "How do I file an ADA complaint?", answer: "File with the U.S. Department of Justice (ADA.gov) for Title II/III violations, the EEOC (eeoc.gov) for employment discrimination, or the U.S. Department of Education's Office for Civil Rights for school-related violations. Complaints are free. You have 180 days from the discriminatory act to file with the EEOC." },
        { question: "What is a disability rights advocate and how do I find one?", answer: "A disability rights advocate helps individuals navigate systems, understand their rights, and resolve disputes with schools, employers, or government agencies. Find advocates through your state's Protection & Advocacy organization (every state has one), legal aid societies, or the Disability Rights Advocates organization." },
        { question: "What is IDEA and what rights does it give families?", answer: "IDEA (Individuals with Disabilities Education Act) guarantees children with disabilities ages 3–21 a free appropriate public education (FAPE) in the least restrictive environment (LRE). It gives parents the right to participate in all decisions, receive prior written notice, request independent evaluations, and dispute decisions through mediation or due process." },
        ]}
      />
      {/* CTA */}
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.40 0.12 192) 100%)" }}>
            <Scale className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Know Your Rights. Fight for Them.
            </h3>
            <p className="text-teal-100 text-lg mb-8 max-w-xl mx-auto">
              Disability rights are civil rights. Ability Village connects you with the advocates, attorneys, and organizations who will stand in your corner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=disability+advocate" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: orange }}>
                Find an Advocate →
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Our Team
            </Link>
          </div>
        </section>

        {/* Resource Pack CTA */}
        <section className="py-10 text-center" style={{ backgroundColor: "oklch(0.45 0.14 260)" }}>
          <div className="container max-w-2xl">
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Take It With You</h2>
            <p className="text-white/80 mb-5">Download our free printable resource pack — key rights, benefits, contacts, and action steps on one page.</p>
            <a href="/advocates/resource-pack" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white font-semibold text-sm shadow-lg hover:bg-gray-50 transition-all" style={{ color: "oklch(0.45 0.14 260)" }}>
              🖨️ Get the Advocates & Legal Resource Pack
            </a>
          </div>
        </section>

      </div>
    </div>
    <div className="container pb-10">
      <SponsorPlacement
        context="Advocates & Legal"
        targetAudience="families seeking disability attorneys, legal aid, and advocacy services"
        variant="banner"
      />
    </div>
    </PageLayout>
    </>
  );
}
