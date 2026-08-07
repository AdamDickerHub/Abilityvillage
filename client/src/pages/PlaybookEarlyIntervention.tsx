/**
 * Early Intervention Playbook — /playbooks/early-intervention
 * Ages 0–3: The most critical window for development
 */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Baby, CheckCircle, ExternalLink, ChevronRight, AlertCircle, Heart, Globe, BookOpen, Phone, Lightbulb } from "lucide-react";
import SEO from "@/components/SEO";

const SECTIONS = [
  { title: "Understanding Early Intervention", icon: Baby,
    content: `Early intervention (EI) refers to services and supports for children from birth to age 3 who have developmental delays or disabilities. Research consistently shows that the brain is most plastic — most capable of change — in the first three years of life. Early, intensive support during this window produces dramatically better outcomes than the same support provided later.

Early intervention is not just for children with a confirmed diagnosis. If you have any concern about your child's development, you can request an evaluation. The evaluation is free, and you do not need a doctor's referral in most countries.`,
    bullets: ["Speech-Language Therapy (SLT)", "Occupational Therapy (OT)", "Physical Therapy (PT)", "Special Instruction / Developmental Therapy", "Vision and Hearing Services", "Family Training and Counseling", "Service Coordination"] },
  { title: "Developmental Milestones to Watch", icon: AlertCircle,
    content: "These are red flags that warrant immediate evaluation — not a diagnosis, but a reason to seek professional assessment.",
    bullets: [
      "By 6 months: Not smiling or showing joyful expressions",
      "By 9 months: Not babbling, pointing, or waving",
      "By 12 months: No words; not responding to name",
      "By 16 months: No single words",
      "By 24 months: No two-word phrases",
      "Any age: Loss of previously acquired skills",
      "Any age: No eye contact or social engagement",
    ] },
  { title: "The IFSP Process (USA) and Global Equivalents", icon: BookOpen,
    content: `In the USA, children ages 0–3 receive services through an Individualized Family Service Plan (IFSP) — not an IEP. The IFSP focuses on the whole family, not just the child. Services are provided in the child's natural environment (home, daycare) rather than a clinic.

**Global equivalents:**
- **Canada:** Each province has its own early intervention program. Ontario's Infant and Child Development Program is well-developed.
- **UK:** Children's Centres and the Early Support program provide family-centered early intervention.
- **Australia:** Early Childhood Early Intervention (ECEI) through the NDIS.
- **Europe:** Varies by country; most EU countries have early intervention frameworks under the CRPD.
- **Costa Rica & Caribbean:** Contact the national Ministry of Education or Health for early intervention services.`,
    bullets: ["Request an evaluation in writing from your state/provincial Early Intervention program", "Evaluation must be completed within 45 days (USA)", "IFSP meeting held within 45 days of referral", "Services begin as soon as IFSP is signed", "Transition planning to preschool begins at age 2.5"] },
  { title: "Navigating a New Diagnosis", icon: Heart,
    content: "Receiving a diagnosis for your child is one of the most emotionally intense experiences a parent can face. Here is what to do in the first 30 days.",
    bullets: [
      "Allow yourself to grieve — this is a normal and necessary process",
      "Connect with a parent who has been through this — peer support is invaluable",
      "Do NOT make major decisions in the first 30 days",
      "Request early intervention services immediately — do not wait for a confirmed diagnosis",
      "Find the condition-specific parent organization (e.g., Autism Society, NDSS for Down syndrome)",
      "Get a second opinion if you are uncertain about the diagnosis",
      "Focus on what your child CAN do, not just the challenges",
    ] },
  { title: "Parent Coaching and Family Involvement", icon: Lightbulb,
    content: "Research shows that parent coaching — where therapists teach parents to embed therapeutic strategies into daily routines — produces better outcomes than clinic-based therapy alone. You are your child's most important therapist.",
    bullets: [
      "Ask your therapists to teach you what to do at home",
      "Embed therapy goals into daily routines (bath time, meals, play)",
      "Read to your child every day — language exposure is critical",
      "Follow your child's lead in play — this builds connection and communication",
      "Join a parent training program (Hanen, RDI, ESDM parent coaching)",
    ] },
];

const RESOURCES = [
  { label: "CDC Learn the Signs. Act Early.", url: "https://www.cdc.gov/ncbddd/actearly/index.html", org: "CDC" },
  { label: "Find Your State's Early Intervention Program", url: "https://www.cdc.gov/ncbddd/actearly/parents/states.html", org: "CDC" },
  { label: "Zero to Three", url: "https://www.zerotothree.org", org: "Zero to Three" },
  { label: "ASHA — Early Intervention", url: "https://www.asha.org/public/speech/disorders/early-intervention/", org: "ASHA" },
  { label: "Hanen Centre — Parent Programs", url: "https://www.hanen.org", org: "Hanen" },
  { label: "NDIS Early Childhood (Australia)", url: "https://www.ndis.gov.au/applying-access-ndis/how-apply/early-childhood-approach", org: "NDIS" },
  { label: "Ability Village Conditions A–Z", url: "/conditions", org: "Ability Village" },
];

export default function PlaybookEarlyInterventionPage() {
  return (
    <>
    <SEO title="Early Intervention Playbook — Ability Village" description="Guide for families of children ages 0-3 with disabilities — early intervention services, therapies, and support." url="/playbooks/early-intervention" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <Link href="/playbooks" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-4 transition-colors">
              ← All Playbooks
            </Link>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.04 55)" }}>
                <Baby className="h-6 w-6" style={{ color: "oklch(0.72 0.15 55)" }} />
              </div>
              <div>
                <p className="text-yellow-300 text-sm font-semibold uppercase tracking-widest">Life Stage Playbook</p>
                <h1 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Ages 0–3: Early Intervention
                </h1>
              </div>
            </div>
            <p className="text-gray-300 text-lg max-w-2xl">
              The first three years are the most critical window for brain development. Early support during this period produces dramatically better lifelong outcomes.
            </p>
          </div>
        </section>

        <div className="container py-10 max-w-4xl">
          <div className="space-y-8">
            {SECTIONS.map(section => {
              const Icon = section.icon;
              return (
                <div key={section.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "oklch(0.97 0.04 55)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.72 0.15 55)" }} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                  </div>
                  <div className="text-sm text-gray-700 leading-relaxed mb-4 whitespace-pre-line">{section.content}</div>
                  <ul className="space-y-2">
                    {section.bullets.map(b => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-yellow-500 mt-0.5 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-yellow-100 bg-yellow-50 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Key Resources for Ages 0–3</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {RESOURCES.map(r => (
                <a key={r.url} href={r.url.startsWith("/") ? r.url : r.url} target={r.url.startsWith("/") ? "_self" : "_blank"} rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition-shadow">
                  <ExternalLink className="h-4 w-4 text-yellow-600 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{r.label}</p>
                    <p className="text-xs text-gray-500">{r.org}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link href="/playbooks/school-age">
              <button className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm transition-colors"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                Next: Ages 4–17 School Age Playbook <ChevronRight className="h-4 w-4" />
              </button>
            </Link>
            <Link href="/playbooks">
              <button className="px-5 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">
                All Playbooks
              </button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
