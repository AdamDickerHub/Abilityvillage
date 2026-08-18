/* Ability Village Self-Advocates Page — Enhanced */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import AccordionList from "@/components/AccordionList";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import {
  Users, Shield, Star, ChevronRight, ArrowRight, Mic, Briefcase, Heart,
} from "lucide-react";
import RelatedResources from "@/components/RelatedResources";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import HubProductCollection from "@/components/HubProductCollection";
import { GuidedStartCta } from "@/components/StartWithSituation";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";


const navy = "oklch(0.22 0.06 240)";
const coral = "oklch(0.60 0.15 30)";
const teal = "oklch(0.48 0.12 192)";

const pillarsGuide = [
  { step: "1", title: "Know Yourself", desc: "Understand your disability, your strengths, your needs, and your rights. The more you know about yourself, the more effectively you can communicate your needs to others." },
  { step: "2", title: "Know Your Rights", desc: "Learn the laws that protect you: ADA, IDEA, Section 504, the Rehabilitation Act, and the UN CRPD. Knowledge of your rights is the foundation of effective advocacy." },
  { step: "3", title: "Speak Up", desc: "Practice communicating your needs clearly and confidently — in IEP meetings, at work, in healthcare settings, and in your community. Your voice is your most powerful tool." },
  { step: "4", title: "Support Others", desc: "Self-advocacy is stronger in community. Mentor others, join self-advocacy organizations, and use your experience to create change for the next generation." },
];

const keyRights = [
  { label: "Right to Make Your Own Decisions", desc: "Adults with disabilities have the right to make their own decisions about where to live, who to be in relationships with, and how to spend their money — regardless of disability. Guardianship should be a last resort." },
  { label: "Right to Accessible Information", desc: "You have the right to receive information in a format you can understand — plain language, large print, Braille, audio, or Easy Read. Request accessible formats from any government agency or service provider." },
  { label: "Right to Reasonable Accommodations", desc: "Employers, schools, and public accommodations must provide reasonable accommodations that allow you to participate equally. Accommodations are not special treatment — they are a legal right under the ADA and Section 504." },
  { label: "Right to Privacy", desc: "Your medical and disability-related information is private. Employers cannot ask about your disability before a job offer. Schools cannot share your IEP without your consent (age 18+)." },
  { label: "Right to Vote", desc: "People with disabilities have the right to vote privately and independently. Polling places must be accessible, and you can request assistance. Having a guardian does not automatically remove voting rights." },
  { label: "Right to Supported Decision-Making", desc: "Supported decision-making is an alternative to guardianship — you choose trusted people to help you understand information and make decisions, while retaining your legal rights." },
];

const workplaceAccommodations = [
  { label: "Flexible Scheduling", desc: "Modified start/end times, compressed work weeks, or remote work options for people with medical appointments, fatigue, or transportation barriers. Request through your HR department with documentation." },
  { label: "Assistive Technology", desc: "Screen readers, voice recognition software, ergonomic equipment, or captioning services. Employers must provide or fund AT unless it causes undue hardship. The Job Accommodation Network (JAN) has a free helpline: 1-800-526-7234." },
  { label: "Modified Job Duties", desc: "Reassignment of marginal (non-essential) functions that you cannot perform due to disability. Core job duties cannot be eliminated, but peripheral tasks can be redistributed." },
  { label: "Physical Workspace Modifications", desc: "Accessible parking, ramp access, adjustable desks, accessible restrooms, or quiet workspaces for sensory sensitivities. Covered under ADA Title I for employers with 15+ employees." },
  { label: "Communication Supports", desc: "Sign language interpreters, real-time captioning (CART), written instructions instead of verbal, or extended time for written responses. Required for effective communication under ADA." },
  { label: "Leave as an Accommodation", desc: "Additional leave beyond FMLA entitlement may be a reasonable accommodation. Intermittent leave for medical appointments or flare-ups is protected. Document requests in writing." },
];

