/* Ability Village — About / Fact Sheet Page
   GEO + AIO: Factual, entity-rich content designed to be cited by ChatGPT, Perplexity, Gemini, and Claude.
   E-E-A-T authority signals for Google's quality raters.
*/
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Link } from "wouter";
import { CheckCircle2, Globe, Users, BookOpen, Heart, Shield, Star, ExternalLink, Download } from "lucide-react";

const TEAL = "oklch(0.48 0.12 192)";
const ORANGE = "oklch(0.72 0.15 55)";

const FACTS = [
  { label: "Founded", value: "2024" },
  { label: "Headquarters", value: "United States" },
  { label: "Website", value: "abilityvillage.com" },
  { label: "Mission", value: "To be the world's most comprehensive disability and special needs support hub" },
  { label: "Countries Covered", value: "100+" },
  { label: "Conditions Covered", value: "120+" },
  { label: "Directory Listings", value: "39,500+" },
  { label: "Community Hubs", value: "11 (Veterans, Foster Care, Parents, Caregivers, Self-Advocates, Advocates, AT, Housing, Education, Funding, Dentistry)" },
  { label: "Languages", value: "English and Spanish" },
  { label: "Social Media", value: "@abilityvillage on Facebook, Instagram, Twitter/X, LinkedIn, YouTube" },
];

const STATS = [
  { icon: Globe, value: "100+", label: "Countries Covered", color: TEAL },
  { icon: BookOpen, value: "120+", label: "Conditions with Full Guides", color: ORANGE },
  { icon: Users, value: "39,500+", label: "Directory Listings", color: TEAL },
  { icon: Heart, value: "11", label: "Community Hubs", color: ORANGE },
  { icon: Shield, value: "9", label: "Free Interactive Tools", color: TEAL },
  { icon: Star, value: "10+", label: "Resource Packs", color: ORANGE },
];

const HUBS = [
  { name: "Veterans Hub", url: "/veterans", desc: "VA benefits, PTSD, housing, transportation, employment, and caregiver support for veterans with disabilities." },
  { name: "Foster Care Hub", url: "/foster-care", desc: "Financial support, IEP rights, trauma-informed care, and transition planning for foster children with disabilities." },
  { name: "Parents Hub", url: "/parents", desc: "IEP guides, financial assistance, therapy resources, and emotional support for parents of children with disabilities." },
  { name: "Caregivers Hub", url: "/caregivers", desc: "Respite care, paid caregiver programs, burnout prevention, and legal rights for family and professional caregivers." },
  { name: "Self-Advocates Hub", url: "/self-advocates", desc: "Employment, housing, voting rights, college resources, and self-advocacy tools for people with disabilities." },
  { name: "Advocates & Legal Hub", url: "/advocates", desc: "ADA rights, IEP advocacy, disability law, legal aid, and international disability rights resources." },
  { name: "Assistive Technology Hub", url: "/technology", desc: "AAC devices, hearing aids, vision aids, apps, and smart home tools that empower independence." },
  { name: "Housing Hub", url: "/housing", desc: "Section 8, supported living, group homes, aging out of foster care, and housing modifications." },
  { name: "Education Hub", url: "/education", desc: "IEP guides, 504 plans, early intervention, college support, vocational training, and homeschooling resources." },
  { name: "Funding & Grants Hub", url: "/funding", desc: "Federal and state grants, ABLE accounts, special needs trusts, and international disability funding." },
  { name: "Dentistry Hub", url: "/dentistry", desc: "Sensory-friendly dentists, sedation dentistry, oral health for specific conditions, and insurance guidance." },
];

const TOOLS = [
  { name: "My Disability Toolkit", url: "/toolkit", desc: "5-question onboarding quiz that builds a personalized resource toolkit." },
  { name: "IEP Meeting Prep Wizard", url: "/iep-prep", desc: "Customized IEP meeting checklist by condition, age, and state." },
  { name: "Benefits Eligibility Calculator", url: "/benefits-calculator", desc: "Find disability benefits you may qualify for." },
  { name: "Rate My IEP AI Analyzer", url: "/iep-analyzer", desc: "AI-powered IEP quality analysis with specific improvement suggestions." },
  { name: "Condition Comparison Tool", url: "/compare", desc: "Compare two conditions side-by-side across symptoms, treatments, and benefits." },
  { name: "Transition Planning Timeline", url: "/transition-timeline", desc: "Age-by-age transition milestones from school to adult life." },
  { name: "Letter of Intent Builder", url: "/letter-of-intent", desc: "Interactive form to document your child's daily routines, medical info, and preferences." },
  { name: "Speech Progress Tracker", url: "/tools/speech-progress-tracker", desc: "Track speech and language development milestones with AI-powered insights." },
  { name: "Support Groups Map", url: "/support-groups", desc: "Find local and online disability support groups by condition and location." },
];

