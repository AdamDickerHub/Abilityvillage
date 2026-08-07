/**
 * Transition Playbook — /playbooks/transition
 * Ages 18–21: The critical bridge to adulthood
 */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { GraduationCap, CheckCircle, ExternalLink, ChevronRight, AlertCircle, Heart, Globe, Users, Briefcase, Scale, DollarSign } from "lucide-react";
import SEO from "@/components/SEO";

const SECTIONS = [
  { title: "The Services Cliff: What Happens at 21", icon: AlertCircle,
    content: "At age 21 or 22, students with disabilities age out of school-based services. This is one of the most devastating transitions families face — often called the 'services cliff.' The entitlement to FAPE ends. Adult services are not an entitlement — they are funded programs with waitlists that can be 5–15 years long. Planning must begin by age 14.",
    bullets: ["School-based services end at age 21–22 (varies by state/country)", "Adult services are NOT an entitlement — waitlists apply", "Apply for adult services 2–3 years before aging out", "Vocational Rehabilitation (VR) applications should be filed by age 18", "Day programs, residential services, and supported employment all have waitlists"] },
  { title: "Benefits: SSI, SSDI, Medicaid, and Waivers", icon: DollarSign,
    content: "Turning 18 triggers a re-evaluation for SSI and Medicaid. Many young adults who were receiving children's benefits lose them at 18 because the adult disability standard is different. Apply before turning 18.",
    bullets: ["Apply for SSI before turning 18 — the adult standard is stricter", "SSDI may be available if a parent is retired, disabled, or deceased (Disabled Adult Child benefit)", "Medicaid continues for most SSI recipients — protect it", "Apply for HCBS waivers immediately — waitlists are long", "ABLE accounts allow saving without affecting SSI ($18,000/year limit)"] },
  { title: "Guardianship vs. Supported Decision-Making", icon: Scale,
    content: "At age 18, your child becomes a legal adult. You no longer have automatic authority to make decisions on their behalf. Many families pursue guardianship, but it is not always necessary or appropriate. Supported decision-making is a less restrictive alternative.",
    bullets: ["Guardianship removes legal rights — consider it carefully", "Supported decision-making agreements allow the person to make their own decisions with support", "Healthcare proxy and financial power of attorney are alternatives for specific decisions", "Consult a special needs attorney before age 17", "Many states have limited guardianship options that preserve some rights"] },
  { title: "Vocational Rehabilitation and Employment", icon: Briefcase,
    content: "Vocational Rehabilitation (VR) is a free federal-state program that helps people with disabilities prepare for, find, and keep employment. Apply before leaving school — the transition from school to VR should be seamless.",
    bullets: ["Apply for VR services by age 18 — do not wait until after graduation", "VR can fund college, vocational training, job coaching, and assistive technology", "Supported employment programs provide ongoing job coaching", "Customized employment matches the person's strengths to employer needs", "Benefits counseling is essential — understand how earnings affect SSI/Medicaid"] },
  { title: "Post-Secondary Education Options", icon: GraduationCap,
    content: "College is possible for many students with disabilities, including those with intellectual disabilities. Inclusive post-secondary programs (IPSP) offer college experiences for students with intellectual disabilities.",
    bullets: ["Register with the college disability services office before arrival", "504 Plans replace IEPs in college — students must self-advocate", "Think College lists inclusive post-secondary programs for students with intellectual disabilities", "Community college is often the best starting point", "Vocational training and trade schools are excellent options for many students"] },
  { title: "Global Transition Resources", icon: Globe,
    content: "Transition from school to adult life is a challenge in every country. Here are key resources for different regions.",
    bullets: [
      "USA: NTACT (National Technical Assistance Center on Transition), PACER, Vocational Rehabilitation",
      "Canada: Provincial disability services (ODSP in Ontario, AISH in Alberta)",
      "UK: Preparing for Adulthood program, EHC Plans continue to age 25",
      "Australia: NDIS transition planning, Disability Employment Services",
      "Europe: European Disability Strategy 2021–2030",
    ] },
];

const RESOURCES = [
  { label: "NTACT — Transition Resources", url: "https://transitionta.org", org: "NTACT" },
  { label: "Think College — Post-Secondary Programs", url: "https://thinkcollege.net", org: "Think College" },
  { label: "Ability Village Financial Benefits", url: "/financial-benefits", org: "Ability Village" },
  { label: "NDRN — Supported Decision-Making", url: "https://www.ndrn.org/resource/supported-decision-making/", org: "NDRN" },
  { label: "Job Accommodation Network", url: "https://askjan.org", org: "JAN" },
  { label: "ABLE National Resource Center", url: "https://www.ablenrc.org", org: "ABLE NRC" },
  { label: "Ability Village Future Care Plan", url: "/future-care-plan", org: "Ability Village" },
];

export default function PlaybookTransitionPage() {
  return (
    <>
    <SEO title="Transition Playbook — Ability Village" description="Guide for transitioning from school to adult life with a disability — employment, housing, and benefits." url="/playbooks/transition" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <Link href="/playbooks" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-4 transition-colors">← All Playbooks</Link>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 260)" }}>
                <GraduationCap className="h-6 w-6" style={{ color: "oklch(0.55 0.15 260)" }} />
              </div>
              <div>
                <p className="text-purple-300 text-sm font-semibold uppercase tracking-widest">Life Stage Playbook</p>
                <h1 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Ages 18–21: Transition</h1>
              </div>
            </div>
            <p className="text-gray-300 text-lg max-w-2xl">The critical bridge from school to adult life — navigating benefits, guardianship, employment, and the services cliff.</p>
          </div>
        </section>
        <div className="container py-10 max-w-4xl">
          <div className="space-y-8">
            {SECTIONS.map(section => {
              const Icon = section.icon;
              return (
                <div key={section.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "oklch(0.97 0.02 260)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.55 0.15 260)" }} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">{section.content}</p>
                  <ul className="space-y-2">
                    {section.bullets.map(b => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-purple-500 mt-0.5 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="mt-8 rounded-2xl border border-purple-100 bg-purple-50 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Key Resources for Ages 18–21</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {RESOURCES.map(r => (
                <a key={r.url} href={r.url.startsWith("/") ? r.url : r.url} target={r.url.startsWith("/") ? "_self" : "_blank"} rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition-shadow">
                  <ExternalLink className="h-4 w-4 text-purple-600 shrink-0" />
                  <div><p className="text-sm font-semibold text-gray-900">{r.label}</p><p className="text-xs text-gray-500">{r.org}</p></div>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link href="/playbooks/adult"><button className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.55 0.15 140)" }}>Next: Ages 21+ Adult Life Playbook <ChevronRight className="h-4 w-4" /></button></Link>
            <Link href="/playbooks"><button className="px-5 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">All Playbooks</button></Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
