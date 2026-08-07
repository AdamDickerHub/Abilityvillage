/**
 * Senior Playbook — /playbooks/senior
 * Ages 55+: Aging with a disability or caring for aging parents
 */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Heart, CheckCircle, ExternalLink, ChevronRight, Globe, Users, Home, Scale, DollarSign, AlertCircle } from "lucide-react";
import SEO from "@/components/SEO";

const SECTIONS = [
  { title: "Aging with a Disability", icon: Heart,
    content: "People who have lived with a disability for decades face unique challenges as they age. Secondary conditions, changing support needs, and the loss of long-term caregivers are among the most significant.",
    bullets: ["Secondary conditions: fatigue, pain, and new health issues are common", "Existing disabilities may change with age (e.g., post-polio syndrome, aging with cerebral palsy)", "Maintain regular health monitoring with providers who know your history", "Plan for changing support needs before they become a crisis", "Connect with aging and disability networks in your area"] },
  { title: "When a Parent with a Disability is Aging", icon: Users,
    content: "Many families are in the position of caring for an aging parent who has a disability, or an aging parent who is the primary caregiver for an adult child with a disability. Both situations require careful planning.",
    bullets: ["Identify successor caregivers before the primary caregiver can no longer provide care", "Complete a Letter of Intent and Future Care Plan", "Establish legal documents (healthcare proxy, power of attorney, guardianship if needed)", "Get on residential service waitlists immediately", "Connect with aging services (Area Agency on Aging in the USA)"] },
  { title: "Medicare and Medicaid in Later Life", icon: DollarSign,
    content: "Medicare becomes available at age 65 for most Americans. For people with disabilities, Medicare may be available earlier through SSDI. Understanding how Medicare and Medicaid interact is critical.",
    bullets: ["SSDI recipients get Medicare after 24 months of benefits", "Medicare Part A: hospital coverage (usually free)", "Medicare Part B: medical coverage (monthly premium)", "Medicare Part D: prescription drug coverage", "Dual eligibility (Medicare + Medicaid) provides the most comprehensive coverage", "Medicare Savings Programs help pay Medicare costs for low-income individuals"] },
  { title: "Long-Term Care Planning", icon: Home,
    content: "Long-term care — including in-home care, assisted living, and nursing home care — is one of the most significant financial and logistical challenges of aging. Planning must begin well before it is needed.",
    bullets: ["Explore long-term care insurance options (most affordable before age 60)", "Medicaid pays for nursing home care for those who qualify financially", "Home and Community Based Services (HCBS) waivers fund in-home care", "Assisted living and memory care facilities vary widely in quality — visit multiple options", "Family caregiving is the most common form of long-term care — plan for caregiver support"] },
  { title: "End-of-Life Planning", icon: Scale,
    content: "End-of-life planning is an act of love — it protects the person's wishes and reduces the burden on family members during an already difficult time.",
    bullets: ["Complete an advance directive / living will", "Designate a healthcare proxy / medical power of attorney", "Complete a POLST (Physician Orders for Life-Sustaining Treatment) form", "Discuss wishes with family members explicitly", "Consider hospice care — it is not giving up, it is comfort-focused care", "Review and update documents regularly"] },
  { title: "Global Senior Disability Resources", icon: Globe,
    content: "Resources for older adults with disabilities vary by country. Here are key programs across Ability Village's coverage regions.",
    bullets: [
      "USA: Medicare, Medicaid, Area Agencies on Aging, HCBS waivers",
      "Canada: Provincial home care programs, OAS/GIS for low-income seniors",
      "UK: NHS continuing healthcare, Local Authority care assessments, Attendance Allowance",
      "Europe: EU Disability Strategy, national pension and care programs",
      "Israel: National Insurance Institute disability benefits, long-term care insurance",
      "Caribbean/Central America: National social security programs, WHO aging frameworks",
    ] },
];

const RESOURCES = [
  { label: "Ability Village Planning Ahead", url: "/planning-ahead", org: "Ability Village" },
  { label: "Ability Village Letter of Intent", url: "/letter-of-intent", org: "Ability Village" },
  { label: "Ability Village Future Care Plan", url: "/future-care-plan", org: "Ability Village" },
  { label: "Medicare.gov", url: "https://www.medicare.gov", org: "CMS" },
  { label: "Eldercare Locator (USA)", url: "https://eldercare.acl.gov", org: "ACL" },
  { label: "NHPCO — Hospice and Palliative Care", url: "https://www.nhpco.org", org: "NHPCO" },
  { label: "Ability Village Financial Benefits", url: "/financial-benefits", org: "Ability Village" },
];

export default function PlaybookSeniorPage() {
  return (
    <>
    <SEO title="Senior Life Stage Playbook — Ability Village" description="Disability support guide for seniors — Medicare, Medicaid, housing, and care options." url="/playbooks/senior" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <Link href="/playbooks" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-4 transition-colors">← All Playbooks</Link>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.03 10)" }}>
                <Heart className="h-6 w-6" style={{ color: "oklch(0.65 0.15 10)" }} />
              </div>
              <div>
                <p className="text-orange-300 text-sm font-semibold uppercase tracking-widest">Life Stage Playbook</p>
                <h1 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Ages 55+: Senior Years</h1>
              </div>
            </div>
            <p className="text-gray-300 text-lg max-w-2xl">Aging with a disability, caring for aging parents, Medicare, long-term care, and end-of-life planning.</p>
          </div>
        </section>
        <div className="container py-10 max-w-4xl">
          <div className="space-y-8">
            {SECTIONS.map(section => {
              const Icon = section.icon;
              return (
                <div key={section.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "oklch(0.97 0.03 10)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.65 0.15 10)" }} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">{section.content}</p>
                  <ul className="space-y-2">
                    {section.bullets.map(b => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-orange-500 mt-0.5 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="mt-8 rounded-2xl border border-orange-100 bg-orange-50 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Key Resources for Ages 55+</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {RESOURCES.map(r => (
                <a key={r.url} href={r.url.startsWith("/") ? r.url : r.url} target={r.url.startsWith("/") ? "_self" : "_blank"} rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition-shadow">
                  <ExternalLink className="h-4 w-4 text-orange-600 shrink-0" />
                  <div><p className="text-sm font-semibold text-gray-900">{r.label}</p><p className="text-xs text-gray-500">{r.org}</p></div>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link href="/playbooks"><button className="px-5 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">← Back to All Playbooks</button></Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}

