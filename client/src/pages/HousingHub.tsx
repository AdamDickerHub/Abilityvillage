import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Home, Building2, Users, Heart, Shield, Globe, ArrowRight, DollarSign, Baby, Medal, Wrench, MapPin } from "lucide-react";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";


const HUB_COLOR = "oklch(0.48 0.15 145)";
const HUB_BG = "oklch(0.97 0.02 145)";

const SUB_PAGES = [
  { icon: Building2, title: "Section 8 & HUD Housing", desc: "Housing Choice Vouchers, public housing, HUD programs, and how to apply for rental assistance.", href: "/housing/section-8", badge: "Rental Assistance", color: "oklch(0.48 0.15 145)" },
  { icon: Home, title: "Supported Living", desc: "Supported living arrangements for adults with disabilities — what it is, how to find it, and how to fund it.", href: "/housing/supported-living", badge: "Adults with Disabilities", color: "oklch(0.55 0.15 200)" },
  { icon: Users, title: "Group Homes", desc: "Residential group homes for people with intellectual and developmental disabilities — types, quality, and how to choose.", href: "/housing/group-homes", badge: "Residential Care", color: "oklch(0.60 0.15 260)" },
  { icon: Baby, title: "Aging Out of Foster Care", desc: "Housing resources for young adults aging out of the foster care system — transitional housing, rapid rehousing, and rights.", href: "/housing/aging-out", badge: "Foster Care Youth", color: "oklch(0.65 0.15 30)" },
  { icon: Medal, title: "Veterans Housing", desc: "HUD-VASH vouchers, VA supportive housing, Supportive Services for Veteran Families (SSVF), and homelessness prevention.", href: "/housing/veterans", badge: "Veterans", color: "oklch(0.45 0.12 260)" },
  { icon: Heart, title: "Senior Housing", desc: "Assisted living, memory care, PACE programs, aging in place, and housing options for seniors with disabilities.", href: "/housing/senior", badge: "Seniors 55+", color: "oklch(0.55 0.15 10)" },
  { icon: Wrench, title: "Home Modifications", desc: "Ramps, grab bars, widened doorways, accessible bathrooms — grants, funding, and contractors for home accessibility.", href: "/housing/modifications", badge: "Accessibility", color: "oklch(0.60 0.15 55)" },
  { icon: Globe, title: "International Housing", desc: "Disability housing programs in Canada, UK, Australia, Israel, and worldwide.", href: "/housing/international", badge: "Global", color: "oklch(0.48 0.12 145)" },
];

const CRISIS_LINES = [
  { name: "National Call Center for Homeless Veterans", number: "1-877-4AID-VET (1-877-424-3838)", desc: "24/7 housing crisis support for veterans" },
  { name: "National Homeless Hotline", number: "1-800-HOMELESS (1-800-466-3537)", desc: "Connects to local homeless shelters and services" },
  { name: "HUD Housing Counseling", number: "1-800-569-4287", desc: "Free housing counseling and rental assistance guidance" },
  { name: "211 (USA)", number: "Dial 211", desc: "Local housing resources, emergency shelter, and rental assistance" },
];

