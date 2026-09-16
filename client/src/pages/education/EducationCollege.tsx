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

export default function EducationCollege() {
  return (
    <>
    <SEO title="College with a Disability — Education Resource Hub" description="Guide to college for students with disabilities — disability services, accommodations, and financial aid." url="/education/college" 
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "College with a Disability", url: "https://abilityvillage.com/education/college" },
        ]}
      />
<HubLayout hubTitle="College & Higher Education with a Disability" hubTagline="Your rights in college, disability services, accommodations, financial aid, and succeeding academically" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={GraduationCap} navItems={EDUCATION_NAV} rootLabel="Education Resource Hub" rootHref="/education">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your Rights in College</h2>
        <p className="text-gray-600 mb-5">College disability rights are different from K-12 rights.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Section 504 and ADA in College" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 and ADA in College</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Colleges must provide reasonable accommodations under Section 504 and the ADA. Unlike K-12, colleges are not required to provide an IEP or FAPE — you must self-identify and request accommodations.</p>
            </div>
            <div key="Self-Identification is Required" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Self-Identification is Required</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Unlike K-12, colleges will not seek you out. You must contact the Disability Services Office (DSO) and provide documentation of your disability.</p>
            </div>
            <div key="Documentation Requirements" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Documentation Requirements</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Colleges may require documentation from a qualified professional. Requirements vary by school — contact the DSO before starting.</p>
            </div>
            <div key="Common College Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Common College Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Extended time on tests, note-taking assistance, accessible housing, priority registration, reduced course load, alternative formats for materials, testing in a quiet room.</p>
            </div>
            <div key="No Fundamental Alteration" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">No Fundamental Alteration</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Colleges are not required to provide accommodations that fundamentally alter the nature of a program. For example, a nursing program is not required to waive clinical requirements.</p>
            </div>
            <div key="Confidentiality" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Confidentiality</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your disability information is confidential. The DSO will not disclose your disability to professors without your permission.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Aid for College</h2>
        <p className="text-gray-600 mb-5">Funding your college education with a disability.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="FAFSA" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">FAFSA</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Complete the FAFSA to access federal financial aid including Pell Grants, work-study, and loans. Having a disability does not affect federal financial aid eligibility.</p>
            </div>
            <div key="Vocational Rehabilitation (VR)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Vocational Rehabilitation (VR)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VR can fund college education for students with disabilities as part of an Individualized Plan for Employment (IPE). Contact your state's VR agency before starting college.</p>
            </div>
            <div key="Disability-Specific Scholarships" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability-Specific Scholarships</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many organizations offer scholarships for students with disabilities. Search at scholarships.com, fastweb.com, and disability-specific organizations.</p>
            </div>
            <div key="SSI and College" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SSI and College</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you receive SSI, attending college may affect your benefits. Contact a benefits counselor before starting college.</p>
            </div>
            <div key="ABLE Account" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ABLE Account</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Use ABLE account funds for education expenses without affecting SSI eligibility.</p>
            </div>
            <div key="State Vocational Rehabilitation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Vocational Rehabilitation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each state's VR program can fund tuition, books, and other college expenses for students with disabilities who have an employment goal.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Succeeding in College</h2>
        <p className="text-gray-600 mb-5">Practical strategies for academic success.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Connect with Disability Services Early" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Connect with Disability Services Early</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contact the DSO before classes start. Don't wait until you're struggling.</p>
            </div>
            <div key="Communicate with Professors" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Communicate with Professors</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Deliver your accommodation letter to professors early in the semester. Build a relationship with them.</p>
            </div>
            <div key="Use Campus Resources" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Use Campus Resources</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Tutoring centers, writing centers, counseling services, and peer mentoring are available to all students.</p>
            </div>
            <div key="Build a Support Network" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Build a Support Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Connect with other students with disabilities, disability student organizations, and peer mentors.</p>
            </div>
            <div key="Plan Your Course Load" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Plan Your Course Load</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Don't overload yourself. Plan carefully, especially in your first semester.</p>
            </div>
            <div key="Know Your Limits and Strengths" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Know Your Limits and Strengths</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Understanding your disability and how it affects your learning allows you to advocate effectively for yourself.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
