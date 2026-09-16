import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, Briefcase, Brain, Scale, DollarSign, BookOpen, Globe, Coffee, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone, Users } from "lucide-react";
import SEO from "@/components/SEO";

const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Resource Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregiver Guide", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Briefcase },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Brain },
  { label: "Respite Care", href: "/caregivers/respite", icon: Coffee },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life Planning", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.12 192)";
const HUB_BG = "oklch(0.97 0.02 192)";

export default function CaregiversProfessional() {
  return (
    <>
    <SEO title="Professional Caregivers — Caregivers Resource Hub" description="Resources for professional caregivers — DSP, HHA, CNA, and RBT training, certification, and career development." url="/caregivers/professional" 
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Professional Caregivers", url: "https://abilityvillage.com/caregivers/professional" },
        ]}
      />
<HubLayout hubTitle="Professional Caregiver Resources" hubTagline="Training, certification, career development, and support for paid caregivers and direct support professionals" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Briefcase} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Resource Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Roles and Credentials</h2>
        <p className="text-gray-600 mb-5">Understanding the different professional caregiver roles and their requirements.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Direct Support Professional (DSP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Direct Support Professional (DSP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provides direct care and support to people with intellectual and developmental disabilities. Responsibilities include personal care, community inclusion, skill development, and behavioral support. No universal certification required, but training varies by state and employer.</p>
            </div>
            <div key="Home Health Aide (HHA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Home Health Aide (HHA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provides personal care and basic health services in the home. Requires state-approved training (typically 75+ hours) and competency evaluation. Works under the supervision of a registered nurse.</p>
            </div>
            <div key="Certified Nursing Assistant (CNA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Certified Nursing Assistant (CNA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provides basic nursing care in nursing homes, hospitals, and home settings. Requires state-approved training (typically 75+ hours) and passing a competency exam. Listed on the state nurse aide registry.</p>
            </div>
            <div key="Personal Care Aide (PCA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Personal Care Aide (PCA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provides non-medical personal care and assistance with daily living activities. Requirements vary by state and employer. Often funded through Medicaid waiver programs.</p>
            </div>
            <div key="Behavior Technician (RBT)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Behavior Technician (RBT)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Implements ABA therapy programs under the supervision of a BCBA. Requires 40 hours of training and passing the RBT competency assessment. Registered with the BACB.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Training and Certification</h2>
        <p className="text-gray-600 mb-5">Advancing your skills and credentials.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="National Alliance for Direct Support Professionals (NADSP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Alliance for Direct Support Professionals (NADSP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Offers the DSP-C (Certified) and DSP-T (Trained) credentials. The gold standard for direct support professional certification. nadsp.org</p>
            </div>
            <div key="BACB — Behavior Analyst Certification Board" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">BACB — Behavior Analyst Certification Board</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Offers the RBT (Registered Behavior Technician) credential for behavior technicians. bacb.com</p>
            </div>
            <div key="State-Specific Training Requirements" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State-Specific Training Requirements</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most states have mandatory training requirements for paid caregivers. Contact your state's Medicaid agency or department of developmental services for requirements.</p>
            </div>
            <div key="Online Training Resources" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Online Training Resources</h4>
              <p className="text-xs text-gray-500 leading-relaxed">DirectCourse (directcourseonline.com) offers online training for DSPs. Many states also offer free online training through their DD agencies.</p>
            </div>
            <div key="First Aid and CPR" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">First Aid and CPR</h4>
              <p className="text-xs text-gray-500 leading-relaxed">All professional caregivers should be certified in First Aid and CPR. The American Red Cross and American Heart Association offer certification courses.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Workplace Rights and Safety</h2>
        <p className="text-gray-600 mb-5">Know your rights as a professional caregiver.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Minimum Wage and Overtime" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Minimum Wage and Overtime</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Home care workers are covered by the Fair Labor Standards Act (FLSA). You are entitled to minimum wage and overtime pay for hours over 40 per week.</p>
            </div>
            <div key="Safe Patient Handling" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Safe Patient Handling</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to a safe workplace. Employers must provide training and equipment for safe patient handling to prevent back injuries.</p>
            </div>
            <div key="Workers' Compensation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Workers' Compensation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you are injured on the job, you are entitled to workers' compensation benefits. Report injuries immediately and seek medical care.</p>
            </div>
            <div key="OSHA Protections" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">OSHA Protections</h4>
              <p className="text-xs text-gray-500 leading-relaxed">OSHA's bloodborne pathogen standards protect caregivers from exposure to infectious diseases. Employers must provide personal protective equipment (PPE).</p>
            </div>
            <div key="Reporting Abuse and Neglect" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reporting Abuse and Neglect</h4>
              <p className="text-xs text-gray-500 leading-relaxed">All professional caregivers are mandatory reporters. You are legally required to report suspected abuse, neglect, or exploitation of the people you support.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
