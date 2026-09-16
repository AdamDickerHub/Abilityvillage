import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { GraduationCap, Baby, ClipboardList, School, Cpu, Home, Globe, CheckCircle, ExternalLink, ChevronRight, BookOpen, DollarSign } from "lucide-react";
import SEO from "@/components/SEO";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Resource Hub", href: "/education", icon: GraduationCap },
  { label: "Early Intervention (0–3)", href: "/education/early-intervention", icon: Baby },
  { label: "IEP Guide", href: "/education/iep", icon: ClipboardList },
  { label: "504 Plans", href: "/education/504", icon: School },
  { label: "College & Higher Ed", href: "/education/college", icon: GraduationCap },
  { label: "Vocational Training", href: "/education/vocational", icon: Cpu },
  { label: "Homeschooling", href: "/education/homeschooling", icon: Home },
  { label: "International Education", href: "/education/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.18 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function EducationVocational() {
  return (
    <>
    <SEO title="Vocational Rehabilitation — Education Resource Hub" description="Vocational rehabilitation services for people with disabilities — job training, placement, and assistive technology." url="/education/vocational" 
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "Vocational Rehabilitation", url: "https://abilityvillage.com/education/vocational" },
        ]}
      />
<HubLayout hubTitle="Vocational Training & Supported Employment" hubTagline="Vocational rehabilitation, job training programs, supported employment, and transition from school to work" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Cpu} navItems={EDUCATION_NAV} rootLabel="Education Resource Hub" rootHref="/education">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Vocational Rehabilitation (VR)</h2>
        <p className="text-gray-600 mb-5">Free employment services for people with disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What VR Provides" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What VR Provides</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VR provides free employment services including vocational evaluation, job training, job placement, assistive technology, college funding, and supported employment. Contact your state's VR agency.</p>
            </div>
            <div key="Eligibility" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Eligibility</h4>
              <p className="text-xs text-gray-500 leading-relaxed">People with physical or mental disabilities that create a barrier to employment. VR serves people with all types of disabilities.</p>
            </div>
            <div key="Individualized Plan for Employment (IPE)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Individualized Plan for Employment (IPE)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VR develops an IPE with you outlining your employment goal and the services needed to achieve it. You are an equal partner in developing the IPE.</p>
            </div>
            <div key="VR and College" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VR and College</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VR can fund college education if it is needed to achieve your employment goal. This is one of the most valuable VR benefits.</p>
            </div>
            <div key="Supported Employment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supported Employment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Job coaches provide on-the-job training and support for people with significant disabilities. Available through VR and many disability organizations.</p>
            </div>
            <div key="Ticket to Work" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ticket to Work</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Social Security program providing free employment services to SSI and SSDI recipients. Allows you to work without immediately losing benefits.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Job Training Programs</h2>
        <p className="text-gray-600 mb-5">Specialized training programs for people with disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Project SEARCH" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Project SEARCH</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Internship-based transition program for students with intellectual and developmental disabilities. Provides work experience in a hospital or business setting. projectsearch.us</p>
            </div>
            <div key="WIOA — Workforce Innovation and Opportunity Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">WIOA — Workforce Innovation and Opportunity Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal law funding job training and employment services. Includes specific provisions for people with disabilities. Find your local American Job Center at careeronestop.org.</p>
            </div>
            <div key="AbilityOne Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AbilityOne Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal program creating employment opportunities for people who are blind or have significant disabilities through government contracts. abilityone.gov</p>
            </div>
            <div key="Customized Employment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Customized Employment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Individualized approach to employment that matches a person's specific skills and interests to an employer's unmet needs. Available through VR and supported employment providers.</p>
            </div>
            <div key="Pre-Employment Transition Services (Pre-ETS)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Pre-Employment Transition Services (Pre-ETS)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Services for students with disabilities ages 14–21 including job exploration, work-based learning, and workplace readiness. Available through VR.</p>
            </div>
            <div key="Apprenticeships" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Apprenticeships</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many apprenticeship programs are open to people with disabilities. Apprenticeships provide paid, on-the-job training. apprenticeship.gov</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Transition from School to Work</h2>
        <p className="text-gray-600 mb-5">Planning the transition from school to employment.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Transition Planning in the IEP" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Transition Planning in the IEP</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Starting at age 16 (or earlier in many states), the IEP must include transition goals and services for post-secondary education, employment, and independent living.</p>
            </div>
            <div key="Self-Determination Skills" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Self-Determination Skills</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Students with disabilities need self-determination skills — knowing their strengths and needs, setting goals, and advocating for themselves — to succeed in the workplace.</p>
            </div>
            <div key="Work-Based Learning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Work-Based Learning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Internships, job shadowing, and work experience during high school help students explore careers and develop work skills.</p>
            </div>
            <div key="Benefits Planning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Benefits Planning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Before starting work, consult a benefits counselor to understand how work will affect SSI, SSDI, Medicaid, and other benefits.</p>
            </div>
            <div key="Disclosure Decisions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disclosure Decisions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Deciding whether and how to disclose a disability to an employer is a personal decision. Consider the pros and cons carefully.</p>
            </div>
            <div key="APSE — Employment First" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">APSE — Employment First</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Employment First movement promotes competitive integrated employment as the first and preferred outcome for people with disabilities. apse.org</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
