/* Special Needs Directory Foster Care Page — Enhanced */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import AccordionList from "@/components/AccordionList";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import {
  Heart, Shield, Users, ChevronRight, ArrowRight, Home, BookOpen,
} from "lucide-react";
import RelatedResources from "@/components/RelatedResources";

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

export default function FosterCarePage() {
  return (
    <PageLayout section="community"
      title="Foster Care & Disabilities"
      subtitle="Resources for foster children with disabilities, foster parents, and agencies navigating special needs placements — USA, Canada, and UK."
      heroImage="/manus-storage/section-foster-care_3706788a.jpg"
      heroColor="oklch(0.65 0.15 10)"
      badge="Foster Parents · IEP · Adoption · Advocacy"
      breadcrumb={[{ label: "Foster Care", href: "/foster-care" }]}
    >
      <div className="py-16">
        <div className="container space-y-20">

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
                { value: "30–40%", label: "of foster children have a disability or chronic health condition" },
                { value: "400,000+", label: "children in US foster care at any given time" },
                { value: "3x", label: "more likely to have a mental health diagnosis than peers" },
                { value: "7+", label: "average placements experienced by a child in foster care" },
              ].map(({ value, label }) => (
                <div key={value} className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 bg-white">
                  <div className="text-3xl font-bold mb-2" style={{ color: rose, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                  <div className="text-sm text-gray-600 leading-relaxed">{label}</div>
                </div>
              ))}
            </div>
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
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.65 0.15 10) 0%, oklch(0.55 0.15 10) 100%)" }}>
            <Heart className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Every Child Deserves a Champion
            </h3>
            <p className="text-red-100 text-lg mb-8 max-w-xl mx-auto">
              Whether you're a foster parent, caseworker, or advocate — Special Needs Directory connects you with the resources to support children with disabilities in foster care.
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
  );
}
