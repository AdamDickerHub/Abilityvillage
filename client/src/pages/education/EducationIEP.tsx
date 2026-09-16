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

export default function EducationIEP() {
  return (
    <>
    <SEO title="IEP Guide — Education Resource Hub" description="Complete guide to Individualized Education Programs — IDEA rights, the IEP process, and how to advocate for your child." url="/education/iep" 
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "IEP Guide", url: "https://abilityvillage.com/education/iep" },
        ]}
      />
<HubLayout hubTitle="IEP Guide — Individualized Education Programs" hubTagline="How to request, understand, negotiate, and enforce your child's IEP under IDEA" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={ClipboardList} navItems={EDUCATION_NAV} rootLabel="Education Resource Hub" rootHref="/education">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>IEP Basics</h2>
        <p className="text-gray-600 mb-5">Understanding the foundation of special education services.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What is an IEP?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What is an IEP?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">An Individualized Education Program (IEP) is a legally binding document developed for each student with a disability who qualifies for special education. It outlines the student's educational goals, services, and accommodations.</p>
            </div>
            <div key="Who Gets an IEP?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Who Gets an IEP?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Students ages 3–21 with a disability in one of 13 categories under IDEA who need special education services. Having a disability alone is not enough — the disability must adversely affect educational performance.</p>
            </div>
            <div key="The IEP Team" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The IEP Team</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The IEP team includes: the student (when appropriate), parents, general education teacher, special education teacher, school administrator, and related service providers. Parents are equal members.</p>
            </div>
            <div key="What Must Be in an IEP" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What Must Be in an IEP</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Present levels of performance, measurable annual goals, special education services, related services, accommodations, participation in general education, transition planning (age 16+), and how progress will be measured.</p>
            </div>
            <div key="IEP vs. 504 Plan" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IEP vs. 504 Plan</h4>
              <p className="text-xs text-gray-500 leading-relaxed">IEPs provide specialized instruction and related services. 504 plans provide accommodations only. IEPs have stricter eligibility but more comprehensive services.</p>
            </div>
            <div key="IEP Timeline" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IEP Timeline</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The school must complete an evaluation within 60 days of consent. An IEP must be in place within 30 days of eligibility determination. IEPs are reviewed annually.</p>
            </div>
        </div>
      </section>

      <section className="mb-10 rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
        <h2 className="text-xl font-bold text-indigo-950" style={{ fontFamily: "'Playfair Display', serif" }}>Is your child’s diagnosis enough for an IEP?</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-indigo-900">A medical diagnosis can be important evidence, but an IEP team separately considers educational impact and the need for specialized instruction. Section 504 and benefits programs use different standards as well.</p>
        <a href="/guides/medical-vs-educational-disability" className="mt-4 inline-flex rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-800 shadow-sm">Read the Medical vs. Educational Disability Parent Guide</a>
        <a href="/veterans/benefits-back-pay" className="mt-3 inline-flex rounded-xl border border-indigo-200 bg-indigo-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm sm:ml-3">Explore Veterans Benefits &amp; Back Pay for a Child</a>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Requesting and Developing an IEP</h2>
        <p className="text-gray-600 mb-5">How to get the IEP process started.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Request an Evaluation in Writing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request an Evaluation in Writing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Send a written request to your school district's special education coordinator. The school must respond within a specific timeframe (varies by state).</p>
            </div>
            <div key="Consent for Evaluation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Consent for Evaluation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You must give written consent before the school evaluates your child. You can request an independent evaluation at school expense if you disagree with the school's evaluation.</p>
            </div>
            <div key="Attend the IEP Meeting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Attend the IEP Meeting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to attend all IEP meetings. Request the meeting in writing. You can bring a support person, advocate, or attorney.</p>
            </div>
            <div key="Review the Draft IEP Before the Meeting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Review the Draft IEP Before the Meeting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Request the draft IEP before the meeting so you can review it and prepare questions. You are not required to sign at the meeting.</p>
            </div>
            <div key="Negotiate Goals and Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Negotiate Goals and Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You are an equal member of the IEP team. If you disagree with the proposed goals or services, say so. You can request changes.</p>
            </div>
            <div key="Don't Sign Under Pressure" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Don't Sign Under Pressure</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You are not required to sign the IEP at the meeting. Take it home to review. Once you sign, it becomes effective.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Enforcing Your Child's IEP</h2>
        <p className="text-gray-600 mb-5">What to do when the school isn't following the IEP.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Document Everything" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Document Everything</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Keep copies of all IEPs, evaluations, and correspondence. Document incidents when the IEP is not being followed.</p>
            </div>
            <div key="Request a Meeting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request a Meeting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Request an IEP meeting in writing to discuss concerns. The school must respond.</p>
            </div>
            <div key="File a State Complaint" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File a State Complaint</h4>
              <p className="text-xs text-gray-500 leading-relaxed">File a complaint with your state education agency if the school is violating IDEA. The state must investigate within 60 days.</p>
            </div>
            <div key="Request Mediation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request Mediation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free, informal process to resolve disputes. A neutral mediator helps both parties reach an agreement.</p>
            </div>
            <div key="Request a Due Process Hearing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request a Due Process Hearing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Formal legal proceeding. Consider consulting an attorney first.</p>
            </div>
            <div key="Contact Your State's PTI" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contact Your State's PTI</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Parent Training and Information Centers provide free help with IEP disputes. Find yours at parentcenterhub.org.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
