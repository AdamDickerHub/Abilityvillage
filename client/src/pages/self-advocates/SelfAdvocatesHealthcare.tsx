import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Link } from "wouter";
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

export default function SelfAdvocatesHealthcare() {
  return (
    <>
    <SEO title="Healthcare Self-Advocacy — Self-Advocates Resource Hub" description="How to advocate for yourself in healthcare settings — patient rights, communication, and getting the care you need." url="/self-advocates/healthcare" 
        breadcrumbs={[
          { name: "Self-Advocates Resource Hub", url: "https://abilityvillage.com/self-advocates" },
          { name: "Healthcare Self-Advocacy", url: "https://abilityvillage.com/self-advocates/healthcare" },
        ]}
      />
<HubLayout hubTitle="Healthcare Decisions & Rights" hubTagline="Your right to make your own healthcare decisions, informed consent, and navigating the medical system" hubColor={COLOR} hubBg={BG} hubIcon={Heart} navItems={SA_NAV} rootLabel="Self-Advocates Resource Hub" rootHref="/self-advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your Healthcare Rights</h2>
        <p className="text-gray-600 mb-5">You have the right to make your own healthcare decisions.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Informed Consent" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Informed Consent</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Before any medical procedure or treatment, you have the right to receive complete information in a way you can understand, ask questions, and make your own decision. No one can force you to have treatment you don't want.</p>
            </div>
            <div key="Right to Refuse Treatment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Refuse Treatment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to refuse any medical treatment, even life-sustaining treatment. This right can only be overridden in very limited circumstances.</p>
            </div>
            <div key="Right to Access Your Records" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Access Your Records</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Under HIPAA, you have the right to access your medical records, request corrections, and control who receives your information.</p>
            </div>
            <div key="Right to an Interpreter" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to an Interpreter</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Healthcare providers must provide communication assistance (interpreters, TTY, etc.) at no cost to you. This is required under the ADA and Section 504.</p>
            </div>
            <div key="Right to Accessible Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Accessible Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Healthcare facilities must be physically accessible and must provide accessible medical equipment (exam tables, scales) under the ADA.</p>
            </div>
            <div key="Advance Directives" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Advance Directives</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Documents that specify your healthcare wishes if you cannot communicate. Includes a living will and healthcare proxy. Complete these documents while you are able to.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Navigating the Medical System</h2>
        <p className="text-gray-600 mb-5">Practical strategies for getting good healthcare.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Bring Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Bring Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Bring a trusted person to medical appointments. They can help you remember information, ask questions, and advocate for you.</p>
            </div>
            <div key="Prepare Questions in Advance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Prepare Questions in Advance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Write down your questions before appointments. Bring a list of your medications, diagnoses, and allergies.</p>
            </div>
            <div key="Ask for Plain Language" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ask for Plain Language</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Ask your doctor to explain things in plain language. 'Can you explain that in simpler terms?' is always an appropriate question.</p>
            </div>
            <div key="Get Second Opinions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Get Second Opinions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For major diagnoses or treatment decisions, getting a second opinion is always appropriate and often covered by insurance.</p>
            </div>
            <div key="Know Your Insurance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Know Your Insurance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Understand what your insurance covers, including mental health services, therapy, and prescription drugs. Appeal denials — many are overturned.</p>
            </div>
            <div key="Patient Advocates" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Patient Advocates</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many hospitals have patient advocates who can help you navigate the system and resolve problems. Ask to speak with the patient advocate.</p>
            </div>
        </div>
        <div className="mt-5 rounded-2xl border border-teal-100 bg-teal-50 p-5">
          <h3 className="font-semibold text-gray-900">Need specialty care beyond your local area?</h3>
          <p className="mt-1 text-sm leading-relaxed text-gray-700">Our Medical Tourism hub helps you plan a second opinion or coordinated specialty-care trip with access needs, records, cost questions, and follow-up in mind.</p>
          <Link href="/medical-tourism" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900">Explore Medical Tourism &amp; Care Travel <ChevronRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Mental Health Rights</h2>
        <p className="text-gray-600 mb-5">Your rights in mental health treatment.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Right to the Least Restrictive Treatment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to the Least Restrictive Treatment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to receive mental health treatment in the least restrictive setting possible. Hospitalization should be a last resort.</p>
            </div>
            <div key="Psychiatric Advance Directives" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Psychiatric Advance Directives</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Documents that specify your mental health treatment preferences if you become unable to make decisions. Recognized in most states.</p>
            </div>
            <div key="Right to Refuse Medication" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Refuse Medication</h4>
              <p className="text-xs text-gray-500 leading-relaxed">In most circumstances, you have the right to refuse psychiatric medication. Forced medication requires a court order.</p>
            </div>
            <div key="Peer Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Peer Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Peer support specialists — people with lived experience of mental health conditions — can be invaluable advocates and supporters. NAMI and Mental Health America have peer support programs.</p>
            </div>
            <div key="Mental Health Parity" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Mental Health Parity</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Mental Health Parity and Addiction Equity Act requires insurance plans to cover mental health services at the same level as physical health services.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
