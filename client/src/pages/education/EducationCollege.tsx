import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { GraduationCap, Baby, School, ClipboardList, Home, Globe, Cpu, CheckCircle, ChevronRight, DollarSign } from "lucide-react";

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
const HUB_COLOR = "oklch(0.60 0.15 140)";
const HUB_BG = "oklch(0.97 0.02 140)";

export default function EducationCollege() {
  return (
    <HubLayout hubTitle="College & Higher Education" hubTagline="Disability services, accommodations, financial aid, and succeeding in college with a disability" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={GraduationCap} navItems={EDUCATION_NAV} rootLabel="Education Hub" rootHref="/education">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">College is a major transition for students with disabilities. Unlike K-12 education, college does not provide special education — but it does provide disability accommodations under Section 504 and the ADA. The key difference: in college, the student is responsible for self-identifying and requesting accommodations. This guide covers everything you need to know.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Registering with Disability Services</h2>
        <div className="space-y-2 mb-4">
          {[
            { step: "1", title: "Find the Disability Services Office (DSO)", desc: "Every college and university must have a DSO (also called Accessibility Services, Student Disability Services, or similar). Contact them before or at the start of your first semester." },
            { step: "2", title: "Submit documentation", desc: "Provide documentation of your disability — typically a letter from a licensed professional (psychologist, physician, psychiatrist) describing your diagnosis and functional limitations. Some schools have specific documentation requirements." },
            { step: "3", title: "Meet with a DSO counselor", desc: "The counselor reviews your documentation and determines what accommodations are appropriate. You discuss your needs and the accommodations are formalized in an accommodation letter." },
            { step: "4", title: "Provide accommodation letters to professors", desc: "Each semester, you provide accommodation letters to your professors. Professors are required to provide the approved accommodations. You don't have to disclose your specific diagnosis." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Aid for Students with Disabilities</h2>
        <div className="space-y-3">
          {[
            { name: "FAFSA (Free Application for Federal Student Aid)", desc: "All students should complete the FAFSA regardless of disability status. Disability does not affect FAFSA eligibility. Students receiving SSI should note that SSI income is excluded from FAFSA calculations.", amount: "Varies" },
            { name: "Vocational Rehabilitation (VR) Education Funding", desc: "State VR agencies can fund college tuition, fees, books, and living expenses for students with disabilities whose disability affects their employment. Apply through your state VR agency before starting college.", amount: "Full tuition + expenses possible" },
            { name: "HEATH Resource Center Scholarships", desc: "Clearinghouse for disability-related scholarships and financial aid. Lists hundreds of scholarships specifically for students with disabilities.", amount: "Varies" },
            { name: "Google Lime Scholarship", desc: "For students with disabilities studying computer science, computer engineering, or related fields. $10,000 scholarship.", amount: "$10,000" },
            { name: "Anne Ford Scholarship (NCLD)", desc: "For students with documented learning disabilities pursuing a four-year degree. $10,000 scholarship.", amount: "$10,000" },
            { name: "SSDI Student Exception", desc: "Full-time students receiving SSDI may be able to continue receiving benefits while in school under certain circumstances. Contact SSA for details.", amount: "Varies" },
          ].map(f => (
            <div key={f.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{f.name}</h4>
                <span className="text-xs font-bold shrink-0" style={{ color: HUB_COLOR }}>{f.amount}</span>
              </div>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <GuideActions guideId="education-college" guideTitle="College & Higher Education Guide" guideHref="/education/college" hubName="Education Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Disability Services Counselor", searchQuery: "disability services counselor college", description: "College disability services counselors" }, { label: "Educational Transition Specialist", searchQuery: "transition specialist college disability", description: "Specialists in college transition for students with disabilities" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Vocational Training", description: "Alternative to college — trade schools and career training.", href: "/education/vocational" }, { title: "Self-Advocates: College", description: "College resources for self-advocates.", href: "/self-advocates/college" }, { title: "Funding: Grants Database", description: "Scholarships and grants for students with disabilities.", href: "/funding/grants" }, { title: "Playbook: Transition (18–21)", description: "Planning the transition from high school to adult life.", href: "/playbooks/transition" }]} />
    </HubLayout>
  );
}
