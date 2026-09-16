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

export default function SelfAdvocatesRights() {
  return (
    <>
    <SEO title="Disability Rights for Self-Advocates" description="Know your rights as a person with a disability — ADA, IDEA, Section 504, and how to enforce them." url="/self-advocates/rights" 
        breadcrumbs={[
          { name: "Self-Advocates Resource Hub", url: "https://abilityvillage.com/self-advocates" },
          { name: "Disability Rights for Self-Advocates", url: "https://abilityvillage.com/self-advocates/rights" },
        ]}
      />
<HubLayout hubTitle="Know Your Rights" hubTagline="Disability rights laws, protections, and how to assert them — in the USA, UK, Canada, and worldwide" hubColor={COLOR} hubBg={BG} hubIcon={Scale} navItems={SA_NAV} rootLabel="Self-Advocates Resource Hub" rootHref="/self-advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your Core Legal Rights (USA)</h2>
        <p className="text-gray-600 mb-5">The United States has some of the strongest disability rights laws in the world.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Americans with Disabilities Act (ADA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Americans with Disabilities Act (ADA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits discrimination against people with disabilities in employment, public accommodations, transportation, and government services. Covers physical and mental disabilities. Applies to businesses with 15+ employees.</p>
            </div>
            <div key="Section 504 of the Rehabilitation Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 of the Rehabilitation Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in programs receiving federal funding, including public schools, colleges, and hospitals. Requires reasonable accommodations.</p>
            </div>
            <div key="IDEA — Individuals with Disabilities Education Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IDEA — Individuals with Disabilities Education Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Guarantees a free appropriate public education (FAPE) in the least restrictive environment for children with disabilities ages 3–21. Requires an IEP.</p>
            </div>
            <div key="Fair Housing Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Fair Housing Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in housing. Landlords must provide reasonable accommodations and allow reasonable modifications. Applies to most housing.</p>
            </div>
            <div key="Rehabilitation Act Section 508" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Rehabilitation Act Section 508</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Requires federal agencies to make their electronic and information technology accessible to people with disabilities.</p>
            </div>
            <div key="Olmstead Decision (1999)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Olmstead Decision (1999)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Supreme Court ruling that unjustified institutionalization is discrimination under the ADA. States must provide community-based services to people with disabilities who want them.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>How to Assert Your Rights</h2>
        <p className="text-gray-600 mb-5">Knowing your rights is the first step — here's how to use them.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Request Accommodations in Writing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request Accommodations in Writing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Always request accommodations in writing and keep copies. Specify what accommodation you need and why. The employer or institution must engage in an 'interactive process' with you.</p>
            </div>
            <div key="Document Everything" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Document Everything</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Keep records of all requests, responses, and incidents. Dates, names, what was said — all of it. This documentation is essential if you need to file a complaint.</p>
            </div>
            <div key="File a Complaint with the EEOC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File a Complaint with the EEOC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you experience employment discrimination, file a charge with the Equal Employment Opportunity Commission (EEOC) within 180–300 days of the discriminatory act. eeoc.gov</p>
            </div>
            <div key="File a Complaint with the DOJ" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">File a Complaint with the DOJ</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For ADA violations in public accommodations or government services, file a complaint with the Department of Justice. ada.gov/filing_complaint.htm</p>
            </div>
            <div key="Contact a Disability Rights Organization" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contact a Disability Rights Organization</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Disability Rights Advocates (dralegal.org), National Disability Rights Network (ndrn.org), and your state's Protection & Advocacy organization provide free legal help.</p>
            </div>
            <div key="Consider Legal Action" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Consider Legal Action</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If other remedies fail, you may be able to sue for damages, injunctive relief, and attorney's fees. Contact a disability rights attorney.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Self-Advocacy Skills</h2>
        <p className="text-gray-600 mb-5">Effective self-advocacy is a skill you can develop.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Know What You Need" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Know What You Need</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Before asking for accommodations, be clear about what you need and why. You don't have to disclose your diagnosis — just describe the functional limitation and what would help.</p>
            </div>
            <div key="Speak Up Early" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Speak Up Early</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Don't wait until you're in crisis. Request accommodations as soon as you start a new job, school, or program.</p>
            </div>
            <div key="Be Specific" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Be Specific</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Vague requests get vague responses. Instead of 'I need help,' say 'I need extended time on written tests' or 'I need a quiet workspace.'</p>
            </div>
            <div key="Know Your Worth" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Know Your Worth</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your disability does not diminish your value. You have the right to be treated with dignity and respect. Don't accept less.</p>
            </div>
            <div key="Build Your Team" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Build Your Team</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You don't have to advocate alone. Bring a support person to important meetings. Connect with other self-advocates. Find a mentor.</p>
            </div>
            <div key="Practice" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Practice</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Self-advocacy is a skill. Practice having difficult conversations. Role-play with a trusted friend. Join a self-advocacy group.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
