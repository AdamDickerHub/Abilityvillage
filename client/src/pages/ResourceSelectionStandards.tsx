import { Link } from "wouter";
import { Accessibility, ArrowRight, CheckCircle2, ExternalLink, HeartHandshake, Scale, UsersRound } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";

const principles = [
  {
    icon: UsersRound,
    title: "Community voice and meaningful choice",
    description: "When a topic concerns a disability community, we seek relevant autistic-led, disability-led, self-advocacy, caregiver, and family perspectives instead of allowing one large organization to be the default voice.",
  },
  {
    icon: Accessibility,
    title: "Dignity, autonomy, and access",
    description: "We favor resources that support accessibility, communication, independence, practical problem-solving, and quality of life. We do not frame neurodivergence as something that must be eliminated.",
  },
  {
    icon: Scale,
    title: "Scope and source fit",
    description: "We match the source to the question: public agencies for rights and programs, professional bodies for practice-specific information, and community organizations for peer and lived-experience support.",
  },
  {
    icon: HeartHandshake,
    title: "Practical help without implied endorsement",
    description: "A contextual link may be useful for a narrow purpose without representing Ability Village’s overall recommendation. Featured resources are selected deliberately; size, funding, or search rank alone are not a reason to feature an organization.",
  },
];

const perspectives = [
  {
    name: "Autistic Self Advocacy Network",
    role: "Autistic-led policy and self-advocacy",
    description: "ASAN describes itself as an autistic-led national nonprofit focused on policy advocacy.",
    href: "https://autisticadvocacy.org/",
  },
  {
    name: "CommunicationFIRST",
    role: "Communication and AAC civil rights",
    description: "CommunicationFIRST describes leadership centered on people with communication-related disabilities and other disabilities.",
    href: "https://communicationfirst.org/aboutus/",
  },
  {
    name: "DREDF",
    role: "Disability civil-rights information",
    description: "DREDF describes itself as a civil-rights law and policy center directed by people with disabilities and parents of children with disabilities.",
    href: "https://dredf.org/",
  },
  {
    name: "ADA.gov",
    role: "Federal disability-rights guidance",
    description: "Use the U.S. Department of Justice guide for an overview of federal disability-rights laws and agencies.",
    href: "https://www.ada.gov/resources/disability-rights-guide/",
  },
];

export default function ResourceSelectionStandards() {
  return <>
    <SEO
      title="How Ability Village Selects Resources"
      description="Learn how Ability Village distinguishes useful contextual links from featured resource recommendations and prioritizes dignity, autonomy, accessibility, community voice, and practical support."
      url="/resource-standards"
      breadcrumbs={[{ name: "Resources", url: "https://abilityvillage.com/resources" }, { name: "How we select resources", url: "https://abilityvillage.com/resource-standards" }]}
    />
    <Header />
    <main className="min-h-screen pt-[88px]">
      <section className="border-b border-blue-950 py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.20 0.10 260), oklch(0.37 0.11 260))" }}>
        <div className="container max-w-5xl">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/75" aria-label="Breadcrumb"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/resources" className="hover:text-white">Resources</Link><span>/</span><span className="text-white">How we select resources</span></nav>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">Ability Village editorial standard</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>How we select and present resources</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">Ability Village is designed to help people find practical support while respecting dignity, autonomy, communication differences, and the lived experience of disabled people. We do not treat a large name, funding level, or search ranking as an automatic reason to feature an organization.</p>
        </div>
      </section>

      <div className="container max-w-5xl py-10 md:py-14">
        <section className="border-y border-slate-200 py-8" aria-labelledby="link-boundary-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">A clear boundary</p>
          <h2 id="link-boundary-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A link can be useful without being an Ability Village recommendation</h2>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed text-slate-700">Some pages point to a specific government service, professional standard, or narrowly relevant tool. That does not mean Ability Village endorses every position, program, or message associated with the organization behind that link. When we label a resource as featured or recommended, we apply the selection principles below.</p>
        </section>

        <section className="mt-12" aria-labelledby="principles-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">What we look for</p>
          <h2 id="principles-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Resource-selection principles</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">{principles.map(({ icon: Icon, title, description }) => <article key={title} className="border border-slate-200 bg-white p-6"><Icon className="h-6 w-6 text-blue-800" aria-hidden="true" /><h3 className="mt-4 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3><p className="mt-2 leading-relaxed text-slate-700">{description}</p></article>)}</div>
        </section>

        <section className="mt-12 border-y border-slate-200 py-8" aria-labelledby="perspectives-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Multiple perspectives matter</p>
          <h2 id="perspectives-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Examples of sources we may prioritize by purpose</h2>
          <p className="mt-3 max-w-4xl leading-relaxed text-slate-700">The organizations below are examples of the kinds of perspectives and authority we consider. They are not a complete list, and a person’s needs, location, and preferences should guide their choices.</p>
          <div className="mt-6 grid gap-3 md:grid-cols-2">{perspectives.map((source) => <a key={source.name} href={source.href} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between border border-slate-200 bg-white p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"><div><p className="font-bold text-slate-900 group-hover:text-blue-800">{source.name}</p><p className="mt-1 text-sm font-semibold text-blue-800">{source.role}</p><p className="mt-2 text-sm leading-relaxed text-slate-600">{source.description}</p></div><ExternalLink className="ml-3 mt-1 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" /></a>)}</div>
        </section>

        <section className="mt-12 border border-blue-200 bg-blue-50 p-6 md:p-8" aria-labelledby="feedback-heading"><CheckCircle2 className="h-6 w-6 text-blue-800" aria-hidden="true" /><h2 id="feedback-heading" className="mt-3 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Help us improve this list</h2><p className="mt-2 max-w-3xl leading-relaxed text-slate-700">If a resource is inaccurate, inaccessible, no longer useful, or inconsistent with these principles, please tell us. We welcome specific suggestions for autistic-led, disability-led, civil-rights, caregiver, communication, independence, accessibility, and practical-support resources.</p><Link href="/contact?type=resource" className="mt-5 inline-flex items-center gap-2 bg-blue-900 px-5 py-3 text-sm font-bold text-white">Suggest a resource or correction <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></section>
      </div>
    </main>
    <Footer />
  </>;
}
