/* Ability Village Foster Care Page — Enhanced */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import AccordionList from "@/components/AccordionList";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import {
  Heart, Shield, Users, ChevronRight, ArrowRight, Home, BookOpen,
} from "lucide-react";
import { DollarSign, Scale, Globe, Baby, Building2 } from "lucide-react";
const FOSTER_HUB_COLOR = "oklch(0.55 0.15 30)";
const FOSTER_HUB_BG = "oklch(0.98 0.02 30)";
const FOSTER_HUB_SECTIONS = [
  { icon: Heart, title: "Becoming a Foster Parent", href: "/foster-care/parents", desc: "Requirements, licensing, home study, training, and what to expect.", badge: "Start Here" },
  { icon: Baby, title: "Children with Disabilities", href: "/foster-care/children-disabilities", desc: "IEP rights, trauma-informed care, and therapeutic placements.", badge: "27% reported SHCN" },
  { icon: DollarSign, title: "Financial Support", href: "/foster-care/financial", desc: "Monthly stipends, Medicaid, adoption assistance, and tax benefits.", badge: "Free + Stipend" },
  { icon: Building2, title: "Agencies & Choosing", href: "/foster-care/agencies", desc: "Public vs. private agencies, questions to ask, and red flags.", badge: "Choose Wisely" },
  { icon: Scale, title: "Legal Rights", href: "/foster-care/legal", desc: "ASFA, ICPC, sibling rights, the court process, and your rights.", badge: "Know Your Rights" },
  { icon: BookOpen, title: "Aging Out & Transition", href: "/foster-care/transition", desc: "Extended foster care, Chafee funds, housing, and education.", badge: "20,000 age out/year" },
  { icon: Users, title: "Foster-to-Adopt", href: "/foster-care/adoption", desc: "Adopting from foster care: process, subsidy, and post-adoption support.", badge: "100K waiting" },
  { icon: Globe, title: "International Systems", href: "/foster-care/international", desc: "UK, Canada, Australia, Costa Rica, and global foster care resources.", badge: "Global Coverage" },
];
import RelatedResources from "@/components/RelatedResources";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import HubProductCollection from "@/components/HubProductCollection";
import { GuidedStartCta } from "@/components/StartWithSituation";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import FosteringFutureResources from "@/components/FosteringFutureResources";


const navy = "oklch(0.22 0.06 240)";
const rose = "oklch(0.65 0.15 10)";
const teal = "oklch(0.48 0.12 192)";

const challengesGuide = [
  { step: "1", title: "Identify the Child's Needs", desc: "Request all available records: medical, educational, psychological, and placement history. Ask the caseworker directly — you have a right to this information before placement." },
  { step: "2", title: "Build a Support Network", desc: "Connect with other foster parents, therapists specializing in trauma, and your local foster parent association. Peer support is one of the strongest predictors of placement stability." },
  { step: "3", title: "Navigate the IEP Process", desc: "Foster children with disabilities are entitled to an IEP. As a foster parent, you have educational decision-making rights. Request an IEP meeting within 30 days of placement." },
  { step: "4", title: "Understand Placement Stability Rights", desc: "Children have the right to remain in their school of origin. Advocate for stability — frequent moves are one of the greatest harms to children in foster care." },
];

const fosterRights = [
  { label: "Right to Information Before Placement", desc: "Foster parents have the right to receive all available information about a child's history, medical needs, and behavioral challenges before accepting a placement. Request this in writing." },
  { label: "Educational Decision-Making Authority", desc: "Foster parents can serve as educational surrogates for children without a parent able to participate in IEP decisions. Request this designation from the school district." },
  { label: "Access to Medical Records", desc: "Foster parents are entitled to the child's medical records and can consent to routine medical care. For non-emergency procedures, you may need agency authorization." },
  { label: "Respite Care Services", desc: "Most states provide respite care for foster families — temporary relief care so foster parents can rest. Contact your licensing agency to access available hours." },
  { label: "Training and Support Services", desc: "Licensed foster parents are entitled to pre-placement training, ongoing professional development, and access to support services. These vary by state and agency." },
  { label: "Right to Be Heard in Court", desc: "Foster parents who have cared for a child for 6+ months have the right to be heard at dependency court hearings. You are not a party, but your input matters." },
];

