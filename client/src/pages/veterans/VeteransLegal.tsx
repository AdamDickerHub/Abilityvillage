import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Building2, Car, Briefcase, Scale, Heart, Users, Globe, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Shield, FileText } from "lucide-react";
import SEO from "@/components/SEO";

const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Resource Hub", href: "/veterans", icon: Home },
  { label: "Mental Health", href: "/veterans/mental-health", icon: Brain },
  { label: "Benefits & Compensation", href: "/veterans/benefits", icon: DollarSign },
  { label: "Housing & Homelessness", href: "/veterans/housing", icon: Building2 },
  { label: "Transportation", href: "/veterans/transportation", icon: Car },
  { label: "Employment", href: "/veterans/employment", icon: Briefcase },
  { label: "Legal Rights", href: "/veterans/legal", icon: Scale },
  { label: "Women Veterans", href: "/veterans/women", icon: Heart },
  { label: "Caregiver Support", href: "/veterans/caregivers", icon: Users },
  { label: "International Resources", href: "/veterans/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.45 0.12 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function VeteransLegal() {
  return (
    <>
    <SEO title="Veteran Legal Resources — Veterans Resource Hub" description="Legal resources for veterans — VA appeals, discharge upgrades, and free legal aid." url="/veterans/legal" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Veteran Legal Resources", url: "https://abilityvillage.com/veterans/legal" },
        ]}
      />
<HubLayout hubTitle="Veteran Legal Rights & Resources" hubTagline="VA appeals, discharge upgrades, benefits denials, employment rights, and free legal assistance for veterans" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Scale} navItems={VETERANS_NAV} rootLabel="Veterans Resource Hub" rootHref="/veterans">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Veterans have extensive legal rights — but navigating the VA system, appealing denied claims, and understanding employment protections can be overwhelming. This guide covers the key legal rights of veterans with disabilities and where to get free legal help.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>VA Claims Appeals Process</h2>
        <p className="text-gray-600 mb-5">If the VA denies your disability claim or rates it lower than you believe it should be, you have the right to appeal. The appeals process was reformed in 2019 with the Appeals Modernization Act (AMA).</p>
        <div className="space-y-3">
          {[
            { lane: "Supplemental Claim Lane", timing: "4–5 months average", desc: "Submit new and relevant evidence that wasn't considered in the original decision. Best option if you have new medical evidence, buddy statements, or nexus letters from doctors.", badge: "New Evidence" },
            { lane: "Higher-Level Review Lane", timing: "4–5 months average", desc: "Request a senior VA claims adjudicator to review your case. No new evidence allowed, but the reviewer looks for clear and unmistakable error in the original decision.", badge: "Error Review" },
            { lane: "Board of Veterans' Appeals (BVA)", timing: "12–24+ months", desc: "Appeal directly to the Board of Veterans' Appeals. Three options: direct review (no new evidence), evidence submission, or hearing with a Veterans Law Judge. Most thorough review.", badge: "Full Appeal" },
          ].map(l => (
            <div key={l.lane} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{l.lane}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{l.badge}</span>
                  <span className="text-xs text-gray-400">{l.timing}</span>
                </div>
                <p className="text-sm text-gray-600">{l.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Discharge Upgrade</h2>
        <p className="text-gray-600 mb-5">Veterans with less-than-honorable discharges may be eligible for a discharge upgrade, which can restore access to VA benefits.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Who Should Apply for Discharge Upgrade</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Veterans with Other Than Honorable (OTH) discharge related to PTSD or TBI", "Veterans discharged for sexual orientation (pre-Don't Ask Don't Tell repeal)", "Veterans discharged for sexual assault or harassment", "Veterans with Bad Conduct Discharge from a Special Court-Martial", "Veterans whose discharge was influenced by mental health conditions"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">How to Apply</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Apply to the Discharge Review Board (DRB) within 15 years of discharge", "Apply to the Board for Correction of Military Records (BCMR) after 15 years", "Use the National Veterans Legal Services Program (NVLSP) for free help", "Gather evidence: medical records, buddy statements, character letters", "Cite liberal consideration for PTSD, TBI, and MST cases"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Employment Legal Protections</h2>
        <div className="space-y-3">
          {[
            { law: "USERRA — Uniformed Services Employment and Reemployment Rights Act", desc: "Protects the job rights of veterans and service members. Employers must reemploy returning veterans in the same or comparable position. Prohibits discrimination based on military service. Applies to all employers regardless of size.", badge: "Reemployment" },
            { law: "ADA — Americans with Disabilities Act", desc: "Veterans with service-connected disabilities are protected from employment discrimination. Employers must provide reasonable accommodations. Applies to employers with 15 or more employees.", badge: "Disability Rights" },
            { law: "VEVRAA — Vietnam Era Veterans' Readjustment Assistance Act", desc: "Requires federal contractors to take affirmative action to employ and advance in employment qualified covered veterans. Prohibits discrimination against covered veterans.", badge: "Federal Contractors" },
            { law: "SCRA — Servicemembers Civil Relief Act", desc: "Provides legal protections for active duty service members including interest rate caps, protection from eviction, and ability to terminate leases. Some protections extend to veterans.", badge: "Civil Protections" },
          ].map(l => (
            <div key={l.law} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{l.law}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{l.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{l.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Free Legal Help for Veterans</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Veterans Service Organizations (VSOs)", desc: "DAV, VFW, American Legion, and other VSOs provide free claims assistance and representation before the VA. Accredited VSO representatives are often the best first resource.", url: "https://va.gov/decision-reviews/get-help-with-review-request/" },
            { title: "National Veterans Legal Services Program (NVLSP)", desc: "Provides free legal representation for veterans in VA benefits appeals and discharge upgrade cases. Also trains other lawyers to help veterans.", url: "https://nvlsp.org" },
            { title: "Veterans Legal Services Clinic (Law Schools)", desc: "Many law schools operate free legal clinics for veterans. Students supervised by licensed attorneys provide free legal help with VA benefits, discharge upgrades, and more.", url: "https://clinicallegaledcenter.org" },
            { title: "State Bar Lawyer Referral Services", desc: "Many state bars have veteran-specific lawyer referral services or pro bono programs. Contact your state bar association for referrals.", url: "https://americanbar.org/groups/legal_services/milvets/" },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <h4 className="font-semibold text-sm text-gray-900 mb-1 group-hover:underline">{r.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed mb-2">{r.desc}</p>
              <div className="flex items-center gap-1 text-xs" style={{ color: HUB_COLOR }}><ExternalLink className="h-3 w-3" />Visit</div>
            </a>
          ))}
        </div>
      </section>
    </HubLayout>
    </>
  );
}
