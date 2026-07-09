/* AbilityHub Foster Care Page — Full Build */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import {
  Heart, Users, Shield, Home, GraduationCap, Building2,
  ChevronRight, ExternalLink, CheckCircle, Baby,
  ArrowRight, Star, Scale, Phone, Globe, DollarSign,
} from "lucide-react";

const navy = "oklch(0.22 0.06 240)";
const coral = "oklch(0.65 0.15 10)";
const teal = "oklch(0.48 0.12 192)";
const orange = "oklch(0.72 0.15 55)";

const keyFacts = [
  { value: "30–40%", label: "of children in foster care have a disability", sub: "Higher than the general population" },
  { value: "3x", label: "more likely to age out without a permanent family", sub: "Children with disabilities face greater barriers" },
  { value: "50%+", label: "of foster youth with disabilities have unmet needs", sub: "Services often fall through the cracks" },
  { value: "26", label: "average age of aging out of foster care support", sub: "Extended care now available in many states" },
];

const challengesAndSolutions = [
  { challenge: "Finding Foster Families", desc: "Children with disabilities are harder to place. Many agencies actively recruit families with experience in disability care or who are willing to receive specialized training.", solution: "Contact your state's foster care agency or a disability-focused foster care organization to learn about training and support available." },
  { challenge: "IEP & Educational Advocacy", desc: "Foster children with disabilities often experience school instability and IEP disruptions when they change placements. Educational stability is a legal right under the Every Student Succeeds Act.", solution: "Foster parents can request an immediate IEP meeting at any new school. The child's previous IEP must be honored until a new one is developed." },
  { challenge: "Medicaid & Healthcare Continuity", desc: "Foster children are automatically eligible for Medicaid, but coordinating care across placements — especially for children with complex medical needs — can be challenging.", solution: "Request a health passport and ensure all medical records travel with the child. Medicaid must cover services across state lines for foster youth." },
  { challenge: "Transition Planning (Aging Out)", desc: "Youth with disabilities aging out of foster care face heightened risks of homelessness, unemployment, and loss of services. Transition planning must begin by age 16.", solution: "Connect with your state's Independent Living program and ensure the IEP includes transition goals for employment, housing, and independent living." },
];

const fosterCarePrograms = [
  { title: "Fostering Connections to Success Act", region: "🇺🇸 USA", desc: "Federal law extending foster care to age 21, providing education and training vouchers, and requiring family connections for children with disabilities.", link: "https://childwelfare.gov/topics/systemwide/laws-policies/federal/fosteringconnections", icon: Scale },
  { title: "Education and Training Vouchers (ETV)", region: "🇺🇸 USA", desc: "Up to $5,000/year for foster youth ages 14–26 for post-secondary education, vocational training, and independent living skills.", link: "https://childwelfare.gov/topics/outofhome/independent/etv", icon: GraduationCap },
  { title: "Chafee Foster Care Program", region: "🇺🇸 USA", desc: "Federal funding for independent living services for current and former foster youth — life skills, housing, education, and employment support.", link: "https://childwelfare.gov/topics/outofhome/independent/chafee", icon: Home },
  { title: "Adoption Assistance Program", region: "🇺🇸 USA", desc: "Monthly payments and Medicaid coverage for families who adopt children with special needs from foster care — including children with disabilities.", link: "https://childwelfare.gov/topics/adoption/adopt-assistance", icon: Heart },
  { title: "Kinship Care Support", region: "🇺🇸 🇨🇦 UK", desc: "Financial and service support for grandparents, relatives, and family friends caring for children with disabilities who cannot live with their parents.", link: "https://childwelfare.gov/topics/outofhome/kinship", icon: Users },
  { title: "Special Guardianship Order (SGO)", region: "🇬🇧 UK", desc: "UK legal arrangement allowing a child to live permanently with a guardian (not their parents) — with financial support for children with disabilities.", link: "https://gov.uk/special-guardianship-order", icon: Shield },
];

const fosterCareOrgs = [
  { name: "Dave Thomas Foundation for Adoption", region: "🇺🇸 USA", desc: "Focuses on finding permanent families for children in foster care — including children with disabilities. Wendys Wonderful Kids program.", url: "https://davethomasfoundation.org", tags: ["Adoption", "National"] },
  { name: "National Foster Parent Association (NFPA)", region: "🇺🇸 USA", desc: "Support, training, and advocacy for foster parents — including those caring for children with disabilities.", url: "https://nfpaonline.org", tags: ["Foster Parents", "Training"] },
  { name: "Fostering Families Today", region: "🇺🇸 USA", desc: "Magazine and resource hub for foster and adoptive families — special needs adoption guides and disability resources.", url: "https://fosteringfamiliestoday.com", tags: ["Resources", "Magazine"] },
  { name: "Coram (UK)", region: "🇬🇧 UK", desc: "UK's oldest children's charity — adoption, fostering, and support for children with disabilities in care.", url: "https://coram.org.uk", tags: ["UK", "Adoption"] },
  { name: "Foster Care Canada", region: "🇨🇦 Canada", desc: "National organization supporting foster families across Canada — training, advocacy, and resources for children with complex needs.", url: "https://fostercareca.ca", tags: ["Canada", "Foster Care"] },
  { name: "NACAC (North American Council on Adoptable Children)", region: "🇺🇸 🇨🇦 USA/Canada", desc: "Advocacy and support for children in foster care and adoption — special focus on children with disabilities and special needs.", url: "https://nacac.org", tags: ["Adoption", "Advocacy"] },
];

