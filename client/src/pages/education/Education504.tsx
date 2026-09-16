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

export default function Education504() {
  return (
    <>
    <SEO title="504 Plans — Education Resource Hub" description="Understanding 504 plans — eligibility, accommodations, and how to get a 504 plan for your child." url="/education/504" 
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "504 Plans", url: "https://abilityvillage.com/education/504" },
        ]}
      />
<HubLayout hubTitle="504 Plans — Section 504 Accommodations" hubTagline="What a 504 plan is, who qualifies, what accommodations are available, and how to request one" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={School} navItems={EDUCATION_NAV} rootLabel="Education Resource Hub" rootHref="/education">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>504 Plan Basics</h2>
        <p className="text-gray-600 mb-5">Understanding Section 504 accommodations in schools.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What is a 504 Plan?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What is a 504 Plan?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A 504 plan is a written plan of accommodations for students with disabilities who don't qualify for an IEP but need support to access their education. Named after Section 504 of the Rehabilitation Act.</p>
            </div>
            <div key="Who Qualifies for a 504 Plan?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Who Qualifies for a 504 Plan?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Any student with a physical or mental impairment that substantially limits one or more major life activities. Broader eligibility than IEP — includes ADHD, anxiety, depression, diabetes, asthma, and many other conditions.</p>
            </div>
            <div key="504 vs. IEP" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">504 vs. IEP</h4>
              <p className="text-xs text-gray-500 leading-relaxed">504 plans provide accommodations only. IEPs provide specialized instruction and related services. 504 plans have broader eligibility. IEPs have more comprehensive services and stronger legal protections.</p>
            </div>
            <div key="What 504 Plans Cover" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What 504 Plans Cover</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Accommodations in the general education classroom. Examples: extended time on tests, preferential seating, reduced homework, sensory breaks, modified assignments, access to assistive technology.</p>
            </div>
            <div key="Section 504 Legal Basis" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 Legal Basis</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Section 504 of the Rehabilitation Act of 1973 prohibits disability discrimination in programs receiving federal funding, including public schools.</p>
            </div>
            <div key="ADA and 504" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA and 504</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The ADA and Section 504 work together to protect students with disabilities. Both require schools to provide reasonable accommodations.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Common 504 Accommodations</h2>
        <p className="text-gray-600 mb-5">Examples of accommodations for different disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="ADHD Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADHD Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Extended time on tests, preferential seating, frequent breaks, reduced homework, organizational support, fidget tools, access to a quiet testing environment.</p>
            </div>
            <div key="Anxiety/Mental Health Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Anxiety/Mental Health Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Reduced test anxiety accommodations, ability to leave class when overwhelmed, check-ins with school counselor, modified attendance policies, flexible deadlines.</p>
            </div>
            <div key="Learning Disability Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Learning Disability Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Extended time, text-to-speech technology, speech-to-text technology, graphic organizers, reduced writing requirements, alternative assessment formats.</p>
            </div>
            <div key="Physical Disability Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Physical Disability Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Accessible classrooms, elevator access, modified PE requirements, rest periods, accessible restrooms, assistance with physical tasks.</p>
            </div>
            <div key="Chronic Illness Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Chronic Illness Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Flexible attendance, ability to make up missed work, access to medication, rest periods, modified schedule during flares.</p>
            </div>
            <div key="Sensory Processing Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Sensory Processing Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Sensory tools (fidgets, noise-canceling headphones), modified lighting, quiet testing environment, movement breaks, flexible seating.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Requesting a 504 Plan</h2>
        <p className="text-gray-600 mb-5">How to get a 504 plan for your child.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Request in Writing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request in Writing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Send a written request to your school's principal or 504 coordinator. Keep a copy.</p>
            </div>
            <div key="Provide Documentation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Provide Documentation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provide documentation of your child's disability from a qualified professional. A diagnosis alone may be sufficient — the school cannot require extensive testing.</p>
            </div>
            <div key="Attend the 504 Meeting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Attend the 504 Meeting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to attend the 504 meeting. Bring documentation and a list of accommodations you are requesting.</p>
            </div>
            <div key="Review the 504 Plan" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Review the 504 Plan</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Review the plan carefully before signing. Make sure the accommodations are specific and meaningful.</p>
            </div>
            <div key="Monitor Implementation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Monitor Implementation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Check with your child and their teachers to make sure accommodations are being implemented. Document any problems.</p>
            </div>
            <div key="File a Complaint if Needed" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File a Complaint if Needed</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If the school refuses to provide a 504 plan or fails to implement it, file a complaint with the Office for Civil Rights (OCR) at the Department of Education.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
