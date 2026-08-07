/**
 * Life Stage Playbooks Hub — /playbooks
 * Overview page linking to all 5 life stage playbooks for individuals with disabilities.
 */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Baby, BookOpen, GraduationCap, Briefcase, Heart, ChevronRight, Globe, Users, Star } from "lucide-react";
import SEO from "@/components/SEO";

const PLAYBOOKS = [
  { href: "/playbooks/early-intervention", icon: Baby, title: "Ages 0–3: Early Intervention", subtitle: "The most critical window for development",
    color: "oklch(0.72 0.15 55)", bg: "oklch(0.97 0.04 55)",
    desc: "Early intervention services, developmental milestones, IFSP process, therapy options, and how to navigate the first years after a diagnosis.",
    highlights: ["IFSP vs IEP", "Speech, OT, PT services", "Parent coaching", "Diagnosis navigation", "Transition to preschool"] },
  { href: "/playbooks/school-age", icon: BookOpen, title: "Ages 4–17: School Age", subtitle: "Navigating education and development",
    color: "oklch(0.48 0.12 192)", bg: "oklch(0.97 0.02 192)",
    desc: "IEP process, school advocacy, social skills, extracurricular inclusion, puberty, mental health, and preparing for adulthood.",
    highlights: ["IEP & 504 Plans", "School advocacy", "Bullying prevention", "Social skills", "Transition planning at 14+"] },
  { href: "/playbooks/transition", icon: GraduationCap, title: "Ages 18–21: Transition", subtitle: "The critical bridge to adulthood",
    color: "oklch(0.55 0.15 260)", bg: "oklch(0.97 0.02 260)",
    desc: "Aging out of school services, adult benefits, vocational rehabilitation, college options, guardianship decisions, and building independence.",
    highlights: ["Aging out of school", "SSI/SSDI benefits", "Vocational rehabilitation", "College options", "Guardianship vs alternatives"] },
  { href: "/playbooks/adult", icon: Briefcase, title: "Ages 21+: Adult Life", subtitle: "Employment, independence, and community",
    color: "oklch(0.55 0.15 140)", bg: "oklch(0.97 0.02 140)",
    desc: "Employment, supported living, day programs, relationships, self-advocacy, healthcare transition, and building a meaningful adult life.",
    highlights: ["Employment & job coaching", "Supported living options", "Day programs", "Relationships & sexuality", "Self-advocacy"] },
  { href: "/playbooks/senior", icon: Heart, title: "Ages 55+: Senior Years", subtitle: "Aging with a disability or caring for aging parents",
    color: "oklch(0.65 0.15 10)", bg: "oklch(0.97 0.03 10)",
    desc: "Aging with a disability, caring for an aging parent with a disability, long-term care planning, Medicare, and end-of-life planning.",
    highlights: ["Aging with disability", "Medicare & Medicaid", "Long-term care", "Caregiver aging", "End-of-life planning"] },
];

export default function PlaybooksPage() {
  return (
    <>
    <SEO title="Life Stage Playbooks — Ability Village" description="Step-by-step guides for every life stage with a disability — from early intervention through senior care." url="/playbooks" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-14" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="text-yellow-300 text-sm font-semibold uppercase tracking-widest">Life Stage Playbooks</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                A Playbook for Every Stage of Life
              </h1>
              <p className="text-gray-300 text-lg">
                Disability is a lifelong journey. Each stage brings different challenges, different systems to navigate, and different opportunities. Choose the playbook that matches where you are right now.
              </p>
            </div>
          </div>
        </section>

        <div className="container py-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PLAYBOOKS.map(pb => {
              const Icon = pb.icon;
              return (
                <Link key={pb.href} href={pb.href}>
                  <div className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: pb.bg }}>
                        <Icon className="h-6 w-6" style={{ color: pb.color }} />
                      </div>
                      <div>
                        <h2 className="font-bold text-gray-900 text-base leading-tight">{pb.title}</h2>
                        <p className="text-xs text-gray-500">{pb.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{pb.desc}</p>
                    <div className="space-y-1 mb-4">
                      {pb.highlights.map(h => (
                        <div key={h} className="flex items-center gap-2 text-xs text-gray-600">
                          <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: pb.color }} />
                          {h}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-sm font-semibold transition-colors" style={{ color: pb.color }}>
                      Open Playbook <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-teal-100 bg-teal-50 p-6 text-center">
            <Globe className="h-8 w-8 text-teal-500 mx-auto mb-3" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">These playbooks cover the world</h2>
            <p className="text-gray-600 text-sm max-w-xl mx-auto">
              While specific programs vary by country, the life stage challenges are universal. Each playbook includes resources for the USA, Canada, UK, Europe, Central America, the Caribbean, and beyond.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
