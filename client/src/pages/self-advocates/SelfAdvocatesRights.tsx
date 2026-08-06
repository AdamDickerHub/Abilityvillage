import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, CheckCircle, ChevronRight, ExternalLink, Phone } from "lucide-react";

const SA_NAV: HubNavItem[] = [
  { label: "Self-Advocates Hub", href: "/self-advocates", icon: Home },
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

export default function SelfAdvocatesRights() {
  return (
    <HubLayout hubTitle="Know Your Rights" hubTagline="Disability rights laws, protections, and how to assert them — in the USA, UK, Canada, and worldwide" hubColor={COLOR} hubBg={BG} hubIcon={Scale} navItems={SA_NAV} rootLabel="Self-Advocates Hub" rootHref="/self-advocates">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 mb-8">
        <p className="text-teal-800 text-sm leading-relaxed"><strong>Your rights are real and enforceable.</strong> Disability rights laws exist to protect you from discrimination and ensure equal access. Knowing your rights is the first step to asserting them.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Disability Rights Laws</h2>
        <div className="space-y-4">
          {[
            { law: "Americans with Disabilities Act (ADA)", region: "🇺🇸 USA", year: "1990", desc: "The most comprehensive US disability rights law. Prohibits discrimination in employment (Title I), state and local government (Title II), public accommodations (Title III), and telecommunications (Title IV). Requires reasonable accommodations.", link: "https://ada.gov" },
            { law: "Section 504 of the Rehabilitation Act", region: "🇺🇸 USA", year: "1973", desc: "Prohibits discrimination against people with disabilities in programs receiving federal funding, including schools and universities. The foundation for disability rights in education.", link: "https://hhs.gov/civil-rights/for-individuals/disability/index.html" },
            { law: "Individuals with Disabilities Education Act (IDEA)", region: "🇺🇸 USA", year: "1975/2004", desc: "Guarantees children with disabilities the right to a free appropriate public education (FAPE) in the least restrictive environment. Requires IEPs.", link: "https://sites.ed.gov/idea" },
            { law: "Equality Act 2010", region: "🇬🇧 UK", year: "2010", desc: "Protects people with disabilities from discrimination in employment, education, housing, and services. Requires 'reasonable adjustments' by employers and service providers.", link: "https://gov.uk/guidance/equality-act-2010-guidance" },
            { law: "Canadian Human Rights Act", region: "🇨🇦 Canada", year: "1977", desc: "Prohibits discrimination based on disability in federally regulated workplaces and services. Provincial human rights codes provide similar protections at the provincial level.", link: "https://chrc-ccdp.gc.ca" },
            { law: "Disability Discrimination Act 1992 / Disability Standards", region: "🇦🇺 Australia", year: "1992", desc: "Prohibits discrimination against people with disabilities in employment, education, access to premises, and provision of goods and services.", link: "https://humanrights.gov.au/our-work/disability-rights" },
            { law: "UN Convention on the Rights of Persons with Disabilities (CRPD)", region: "🌍 International", year: "2006", desc: "International treaty ratified by 185+ countries. Establishes disability rights as human rights, including the right to independent living, education, employment, and political participation.", link: "https://un.org/development/desa/disabilities/convention-on-the-rights-of-persons-with-disabilities.html" },
          ].map(l => (
            <div key={l.law} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h4 className="font-bold text-gray-900">{l.law}</h4>
                <div className="flex gap-2 shrink-0">
                  <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ backgroundColor: BG, color: COLOR }}>{l.region}</span>
                  <span className="text-xs text-gray-400 px-2 py-1">{l.year}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">{l.desc}</p>
              <a href={l.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold hover:underline" style={{ color: COLOR }}>Official resource <ExternalLink className="h-3 w-3" /></a>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Assert Your Rights</h2>
        <div className="space-y-3">
          {[
            { step: "1", title: "Document everything", desc: "Keep records of all communications, denials, and incidents. Date, time, who was involved, and what was said. Documentation is essential for any complaint or legal action." },
            { step: "2", title: "Request accommodations in writing", desc: "Always request accommodations in writing (email is fine). State your disability, the accommodation you need, and why it's needed. Keep a copy." },
            { step: "3", title: "Know the complaint process", desc: "For ADA violations: file with the DOJ, EEOC (employment), or HUD (housing). For education: file with the Office for Civil Rights (OCR). For UK: file with the Equality and Human Rights Commission." },
            { step: "4", title: "Contact a disability rights organization", desc: "Disability rights organizations provide free legal advice, advocacy, and representation. Many will help you file complaints or negotiate with employers and service providers." },
            { step: "5", title: "Consider legal action", desc: "If informal resolution fails, you may have the right to sue. Many disability rights attorneys work on contingency (no upfront cost). Contact your state's Protection & Advocacy organization for free legal help." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Disability Rights Organizations</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Disability Rights Advocates", url: "dralegal.org", desc: "National nonprofit law firm that handles landmark disability rights cases. Free legal services." },
            { name: "National Disability Rights Network", url: "ndrn.org", desc: "Network of Protection & Advocacy organizations in every state providing free legal advocacy." },
            { name: "Bazelon Center for Mental Health Law", url: "bazelon.org", desc: "Legal advocacy for people with mental health disabilities." },
            { name: "DREDF (Disability Rights Education & Defense Fund)", url: "dredf.org", desc: "Legal training, advocacy, and education on disability rights law." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="self-advocates-rights"
        guideTitle="Know Your Rights — Self-Advocates"
        guideHref="/self-advocates/rights"
        hubName="Self-Advocates Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Disability Rights Attorney", searchQuery: "disability rights attorney", description: "Attorneys specializing in ADA and disability rights law" },
          { label: "Protection & Advocacy Specialist", searchQuery: "protection advocacy disability", description: "Free legal advocates for people with disabilities" },
          { label: "Disability Rights Advocate", searchQuery: "disability rights advocate", description: "Advocates who help assert disability rights" },
        ]}
      />
    </HubLayout>
  );
}
