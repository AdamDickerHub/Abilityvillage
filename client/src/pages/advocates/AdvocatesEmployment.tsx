import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, CheckCircle } from "lucide-react";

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

export default function AdvocatesEmployment() {
  return (
    <HubLayout hubTitle="Employment Rights" hubTagline="ADA employment protections, reasonable accommodations, filing discrimination complaints, and workplace advocacy" hubColor={COLOR} hubBg={BG} hubIcon={Briefcase} navItems={ADV_NAV} rootLabel="Advocates & Legal Hub" rootHref="/advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Title I of the ADA prohibits employment discrimination against qualified individuals with disabilities. Employers with 15 or more employees must provide reasonable accommodations and cannot discriminate in hiring, firing, pay, promotion, or any other aspect of employment.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>What Counts as Discrimination?</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {["Refusing to hire because of disability", "Firing because of disability", "Paying less because of disability", "Denying promotion because of disability", "Refusing to provide reasonable accommodation", "Asking about disability before a job offer", "Requiring a medical exam before a job offer", "Creating a hostile work environment", "Retaliating for requesting accommodation or filing a complaint", "Discriminating based on association with a person with a disability"].map(d => (
            <div key={d} className="flex items-start gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm text-sm text-gray-700">
              <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: COLOR }} />
              {d}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Reasonable Accommodations</h2>
        <p className="text-gray-700 mb-4">A reasonable accommodation is any modification that allows a qualified person with a disability to perform the essential functions of a job. Employers must provide accommodations unless it causes "undue hardship" (significant difficulty or expense).</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { cat: "Schedule", examples: ["Flexible hours", "Part-time schedule", "Leave for medical appointments", "Work from home"] },
            { cat: "Physical", examples: ["Accessible parking", "Modified workstation", "Ramp or elevator access", "Accessible restroom"] },
            { cat: "Technology", examples: ["Screen reader software", "Voice recognition software", "Captioning for meetings", "Large-print materials"] },
            { cat: "Job Duties", examples: ["Reassignment of marginal tasks", "Modified procedures", "Additional training time", "Written instructions"] },
            { cat: "Leave", examples: ["Intermittent FMLA leave", "Extended medical leave", "Reduced schedule during treatment", "Leave for mental health"] },
            { cat: "Communication", examples: ["Sign language interpreter", "Written communication", "Meeting notes provided", "Quiet workspace"] },
          ].map(c => (
            <div key={c.cat} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{c.cat}</h4>
              <ul className="space-y-1">{c.examples.map(e => <li key={e} className="text-xs text-gray-600">• {e}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to File an Employment Discrimination Complaint</h2>
        <div className="space-y-3">
          {[
            { step: "1", title: "File with the EEOC within 180–300 days", desc: "You must file a charge with the Equal Employment Opportunity Commission (EEOC) before you can sue. The deadline is 180 days (or 300 days in states with their own anti-discrimination agencies). File at eeoc.gov or call 1-800-669-4000." },
            { step: "2", title: "EEOC investigation", desc: "The EEOC will investigate your charge, which can take 6–12 months. They may mediate between you and your employer." },
            { step: "3", title: "Right to sue letter", desc: "If the EEOC doesn't resolve the charge, they will issue a 'right to sue' letter, giving you 90 days to file a lawsuit." },
            { step: "4", title: "File a lawsuit", desc: "With the right to sue letter, you can file a federal lawsuit. Many disability rights attorneys work on contingency. Contact a disability rights attorney or your state's Protection & Advocacy organization." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="advocates-employment-rights"
        guideTitle="Employment Rights Guide"
        guideHref="/advocates/employment"
        hubName="Advocates & Legal Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "ADA Employment Attorney", searchQuery: "ADA employment attorney disability", description: "Attorneys specializing in ADA workplace discrimination" },
          { label: "EEOC Intake Counselor", searchQuery: "EEOC disability discrimination", description: "EEOC staff who process employment discrimination charges" },
          { label: "Vocational Rehabilitation Counselor", searchQuery: "vocational rehabilitation counselor", description: "VR counselors who help people with disabilities find and keep employment" },
        ]}
      />
    </HubLayout>
  );
}
