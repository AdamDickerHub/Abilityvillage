import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { GraduationCap, Baby, School, ClipboardList, Home, Globe, Cpu, CheckCircle, ChevronRight } from "lucide-react";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Hub", href: "/education", icon: GraduationCap },
  { label: "Early Intervention (0–3)", href: "/education/early-intervention", icon: Baby },
  { label: "IEP Guide", href: "/education/iep", icon: ClipboardList },
  { label: "504 Plans", href: "/education/504", icon: School },
  { label: "College & Higher Ed", href: "/education/college", icon: GraduationCap },
  { label: "Vocational Training", href: "/education/vocational", icon: Cpu },
  { label: "Homeschooling", href: "/education/homeschooling", icon: Home },
  { label: "International Education", href: "/education/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function Education504() {
  return (
    <HubLayout hubTitle="504 Plans" hubTagline="Section 504 accommodations for students who need support but don't qualify for an IEP" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={School} navItems={EDUCATION_NAV} rootLabel="Education Hub" rootHref="/education">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Section 504 of the Rehabilitation Act of 1973 prohibits discrimination against people with disabilities in programs receiving federal funding — including all public schools. A 504 Plan provides accommodations and modifications to help students with disabilities access the general education curriculum, even if they don't qualify for special education under IDEA.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>IEP vs. 504 Plan: Which Does Your Child Need?</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Feature</th><th className="text-left px-4 py-2 font-semibold text-gray-700">IEP</th><th className="text-left px-4 py-2 font-semibold text-gray-700">504 Plan</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Law", "IDEA (Individuals with Disabilities Education Act)", "Section 504 of the Rehabilitation Act"],
                ["Eligibility", "One of 13 specific disability categories AND needs special education", "Any disability that substantially limits a major life activity"],
                ["Services", "Specialized instruction + related services (therapy, etc.)", "Accommodations and modifications only — no specialized instruction"],
                ["Document", "Detailed written plan with goals, services, placement", "Accommodation plan (less formal than IEP)"],
                ["Funding", "Federal special education funding", "No additional funding — general education budget"],
                ["Best for", "Students who need specialized instruction or therapy", "Students who can access general ed with accommodations (ADHD, anxiety, physical disabilities)"],
              ].map(([f, iep, s504]) => (
                <tr key={f} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium text-xs">{f}</td><td className="px-4 py-2 text-xs text-gray-600">{iep}</td><td className="px-4 py-2 text-xs text-gray-600">{s504}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Common 504 Accommodations</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {["Extended time on tests and assignments (1.5x or 2x)", "Preferential seating near the teacher or away from distractions", "Reduced homework load or modified assignments", "Breaks during class or testing", "Use of calculator, spell-checker, or other tools", "Oral testing instead of written", "Copy of teacher's notes or outlines", "Audio recordings of lectures", "Reduced distraction testing environment", "Frequent check-ins from teacher", "Behavior intervention plan (BIP)", "Modified physical education requirements"].map(a => (
            <div key={a} className="flex items-start gap-2 text-sm text-gray-700 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{a}</div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Request a 504 Plan</h2>
        <div className="space-y-2">
          {[
            { step: "1", title: "Submit a written request", desc: "Write to the school's 504 coordinator (every school must have one) requesting a 504 evaluation. Include your child's diagnosis and how it affects their learning." },
            { step: "2", title: "Evaluation", desc: "The school evaluates whether your child has a disability that substantially limits a major life activity. This may include reviewing medical records, teacher observations, and testing." },
            { step: "3", title: "504 meeting", desc: "If eligible, a meeting is held to develop the accommodation plan. You have the right to participate. Bring documentation from your child's doctors and therapists." },
            { step: "4", title: "Implementation and review", desc: "The 504 plan must be reviewed annually. If accommodations aren't being provided, contact the 504 coordinator in writing." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>
      <GuideActions guideId="education-504" guideTitle="504 Plans Guide" guideHref="/education/504" hubName="Education Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "504 Coordinator", searchQuery: "504 coordinator school disability", description: "School 504 coordinators" }, { label: "Educational Advocate", searchQuery: "educational advocate 504", description: "Advocates who help families get 504 accommodations" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "IEP Guide", description: "More comprehensive special education services.", href: "/education/iep" }, { title: "ADA / 504 / IDEA Rights", description: "The legal framework behind 504 plans.", href: "/advocates/ada" }, { title: "College Disability Services", description: "504 accommodations continue in college.", href: "/education/college" }, { title: "Parents: School Rights", description: "Complete guide to school rights for parents.", href: "/parents/school-rights" }]} />
    </HubLayout>
  );
}
