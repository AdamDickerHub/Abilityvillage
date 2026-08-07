/**
 * Adult Life Playbook — /playbooks/adult
 * Ages 21+: Employment, independence, and community
 */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Briefcase, CheckCircle, ExternalLink, ChevronRight, Heart, Globe, Users, Home, Scale, DollarSign } from "lucide-react";
import SEO from "@/components/SEO";

const SECTIONS = [
  { title: "Employment: The Path to Meaningful Work", icon: Briefcase,
    content: "Employment is one of the strongest predictors of quality of life for adults with disabilities. Yet unemployment rates for people with disabilities remain above 70% in most countries. Supported employment, customized employment, and self-employment are all viable paths.",
    bullets: ["Supported employment: job coaching with ongoing support", "Customized employment: jobs designed around the person's strengths", "Self-employment: many adults with disabilities thrive as entrepreneurs", "Vocational Rehabilitation (VR) funds training, equipment, and job placement", "Job Accommodation Network (JAN) provides free accommodation guidance", "Understand the benefits cliff — how earnings affect SSI/Medicaid"] },
  { title: "Housing and Living Options", icon: Home,
    content: "Adults with disabilities have a range of housing options, from fully independent living to supported living to residential programs. The right option depends on the person's support needs, preferences, and available funding.",
    bullets: ["Independent living with natural supports", "Supported living: own home with paid support staff", "Group homes: shared living with staff support", "Family home with formal support services", "HUD Section 8 / Housing Choice Vouchers", "Get on waitlists early — residential programs can have 10+ year waits"] },
  { title: "Day Programs and Community Participation", icon: Users,
    content: "Day programs provide structured activities, skill building, and community connection for adults with disabilities who are not in competitive employment. Quality varies widely — visit programs before enrolling.",
    bullets: ["Community-based day programs (preferred over facility-based)", "Volunteer work and community service", "Continuing education and adult learning programs", "Recreation and leisure programs", "Faith community involvement", "Peer support and self-advocacy groups"] },
  { title: "Relationships, Sexuality, and Social Life", icon: Heart,
    content: "Adults with disabilities have the same rights to relationships, intimacy, and social connection as anyone else. These topics are often not addressed by service providers — but they are critical to quality of life.",
    bullets: ["Teach body safety, consent, and healthy relationships explicitly", "Support social connections and friendships", "Address online safety for social media and dating apps", "Connect with peer support and self-advocacy groups", "Sexuality education should be part of transition planning"] },
  { title: "Healthcare Transition to Adult Providers", icon: Scale,
    content: "Transitioning from pediatric to adult healthcare is a major challenge. Many adults with disabilities lose access to specialists they have had since childhood. Plan this transition carefully.",
    bullets: ["Begin transition planning at age 16–18", "Find adult providers experienced with your specific condition", "Transfer medical records before the transition", "Ensure the person can communicate their own health history", "Medicaid and insurance coverage must be maintained through the transition", "Consider a patient health passport document"] },
  { title: "Self-Advocacy and Rights", icon: Globe,
    content: "Self-advocacy — speaking up for yourself and your rights — is a lifelong skill that should be developed throughout childhood and supported in adulthood.",
    bullets: ["Know your rights under the ADA (USA), Equality Act (UK), CRPD (international)", "Connect with self-advocacy organizations (SABE, ASAN)", "Participate in disability policy and advocacy", "Know how to file a discrimination complaint", "Build a support network of trusted allies"] },
];

const RESOURCES = [
  { label: "Job Accommodation Network", url: "https://askjan.org", org: "JAN" },
  { label: "SABE — Self Advocates Becoming Empowered", url: "https://www.sabeusa.org", org: "SABE" },
  { label: "HUD Housing for Disabilities", url: "https://www.hud.gov/program_offices/fair_housing_equal_opp/disability_main", org: "HUD" },
  { label: "Ability Village Financial Benefits", url: "/financial-benefits", org: "Ability Village" },
  { label: "Ability Village Future Care Plan", url: "/future-care-plan", org: "Ability Village" },
  { label: "AUCD — Disability Research & Policy", url: "https://www.aucd.org", org: "AUCD" },
];

export default function PlaybookAdultPage() {
  return (
    <>
    <SEO title="Adult Life Stage Playbook — Ability Village" description="Disability support guide for adults — benefits, housing, employment, and independence." url="/playbooks/adult" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <Link href="/playbooks" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-4 transition-colors">← All Playbooks</Link>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 140)" }}>
                <Briefcase className="h-6 w-6" style={{ color: "oklch(0.55 0.15 140)" }} />
              </div>
              <div>
                <p className="text-green-300 text-sm font-semibold uppercase tracking-widest">Life Stage Playbook</p>
                <h1 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Ages 21+: Adult Life</h1>
              </div>
            </div>
            <p className="text-gray-300 text-lg max-w-2xl">Employment, housing, relationships, healthcare, and building a meaningful adult life with a disability.</p>
          </div>
        </section>
        <div className="container py-10 max-w-4xl">
          <div className="space-y-8">
            {SECTIONS.map(section => {
              const Icon = section.icon;
              return (
                <div key={section.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "oklch(0.97 0.02 140)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.55 0.15 140)" }} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">{section.content}</p>
                  <ul className="space-y-2">
                    {section.bullets.map(b => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="mt-8 rounded-2xl border border-green-100 bg-green-50 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Key Resources for Ages 21+</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {RESOURCES.map(r => (
                <a key={r.url} href={r.url.startsWith("/") ? r.url : r.url} target={r.url.startsWith("/") ? "_self" : "_blank"} rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition-shadow">
                  <ExternalLink className="h-4 w-4 text-green-600 shrink-0" />
                  <div><p className="text-sm font-semibold text-gray-900">{r.label}</p><p className="text-xs text-gray-500">{r.org}</p></div>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link href="/playbooks/senior"><button className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.65 0.15 10)" }}>Next: Ages 55+ Senior Playbook <ChevronRight className="h-4 w-4" /></button></Link>
            <Link href="/playbooks"><button className="px-5 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">All Playbooks</button></Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
