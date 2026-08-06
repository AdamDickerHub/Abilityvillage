import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, Users, CheckCircle, ChevronRight } from "lucide-react";

const ADV_NAV: HubNavItem[] = [
  { label: "Advocates & Legal Hub", href: "/advocates", icon: Home },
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
    <HubLayout hubTitle="IEP Advocacy" hubTagline="How to advocate effectively at IEP meetings, dispute resolution, and getting the services your child needs" hubColor={COLOR} hubBg={BG} hubIcon={GraduationCap} navItems={ADV_NAV} rootLabel="Advocates & Legal Hub" rootHref="/advocates">
      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 mb-8">
        <p className="text-blue-800 text-sm leading-relaxed"><strong>You are your child's most important advocate.</strong> Parents are equal members of the IEP team with the same rights as school professionals. Knowing your rights and how to use them is the most powerful tool you have.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Before the IEP Meeting</h2>
        <div className="space-y-3">
          {[
            { tip: "Request the draft IEP in advance", desc: "You have the right to receive the draft IEP before the meeting so you can review it, prepare questions, and bring your own data. Request it in writing at least 5 days before the meeting." },
            { tip: "Gather your own data", desc: "Collect samples of your child's work, therapist reports, teacher feedback, and any independent evaluations. Your data is as valid as the school's data." },
            { tip: "Prepare your concerns in writing", desc: "Write down your concerns and priorities before the meeting. This ensures they are addressed and creates a record." },
            { tip: "Bring a support person", desc: "You can bring anyone to an IEP meeting — a friend, advocate, or attorney. Notify the school in advance." },
            { tip: "Review previous IEP and progress reports", desc: "Compare current goals to previous goals. Is your child making progress? Are goals appropriately ambitious?" },
          ].map(t => (
            <div key={t.tip} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{t.tip}</h4>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>During the IEP Meeting</h2>
        <div className="space-y-3">
          {[
            { tip: "You can record the meeting", desc: "In most states, parents can record IEP meetings. Check your state's laws and notify the school in advance. Recording creates an accurate record." },
            { tip: "Don't sign anything you disagree with", desc: "You never have to sign an IEP you disagree with. You can sign to indicate attendance without agreeing to the IEP. Take time to review before signing." },
            { tip: "Ask for clarification", desc: "Ask what any jargon means. Ask how goals will be measured. Ask who will provide each service and how often." },
            { tip: "Speak up about your child's strengths", desc: "IEPs should be built on strengths, not just deficits. Share what your child can do and what motivates them." },
            { tip: "Request specific services", desc: "If you believe your child needs a service (e.g., 30 minutes of speech therapy per week), ask for it specifically. The school must consider your request." },
          ].map(t => (
            <div key={t.tip} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{t.tip}</h4>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Dispute Resolution Options</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { method: "Prior Written Notice (PWN)", desc: "Schools must provide written notice before changing or refusing to change your child's IEP. If you disagree, respond in writing within 10 days." },
            { method: "Mediation", desc: "A neutral mediator helps parents and school reach agreement. Free, voluntary, and confidential. Less adversarial than due process." },
            { method: "State Complaint", desc: "File a complaint with your state education agency if the school violates IDEA. The state must investigate within 60 days. Free." },
            { method: "Due Process Hearing", desc: "A formal legal proceeding before an impartial hearing officer. You can be represented by an attorney. The most powerful but most adversarial option." },
          ].map(m => (
            <div key={m.method} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{m.method}</h4>
              <p className="text-sm text-gray-600">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="advocates-iep"
        guideTitle="IEP Advocacy Guide"
        guideHref="/advocates/iep"
        hubName="Advocates & Legal Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Special Education Advocate", searchQuery: "special education advocate IEP", description: "Advocates who help parents navigate IEP meetings" },
          { label: "Special Education Attorney", searchQuery: "special education attorney IDEA", description: "Attorneys specializing in special education law and due process" },
          { label: "Educational Consultant", searchQuery: "educational consultant special needs", description: "Consultants who help families find appropriate educational placements" },
        ]}
      />
    </HubLayout>
  );
}
