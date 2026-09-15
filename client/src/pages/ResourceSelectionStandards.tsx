import { Link } from "wouter";
import { ArrowRight, CheckCircle2, HeartHandshake, Scale, UsersRound, Waypoints } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";

const corePrinciples = [
  "Disabled people deserve dignity, respect, safety, and equal opportunity.",
  "Disabled and neurodivergent people should have meaningful voices in decisions that affect their lives.",
  "Families and caregivers deserve practical, accurate, and supportive information.",
  "Disability and neurodivergence should not automatically be framed as conditions that must be eliminated or \"fixed.\"",
  "Communication differences should be respected and supported, with access to multiple appropriate methods of communication.",
  "Accessibility should be built into environments, technology, education, employment, healthcare, and community systems whenever possible.",
  "Support should improve quality of life while respecting autonomy, identity, choice, and individual preferences.",
  "No single organization, treatment philosophy, professional discipline, or advocacy group should automatically be treated as representing an entire disability community.",
];

const reviewStandards = [
  {
    number: "01",
    title: "Community representation",
    body: "We consider whether people from the community an organization represents have meaningful roles in leadership, governance, advisory work, program development, or decision-making. Whenever possible, we prioritize disability-led and neurodivergent-led organizations alongside organizations serving parents, families, caregivers, educators, and professionals.",
  },
  {
    number: "02",
    title: "Respect and dignity",
    body: "We consider whether current messaging treats disabled and neurodivergent people with dignity. Resources that rely heavily on fear, shame, stigma, dehumanizing language, or portray disability primarily as a tragedy receive additional scrutiny.",
  },
  {
    number: "03",
    title: "Autonomy and choice",
    body: "We favor resources that respect autonomy, communication preferences, personal goals, identity, and individual choices. We seek options rather than a single philosophy, treatment, intervention, or approach presented as right for everyone.",
  },
  {
    number: "04",
    title: "Practical value",
    body: "We consider whether a resource offers genuinely useful help, such as financial assistance, crisis support, education, employment, housing, communication, accessibility, caregiver support, civil-rights information, healthcare information, community programs, research, training, assistive technology, or independent-living resources.",
  },
  {
    number: "05",
    title: "Accuracy and transparency",
    body: "Organizations should make reasonable efforts to provide accurate, current information and distinguish facts, research, opinions, advocacy positions, and commercial interests. Potential conflicts, sponsorship arrangements, commercial relationships, or significant limitations should be disclosed when relevant.",
  },
  {
    number: "06",
    title: "History and organizational conduct",
    body: "History may inform whether an organization receives prominent endorsement or trusted-resource status. Organizations can evolve, but a terminology or public-messaging change alone may not establish trust. We may consider leadership, governance, community representation, programs, funding priorities, acknowledgments, practices, and sustained commitment to new principles.",
  },
  {
    number: "07",
    title: "Consistency of values",
    body: "Trust is based on demonstrated conduct and useful work, not only branding, public relations, size, visibility, or popularity. We consider whether an organization’s actions consistently reflect the values expressed in its public communications.",
  },
];

const inclusionLevels = [
  ["Recommended organization", "An organization that demonstrates strong alignment with Ability Village principles and provides significant value to the communities we serve."],
  ["Recommended resource", "A specific guide, tool, program, article, service, research resource, or other offering Ability Village believes is useful. Recommending a specific resource does not necessarily endorse every position, program, statement, or activity of the organization that produced it."],
  ["Additional resource", "An organization or resource that may be useful to some visitors without implying broad organizational endorsement by Ability Village."],
  ["Multiple perspectives", "For subjects with reasonable disagreement, we make reasonable efforts to present more than one credible perspective so visitors can understand their options and make informed decisions."],
];

const perspectives = [
  "Disabled and neurodivergent individuals and self-advocates",
  "Disability-led organizations",
  "Parents and caregivers",
  "Educators, researchers, and healthcare professionals",
  "Communication and accessibility specialists",
  "Civil-rights, disability-rights, and practical-support organizations",
];