const selfAdvocateOrgs: OrgItem[] = [
  { name: "Autistic Self Advocacy Network (ASAN)", region: "🇺🇸 USA — DC", desc: "Run by and for autistic people — policy advocacy, resources, and community for autistic self-advocates.", url: "https://autisticadvocacy.org", tags: ["Autism", "Self-Advocacy"] },
  { name: "Self Advocates Becoming Empowered (SABE)", region: "🇺🇸 USA — DC", desc: "National self-advocacy organization run by people with intellectual and developmental disabilities.", url: "https://sabeusa.org", tags: ["IDD", "National"] },
  { name: "National Association of the Deaf (NAD)", region: "🇺🇸 USA — Maryland", desc: "Civil rights organization for deaf and hard of hearing individuals — advocacy, legal resources, and community.", url: "https://nad.org", tags: ["Deaf", "Civil Rights"] },
  { name: "National Federation of the Blind (NFB)", region: "🇺🇸 USA — Maryland", desc: "Membership organization of blind Americans — advocacy, scholarship, and assistive technology resources.", url: "https://nfb.org", tags: ["Blind", "AT"] },
  { name: "Inclusion Europe", region: "🇪🇺 Europe", desc: "European advocacy organization for people with intellectual disabilities and their families — Easy Read resources and policy work.", url: "https://inclusion-europe.eu", tags: ["IDD", "EU"] },
  { name: "People First Canada", region: "🇨🇦 Canada — Ontario", desc: "National self-advocacy organization led by people with intellectual disabilities — rights, inclusion, and community.", url: "https://peoplefirstofcanada.ca", tags: ["IDD", "Canada"] },
];

