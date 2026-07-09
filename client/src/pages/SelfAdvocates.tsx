/* AbilityHub Self-Advocates Page — Full Build */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import {
  UserCheck, Heart, BookOpen, Globe, Shield, Users,
  Mic, ChevronRight, ExternalLink, CheckCircle,
  GraduationCap, Building2, ArrowRight, Star, Zap,
  MessageSquare, Scale, Home,
} from "lucide-react";

const navy = "oklch(0.22 0.06 240)";
const coral = "oklch(0.60 0.15 30)";
const orange = "oklch(0.72 0.15 55)";
const teal = "oklch(0.48 0.12 192)";

const selfAdvocacyPillars = [
  { icon: MessageSquare, title: "Know Yourself", desc: "Understanding your disability, your strengths, your needs, and your rights is the foundation of self-advocacy. You are the expert on your own experience.", color: coral },
  { icon: Scale, title: "Know Your Rights", desc: "The ADA, IDEA, Section 504, and other laws protect your rights. Knowing these laws gives you the power to hold institutions accountable.", color: teal },
  { icon: Mic, title: "Speak Up", desc: "Self-advocacy means communicating your needs clearly — in IEP meetings, at work, with doctors, and in your community. Your voice matters.", color: orange },
  { icon: Users, title: "Build Your Network", desc: "Connect with other self-advocates, disability organizations, and allies. Collective advocacy is more powerful than individual voices alone.", color: coral },
];

const keyRights = [
  { label: "Right to an Accessible Education", desc: "Under IDEA and Section 504, you have the right to appropriate education, accommodations, and an IEP or 504 plan tailored to your needs." },
  { label: "Right to Accessible Employment", desc: "The ADA requires employers to provide reasonable accommodations. You can request accommodations without disclosing your full diagnosis." },
  { label: "Right to Accessible Housing", desc: "The Fair Housing Act prohibits disability discrimination in housing and requires landlords to make reasonable accommodations and modifications." },
  { label: "Right to Healthcare Access", desc: "Section 504 and the ADA require healthcare providers to provide accessible services and effective communication for patients with disabilities." },
  { label: "Right to Vote", desc: "People with disabilities have the right to vote with assistance, accessible polling places, and absentee ballots. No one can be denied the right to vote based on disability." },
  { label: "Right to Make Your Own Decisions", desc: "Guardianship is not the only option. Supported decision-making allows you to make your own choices with support, without giving up legal rights." },
];

const selfAdvocacyOrgs = [
  { name: "SABE (Self Advocates Becoming Empowered)", region: "🇺🇸 USA", desc: "National self-advocacy organization run by and for people with intellectual and developmental disabilities.", url: "https://sabeusa.org", tags: ["IDD", "National"] },
  { name: "Autistic Self Advocacy Network (ASAN)", region: "🇺🇸 USA", desc: "Run by and for autistic people — policy advocacy, resources, and community for autistic self-advocates.", url: "https://autisticadvocacy.org", tags: ["Autism", "Policy"] },
  { name: "National Federation of the Blind (NFB)", region: "🇺🇸 USA", desc: "The largest organization of blind Americans — advocacy, technology, scholarships, and peer support.", url: "https://nfb.org", tags: ["Blindness", "National"] },
  { name: "National Association of the Deaf (NAD)", region: "🇺🇸 USA", desc: "Civil rights organization for deaf and hard of hearing Americans — advocacy, legal resources, and community.", url: "https://nad.org", tags: ["Deaf", "Civil Rights"] },
  { name: "Disability Rights UK", region: "🇬🇧 UK", desc: "Run by and for disabled people — policy, legal rights, and individual advocacy support across the UK.", url: "https://disabilityrightsuk.org", tags: ["Rights", "UK"] },
  { name: "People First Canada", region: "🇨🇦 Canada", desc: "National self-advocacy organization for people with intellectual disabilities in Canada — run by members, for members.", url: "https://peoplefirstofcanada.ca", tags: ["IDD", "Canada"] },
];

const workplaceAccommodations = [
  { label: "Flexible Work Hours or Remote Work", desc: "Accommodations for fatigue, pain, mental health conditions, or medical appointments." },
  { label: "Assistive Technology", desc: "Screen readers, speech-to-text software, ergonomic equipment, or specialized keyboards." },
  { label: "Modified Job Duties", desc: "Reassignment of marginal (non-essential) functions that conflict with your disability." },
  { label: "Accessible Workspace", desc: "Wheelchair-accessible workstations, accessible restrooms, and parking accommodations." },
  { label: "Communication Accommodations", desc: "Sign language interpreters, captioning, written instructions, or alternative formats." },
  { label: "Leave for Medical Treatment", desc: "FMLA and ADA may provide leave for disability-related medical treatment and recovery." },
];

