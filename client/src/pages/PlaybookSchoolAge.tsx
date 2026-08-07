/**
 * School Age Playbook — /playbooks/school-age
 * Ages 4–17: Navigating education and development
 */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { BookOpen, CheckCircle, ExternalLink, ChevronRight, AlertCircle, Heart, Globe, Users, Lightbulb, Scale } from "lucide-react";
import SEO from "@/components/SEO";

const SECTIONS = [
  { title: "The IEP: Your Most Powerful Tool", icon: Scale,
    content: "The Individualized Education Program (IEP) is a legally binding document that describes your child's needs and the services the school must provide. Understanding and advocating for a strong IEP is the single most impactful thing you can do during the school years.",
    bullets: ["Request an evaluation in writing if you suspect a disability", "You are a full member of the IEP team — your input is required", "Review the IEP before the meeting — you do not have to sign at the meeting", "Keep copies of all IEP documents and correspondence", "You can request an IEP meeting at any time if you have concerns", "See our full IEP Guide for step-by-step instructions"] },
  { title: "School Advocacy: Know Your Rights", icon: Scale,
    content: "IDEA (USA), the Education Act (UK), provincial education acts (Canada), and equivalent laws in other countries give students with disabilities the right to appropriate education. Knowing these rights is essential.",
    bullets: [
      "USA: IDEA provides the right to Free Appropriate Public Education (FAPE) in the Least Restrictive Environment (LRE)",
      "UK: EHC Plans provide legal entitlement to support up to age 25",
      "Canada: Each province has education acts protecting students with special needs",
      "You can bring an advocate or attorney to IEP/EHC meetings",
      "You have the right to request an Independent Educational Evaluation (IEE) at school expense if you disagree with the school's evaluation",
      "Document everything in writing — verbal agreements are not enforceable",
    ] },
  { title: "Social Skills and Inclusion", icon: Users,
    content: "Social development is as important as academic development. Many children with disabilities struggle with social skills, which affects friendships, mental health, and long-term outcomes.",
    bullets: ["Request social skills goals in the IEP", "Explore social skills groups (PEERS program is evidence-based)", "Facilitate friendships through structured activities", "Address bullying proactively — children with disabilities are bullied at 2–3x the rate of peers", "Encourage extracurricular participation with appropriate supports", "Consider peer mentoring programs"] },
  { title: "Mental Health During School Years", icon: Heart,
    content: "Anxiety, depression, and other mental health conditions are extremely common in children with disabilities. School-age is when many mental health conditions first emerge or become apparent.",
    bullets: ["Watch for signs of anxiety, depression, and school refusal", "Ensure mental health supports are included in the IEP if needed", "Build a relationship with the school counselor", "Consider therapy outside school for ongoing mental health support", "Address bullying, social isolation, and academic stress proactively", "Know the warning signs of suicidal ideation"] },
  { title: "Transition Planning (Starting at Age 14)", icon: ChevronRight,
    content: "IDEA requires transition planning to begin at age 16, but best practice is to start at age 14. Transition planning addresses post-secondary education, employment, and independent living.",
    bullets: ["Ensure transition goals are in the IEP by age 14–16", "Explore vocational assessments and career interests", "Visit potential post-secondary programs and adult services", "Apply for adult services 2–3 years before aging out of school", "Build self-advocacy skills — the student should be leading their own IEP meetings by high school", "Explore college options including inclusive post-secondary programs"] },
  { title: "Global Education Rights", icon: Globe,
    content: "Education rights for students with disabilities vary by country, but most countries that have ratified the UN CRPD have legal frameworks protecting the right to inclusive education.",
    bullets: [
      "USA: IDEA (ages 3–21), Section 504 of the Rehabilitation Act",
      "UK: Children and Families Act 2014, EHC Plans (ages 0–25)",
      "Canada: Provincial education acts (varies by province)",
      "Australia: Disability Standards for Education 2005",
      "EU: UN CRPD ratified by all EU member states",
      "Israel: Special Education Law 1988 (amended 2018)",
      "Costa Rica: Law 7600 on Equal Opportunities for Persons with Disabilities",
    ] },
];

const RESOURCES = [
  { label: "Wrightslaw — Special Education Law", url: "https://www.wrightslaw.com", org: "Wrightslaw" },
  { label: "Ability Village IEP Guide", url: "/iep", org: "Ability Village" },
  { label: "PACER Center", url: "https://www.pacer.org", org: "PACER" },
  { label: "PEERS Social Skills Program", url: "https://www.semel.ucla.edu/peers", org: "UCLA" },
  { label: "Understood.org", url: "https://www.understood.org", org: "Understood" },
  { label: "StopBullying.gov", url: "https://www.stopbullying.gov", org: "HHS" },
  { label: "NTACT — Transition Resources", url: "https://transitionta.org", org: "NTACT" },
];

export default function PlaybookSchoolAgePage() {
  return (
    <>
    <SEO title="School Age Playbook — Ability Village" description="Guide for school-age children with disabilities — IEP, 504 plans, therapies, and school rights." url="/playbooks/school-age" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <Link href="/playbooks" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-4 transition-colors">← All Playbooks</Link>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
                <BookOpen className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <div>
                <p className="text-teal-300 text-sm font-semibold uppercase tracking-widest">Life Stage Playbook</p>
                <h1 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Ages 4–17: School Age</h1>
              </div>
            </div>
            <p className="text-gray-300 text-lg max-w-2xl">Navigating the education system, building social skills, supporting mental health, and preparing for the transition to adulthood.</p>
          </div>
        </section>
        <div className="container py-10 max-w-4xl">
          <div className="space-y-8">
            {SECTIONS.map(section => {
              const Icon = section.icon;
              return (
                <div key={section.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">{section.content}</p>
                  <ul className="space-y-2">
                    {section.bullets.map(b => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-teal-500 mt-0.5 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="mt-8 rounded-2xl border border-teal-100 bg-teal-50 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Key Resources for Ages 4–17</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {RESOURCES.map(r => (
                <a key={r.url} href={r.url.startsWith("/") ? r.url : r.url} target={r.url.startsWith("/") ? "_self" : "_blank"} rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition-shadow">
                  <ExternalLink className="h-4 w-4 text-teal-600 shrink-0" />
                  <div><p className="text-sm font-semibold text-gray-900">{r.label}</p><p className="text-xs text-gray-500">{r.org}</p></div>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link href="/playbooks/transition"><button className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.55 0.15 260)" }}>Next: Ages 18–21 Transition Playbook <ChevronRight className="h-4 w-4" /></button></Link>
            <Link href="/playbooks"><button className="px-5 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">All Playbooks</button></Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