export default function SelfAdvocatesPage() {
  return (
    <>
      <SEO
        title="Self-Advocates Hub"
        description="Resources by and for people with disabilities. Find tools to advocate for yourself, know your rights, and access workplace accommodations."
        url="/self-advocates"
        keywords="disability self-advocacy, self-advocate resources, disability rights, workplace accommodations"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is self-advocacy and why does it matter?", "acceptedAnswer": { "@type": "Answer", "text": "Self-advocacy means speaking up for yourself, knowing your rights, and making your own decisions. For people with disabilities, it means communicating your needs, participating in IEP or care planning meetings, and advocating for accommodations at work or school. Self-advocacy is a skill that can be learned and practiced." } },
            { "@type": "Question", "name": "What workplace rights do people with disabilities have?", "acceptedAnswer": { "@type": "Answer", "text": "The ADA requires employers with 15+ employees to provide reasonable accommodations unless it causes undue hardship. You have the right to request accommodations without disclosing your full diagnosis. The Job Accommodation Network (JAN) at askjan.org provides free guidance on requesting and negotiating accommodations." } },
            { "@type": "Question", "name": "Can I go to college if I have a disability?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The ADA and Section 504 require colleges to provide reasonable accommodations - extended test time, note-taking support, accessible housing, and more. Register with your college's disability services office and provide documentation. Disability services are free and confidential." } }
          ]
        }}
      />
    <PageLayout section="community"
      title="Self-Advocates"
      subtitle="Resources by and for people with disabilities. Your voice matters — find tools, rights information, and community to advocate for yourself and others."
      heroImage="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80"
      heroColor="oklch(0.60 0.15 30)"
      badge="Rights · Workplace · Community · Leadership"
      breadcrumb={[{ label: "Self-Advocates", href: "/self-advocates" }]}
    >
	      <div className="py-16">
	        <div className="container space-y-20">
	          <GuidedStartCta audience="self-advocates" message="Choose one priority to begin—knowing your rights, asking for an accommodation, preparing for work or school, or finding community and peer support." href="/self-advocates/rights" actionLabel="Start with your rights" />
	          <section className="rounded-2xl border border-rose-100 bg-rose-50 p-6 md:p-8">
	            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
	              <div>
	                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: coral }}>Private planning tool</p>
	                <h2 className="mt-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Make a plan that starts with your voice.</h2>
	                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">Write down your goals, choices, communication preferences, support team, and next steps. Entries stay in your browser unless you print them.</p>
	              </div>
	              <Link href="/tools/my-life-plan" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ backgroundColor: coral }}>Open My Life Plan Organizer <ArrowRight className="h-4 w-4" /></Link>
	            </div>
	          </section>
	          <section className="rounded-2xl border border-orange-100 bg-orange-50 p-6 md:p-8">
	            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
	              <div>
	                <p className="text-xs font-semibold uppercase tracking-widest text-orange-800">Private planning tool</p>
	                <h2 className="mt-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Plan for the work and home life you want.</h2>
	                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">Organize employment, housing, daily-support, paperwork, and access questions in a browser-local, printable worksheet.</p>
	              </div>
	              <Link href="/tools/independent-living-plan" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-700 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-800">Open Independent Living Plan <ArrowRight className="h-4 w-4" /></Link>
	            </div>
	          </section>
	          <HubLocalDiscovery hubName="Self-Advocates" directoryQuery="self advocacy disability support" description="Find peer support, independent living, rights, and advocacy organizations near you." />
	          <HubProductCollection title="Books and practical resources" description="Explore general self-advocacy, communication, and independent-living resources alongside the rights, work, and community guides in this hub." queries={[{ label: "Self-advocacy books", query: "self advocacy books for adults with disabilities", note: "General reading for building confidence, communication, and rights awareness." }, { label: "Communication supports", query: "assistive communication devices for adults", note: "General communication tools to explore based on personal preferences and needs." }, { label: "Independent living aids", query: "independent living aids for adults with disabilities", note: "General daily-living tools to consider alongside individualized support planning." }]} />

          {/* 4 PILLARS — PrintShareBar */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: coral }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: coral }}>The Foundation</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                The 4 Pillars of Self-Advocacy
              </h2>
              <PrintShareBar title="The 4 Pillars of Self-Advocacy" accentColor={coral} />
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Self-advocacy is a skill that can be learned and strengthened. These four pillars form the foundation of effective self-advocacy at any age.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {pillarsGuide.map(({ step, title, desc }) => (
                <div key={step} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm mb-4" style={{ backgroundColor: coral }}>{step}</div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* KEY RIGHTS — ACCORDION */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Know Your Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Your Legal Rights as a Person with a Disability
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              These rights are protected by law. Tap each one to learn more — knowing your rights is the first step to using them.
            </p>
            <AccordionList items={keyRights} accentColor={teal} showCheck={true} />
          </section>

          {/* WORKPLACE ACCOMMODATIONS — ACCORDION */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 30)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: coral }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: coral }}>Workplace Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Workplace Accommodations You Can Request
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              Reasonable accommodations are your legal right under the ADA. Tap each type to see examples and how to request them.
            </p>
            <AccordionList items={workplaceAccommodations} accentColor={coral} showCheck={true} />
            <div className="mt-6 p-4 rounded-xl border-2 border-[oklch(0.60_0.15_30)] bg-white">
              <div className="flex items-start gap-3">
                <Briefcase className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: coral }} />
                <div>
                  <div className="font-bold text-gray-900 text-sm mb-1">Job Accommodation Network (JAN)</div>
                  <p className="text-sm text-gray-600">Free confidential guidance on workplace accommodations. Call 1-800-526-7234 or visit <a href="https://askjan.org" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: coral }}>askjan.org</a>.</p>
                </div>
              </div>
            </div>
          </section>

          {/* PRACTICAL TIPS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Practical Tips</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Self-Advocacy in Practice
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { title: "Put It in Writing", desc: "Always follow up verbal requests for accommodations with a written email. This creates a paper trail and protects your rights if disputes arise later." },
                { title: "Practice Your Script", desc: "Rehearse how you'll explain your needs before important meetings. You don't have to disclose your diagnosis — focus on the functional impact and what you need." },
                { title: "Bring a Support Person", desc: "You have the right to bring a support person to IEP meetings, medical appointments, and HR meetings. They can take notes, ask questions, and provide moral support." },
                { title: "Know the Complaint Process", desc: "If your rights are violated, you can file a complaint with the EEOC (employment), OCR (education), or HHS (healthcare). Document everything before filing." },
                { title: "Join a Self-Advocacy Group", desc: "Self-advocacy is stronger in community. Groups like ASAN, SABE, and People First provide training, peer support, and collective advocacy power." },
                { title: "Use Plain Language", desc: "You have the right to ask for information in plain language. If a document or explanation is confusing, say so. Professionals are required to communicate accessibly." },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-4 p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <Mic className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: coral }} />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

                    <RelatedResources
            currentPage="self-advocates"
            topicTags={["self-advocates", "rights", "workplace", "accommodations", "independence", "legal"]}
            accentColor="oklch(0.55 0.15 300)"
          />
          {/* ORGANIZATIONS — OrgFilterBar */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: coral }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: coral }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Self-Advocacy Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              These organizations are run by and for people with disabilities — providing community, training, and collective advocacy power.
            </p>
            <OrgFilterBar orgs={selfAdvocateOrgs} accentColor={coral} />
          </section>

          {/* DIRECTORY */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Find Local Help</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Support Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Disability Rights Attorneys", href: "/directory?q=disability+rights+attorney" },
                { label: "Benefits Counselors", href: "/directory?q=disability+benefits+counselor" },
                { label: "Self-Advocacy Groups", href: "/directory?q=self+advocacy+group" },
                { label: "Independent Living Centers", href: "/directory?q=independent+living+center" },
              ].map(({ label, href }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.60_0.15_30)] bg-white hover:bg-[oklch(0.97_0.02_30)] transition-all duration-200">
                  <Shield className="h-4 w-4 flex-shrink-0" style={{ color: coral }} />
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.60_0.15_30)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400" />
                </Link>
              ))}
            </div>
          </section>

          
      <PeopleAlsoAsk
        accentColor="oklch(0.60 0.15 30)"
        items={[
        { question: "What is self-advocacy and why does it matter?", answer: "Self-advocacy means speaking up for yourself, knowing your rights, and making your own decisions. For people with disabilities, it means communicating your needs, participating in IEP or care planning meetings, and advocating for accommodations at work or school. Self-advocacy is a skill that can be learned and practiced." },
        { question: "What workplace rights do people with disabilities have?", answer: "The ADA requires employers with 15+ employees to provide reasonable accommodations unless it causes undue hardship. You have the right to request accommodations without disclosing your full diagnosis. The Job Accommodation Network (JAN) at askjan.org provides free guidance on requesting and negotiating accommodations." },
        { question: "Can I go to college if I have a disability?", answer: "Yes. The ADA and Section 504 require colleges to provide reasonable accommodations — extended test time, note-taking support, accessible housing, and more. Register with your college's disability services office and provide documentation. Disability services are free and confidential. Many students with disabilities thrive in college." },
        { question: "What is supported decision-making and how is it different from guardianship?", answer: "Supported decision-making allows a person with a disability to make their own decisions with the help of trusted supporters, without giving up legal rights. Guardianship transfers legal decision-making authority to another person. Many disability advocates recommend supported decision-making as a less restrictive alternative to guardianship." },
        ]}
      />
      {/* CTA */}
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.60 0.15 30) 0%, oklch(0.50 0.15 30) 100%)" }}>
            <Mic className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your Voice Is Your Superpower
            </h3>
            <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
              Self-advocacy changes individual lives and transforms systems. Ability Village is here to give you the knowledge, tools, and community to speak up with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=self+advocacy+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: teal }}>
                Find Support Services
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Our Team
              </Link>
            </div>
          </section>

        {/* Resource Pack CTA */}
        <section className="py-10 text-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
          <div className="container max-w-2xl">
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Take It With You</h2>
            <p className="text-white/80 mb-5">Download our free printable resource pack — key rights, benefits, contacts, and action steps on one page.</p>
            <a href="/self-advocates/resource-pack" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white font-semibold text-sm shadow-lg hover:bg-gray-50 transition-all" style={{ color: "oklch(0.48 0.12 192)" }}>
              🖨️ Get the Self-Advocates Resource Pack
            </a>
          </div>
        </section>

        </div>
      </div>
    </PageLayout>
    </>
  );
}