const selfAdvocacyTips = [
  "Prepare before important meetings — write down your goals, needs, and questions in advance.",
  "Bring a support person to IEP meetings, medical appointments, or HR conversations if helpful.",
  "Request accommodations in writing and keep copies of all correspondence.",
  "Learn the difference between an IEP (special education) and a 504 plan (accommodations only).",
  "You do not have to disclose your specific diagnosis to request workplace accommodations.",
  "If your rights are violated, file a complaint with the Office for Civil Rights (OCR) or EEOC.",
];

export default function SelfAdvocatesPage() {
  return (
    <PageLayout
      title="Self-Advocates"
      subtitle="Resources by and for people with disabilities. Your voice matters — find tools to advocate for yourself in education, employment, healthcare, and your community."
      heroImage="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80"
      heroColor="oklch(0.60 0.15 30)"
      badge="Your Voice · Your Rights · Your Life"
      breadcrumb={[{ label: "Self-Advocates", href: "/self-advocates" }]}
    >
      <div className="py-16">
        <div className="container space-y-20">

          {/* PILLARS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>What is Self-Advocacy?</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              The Four Pillars of Self-Advocacy
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Self-advocacy means speaking up for yourself, knowing your rights, and making your own decisions. It's a skill that can be learned and strengthened at any age.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {selfAdvocacyPillars.map(({ icon: Icon, title, desc, color }) => (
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

          {/* KEY RIGHTS */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 30)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: coral }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: coral }}>Know Your Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Your Legal Rights as a Person with a Disability
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              These rights are protected by federal law. Knowing them is the first step to enforcing them.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {keyRights.map(({ label, desc }) => (
                <div key={label} className="p-5 rounded-xl bg-white border border-gray-100">
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: coral }} />
                    <div className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{label}</div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed pl-6">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/advocates" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: coral }}>
                Find a Disability Rights Advocate <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* WORKPLACE ACCOMMODATIONS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Workplace Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Requesting Workplace Accommodations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Under the ADA, you have the right to request reasonable accommodations from your employer. You do not need to disclose your diagnosis — only that you have a disability that requires an accommodation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {workplaceAccommodations.map(({ label, desc }) => (
                <div key={label} className="p-5 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-shadow">
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: teal }} />
                    <div className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{label}</div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed pl-6">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-5 rounded-xl" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.06)", border: "1px solid oklch(0.48 0.12 192 / 0.2)" }}>
              <div className="font-bold text-gray-900 mb-1">Job Accommodation Network (JAN)</div>
              <div className="text-sm text-gray-600 mb-3">Free consulting service for workplace accommodations — call 1-800-526-7234 or visit askjan.org for personalized guidance.</div>
              <a href="https://askjan.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: teal }}>
                Visit AskJAN.org <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>

          {/* SELF-ADVOCACY TIPS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Practical Tips</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Self-Advocacy Tips That Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {selfAdvocacyTips.map((tip, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 bg-white">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0" style={{ backgroundColor: orange }}>{i + 1}</div>
                  <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ORGANIZATIONS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: coral }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: coral }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Self-Advocacy Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              These organizations are run by and for people with disabilities — providing community, training, and collective advocacy power.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {selfAdvocacyOrgs.map(({ name, region, desc, url, tags }) => (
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
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "oklch(0.60 0.15 30 / 0.1)", color: coral }}>{t}</span>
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
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Find Support</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Self-Advocacy Support Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Disability Rights Attorneys", href: "/directory?q=disability+rights+attorney", icon: Scale },
                { label: "Self-Advocacy Groups", href: "/directory?q=self+advocacy+group", icon: Users },
                { label: "Employment Support", href: "/directory?q=disability+employment+support", icon: Building2 },
                { label: "Independent Living Centers", href: "/directory?q=independent+living+center", icon: Home },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.60_0.15_30)] bg-white hover:bg-[oklch(0.97_0.02_30)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.60 0.15 30 / 0.1)" }}>
                    <Icon className="h-4 w-4" style={{ color: coral }} />
                  </div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.60_0.15_30)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400 group-hover:text-[oklch(0.60_0.15_30)] transition-colors" />
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.60 0.15 30) 0%, oklch(0.50 0.15 30) 100%)" }}>
            <UserCheck className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your Voice Is Your Superpower
            </h3>
            <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
              Self-advocacy is not just a skill — it's a right. AbilityHub connects you with the tools, organizations, and community to make your voice heard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=self+advocacy" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: orange }}>
                Find Self-Advocacy Resources →
              </Link>
              <Link href="/advocates" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Find a Disability Rights Advocate
              </Link>
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
  );
}