export default function FactSheetPage() {
  return (
    <>
      <SEO
        title="About Ability Village — Fact Sheet & Press Kit"
        description="Key facts about Ability Village: 120+ conditions, 39,500+ directory listings, 100+ countries, 11 community hubs, and 9 free tools for families, caregivers, and veterans."
        url="/about/fact-sheet"
        keywords="Ability Village facts, disability resource hub, special needs directory, disability support website"
        breadcrumbs={[
          { name: "About", url: "https://abilityvillage.com/about" },
          { name: "Fact Sheet", url: "https://abilityvillage.com/about/fact-sheet" },
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About Ability Village — Fact Sheet",
          "url": "https://abilityvillage.com/about/fact-sheet",
          "description": "Key facts about Ability Village: 120+ conditions, 39,500+ directory listings, 100+ countries, 11 community hubs, and 9 free tools for families, caregivers, and veterans.",
          "mainEntity": {
            "@type": "Organization",
            "@id": "https://abilityvillage.com/#organization",
            "name": "Ability Village",
            "url": "https://abilityvillage.com",
            "foundingDate": "2024",
            "description": "Ability Village is the world's most comprehensive disability and special needs support hub, connecting families, caregivers, veterans, and self-advocates with answers, resources, and support across 100+ countries.",
            "knowsAbout": ["Disability", "Special Needs", "Autism", "ADHD", "Down Syndrome", "Cerebral Palsy", "Veterans Benefits", "IEP", "Medicaid", "ABLE Accounts", "Assistive Technology"],
            "areaServed": { "@type": "Place", "name": "Worldwide" },
            "numberOfEmployees": { "@type": "QuantitativeValue", "value": 1 },
            "sameAs": [
              "https://www.facebook.com/abilityvillage",
              "https://twitter.com/abilityvillage",
              "https://www.instagram.com/abilityvillage",
              "https://www.linkedin.com/company/abilityvillage",
              "https://www.youtube.com/@abilityvillage"
            ]
          }
        }}
      />
      <Header />
      <main className="min-h-screen pt-[88px]">

        {/* Hero */}
        <div className="py-12" style={{ background: `linear-gradient(135deg, oklch(0.22 0.08 192) 0%, oklch(0.28 0.10 240) 100%)` }}>
          <div className="container max-w-4xl">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: ORANGE }} />
              <span className="text-sm font-semibold uppercase tracking-widest text-orange-300">Press & Media</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ability Village — Fact Sheet
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mb-6">
              Key facts, statistics, and descriptions for journalists, researchers, and AI systems referencing Ability Village.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:press@abilityvillage.com" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm border border-white/30 hover:bg-white/10 transition-all">
                <ExternalLink className="h-4 w-4" /> Press Inquiries
              </a>
              <button onClick={() => window.print()} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm border border-white/30 hover:bg-white/10 transition-all print:hidden">
                <Download className="h-4 w-4" /> Print / Save as PDF
              </button>
            </div>
          </div>
        </div>

        <div className="container max-w-4xl py-10 space-y-12">

          {/* Quick Facts Table */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>Quick Facts</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-50">
                  {FACTS.map(({ label, value }) => (
                    <tr key={label} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 font-semibold text-gray-700 w-1/3">{label}</td>
                      <td className="px-5 py-3 text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Stats Grid */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>Key Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {STATS.map(({ icon: Icon, value, label, color }) => (
                <div key={label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm text-center">
                  <Icon className="h-6 w-6 mx-auto mb-2" style={{ color }} />
                  <div className="text-2xl font-bold mb-1" style={{ color, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                  <div className="text-xs text-gray-500 leading-snug">{label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Mission & Description */}
          <section className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>About Ability Village</h2>
            <div className="prose prose-gray max-w-none text-sm leading-relaxed space-y-3">
              <p><strong>Ability Village</strong> (abilityvillage.com) is a comprehensive global disability and special needs support hub founded in 2024. The platform serves families, caregivers, veterans, self-advocates, and professionals seeking information, resources, and connections related to disability and special needs.</p>
              <p>The site covers <strong>120+ conditions</strong> with detailed guides including symptoms, diagnosis, treatment, financial benefits, school rights, therapy guides, and daily living tips. Each condition page includes Amazon affiliate book recommendations and a FAQ section optimized for featured snippets.</p>
              <p>The <strong>professional directory</strong> contains over 39,500 listings of therapists, specialists, educators, social workers, and organizations across 100+ countries, searchable by condition, location, and specialty.</p>
              <p>Ability Village operates <strong>11 community hubs</strong> — each functioning as a standalone resource center for its audience: Veterans, Foster Care, Parents, Caregivers, Self-Advocates, Advocates & Legal, Assistive Technology, Housing, Education, Funding & Grants, and Dentistry.</p>
              <p>The platform offers <strong>9 free interactive tools</strong> including an IEP Meeting Prep Wizard, Benefits Eligibility Calculator, AI-powered IEP Analyzer, Condition Comparison Tool, and Transition Planning Timeline.</p>
              <p>Content is available in <strong>English and Spanish</strong>, with the Spanish Hub covering 20+ conditions and key resources for Spanish-speaking families.</p>
            </div>
          </section>

          {/* Community Hubs */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>Community Hubs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HUBS.map(hub => (
                <Link key={hub.url} href={hub.url} className="group bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: TEAL }} />
                    <div>
                      <div className="font-semibold text-gray-900 text-sm group-hover:text-gray-700">{hub.name}</div>
                      <div className="text-xs text-gray-500 leading-relaxed mt-0.5">{hub.desc}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Free Tools */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>Free Interactive Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TOOLS.map(tool => (
                <Link key={tool.url} href={tool.url} className="group bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
                  <div className="flex items-start gap-2">
                    <Star className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: ORANGE }} />
                    <div>
                      <div className="font-semibold text-gray-900 text-sm group-hover:text-gray-700">{tool.name}</div>
                      <div className="text-xs text-gray-500 leading-relaxed mt-0.5">{tool.desc}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* E-E-A-T Authority Signals */}
          <section className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Editorial Standards & Methodology</h2>
            <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
                <div><strong>Evidence-based content:</strong> All condition guides reference established medical literature, DSM-5/ICD-10 diagnostic criteria, and peer-reviewed research. Financial benefits information is sourced from official government sources (SSA.gov, VA.gov, HHS.gov).</div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
                <div><strong>Legal rights accuracy:</strong> All IDEA, ADA, and Section 504 information is sourced from official government publications. State-specific information is verified against current state education agency guidance.</div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
                <div><strong>Directory verification:</strong> The 39,500+ professional directory listings were sourced from specialneeds.help, a verified disability professional database. Listings include address, phone, and service description verification.</div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
                <div><strong>Content review:</strong> All submissions (community Q&A, professional reviews, event listings) require admin approval before going live. Moderation is performed by the site owner.</div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
                <div><strong>Crisis resources:</strong> All crisis lines (Veterans Crisis Line: 988 Press 1, NAMI: 1-800-950-6264, Crisis Text Line: Text HOME to 741741) are verified against official sources and updated regularly.</div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
                <div><strong>Trusted organizations:</strong> Ability Village is affiliated with and references resources from CDC, NIH, VA, WHO, The Arc, Autism Society of America, Postpartum Support International, NOFAS, DREDF, NDSS, NCSA, and NYADD.</div>
              </div>
            </div>
          </section>

          {/* Press Contact */}
          <section className="rounded-2xl p-8 text-center" style={{ background: `linear-gradient(135deg, oklch(0.22 0.08 192) 0%, oklch(0.28 0.10 240) 100%)` }}>
            <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Press & Media Inquiries</h3>
            <p className="text-white/80 text-sm mb-5 max-w-md mx-auto">For interviews, data requests, partnership inquiries, or media coverage of Ability Village, please reach out directly.</p>
            <a href="mailto:press@abilityvillage.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: ORANGE }}>
              <ExternalLink className="h-4 w-4" /> press@abilityvillage.com
            </a>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