export default function HousingHub() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 145)" }}>
      <SEO
        title="Disability Housing Hub"
        description="Find housing resources for people with disabilities — Section 8, supported living, group homes, veteran housing, senior housing, and home modifications."
        url="/housing"
        keywords="disability housing, Section 8 disability, supported living, group homes, veteran housing"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What housing options are available for adults with disabilities?", "acceptedAnswer": { "@type": "Answer", "text": "Options include supported living (staff support in your own home), group homes (shared living with 24/7 support), Section 8 Housing Choice Vouchers, HUD 811 accessible housing, and independent living with home modifications. Contact your state's developmental disability agency to access waiver-funded housing." } },
            { "@type": "Question", "name": "How do I apply for Section 8 housing as a person with a disability?", "acceptedAnswer": { "@type": "Answer", "text": "Apply through your local Public Housing Authority (PHA). People with disabilities receive priority on many waitlists. You'll need documentation of your disability and income. HUD 811 specifically funds accessible rental housing for people with disabilities - apply through your state housing finance agency." } },
            { "@type": "Question", "name": "What home modification grants are available for people with disabilities?", "acceptedAnswer": { "@type": "Answer", "text": "The VA offers SAH/SHA grants up to $109,000 for veterans. HUD's Community Development Block Grant funds local accessibility modifications. Many states have assistive technology loan programs. Habitat for Humanity's Home Repair program also provides accessibility modifications for low-income homeowners." } }
          ]
        }}
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* HERO */}
        <section className="py-16 lg:py-20" style={{ background: `linear-gradient(135deg, oklch(0.22 0.08 145) 0%, oklch(0.28 0.10 200) 100%)` }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: HUB_COLOR }}>
                  <Home className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-semibold uppercase tracking-widest text-green-300">Housing Hub</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Everyone Deserves a Safe Place to Call Home
              </h1>
              <p className="text-lg text-green-100 mb-8 leading-relaxed">
                From Section 8 vouchers to supported living, veterans housing to aging out of foster care — this hub covers every housing option for people with disabilities and those who support them, across the USA and worldwide.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/housing/section-8" className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-xl font-semibold text-sm hover:bg-green-50 transition-colors shadow">
                  <Building2 className="h-4 w-4" style={{ color: HUB_COLOR }} /> Section 8 & HUD
                </Link>
                <Link href="/housing/veterans" className="inline-flex items-center gap-2 bg-white/20 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors border border-white/30">
                  <Medal className="h-4 w-4" /> Veterans Housing
                </Link>
                <Link href="/housing/aging-out" className="inline-flex items-center gap-2 bg-white/20 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors border border-white/30">
                  <Baby className="h-4 w-4" /> Aging Out of Foster Care
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CRISIS BANNER */}
        <div className="bg-red-700 py-4">
          <div className="container">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Shield className="h-5 w-5 text-red-200 shrink-0" />
              <p className="text-sm text-red-100 font-medium">
                <strong className="text-white">Housing Crisis?</strong> If you or someone you know is facing homelessness tonight:
              </p>
              <div className="flex flex-wrap gap-3">
                {CRISIS_LINES.slice(0, 2).map(c => (
                  <a key={c.name} href={`tel:${c.number.replace(/[^0-9]/g, '')}`} className="text-xs font-bold text-white bg-red-600 hover:bg-red-500 px-3 py-1.5 rounded-lg transition-colors">
                    {c.number}
                  </a>
                ))}
                <span className="text-xs text-red-200 self-center">or dial <strong className="text-white">211</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* HUB NAVIGATION */}
        <section className="container py-16">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Explore the Hub</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Guides by Situation</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {SUB_PAGES.map(({ icon: Icon, title, desc, href, badge, color }) => (
              <Link key={href} href={href} className="group relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col">
                <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${color}20` }}>
                  <Icon className="h-5 w-5" style={{ color }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm leading-snug pr-20">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed flex-1">{desc}</p>
                <div className="flex items-center gap-1 mt-3 text-xs font-semibold" style={{ color }}>
                  Explore <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          {/* KEY FACTS */}
          <div className="rounded-2xl p-8 mb-10" style={{ backgroundColor: HUB_BG }}>
            <h3 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>The Housing Crisis for People with Disabilities</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { stat: "15+ years", label: "Average waitlist for disability housing waivers in many states" },
                { stat: "580,000+", label: "People experiencing homelessness on any given night in the USA" },
                { stat: "30%", label: "Of homeless individuals have a disability" },
                { stat: "23,000+", label: "Veterans experiencing homelessness on any given night" },
              ].map(({ stat, label }) => (
                <div key={label} className="bg-white rounded-xl p-4 shadow-sm text-center">
                  <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>{stat}</div>
                  <div className="text-xs text-gray-500 leading-tight">{label}</div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">Housing is one of the most critical unmet needs for people with disabilities. Waitlists for supported housing and Medicaid waivers can stretch for years. This hub is designed to help you navigate every available option — from emergency shelter to long-term supported living — so you can find the right housing solution for your situation.</p>
          </div>

          {/* CRISIS RESOURCES */}
          <div className="rounded-2xl border-2 border-red-100 bg-red-50 p-6 mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Housing Crisis Resources</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {CRISIS_LINES.map(c => (
                <div key={c.name} className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{c.name}</h4>
                  <p className="text-lg font-bold mb-1" style={{ color: "oklch(0.55 0.20 27)" }}>{c.number}</p>
                  <p className="text-xs text-gray-500">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RELATED RESOURCES */}
          <div className="rounded-2xl p-6" style={{ backgroundColor: HUB_BG }}>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Related Resources</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: "Funding & Grants Hub", href: "/funding", desc: "Section 8, HUD grants, state housing programs" },
                { label: "Veterans Hub", href: "/veterans", desc: "HUD-VASH, SSVF, VA housing programs" },
                { label: "Foster Care Hub", href: "/foster-care", desc: "Aging out, transitional housing" },
                { label: "Caregivers Hub", href: "/caregivers", desc: "Caregiver housing and respite resources" },
                { label: "Self-Advocates: Housing", href: "/self-advocates/housing", desc: "Know your housing rights" },
                { label: "Advocates & Legal", href: "/advocates", desc: "Fair Housing Act, housing discrimination" },
                { label: "Funding: State-by-State", href: "/funding/states", desc: "State housing waiver programs" },
                { label: "Funding: Medicaid Waivers", href: "/funding/waivers", desc: "HCBS waivers that fund supported living" },
              ].map(({ label, href, desc }) => (
                <Link key={href} href={href} className="group flex gap-3 p-3 rounded-xl border border-gray-100 bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <Home className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                  <div>
                    <div className="font-semibold text-xs text-gray-900 group-hover:text-green-700 transition-colors">{label}</div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        
      <PeopleAlsoAsk
        accentColor="oklch(0.48 0.12 192)"
        items={[
        { question: "What housing options are available for adults with disabilities?", answer: "Options include supported living (staff support in your own home), group homes (shared living with 24/7 support), Section 8 Housing Choice Vouchers, HUD 811 accessible housing, and independent living with home modifications. Contact your state's developmental disability agency to access waiver-funded housing." },
        { question: "How do I apply for Section 8 housing as a person with a disability?", answer: "Apply through your local Public Housing Authority (PHA). People with disabilities receive priority on many waitlists. You'll need documentation of your disability and income. HUD 811 specifically funds accessible rental housing for people with disabilities — apply through your state housing finance agency." },
        { question: "What home modification grants are available for people with disabilities?", answer: "The VA offers SAH/SHA grants up to $109,000 for veterans. HUD's Community Development Block Grant funds local accessibility modifications. Many states have assistive technology loan programs. Habitat for Humanity's Home Repair program also provides accessibility modifications for low-income homeowners." },
        { question: "What happens to a person with a disability when their parents can no longer care for them?", answer: "Planning ahead is critical. Options include supported living with Medicaid waiver funding, group homes, and family care homes. Parents should apply for HCBS waiver waitlists early (often 5–10 year waits), create a Letter of Intent, establish a Special Needs Trust, and designate a guardian or supported decision-making agreement." },
        ]}
      />
      {/* Resource Pack CTA */}
        <section className="py-10 text-center" style={{ backgroundColor: "oklch(0.48 0.15 145)" }}>
          <div className="container max-w-2xl">
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Take It With You</h2>
            <p className="text-white/80 mb-5">Download our free printable resource pack — key rights, benefits, contacts, and action steps on one page.</p>
            <a href="/housing/resource-pack" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white font-semibold text-sm shadow-lg hover:bg-gray-50 transition-all" style={{ color: "oklch(0.48 0.15 145)" }}>
              🖨️ Get the Housing Resource Pack
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
