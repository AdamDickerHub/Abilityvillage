import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, CheckCircle, ChevronRight, ExternalLink } from "lucide-react";

const SA_NAV: HubNavItem[] = [
  { label: "Self-Advocates Hub", href: "/self-advocates", icon: Home },
  { label: "Know Your Rights", href: "/self-advocates/rights", icon: Scale },
  { label: "Employment", href: "/self-advocates/employment", icon: Briefcase },
  { label: "Housing", href: "/self-advocates/housing", icon: Building },
  { label: "Healthcare Decisions", href: "/self-advocates/healthcare", icon: Heart },
  { label: "Voting", href: "/self-advocates/voting", icon: Vote },
  { label: "College & Higher Ed", href: "/self-advocates/college", icon: GraduationCap },
  { label: "International Rights", href: "/self-advocates/international", icon: Globe },
];
const COLOR = "oklch(0.48 0.12 192)";
const BG = "oklch(0.97 0.02 192)";

export default function SelfAdvocatesCollege() {
  return (
    <HubLayout hubTitle="College & Higher Education" hubTagline="Disability services, accommodations, financial aid, and thriving in college with a disability" hubColor={COLOR} hubBg={BG} hubIcon={GraduationCap} navItems={SA_NAV} rootLabel="Self-Advocates Hub" rootHref="/self-advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">College is achievable for students with disabilities. The ADA and Section 504 protect your right to equal access to higher education. Unlike K-12, in college <strong>you are responsible for self-advocating</strong> — the school won't automatically provide accommodations. This guide helps you navigate college with a disability.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Differences: K-12 vs. College</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Factor</th><th className="text-left px-4 py-2 font-semibold text-gray-700">K-12 (IDEA/504)</th><th className="text-left px-4 py-2 font-semibold text-gray-700">College (ADA/504)</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Who initiates", "School identifies and reaches out", "Student must self-identify to disability services"],
                ["Documentation", "School provides evaluations at no cost", "Student must provide documentation (at own expense)"],
                ["IEP", "Required and legally binding", "Does not exist in college — no IEP"],
                ["Accommodations", "School provides what student needs", "School provides 'equal access' — not necessarily the same level of support"],
                ["Parents' role", "Parents are part of the IEP team", "Parents have no legal role (FERPA applies)"],
                ["Advocacy", "School advocates for student", "Student must self-advocate"],
              ].map(([factor, k12, college]) => (
                <tr key={factor} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{factor}</td><td className="px-4 py-2 text-gray-600">{k12}</td><td className="px-4 py-2 text-gray-600">{college}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Get Accommodations in College</h2>
        <div className="space-y-3">
          {[
            { step: "1", title: "Contact the Disability Services Office", desc: "Every college has a Disability Services Office (DSO) or Office for Students with Disabilities. Contact them before or at the start of each semester." },
            { step: "2", title: "Provide documentation", desc: "You'll need documentation of your disability from a qualified professional (psychologist, physician, audiologist, etc.). The documentation must be current and describe how your disability affects your functioning." },
            { step: "3", title: "Request specific accommodations", desc: "Tell the DSO what accommodations you need. Common accommodations: extended time, quiet testing environment, note-taking support, accessible formats, priority registration, housing accommodations." },
            { step: "4", title: "Notify your professors", desc: "The DSO will provide a letter for each of your professors. You must give this letter to each professor and discuss your accommodations. Professors are not required to provide accommodations without this letter." },
            { step: "5", title: "Self-advocate throughout the semester", desc: "If accommodations aren't being provided, follow up with the DSO and your professor. Document all communications. You have the right to appeal if accommodations are denied." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="self-advocates-college"
        guideTitle="College & Higher Education"
        guideHref="/self-advocates/college"
        hubName="Self-Advocates Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "College Disability Services Coordinator", searchQuery: "college disability services coordinator", description: "Coordinators who manage disability accommodations in higher education" },
          { label: "Educational Consultant", searchQuery: "educational consultant disability college", description: "Consultants who help students with disabilities choose and succeed in college" },
          { label: "Transition Specialist", searchQuery: "transition specialist college disability", description: "Specialists who help students transition from high school to college" },
        ]}
      />
    </HubLayout>
  );
}