const fosterOrgs: OrgItem[] = [
  { name: "National Foster Parent Association (NFPA)", region: "🇺🇸 USA — DC", desc: "Advocacy, training, and support for foster, adoptive, and kinship families across the United States.", url: "https://nfpaonline.org", tags: ["Foster Parents", "Training"] },
  { name: "Dave Thomas Foundation for Adoption", region: "🇺🇸 USA — Ohio", desc: "Focused on finding permanent families for children in foster care — especially older youth and sibling groups.", url: "https://davethomasfoundation.org", tags: ["Adoption", "Youth"] },
  { name: "Child Welfare Information Gateway", region: "🇺🇸 USA — DC", desc: "Federal resource for child welfare professionals and families — research, policy, and practice guides.", url: "https://childwelfare.gov", tags: ["Research", "Policy"] },
  { name: "Fostering Network (UK)", region: "🇬🇧 UK — England", desc: "UK's leading fostering charity — training, support, and advocacy for foster carers and the children in their care.", url: "https://thefosteringnetwork.org.uk", tags: ["UK", "Training"] },
  { name: "Foster Care Canada", region: "🇨🇦 Canada — Ontario", desc: "National organization supporting foster families across Canada with resources, training, and advocacy.", url: "https://fostercare.ca", tags: ["Canada", "National"] },
  { name: "CASA (Court Appointed Special Advocates)", region: "🇺🇸 USA — DC", desc: "Volunteer advocates appointed by judges to represent the best interests of abused and neglected children in court.", url: "https://casaforchildren.org", tags: ["Advocacy", "Courts"] },
];

const fosterTopicGroups = [
  { title: "Start and prepare", items: FOSTER_HUB_SECTIONS.slice(0, 4) },
  { title: "Support a child and protect stability", items: FOSTER_HUB_SECTIONS.slice(4, 6) },
  { title: "Plan permanency and the next chapter", items: FOSTER_HUB_SECTIONS.slice(6) },
];

