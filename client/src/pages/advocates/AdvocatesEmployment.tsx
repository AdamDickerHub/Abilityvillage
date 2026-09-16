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

export default function AdvocatesEmployment() {
  return (
    <>
    <SEO title="Disability Employment Rights — Advocates Hub" description="Employment rights for people with disabilities — ADA, Section 503, vocational rehabilitation, and workplace accommodations." url="/advocates/employment" 
        breadcrumbs={[
          { name: "Advocates & Legal Resource Hub", url: "https://abilityvillage.com/advocates" },
          { name: "Disability Employment Rights", url: "https://abilityvillage.com/advocates/employment" },
        ]}
      />
<HubLayout hubTitle="Employment Rights & Advocacy" hubTagline="ADA employment protections, reasonable accommodations, filing complaints, and finding employment advocates" hubColor={COLOR} hubBg={BG} hubIcon={Briefcase} navItems={ADV_NAV} rootLabel="Advocates & Legal Resource Hub" rootHref="/advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>ADA Employment Protections</h2>
        <p className="text-gray-600 mb-5">Federal law prohibits disability discrimination in the workplace.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Who is Protected" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Who is Protected</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You are protected if you have a physical or mental impairment that substantially limits a major life activity, have a record of such impairment, or are regarded as having such impairment.</p>
            </div>
            <div key="What is Prohibited" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What is Prohibited</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Discrimination in hiring, firing, pay, job assignments, promotions, layoffs, training, and any other term or condition of employment.</p>
            </div>
            <div key="Reasonable Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reasonable Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Employers must provide reasonable accommodations unless it causes undue hardship. Examples: modified schedules, remote work, assistive technology, modified duties, accessible parking, quiet workspace.</p>
            </div>
            <div key="Undue Hardship" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Undue Hardship</h4>
              <p className="text-xs text-gray-500 leading-relaxed">An employer can deny an accommodation if it would cause significant difficulty or expense. Factors include the cost, the employer's resources, and the nature of the business.</p>
            </div>
            <div key="Interactive Process" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Interactive Process</h4>
              <p className="text-xs text-gray-500 leading-relaxed">When you request an accommodation, the employer must engage in an 'interactive process' with you to identify an effective accommodation.</p>
            </div>
            <div key="Confidentiality" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Confidentiality</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your medical information must be kept confidential. Employers can only share it with supervisors who need to know about restrictions, first aid personnel, and government investigators.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Filing an Employment Discrimination Complaint</h2>
        <p className="text-gray-600 mb-5">How to assert your rights when they are violated.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="File with the EEOC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File with the EEOC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">File a charge of discrimination with the Equal Employment Opportunity Commission (EEOC) within 180–300 days of the discriminatory act. eeoc.gov | 1-800-669-4000</p>
            </div>
            <div key="EEOC Investigation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">EEOC Investigation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The EEOC will investigate your charge. They may attempt mediation, issue a 'right to sue' letter, or file suit on your behalf.</p>
            </div>
            <div key="Right to Sue Letter" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Sue Letter</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If the EEOC does not resolve your charge, you can request a 'right to sue' letter and file a lawsuit in federal court within 90 days.</p>
            </div>
            <div key="State Fair Employment Agencies" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Fair Employment Agencies</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have their own fair employment agencies with broader protections than federal law. File with both the EEOC and your state agency.</p>
            </div>
            <div key="Retaliation Protection" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Retaliation Protection</h4>
              <p className="text-xs text-gray-500 leading-relaxed">It is illegal to retaliate against you for filing a complaint, requesting an accommodation, or participating in an investigation.</p>
            </div>
            <div key="Statute of Limitations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Statute of Limitations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You must file with the EEOC within 180 days (or 300 days in states with their own agencies) of the discriminatory act. Don't wait.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Employment Advocacy Help</h2>
        <p className="text-gray-600 mb-5">Organizations that can help you assert your employment rights.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="EEOC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">EEOC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">eeoc.gov | 1-800-669-4000 — Files charges, investigates complaints, and litigates cases.</p>
            </div>
            <div key="Job Accommodation Network (JAN)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Job Accommodation Network (JAN)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">askjan.org | 1-800-526-7234 — Free consulting on workplace accommodations.</p>
            </div>
            <div key="State Protection & Advocacy Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Protection & Advocacy Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free legal help for disability discrimination. Find yours at ndrn.org.</p>
            </div>
            <div key="Disability Rights Advocates" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Rights Advocates</h4>
              <p className="text-xs text-gray-500 leading-relaxed">dralegal.org — Nonprofit law firm litigating disability rights cases.</p>
            </div>
            <div key="National Disability Rights Network" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Disability Rights Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">ndrn.org — Network of Protection & Advocacy organizations in every state.</p>
            </div>
            <div key="Legal Aid Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Legal Aid Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many legal aid organizations handle employment discrimination cases for low-income individuals. Find yours at lawhelp.org.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