const fosterParentRights = [
  { label: "Right to Information", desc: "Foster parents have the right to receive complete information about a child's disability, medical history, and behavioral needs before placement." },
  { label: "Right to Training & Support", desc: "Foster parents are entitled to training on the child's specific disability and ongoing support from the placing agency." },
  { label: "Right to Participate in IEP Meetings", desc: "Foster parents can attend and participate in IEP meetings and advocate for the child's educational needs." },
  { label: "Right to Respite Care", desc: "Most states provide respite care services for foster families caring for children with significant disabilities." },
  { label: "Right to Therapeutic Support", desc: "Foster parents can request mental health and therapeutic services for children in their care through Medicaid." },
  { label: "Right to Adoption Assistance", desc: "If you adopt a child with special needs from foster care, you may be eligible for ongoing adoption assistance payments." },
];

export default function FosterCarePage() {
  return (
    <PageLayout
      title="Foster Care & Disabilities"
      subtitle="Resources for foster children with disabilities, foster parents, and agencies navigating special needs placements — from IEP advocacy to transition planning."
      heroImage="/manus-storage/section-foster-care_3706788a.jpg"
      heroColor="oklch(0.65 0.15 10)"
      badge="Foster Care · Adoption · IEP · Transition Planning"
      breadcrumb={[{ label: "Foster Care", href: "/foster-care" }]}
    >
      <div className="py-16">
        <div className="container space-y-20">

          {/* KEY FACTS */}
          <section>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {keyFacts.map(({ value, label, sub }) => (
                <div key={label} className="p-6 rounded-xl text-center border border-gray-100 bg-white hover:shadow-sm transition-shadow">
                  <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: coral }}>{value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{label}</div>
                  <div className="text-xs text-gray-500">{sub}</div>
                </div>
              ))}
            </div>
          </section>

          {/* CHALLENGES & SOLUTIONS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Common Challenges</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Challenges & Practical Solutions
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Children with disabilities in foster care face unique barriers. Understanding these challenges — and the solutions — is the first step to better outcomes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {challengesAndSolutions.map(({ challenge, desc, solution }) => (
                <div key={challenge} className="p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: coral }} />
                    <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{challenge}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                  <div className="p-3 rounded-lg" style={{ backgroundColor: "oklch(0.65 0.15 10 / 0.06)" }}>
                    <div className="text-xs font-bold mb-1" style={{ color: coral }}>SOLUTION</div>
                    <p className="text-xs text-gray-700 leading-relaxed">{solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* PROGRAMS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Programs & Laws</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Key Programs & Legal Protections
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              These federal and state programs provide financial support, legal protections, and services for children with disabilities in foster care.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {fosterCarePrograms.map(({ title, region, desc, link, icon: Icon }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.65 0.15 10 / 0.1)" }}>
                      <Icon className="h-5 w-5" style={{ color: coral }} />
                    </div>
                    <a href={link} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </a>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">{region}</div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FOSTER PARENT RIGHTS */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 10)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: coral }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: coral }}>Foster Parent Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Rights of Foster Parents Caring for Children with Disabilities
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Foster parents have important rights when caring for children with disabilities. Knowing these rights helps you advocate for both the child and yourself.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {fosterParentRights.map(({ label, desc }) => (
                <div key={label} className="p-5 rounded-xl bg-white border border-gray-100">
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: coral }} />
                    <div className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{label}</div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed pl-6">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ORGANIZATIONS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Foster Care & Adoption Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              These organizations support children with disabilities in foster care, foster families, and the professionals who serve them.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {fosterCareOrgs.map(({ name, region, desc, url, tags }) => (
                <div key={name} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{region}</div>
                    </div>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </a>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {tags.map(t => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "oklch(0.65 0.15 10 / 0.1)", color: coral }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* DIRECTORY LINKS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Find Local Help</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Foster Care Support Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Foster Care Agencies", href: "/directory?q=foster+care+agency+disability", icon: Building2 },
                { label: "IEP Advocates for Foster Youth", href: "/directory?q=iep+advocate+foster+care", icon: GraduationCap },
                { label: "Adoption Agencies", href: "/directory?q=special+needs+adoption+agency", icon: Heart },
                { label: "Independent Living Programs", href: "/directory?q=independent+living+foster+youth", icon: Home },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.65_0.15_10)] bg-white hover:bg-[oklch(0.97_0.02_10)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.65 0.15 10 / 0.1)" }}>
                    <Icon className="h-4 w-4" style={{ color: coral }} />
                  </div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.65_0.15_10)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400 group-hover:text-[oklch(0.65_0.15_10)] transition-colors" />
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
            <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
              Children with disabilities in foster care need advocates, stable families, and specialized support. AbilityHub connects you with the agencies, programs, and community to make a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=foster+care+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: teal }}>
                Find Foster Care Resources →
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
