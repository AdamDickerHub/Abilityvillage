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

export default function EducationEarlyIntervention() {
  return (
    <>
    <SEO title="Early Intervention — Education Resource Hub" description="Early intervention services for children ages 0-3 with developmental delays — eligibility, IFSP, and how to get started." url="/education/early-intervention" 
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "Early Intervention", url: "https://abilityvillage.com/education/early-intervention" },
        ]}
      />
<HubLayout hubTitle="Early Intervention (Ages 0–3)" hubTagline="Free therapy and developmental services for infants and toddlers with disabilities under IDEA Part C" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Baby} navItems={EDUCATION_NAV} rootLabel="Education Resource Hub" rootHref="/education">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>What is Early Intervention?</h2>
        <p className="text-gray-600 mb-5">Early Intervention (EI) is a system of services for infants and toddlers with developmental delays or disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="IDEA Part C" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IDEA Part C</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Early Intervention is mandated by Part C of the Individuals with Disabilities Education Act (IDEA). Every state must provide EI services to eligible children ages birth to 3 and their families.</p>
            </div>
            <div key="Who is Eligible" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Who is Eligible</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Children ages 0–3 who have a developmental delay in one or more areas (cognitive, physical, communication, social-emotional, adaptive) or have a diagnosed condition that has a high probability of resulting in a developmental delay.</p>
            </div>
            <div key="Services Provided" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Services Provided</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Speech-language therapy, occupational therapy, physical therapy, special instruction, vision services, hearing services, psychological services, social work services, assistive technology, and family training.</p>
            </div>
            <div key="Natural Environments" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Natural Environments</h4>
              <p className="text-xs text-gray-500 leading-relaxed">IDEA requires EI services to be provided in natural environments — the child's home, childcare setting, or other community settings where children without disabilities participate.</p>
            </div>
            <div key="IFSP — Individualized Family Service Plan" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IFSP — Individualized Family Service Plan</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The EI equivalent of an IEP. A written plan developed by the family and EI team outlining the child's current development, family concerns, outcomes, and services.</p>
            </div>
            <div key="Cost" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Cost</h4>
              <p className="text-xs text-gray-500 leading-relaxed">EI services are free or low-cost. Federal law prohibits states from charging families for core EI services. Some states charge sliding-scale fees for some services.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>How to Access Early Intervention</h2>
        <p className="text-gray-600 mb-5">Step-by-step guide to getting EI services.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Step 1: Request an Evaluation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 1: Request an Evaluation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contact your state's EI program and request an evaluation. You can self-refer — you don't need a doctor's referral. Find your state's EI program at cdc.gov/ncbddd/actearly/parents/states.html.</p>
            </div>
            <div key="Step 2: Evaluation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 2: Evaluation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A multidisciplinary team evaluates your child in all developmental areas. The evaluation is free. You must give written consent before the evaluation.</p>
            </div>
            <div key="Step 3: Eligibility Determination" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 3: Eligibility Determination</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The team determines if your child is eligible for EI services. If eligible, you have the right to an IFSP meeting within 45 days of referral.</p>
            </div>
            <div key="Step 4: IFSP Meeting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 4: IFSP Meeting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You and the EI team develop the IFSP together. You are an equal member of the team. The IFSP must be reviewed every 6 months and revised annually.</p>
            </div>
            <div key="Step 5: Services Begin" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 5: Services Begin</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Services begin as soon as possible after the IFSP is signed. Services are provided by qualified therapists and specialists.</p>
            </div>
            <div key="Step 6: Transition to Preschool (Age 3)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 6: Transition to Preschool (Age 3)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">At age 3, children transition from EI to preschool special education (IDEA Part B). The transition must be planned at least 90 days before the child's 3rd birthday.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Maximizing EI Services</h2>
        <p className="text-gray-600 mb-5">How to get the most out of Early Intervention.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Participate Actively" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Participate Actively</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You are the most important person in your child's EI team. Attend all IFSP meetings, ask questions, and share your concerns and priorities.</p>
            </div>
            <div key="Learn the Strategies" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Learn the Strategies</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Ask therapists to teach you strategies to use with your child between sessions. EI is most effective when parents implement strategies throughout the day.</p>
            </div>
            <div key="Document Everything" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Document Everything</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Keep copies of all evaluations, IFSPs, and progress notes. This documentation will be valuable as your child transitions to preschool.</p>
            </div>
            <div key="Request More Services if Needed" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request More Services if Needed</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you believe your child needs more services than the team has recommended, you have the right to request additional evaluation and services.</p>
            </div>
            <div key="Connect with Other Families" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Connect with Other Families</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Parent support groups and parent training programs can provide invaluable support and information. Ask your EI coordinator about local resources.</p>
            </div>
            <div key="Don't Wait" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Don't Wait</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Early intervention is most effective when started as early as possible. If you have any concerns about your child's development, contact EI immediately.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
