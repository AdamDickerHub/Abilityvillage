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
const HUB_COLOR = "oklch(0.65 0.15 55)";
const HUB_BG = "oklch(0.98 0.02 55)";

export default function EducationVocational() {
  return (
    <HubLayout hubTitle="Vocational Training & Career Education" hubTagline="Trade schools, apprenticeships, vocational rehabilitation, and career training for people with disabilities" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Cpu} navItems={EDUCATION_NAV} rootLabel="Education Hub" rootHref="/education">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Vocational training and career education offer powerful pathways to employment for people with disabilities — often more directly than a four-year college degree. State Vocational Rehabilitation (VR) agencies can fund vocational training at no cost for eligible individuals. This guide covers every vocational training option available.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Vocational Rehabilitation (VR) — Free Career Training</h2>
        <p className="text-gray-700 mb-4">Every state has a Vocational Rehabilitation agency that provides free career training, education funding, and employment services for people with disabilities. VR can fund trade school, community college, four-year college, apprenticeships, and on-the-job training.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">What VR Can Fund</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Tuition and fees at trade schools and colleges", "Books, supplies, and tools", "Assistive technology for work or school", "Transportation to training", "Living expenses during training", "Job coaching and placement services", "Workplace accommodations", "Supported employment programs"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">How to Apply for VR</h4>
            <ol className="space-y-1 text-sm text-gray-600 list-decimal list-inside">{["Find your state VR agency (search '[state] vocational rehabilitation')", "Apply online or in person — application is free", "Provide documentation of your disability", "Develop an Individualized Plan for Employment (IPE) with your VR counselor", "Services begin — VR pays for approved training and services"].map(i => <li key={i}>{i}</li>)}</ol>
          </div>
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Vocational Training Options</h2>
        <div className="space-y-3">
          {[
            { name: "Trade Schools / Technical Colleges", desc: "Programs in skilled trades — HVAC, electrical, plumbing, welding, automotive, cosmetology, culinary arts, healthcare (CNA, medical assistant, phlebotomy), IT, and more. Programs typically 6 months to 2 years. Many offer disability accommodations.", funding: "VR, Pell Grant, scholarships" },
            { name: "Community College", desc: "Two-year programs leading to associate degrees or certificates. Lower cost than four-year colleges. Strong disability services. Many programs lead directly to employment.", funding: "VR, Pell Grant, FAFSA, scholarships" },
            { name: "Apprenticeships", desc: "Earn while you learn — apprentices receive wages while learning a skilled trade. Programs in construction, manufacturing, healthcare, IT, and more. Registered Apprenticeship programs through the Department of Labor.", funding: "Paid position — you earn wages" },
            { name: "Supported Employment", desc: "For people with significant disabilities — a job coach helps find and maintain competitive integrated employment. Funded through Medicaid HCBS waivers and VR. Available through many disability service providers.", funding: "Medicaid waiver, VR" },
            { name: "Customized Employment", desc: "Negotiating a job based on the individual's strengths and the employer's unmet needs. Particularly effective for people with intellectual disabilities or autism. Funded through VR and Medicaid waivers.", funding: "VR, Medicaid waiver" },
          ].map(t => (
            <div key={t.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{t.name}</h4>
                <span className="text-xs font-semibold shrink-0 px-2 py-0.5 rounded-full" style={{ backgroundColor: `${HUB_COLOR}20`, color: HUB_COLOR }}>Funding: {t.funding}</span>
              </div>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <GuideActions guideId="education-vocational" guideTitle="Vocational Training Guide" guideHref="/education/vocational" hubName="Education Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Vocational Rehabilitation Counselor", searchQuery: "vocational rehabilitation counselor", description: "VR counselors who help plan career training" }, { label: "Job Coach", searchQuery: "job coach disability supported employment", description: "Job coaches for people with disabilities" }, { label: "Employment Specialist", searchQuery: "employment specialist disability", description: "Specialists in disability employment" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Self-Advocates: Employment", description: "Employment rights and resources for self-advocates.", href: "/self-advocates/employment" }, { title: "Funding: State-by-State", description: "State VR agencies and employment programs.", href: "/funding/states" }, { title: "Playbook: Transition (18–21)", description: "Planning the transition from school to work.", href: "/playbooks/transition" }, { title: "Veterans Employment", description: "Employment programs specifically for veterans.", href: "/veterans/employment" }]} />
    </HubLayout>
  );
}