export default function FosterCarePage() {
  return (
    <>
      <SEO
        title="Foster Care Resource Hub — Ability Village"
        description="Resources for foster children with disabilities and foster parents. Financial support, IEP rights, transition planning, and international foster care."
        url="/foster-care"
        keywords="foster care disability, foster children special needs, IEP foster care, foster parent resources"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What financial support do foster parents receive for children with disabilities?", "acceptedAnswer": { "@type": "Answer", "text": "Foster parents receive monthly board rates (typically $600-$2,000+ for children with special needs), Medicaid coverage for all foster children, clothing allowances, and therapeutic foster care stipends. Contact your state child welfare agency for your state's specific rates." } },
            { "@type": "Question", "name": "What educational rights do foster children with disabilities have?", "acceptedAnswer": { "@type": "Answer", "text": "Foster children with disabilities have the same IDEA rights as other children - including IEP evaluations, services, and placement in the least restrictive environment. The Every Student Succeeds Act also requires school stability, meaning foster children can stay in their school of origin when placed." } },
            { "@type": "Question", "name": "How do I become a therapeutic foster parent?", "acceptedAnswer": { "@type": "Answer", "text": "Contact your state or county child welfare agency or a licensed private foster care agency. Therapeutic foster parents receive additional training, higher board rates, and more support services. Most states require 30-40 hours of pre-service training plus ongoing professional development." } },
            { "@type": "Question", "name": "What happens to foster children with disabilities when they age out of the system?", "acceptedAnswer": { "@type": "Answer", "text": "Youth aging out at 18-21 may qualify for extended foster care, Medicaid until age 26, housing assistance, education vouchers (ETV), and transition support services. Connect with your state's Independent Living program at least 2 years before the youth turns 18." } }
          ]
        }}
      />
    <PageLayout section="community"
      title="Foster Care Resource Hub"
      subtitle="Resources for foster children with disabilities, foster parents, and agencies navigating special needs placements — USA, Canada, and UK."
      heroImage="/manus-storage/section-foster-care_3706788a.jpg"
      heroColor="oklch(0.65 0.15 10)"
      badge="Foster Parents · IEP · Adoption · Advocacy"
      breadcrumb={[{ label: "Foster Care Resource Hub", href: "/foster-care" }]}
	    >
	        <div className="py-16">
	        <div className="container space-y-20">
          <section className="border-y border-rose-200 bg-rose-50 py-7 md:py-9">
            <div className="mx-auto max-w-5xl px-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-800">Choose one place to begin</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>What is the decision in front of you?</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">Start with one path. The other guides and resources remain available below when you need them.</p>
              <div className="mt-5 grid divide-y divide-rose-200 border-y border-rose-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[{ title: "I am becoming a foster parent", detail: "Licensing, training, home study, and agency questions.", href: "/foster-care/parents" }, { title: "I am supporting a child now", detail: "School, care, placement, and advocacy guidance.", href: "/foster-care/children-disabilities" }, { title: "I am planning the next chapter", detail: "Private, printable transition planning for young people and supporters.", href: "/tools/foster-care-transition-plan" }].map((path, index) => <Link key={path.href} href={path.href} className="group px-5 py-5 hover:bg-rose-50"><p className="text-xs font-bold text-rose-700">0{index + 1}</p><h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-rose-800">{path.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{path.detail}</p><span className="mt-3 inline-block text-sm font-bold text-rose-800">Start this path →</span></Link>)}
              </div>
            </div>
          </section>
	          <FosteringFutureResources compact />
	          <HubLocalDiscovery hubName="Foster Care" directoryQuery="foster care disability support" description="Find foster-family support, child services, advocacy, and disability resources near you." />
	          <HubProductCollection title="Books and practical resources" description="Explore general trauma-informed parenting, foster-family organization, and sensory comfort resources alongside the free placement, rights, school, and support guides in this hub." queries={[{ label: "Trauma-informed parenting books", query: "trauma informed parenting books foster care", note: "General reading to complement individualized support and training." }, { label: "Foster family planners", query: "foster family organization planners", note: "General tools for routines, appointments, and records." }, { label: "Sensory comfort resources", query: "sensory comfort support items children", note: "General comfort items to consider based on each child’s needs and preferences." }]} />
	            <section>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: FOSTER_HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: FOSTER_HUB_COLOR }}>Foster Care Resource Hub — Deep Dive Guides</span>
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>Explore Every Foster Care Topic</h2>
              <p className="text-gray-600 mb-6 max-w-2xl">Each section is a comprehensive guide with real information, real resources, and real support for foster families.</p>
              <div className="space-y-3">
                {fosterTopicGroups.map((group, groupIndex) => <details key={group.title} open={groupIndex === 0} className="group rounded-xl border border-rose-100 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus:ring-2 focus:ring-rose-600 focus:ring-inset"><span><span className="font-bold text-slate-900">{group.title}</span><span className="ml-2 text-xs text-slate-500">{group.items.length} topics</span></span><ChevronRight className="h-4 w-4 text-rose-700 transition-transform group-open:rotate-90" /></summary><div className="border-t border-rose-100">{group.items.map((section) => { const Icon = section.icon; return <Link key={section.href} href={section.href} className="group/link flex items-start gap-3 border-b border-rose-50 px-5 py-4 last:border-b-0 hover:bg-rose-50"><div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: FOSTER_HUB_BG }}><Icon className="h-4 w-4" style={{ color: FOSTER_HUB_COLOR }} /></div><div className="min-w-0 flex-1"><h3 className="text-sm font-bold text-slate-900 group-hover/link:text-rose-800">{section.title}</h3><p className="mt-0.5 text-xs leading-relaxed text-slate-600">{section.desc}</p></div><span className="shrink-0 text-xs font-bold text-rose-700">Open →</span></Link>; })}</div></details>)}
              </div>
            </section>

          {/* KEY FACTS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: rose }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: rose }}>The Reality</span>
            </div>
            <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Foster Care & Disability: Key Facts
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { value: "27%", label: "reported to have at least one diagnosed special health care need in 2024", source: "Child Trends analysis of 2024 AFCARS data", sourceHref: "https://www.childtrends.org/publications/children-youth-foster-care-special-health-care-need" },
                { value: "400,000+", label: "children in US foster care at any given time" },
                { value: "3x", label: "more likely to have a mental health diagnosis than peers" },
                { value: "7+", label: "average placements experienced by a child in foster care" },
              ].map(({ value, label, source, sourceHref }) => (
                <div key={value} className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 bg-white">
                  <div className="text-3xl font-bold mb-2" style={{ color: rose, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                  <div className="text-sm text-gray-600 leading-relaxed">{label}</div>
                  {source && sourceHref && <a href={sourceHref} target="_blank" rel="noreferrer" className="mt-2 text-xs font-semibold text-teal-700 underline underline-offset-2">Source: {source}</a>}
                </div>
              ))}
            </div>
            <p className="mt-4 max-w-3xl text-xs leading-relaxed text-gray-500">This is a national special-health-care-needs measure for children and youth from birth through age 21 in foster care. It should not be read as a universal disability or chronic-health-condition prevalence estimate. AFCARS field terminology includes terms now considered outdated.</p>
          </section>

          {/* GUIDE — PrintShareBar */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Foster Parent Guide</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                Navigating a Placement with Disabilities
              </h2>
              <PrintShareBar title="Navigating a Foster Placement with Disabilities" accentColor={rose} />
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Welcoming a child with disabilities into your home requires preparation, advocacy, and support. Here's a practical 4-step guide.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {challengesGuide.map(({ step, title, desc }) => (
                <div key={step} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm mb-4" style={{ backgroundColor: rose }}>{step}</div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FOSTER PARENT RIGHTS — ACCORDION */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 10)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: rose }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: rose }}>Your Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Foster Parent Rights & Entitlements
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              Foster parents have legal rights and entitlements that many don't know about. Tap each right to expand its details.
            </p>
            <AccordionList items={fosterRights} accentColor={rose} showCheck={true} />
          </section>

                    <RelatedResources
            currentPage="foster-care"
            topicTags={["foster", "children", "family", "placement", "disability", "support", "legal"]}
            accentColor="oklch(0.72 0.15 55)"
          />
          {/* ORGANIZATIONS — OrgFilterBar */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Foster Care Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              These organizations support foster children, foster families, and child welfare professionals across the USA, Canada, and UK.
            </p>
            <OrgFilterBar orgs={fosterOrgs} accentColor={rose} />
          </section>

          {/* DIRECTORY */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: rose }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: rose }}>Find Local Help</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Foster Care Support Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Foster Care Agencies", href: "/directory?q=foster+care+agency", icon: Home },
                { label: "Trauma Therapists", href: "/directory?q=trauma+therapist+children", icon: Heart },
                { label: "IEP Advocates", href: "/directory?q=iep+advocate+foster", icon: BookOpen },
                { label: "Adoption Attorneys", href: "/directory?q=adoption+attorney+disability", icon: Shield },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.65_0.15_10)] bg-white hover:bg-[oklch(0.97_0.02_10)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.65 0.15 10 / 0.1)" }}>
                    <Icon className="h-4 w-4" style={{ color: rose }} />
                  </div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.65_0.15_10)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400" />
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          {/* Resource Pack CTA */}
          <div className="rounded-2xl border border-orange-100 bg-orange-50 p-6 mb-8 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Foster Care Resource Pack</h3>
              <p className="text-sm text-gray-600">A printable one-page summary of foster care stipend ranges, Medicaid, legal rights, key contacts, and a first-30-days checklist. Perfect for prospective foster parents.</p>
            </div>
            <Link href="/foster-care/resource-pack" className="shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-md" style={{ backgroundColor: "oklch(0.55 0.15 30)" }}>
              <span>View Resource Pack →</span>
            </Link>
          </div>

          
          <PeopleAlsoAsk
            accentColor="oklch(0.65 0.15 10)"
            items={[
              { question: "What financial support do foster parents receive for children with disabilities?", answer: "Foster parents receive monthly board rates (typically $600–$2,000+ for children with special needs), Medicaid coverage for all foster children, clothing allowances, and therapeutic foster care stipends. Contact your state child welfare agency for your state's specific rates." },
              { question: "What educational rights do foster children with disabilities have?", answer: "Foster children with disabilities have the same IDEA rights as other children — including IEP evaluations, services, and placement in the least restrictive environment. The Every Student Succeeds Act also requires school stability, meaning foster children can stay in their school of origin when placed." },
              { question: "How do I become a therapeutic foster parent?", answer: "Contact your state or county child welfare agency or a licensed private foster care agency. Therapeutic foster parents receive additional training, higher board rates, and more support services. Most states require 30–40 hours of pre-service training plus ongoing professional development." },
              { question: "What happens to foster children with disabilities when they age out of the system?", answer: "Youth aging out at 18–21 may qualify for extended foster care, Medicaid until age 26, housing assistance, education vouchers (ETV), and transition support services. Connect with your state's Independent Living program at least 2 years before the youth turns 18." },
            ]}
          />
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.65 0.15 10) 0%, oklch(0.55 0.15 10) 100%)" }}>
            <Heart className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Every Child Deserves a Champion
            </h3>
            <p className="text-red-100 text-lg mb-8 max-w-xl mx-auto">
              Whether you're a foster parent, caseworker, or advocate — Ability Village connects you with the resources to support children with disabilities in foster care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=foster+care+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: teal }}>
                Find Foster Care Services
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Our Team
              </Link>
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
    </>
  );
}
