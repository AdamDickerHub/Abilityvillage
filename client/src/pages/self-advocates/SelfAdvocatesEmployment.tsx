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

export default function SelfAdvocatesEmployment() {
  return (
    <>
    <SEO title="Employment for Self-Advocates" description="Employment rights and resources for people with disabilities — ADA, vocational rehab, and job accommodations." url="/self-advocates/employment" 
        breadcrumbs={[
          { name: "Self-Advocates Resource Hub", url: "https://abilityvillage.com/self-advocates" },
          { name: "Employment for Self-Advocates", url: "https://abilityvillage.com/self-advocates/employment" },
        ]}
      />
<HubLayout hubTitle="Employment Rights for Self-Advocates" hubTagline="Your rights at work, requesting accommodations, disclosing your disability, and finding employment support" hubColor={COLOR} hubBg={BG} hubIcon={Briefcase} navItems={SA_NAV} rootLabel="Self-Advocates Resource Hub" rootHref="/self-advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your Employment Rights</h2>
        <p className="text-gray-600 mb-5">Federal law protects you from disability discrimination at work.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="ADA Title I — Employment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Title I — Employment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in hiring, firing, pay, promotions, and all other employment terms. Applies to employers with 15+ employees. You are protected if you have a disability, have a history of disability, or are regarded as having a disability.</p>
            </div>
            <div key="Reasonable Accommodations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reasonable Accommodations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Employers must provide reasonable accommodations unless it causes undue hardship. Examples: modified schedules, remote work, assistive technology, modified job duties, accessible parking, quiet workspace.</p>
            </div>
            <div key="Disclosure — Your Choice" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disclosure — Your Choice</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You are never required to disclose your disability to an employer. You only need to disclose if you want to request an accommodation. You control what you share and when.</p>
            </div>
            <div key="Pre-Employment Inquiries" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Pre-Employment Inquiries</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Employers cannot ask about your disability before making a job offer. They can ask if you can perform the essential functions of the job with or without accommodation.</p>
            </div>
            <div key="Medical Exams" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medical Exams</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Employers can require a medical exam after a conditional job offer, but only if all employees in that job category are required to have one. Results must be kept confidential.</p>
            </div>
            <div key="Retaliation Protection" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Retaliation Protection</h4>
              <p className="text-xs text-gray-500 leading-relaxed">It is illegal for an employer to retaliate against you for requesting an accommodation, filing a complaint, or participating in an investigation.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Employment Support</h2>
        <p className="text-gray-600 mb-5">Resources to help you find and keep a job.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Vocational Rehabilitation (VR)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Vocational Rehabilitation (VR)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free employment services for people with disabilities including job training, job placement, assistive technology, and supported employment. Contact your state's VR agency.</p>
            </div>
            <div key="Supported Employment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supported Employment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Job coaches provide on-the-job training and support for people with significant disabilities. Available through VR and many disability organizations.</p>
            </div>
            <div key="Ticket to Work Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ticket to Work Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Social Security program that provides free employment services to SSI and SSDI recipients. Allows you to work without immediately losing benefits.</p>
            </div>
            <div key="Job Accommodation Network (JAN)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Job Accommodation Network (JAN)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free consulting service providing guidance on workplace accommodations. askjan.org | 1-800-526-7234</p>
            </div>
            <div key="APSE — Association of People Supporting Employment First" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">APSE — Association of People Supporting Employment First</h4>
              <p className="text-xs text-gray-500 leading-relaxed">National organization promoting competitive integrated employment for people with disabilities. apse.org</p>
            </div>
            <div key="Disability:IN" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability:IN</h4>
              <p className="text-xs text-gray-500 leading-relaxed">National nonprofit promoting disability inclusion in business. Connects job seekers with disability-inclusive employers. disabilityin.org</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Work and Benefits</h2>
        <p className="text-gray-600 mb-5">Understanding how work affects your disability benefits.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Ticket to Work" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ticket to Work</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you receive SSI or SSDI, the Ticket to Work program lets you work and receive employment services without immediately losing your benefits.</p>
            </div>
            <div key="Trial Work Period (SSDI)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Trial Work Period (SSDI)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">SSDI recipients can work for up to 9 months (not necessarily consecutive) without losing benefits. This is called the Trial Work Period.</p>
            </div>
            <div key="Substantial Gainful Activity (SGA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Substantial Gainful Activity (SGA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">After the Trial Work Period, SSDI benefits stop if you earn above the SGA threshold ($1,550/month in 2024 for non-blind individuals).</p>
            </div>
            <div key="SSI Work Incentives" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SSI Work Incentives</h4>
              <p className="text-xs text-gray-500 leading-relaxed">SSI has several work incentives that allow you to work while keeping some benefits: the $65 earned income exclusion, the 1619(b) provision, and Plans to Achieve Self-Support (PASS).</p>
            </div>
            <div key="ABLE Account" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ABLE Account</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Save money from work in an ABLE account without affecting SSI eligibility (up to $100,000). Open at your state's ABLE program.</p>
            </div>
            <div key="Benefits Counseling" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Benefits Counseling</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Work with a certified benefits counselor (CWIC) before starting work to understand exactly how your benefits will be affected. Find one at choosework.ssa.gov.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