export default function ResourceSelectionStandards() {
  return <>
    <SEO
      title="Resource Recommendation & Organizational Alignment Policy | Ability Village"
      description="Read Ability Village’s policy for selecting, presenting, reviewing, and contextualizing organizations and resources with dignity, autonomy, community voice, and practical value."
      url="/resource-standards"
      breadcrumbs={[
        { name: "Resources", url: "https://abilityvillage.com/resources" },
        { name: "Resource Alignment Policy", url: "https://abilityvillage.com/resource-standards" },
      ]}
    />
    <Header />
    <main className="min-h-screen pt-[88px]">
      <section className="border-b border-blue-950 py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.20 0.10 260), oklch(0.37 0.11 260))" }}>
        <div className="container max-w-5xl">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/75" aria-label="Breadcrumb"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/resources" className="hover:text-white">Resources</Link><span>/</span><span className="text-white">Resource Alignment Policy</span></nav>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">Ability Village policy</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>Resource Recommendation &amp; Organizational Alignment Policy</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">Our standard for presenting practical, trustworthy, respectful, and useful organizations, programs, services, and resources.</p>
        </div>
      </section>

      <article className="container max-w-5xl py-10 md:py-14">
        <section className="border-y border-slate-200 py-8" aria-labelledby="purpose-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Purpose</p>
          <h2 id="purpose-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>The people using Ability Village come first</h2>
          <div className="mt-4 max-w-4xl space-y-4 text-lg leading-relaxed text-slate-700">
            <p>Ability Village exists to help disabled people, neurodivergent individuals, families, caregivers, educators, professionals, and communities find practical, trustworthy, respectful, and useful information.</p>
            <p>The organizations, programs, services, and resources featured on Ability Village can influence the decisions people make. Inclusion must be thoughtful and never based solely on an organization’s size, name recognition, funding, search-engine visibility, or popularity.</p>
            <p>Our goal is not to determine which organizations are universally “good” or “bad.” Our goal is to determine whether a particular organization or resource is appropriate for Ability Village and useful to the people we serve.</p>
          </div>
        </section>

        <section className="mt-14 grid gap-10 border-y border-slate-200 py-10 md:grid-cols-[auto_minmax(0,1fr)]" aria-labelledby="support-philosophy-heading">
          <Waypoints className="h-8 w-8 text-blue-800" aria-hidden="true" />
          <div><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Our support philosophy</p><h2 id="support-philosophy-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Support begins with the whole person</h2><div className="mt-4 max-w-4xl space-y-4 text-lg leading-relaxed text-slate-700"><p>At Ability Village, we believe support should begin with understanding the whole person—not just a diagnosis, disability, behavior, military status, trauma history, or life circumstance. We connect individuals, families, caregivers, veterans, service members, educators, professionals, and communities with practical, trustworthy, respectful, and accessible resources that can help them move forward.</p><p>We believe every person deserves dignity, safety, meaningful choice, and communication that is respected. Support should be individualized rather than one-size-fits-all, and behavior should be understood in context, including possible medical, sensory, emotional, communication, environmental, or trauma-related needs.</p></div></div>
        </section>

        <section className="mt-14" aria-labelledby="whole-person-support-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Supporting the whole person</p><h2 id="whole-person-support-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>No wrong door should be a dead end</h2><div className="mt-5 grid gap-8 border-y border-slate-200 py-7 md:grid-cols-2"><div><p className="leading-relaxed text-slate-700">People may be navigating education, healthcare, disability services, transportation, financial assistance, caregiving, employment, housing, and community support at the same time. Veterans and military families may also be navigating civilian transition, benefits, disability, family change, healthcare, social connection, or purpose after service.</p><p className="mt-4 font-semibold text-slate-900">Ability Village uses a <span className="text-blue-900">No Wrong Door approach</span>: people should not have to know exactly where to start before they can begin finding help.</p></div><div><p className="font-semibold text-slate-900">Whenever possible, our resources explain:</p><ul className="mt-3 space-y-2 leading-relaxed text-slate-700"><li>What a resource does and who it may help.</li><li>How to access it and what questions to ask.</li><li>What documents or information may be useful.</li><li>What alternatives may exist and what to do next.</li></ul><p className="mt-4 leading-relaxed text-slate-700">Our goal is practical help, not simply a list of places to call.</p></div></div><p className="mt-6 max-w-4xl text-lg font-semibold leading-relaxed text-slate-900">Ability Village exists to help people find the resources, information, support, and opportunities they need to build the life that works for them—not to tell them who they should become.</p>
        </section>

        <section className="mt-12" aria-labelledby="core-principles-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Our core principles</p>
          <h2 id="core-principles-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>What we want our recommendations to stand behind</h2>
          <div className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">{corePrinciples.map((principle) => <div key={principle} className="flex gap-3 border-t border-slate-200 pt-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" aria-hidden="true" /><p className="leading-relaxed text-slate-700">{principle}</p></div>)}</div>
          <p className="mt-6 max-w-4xl leading-relaxed text-slate-700">These principles are intended to remain consistent regardless of changing social, political, organizational, or media trends.</p>
        </section>

        <section className="mt-14 border-y border-slate-200 py-10" aria-labelledby="inclusion-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Resource inclusion standard</p>
          <h2 id="inclusion-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>What we consider before a prominent recommendation</h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-slate-700">Before Ability Village prominently recommends, profiles, partners with, or identifies an organization as a trusted resource, we consider the following areas.</p>
          <ol className="mt-8 divide-y divide-slate-200">{reviewStandards.map(({ number, title, body }) => <li key={number} className="grid gap-4 py-6 md:grid-cols-[72px_1fr]"><p className="font-mono text-sm font-bold tracking-widest text-blue-800">{number}</p><div><h3 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3><p className="mt-2 max-w-4xl leading-relaxed text-slate-700">{body}</p></div></li>)}</ol>
        </section>

        <section className="mt-14" aria-labelledby="levels-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Different levels of inclusion</p>
          <h2 id="levels-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A mention is not automatically an endorsement</h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-slate-700">Resources may be presented in different ways. We distinguish a useful contextual link from an Ability Village recommendation or organizational endorsement.</p>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">{inclusionLevels.map(([title, body]) => <section key={title} className="py-6"><h3 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3><p className="mt-2 max-w-4xl leading-relaxed text-slate-700">{body}</p></section>)}</div>
        </section>

        <section className="mt-14 grid gap-10 border-y border-slate-200 py-10 md:grid-cols-2" aria-labelledby="controversy-heading">
          <div><HeartHandshake className="h-7 w-7 text-blue-800" aria-hidden="true" /><p className="mt-4 text-sm font-semibold uppercase tracking-widest text-blue-800">Organizations with significant community controversy</p><h2 id="controversy-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A specific resource can be evaluated separately</h2><p className="mt-4 leading-relaxed text-slate-700">Ability Village may include a useful resource from an organization that has been the subject of significant criticism or disagreement. In those situations, we evaluate the specific resource separately from whether the organization should be presented as preferred or trusted.</p></div>
          <div className="border-l-0 border-slate-200 pl-0 md:border-l md:pl-10"><p className="font-semibold text-slate-900">Where appropriate, we may:</p><ul className="mt-4 space-y-3 text-slate-700"><li>Link directly to a useful resource without prominently promoting the organization.</li><li>Present alternatives from disability-led or community-led organizations.</li><li>Provide brief context when it helps visitors make informed decisions.</li><li>Avoid language implying endorsement of all activities or positions.</li><li>Periodically review whether continued inclusion remains appropriate.</li></ul></div>
        </section>

        <section className="mt-14" aria-labelledby="perspectives-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Representation of different perspectives</p>
          <h2 id="perspectives-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Disability communities are not monolithic</h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-slate-700">There can be legitimate differences of opinion among disabled individuals, neurodivergent people, families, caregivers, educators, researchers, healthcare professionals, advocates, and service providers. We make reasonable efforts to reflect these perspectives instead of allowing one large or prominent organization to become the default voice for a community.</p>
          <div className="mt-6 grid gap-x-10 gap-y-3 border-t border-slate-200 pt-6 md:grid-cols-2">{perspectives.map((perspective) => <div key={perspective} className="flex gap-3"><UsersRound className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" aria-hidden="true" /><p className="leading-relaxed text-slate-700">{perspective}</p></div>)}</div>
          <p className="mt-6 max-w-4xl font-semibold leading-relaxed text-slate-900">No single organization should automatically be presented as speaking for an entire disability, diagnosis, condition, or community.</p>
        </section>

        <section id="sponsorship-disclosure" className="mt-14 grid gap-10 border-y border-slate-200 py-10 md:grid-cols-2" aria-labelledby="partnerships-heading">
          <div><Scale className="h-7 w-7 text-blue-800" aria-hidden="true" /><p className="mt-4 text-sm font-semibold uppercase tracking-widest text-blue-800">Partnerships and sponsorships</p><h2 id="partnerships-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A higher standard for formal relationships</h2><p className="mt-4 leading-relaxed text-slate-700">A higher standard applies when Ability Village enters a formal partnership, sponsorship, promotional arrangement, or another relationship that could reasonably be interpreted as organizational endorsement.</p></div>
          <div className="border-l-0 border-slate-200 pl-0 md:border-l md:pl-10"><p className="font-semibold text-slate-900">Before entering such a relationship, we consider:</p><p className="mt-3 leading-relaxed text-slate-700">Alignment with our principles, reputation in relevant communities, accessibility practices, community representation, conflicts of interest, financial relationships, historical concerns, current practices, and the potential impact on visitor trust.</p><p className="mt-4 font-semibold leading-relaxed text-slate-900">Financial support or sponsorship never automatically guarantees editorial endorsement or preferred resource status.</p><p className="mt-4 leading-relaxed text-slate-700">When an approved paid placement appears, Ability Village labels it as sponsored on that exact page. The disclosure states that payment does not determine editorial recommendations, featured-resource selection, or the surrounding editorial content.</p></div>
        </section>

        <section className="mt-14 border border-blue-200 bg-blue-50 p-6 md:p-8" aria-labelledby="feedback-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Community feedback, periodic review &amp; editorial independence</p>
          <h2 id="feedback-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Our credibility depends on continued care</h2>
          <div className="mt-4 max-w-4xl space-y-4 leading-relaxed text-slate-700"><p>Ability Village welcomes feedback from disabled individuals, neurodivergent people, families, caregivers, professionals, advocates, and community organizations. Concerns are reviewed respectfully and based on evidence whenever possible. One complaint does not automatically result in removal, nor does organizational popularity automatically protect a resource from review.</p><p>Organizations and resources may change. When circumstances change or better resources become available, we may add, update, reclassify, contextualize, replace, or remove resources.</p><p>Ability Village maintains editorial independence over which organizations and resources appear on the platform. No organization is entitled to inclusion because it is large, influential, financially supportive, historically established, or widely known. Our primary responsibility is to the people using Ability Village.</p></div>
          <blockquote className="mt-7 border-l-4 border-blue-800 pl-5 text-xl font-semibold leading-relaxed text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>“Does this resource genuinely help the people we serve, and does presenting it in this way reflect the principles Ability Village wants to stand behind?”</blockquote>
          <p className="mt-6 max-w-4xl leading-relaxed text-slate-700">Our credibility does not come from attaching Ability Village to the largest or best-known organizations. It comes from being thoughtful about recommendations, listening to the communities we serve, offering meaningful choices, acknowledging different perspectives, and remaining consistent about the principles that guide us.</p>
          <Link href="/resource-concerns" className="mt-6 inline-flex items-center gap-2 bg-blue-900 px-5 py-3 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2">Report a resource concern <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </section>
      </article>
    </main>
    <Footer />
  </>;
}
