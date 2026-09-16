import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, CheckCircle, ChevronRight, ExternalLink, Phone, Shield, Users, FileText } from "lucide-react";
import SEO from "@/components/SEO";

const SA_NAV: HubNavItem[] = [
  { label: "Self-Advocates Resource Hub", href: "/self-advocates", icon: Home },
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
    <>
    <SEO title="College Resources for Self-Advocates" description="Guide to college for students with disabilities — disability services, accommodations, and self-advocacy." url="/self-advocates/college" 
        breadcrumbs={[
          { name: "Self-Advocates Resource Hub", url: "https://abilityvillage.com/self-advocates" },
          { name: "College Resources for Self-Advocates", url: "https://abilityvillage.com/self-advocates/college" },
        ]}
      />
<HubLayout hubTitle="College & Higher Education" hubTagline="Your rights in college, disability services, accommodations, and succeeding in higher education" hubColor={COLOR} hubBg={BG} hubIcon={GraduationCap} navItems={SA_NAV} rootLabel="Self-Advocates Resource Hub" rootHref="/self-advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your Rights in College</h2>
        <p className="text-gray-600 mb-5">College disability rights are different from K-12 rights.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Section 504 and ADA in College" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 and ADA in College</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Colleges must provide reasonable accommodations to students with disabilities under Section 504 and the ADA. Unlike K-12, colleges are not required to provide an IEP or FAPE — you must self-identify and request accommodations.</p>
            </div>
            <div key="Self-Identification is Required" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Self-Identification is Required</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Unlike K-12, colleges will not seek you out. You must contact the Disability Services Office (DSO) and provide documentation of your disability to receive accommodations.</p>
            </div>
            <div key="Documentation Requirements" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Documentation Requirements</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Colleges may require documentation of your disability from a qualified professional. Requirements vary by school — contact the DSO before starting.</p>
            </div>
            <div key="Reasonable Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reasonable Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Common college accommodations: extended time on tests, note-taking assistance, accessible housing, priority registration, reduced course load, alternative formats for materials.</p>
            </div>
            <div key="No Fundamental Alteration" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">No Fundamental Alteration</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Colleges are not required to provide accommodations that fundamentally alter the nature of a program. For example, a nursing program is not required to waive clinical requirements.</p>
            </div>
            <div key="Confidentiality" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Confidentiality</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your disability information is confidential. The DSO will not disclose your disability to professors without your permission — they will only communicate the accommodations you are entitled to.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Succeeding in College</h2>
        <p className="text-gray-600 mb-5">Practical strategies for academic success.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Connect with Disability Services Early" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Connect with Disability Services Early</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contact the Disability Services Office before classes start. Don't wait until you're struggling.</p>
            </div>
            <div key="Know Your Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Know Your Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Understand exactly what accommodations you are entitled to and how to use them. Ask the DSO to explain the process.</p>
            </div>
            <div key="Communicate with Professors" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Communicate with Professors</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Deliver your accommodation letter to professors early in the semester. Build a relationship with them. They are more likely to be flexible if they know you.</p>
            </div>
            <div key="Use Campus Resources" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Use Campus Resources</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Tutoring centers, writing centers, counseling services, and peer mentoring programs are available to all students. Use them.</p>
            </div>
            <div key="Build a Support Network" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Build a Support Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Connect with other students with disabilities, disability student organizations, and peer mentors. You don't have to navigate college alone.</p>
            </div>
            <div key="Plan Ahead" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Plan Ahead</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Register for classes early (many schools give priority registration to students with disabilities). Plan your course load carefully. Don't overload yourself.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Aid and Support</h2>
        <p className="text-gray-600 mb-5">Funding your college education.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="FAFSA and Financial Aid" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">FAFSA and Financial Aid</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Complete the FAFSA to access federal financial aid including Pell Grants, work-study, and loans. Having a disability does not affect your eligibility for federal financial aid.</p>
            </div>
            <div key="Vocational Rehabilitation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Vocational Rehabilitation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VR can fund college education for students with disabilities as part of an Individualized Plan for Employment (IPE). Contact your state's VR agency before starting college.</p>
            </div>
            <div key="Disability-Specific Scholarships" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability-Specific Scholarships</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many organizations offer scholarships specifically for students with disabilities. Search at scholarships.com, fastweb.com, and disability-specific organizations.</p>
            </div>
            <div key="SSI and College" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SSI and College</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you receive SSI, attending college may affect your benefits. Contact a benefits counselor before starting college to understand the impact.</p>
            </div>
            <div key="Assistive Technology" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Assistive Technology</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many colleges have assistive technology labs and can provide AT as an accommodation. Your state's AT program may also provide funding.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
