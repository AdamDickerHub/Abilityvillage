import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, CheckCircle, ExternalLink, ChevronRight, Phone, Shield } from "lucide-react";
import SEO from "@/components/SEO";

const ADV_NAV: HubNavItem[] = [
  { label: "Advocates & Legal Resource Hub", href: "/advocates", icon: Home },
  { label: "IEP Advocacy", href: "/advocates/iep", icon: GraduationCap },
  { label: "ADA / 504 / IDEA", href: "/advocates/ada", icon: Scale },
  { label: "Employment Rights", href: "/advocates/employment", icon: Briefcase },
  { label: "Housing Rights", href: "/advocates/housing", icon: Building },
  { label: "Legal Aid", href: "/advocates/legal-aid", icon: FileText },
  { label: "International Rights", href: "/advocates/international", icon: Globe },
];
const COLOR = "oklch(0.45 0.14 260)";
const BG = "oklch(0.97 0.02 260)";

export default function AdvocatesIEP() {
  return (
    <>
    <SEO title="IEP Advocacy — Advocates Hub" description="How to advocate for your child's IEP — IDEA rights, dispute resolution, and getting the services your child needs." url="/advocates/iep" 
        breadcrumbs={[
          { name: "Advocates & Legal Resource Hub", url: "https://abilityvillage.com/advocates" },
          { name: "IEP Advocacy", url: "https://abilityvillage.com/advocates/iep" },
        ]}
      />
<HubLayout hubTitle="IEP Advocacy Guide" hubTagline="How to advocate effectively at IEP meetings, what to look for in an IEP, and when to escalate" hubColor={COLOR} hubBg={BG} hubIcon={GraduationCap} navItems={ADV_NAV} rootLabel="Advocates & Legal Resource Hub" rootHref="/advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding the IEP</h2>
        <p className="text-gray-600 mb-5">The IEP is a legally binding document — understanding it is the foundation of effective advocacy.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What Must Be in an IEP" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What Must Be in an IEP</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Present levels of performance, measurable annual goals, special education services, related services (speech, OT, PT), accommodations, participation in general education, transition planning (age 16+), and how progress will be measured.</p>
            </div>
            <div key="Measurable Annual Goals" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Measurable Annual Goals</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Goals must be specific, measurable, and achievable within a year. Vague goals like 'will improve reading' are not acceptable. Good goals specify the skill, the level of performance, and the measurement method.</p>
            </div>
            <div key="Related Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Related Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Speech-language therapy, occupational therapy, physical therapy, counseling, transportation, and other services must be listed in the IEP if needed for the child to benefit from special education.</p>
            </div>
            <div key="Least Restrictive Environment (LRE)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Least Restrictive Environment (LRE)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Children with disabilities must be educated with non-disabled peers to the maximum extent appropriate. Removal from general education must be justified.</p>
            </div>
            <div key="Extended School Year (ESY)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Extended School Year (ESY)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If a child regresses significantly over the summer, they may be entitled to ESY services. This must be determined individually — schools cannot have blanket ESY policies.</p>
            </div>
            <div key="Transition Planning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Transition Planning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Starting at age 16 (or earlier in many states), the IEP must include transition goals and services to help the student move to post-secondary education, employment, and independent living.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Effective IEP Advocacy</h2>
        <p className="text-gray-600 mb-5">How to be an effective advocate at IEP meetings.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Prepare Before the Meeting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Prepare Before the Meeting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Review the current IEP, gather data on your child's progress, write down your concerns and goals, and prepare questions. Bring a support person if helpful.</p>
            </div>
            <div key="Request All Evaluations in Advance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request All Evaluations in Advance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to receive all evaluation reports before the meeting. Request them at least 5 days in advance.</p>
            </div>
            <div key="Take Notes and Record (Check State Law)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Take Notes and Record (Check State Law)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Take detailed notes during the meeting. In many states, you can record IEP meetings — check your state's law.</p>
            </div>
            <div key="Don't Sign Under Pressure" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Don't Sign Under Pressure</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You are not required to sign the IEP at the meeting. You can take it home to review. Once you sign, it becomes effective.</p>
            </div>
            <div key="Write a Parent Concerns Letter" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Write a Parent Concerns Letter</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Before the meeting, send a written letter stating your concerns. This becomes part of the official record.</p>
            </div>
            <div key="Bring an Advocate" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Bring an Advocate</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to bring a disability advocate, special education advocate, or attorney to IEP meetings. Many advocacy organizations provide free advocates.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>When to Escalate</h2>
        <p className="text-gray-600 mb-5">What to do when the school isn't providing appropriate services.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Request a Meeting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request a Meeting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you have concerns about the IEP, request a meeting in writing. The school must respond.</p>
            </div>
            <div key="File a State Complaint" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File a State Complaint</h4>
              <p className="text-xs text-gray-500 leading-relaxed">File a complaint with your state education agency if the school is violating IDEA. The state must investigate within 60 days.</p>
            </div>
            <div key="Request Mediation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request Mediation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free, informal process to resolve disputes. A neutral mediator helps both parties reach an agreement. Not binding.</p>
            </div>
            <div key="Request a Due Process Hearing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request a Due Process Hearing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Formal legal proceeding before an impartial hearing officer. Can result in binding orders. Consider consulting an attorney first.</p>
            </div>
            <div key="Contact Your State's Protection & Advocacy Organization" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contact Your State's Protection & Advocacy Organization</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free legal help for disability-related issues including IEP disputes. Find yours at ndrn.org.</p>
            </div>
            <div key="Contact the Office of Special Education Programs (OSEP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contact the Office of Special Education Programs (OSEP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal oversight of IDEA. File a complaint if your state is not enforcing IDEA. ed.gov/about/offices/list/osers/osep</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
