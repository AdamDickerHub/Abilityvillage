// Veterans Benefits & Compensation Hub Page
import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Car, Briefcase, Scale, Heart, Users, Globe, Building2, CheckCircle, ChevronRight, ExternalLink, AlertTriangle, Phone } from "lucide-react";
import GuideActions from "@/components/GuideActions";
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

export default function VeteransBenefits() {
  return (
    <>
    <SEO title="VA Benefits — Veterans Resource Hub" description="Complete guide to VA disability benefits — compensation ratings, how to apply, and appeals." url="/veterans/benefits" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "VA Benefits", url: "https://abilityvillage.com/veterans/benefits" },
        ]}
      />
<HubLayout
      hubTitle="Veterans Benefits & Compensation"
      hubTagline="VA disability, pension, GI Bill, healthcare, home loans, and more"
      hubColor={HUB_COLOR}
      hubBg={HUB_BG}
      hubIcon={DollarSign}
      navItems={VETERANS_NAV}
      rootLabel="Veterans Resource Hub"
      rootHref="/veterans"
    >
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">
          The VA offers a comprehensive system of benefits for veterans with service-connected disabilities and financial need. Yet an estimated <strong>$20 billion in earned benefits</strong> go unclaimed each year because veterans don't know what they're entitled to or how to apply. This guide covers every major VA benefit program, how to qualify, and exactly how to apply.
        </p>
      </div>

      {/* VA DISABILITY COMPENSATION */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          VA Disability Compensation
        </h2>
        <p className="text-gray-700 mb-4">
          VA disability compensation is a monthly, tax-free payment to veterans who have a disability that was caused or worsened by their military service. There is no income limit — compensation is based solely on your disability rating and family status.
        </p>

        <h3 className="font-bold text-gray-900 mb-3">2024 Monthly Compensation Rates (Veteran Only)</h3>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr style={{ backgroundColor: HUB_BG }}>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Rating</th>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Monthly Payment</th>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Additional for Spouse</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["10%", "$171.23", "N/A"],
                ["20%", "$338.49", "N/A"],
                ["30%", "$524.31", "+$59.57"],
                ["40%", "$755.28", "+$85.25"],
                ["50%", "$1,075.16", "+$85.25"],
                ["60%", "$1,361.88", "+$114.03"],
                ["70%", "$1,716.28", "+$114.03"],
                ["80%", "$1,995.01", "+$114.03"],
                ["90%", "$2,241.91", "+$114.03"],
                ["100%", "$3,737.85", "+$191.14"],
              ].map(([rating, pay, spouse]) => (
                <tr key={rating} className="bg-white even:bg-gray-50">
                  <td className="px-4 py-2 font-semibold" style={{ color: HUB_COLOR }}>{rating}</td>
                  <td className="px-4 py-2">{pay}</td>
                  <td className="px-4 py-2 text-gray-500">{spouse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">How Ratings Work</h4>
            <p className="text-sm text-gray-600 mb-2">The VA rates each service-connected disability from 0% to 100% in increments of 10%. If you have multiple disabilities, the VA uses a <strong>combined ratings formula</strong> (not simple addition) that accounts for "whole person" efficiency.</p>
            <p className="text-sm text-gray-600">Example: A 50% rating + 30% rating = <strong>65% combined</strong> (rounded to 70%), not 80%.</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Total Disability Individual Unemployability (TDIU)</h4>
            <p className="text-sm text-gray-600">If your service-connected disabilities prevent you from holding substantially gainful employment, you may qualify for TDIU — which pays at the 100% rate even if your combined rating is lower. Requires at least one disability rated 60%+, or combined rating of 70%+ with one at 40%+.</p>
          </div>
        </div>

        <h3 className="font-bold text-gray-900 mb-3">How to File a Disability Claim</h3>
        <div className="space-y-2 mb-4">
          {[
            { step: "1", title: "Gather your evidence", desc: "Service records (DD-214), medical records showing your condition, buddy statements, and a nexus letter from a doctor connecting your condition to service." },
            { step: "2", title: "Choose how to file", desc: "Online at VA.gov (fastest), by mail using VA Form 21-526EZ, at a VA regional office, or through a VSO (Veterans Service Organization) — free and recommended." },
            { step: "3", title: "Attend your C&P exam", desc: "The VA will schedule a Compensation & Pension (C&P) exam to evaluate your disability. Attend this exam — missing it can result in denial." },
            { step: "4", title: "Receive your decision", desc: "The VA will send a rating decision. If you disagree, you have one year to appeal. Consider working with a VSO or accredited claims agent." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* VA HEALTHCARE */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          VA Healthcare
        </h2>
        <p className="text-gray-700 mb-4">VA healthcare covers a comprehensive range of services including primary care, mental health, specialty care, surgery, prescriptions, and preventive care. Most veterans pay little or nothing for VA care.</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Priority Group</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Who Qualifies</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Copays</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["1", "Veterans with 50%+ service-connected disability or receiving TDIU", "None"],
                ["2", "Veterans with 30-40% service-connected disability", "None"],
                ["3", "Veterans with 10-20% service-connected disability; former POWs; Purple Heart recipients", "None for SC conditions"],
                ["4", "Veterans receiving VA pension; catastrophically disabled veterans", "None"],
                ["5", "Low-income veterans (below VA means test threshold)", "Low copays"],
                ["6-8", "Other veterans based on income and service period", "Standard copays"],
              ].map(([group, who, copay]) => (
                <tr key={group} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-semibold">Group {group}</td><td className="px-4 py-2 text-gray-600">{who}</td><td className="px-4 py-2 text-gray-600">{copay}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600"><strong>To enroll:</strong> Call 1-877-222-8387, visit VA.gov/health-care/apply, or visit any VA medical center. The PACT Act (2022) expanded eligibility to millions of veterans exposed to toxic substances including burn pits.</p>
      </section>

      {/* GI BILL */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Education Benefits (GI Bill)
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Post-9/11 GI Bill (Chapter 33)</h4>
            <p className="text-sm text-gray-600 mb-2">For veterans who served on active duty after September 10, 2001. Covers:</p>
            <ul className="space-y-1 text-sm text-gray-600">
              {["Full in-state tuition at public schools", "Up to $27,120.50/year at private schools (2023-24)", "Monthly housing allowance (BAH rate)", "$1,000/year books and supplies stipend", "36 months of benefits (4 academic years)", "Can be transferred to dependents (active duty members)"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Other Education Programs</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                { name: "Montgomery GI Bill (Chapter 30)", desc: "Up to $2,122/month for full-time study. Requires $100/month contribution during service." },
                { name: "Vocational Rehabilitation (Chapter 31)", desc: "For veterans with service-connected disabilities affecting employment. Covers tuition, fees, books, supplies, and living expenses." },
                { name: "Fry Scholarship", desc: "For children and spouses of service members who died in the line of duty." },
                { name: "Survivors' and Dependents' Educational Assistance (DEA)", desc: "For dependents of veterans with permanent and total service-connected disability." },
              ].map(p => <li key={p.name}><strong>{p.name}:</strong> {p.desc}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* VA HOME LOAN */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          VA Home Loan Guarantee
        </h2>
        <p className="text-gray-700 mb-4">The VA home loan is one of the most valuable benefits available to veterans. It allows eligible veterans to purchase a home with no down payment and no private mortgage insurance (PMI).</p>
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          {[
            { title: "No Down Payment", desc: "Purchase a home with 0% down — no down payment required in most cases." },
            { title: "No PMI", desc: "No private mortgage insurance required, saving hundreds per month compared to conventional loans." },
            { title: "Competitive Rates", desc: "VA loans typically offer lower interest rates than conventional mortgages." },
            { title: "Funding Fee Waiver", desc: "Veterans with 10%+ service-connected disability are exempt from the VA funding fee (saves $3,000-$15,000+)." },
            { title: "Adapted Housing Grants", desc: "Veterans with certain service-connected disabilities may qualify for SAH (up to $109,986) or SHA (up to $22,036) grants." },
            { title: "Lifetime Benefit", desc: "VA loan entitlement can be used multiple times throughout your lifetime." },
          ].map(b => (
            <div key={b.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{b.title}</h4>
              <p className="text-xs text-gray-600">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* APPEALS */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Appealing a VA Decision
        </h2>
        <p className="text-gray-700 mb-4">If you disagree with a VA rating decision, you have one year from the date of the decision to appeal. The VA's Appeals Modernization Act (AMA) created three appeal lanes:</p>
        <div className="space-y-3 mb-4">
          {[
            { name: "Supplemental Claim", time: "4-5 months average", desc: "Submit new and relevant evidence not previously considered. Best if you have new medical records, buddy statements, or a nexus letter." },
            { name: "Higher-Level Review", time: "4-5 months average", desc: "Request a senior VA reviewer look at your case with fresh eyes. No new evidence — they review the same record. Can request an informal conference call." },
            { name: "Board of Veterans' Appeals (BVA)", time: "12-24+ months", desc: "Appeal directly to the BVA. Three options: Direct Review (no new evidence), Evidence Submission (new evidence), or Hearing Request (appear before a judge)." },
          ].map(a => (
            <div key={a.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{a.name}</h4>
                <span className="text-xs text-gray-500 shrink-0">{a.time}</span>
              </div>
              <p className="text-sm text-gray-600">{a.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600"><strong>Tip:</strong> Working with an accredited VSO or attorney significantly improves appeal outcomes. VSO assistance is always free.</p>
      </section>

      {/* GLOBAL */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          International Veteran Benefits
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { country: "🇬🇧 United Kingdom", items: ["War Pension Scheme — for injuries before April 2005", "Armed Forces Compensation Scheme (AFCS) — for injuries from April 2005 onward", "Veterans UK: 0808 1914 218", "Armed Forces Independence Payment (AFIP)", "Council Tax exemption for 100% disabled veterans"] },
            { country: "🇨🇦 Canada", items: ["Disability Pension (pre-2006 injuries)", "Pain and Suffering Compensation (PSC)", "Income Replacement Benefit (IRB)", "Veterans Affairs Canada: 1-866-522-2122", "Veterans Independence Program (VIP) — home care services"] },
            { country: "🇦🇺 Australia", items: ["Military Rehabilitation and Compensation Act (MRCA) — for injuries from July 2004", "Veterans' Entitlements Act (VEA) — for earlier service", "Totally and Permanently Incapacitated (TPI) pension", "DVA: 1800 VETERAN (1800 838 372)"] },
            { country: "🇮🇱 Israel", items: ["Ministry of Defense Rehabilitation Division benefits", "Disability pension for service-connected injuries", "Vocational rehabilitation and retraining", "Beit Halochem rehabilitation centers", "LIBI Fund for disabled veterans"] },
          ].map(c => (
            <div key={c.country} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{c.country}</h4>
              <ul className="space-y-1">{c.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* RESOURCES */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { label: "VA Benefits", url: "https://www.va.gov/disability", desc: "Apply for and manage VA disability benefits" },
            { label: "eBenefits", url: "https://www.ebenefits.va.gov", desc: "Manage VA benefits and military records" },
            { label: "DAV (Free Claims Help)", url: "https://www.dav.org", desc: "Free VSO assistance with claims and appeals" },
            { label: "VFW Benefits Assistance", url: "https://www.vfw.org/assistance/va-claims-separation-benefits", desc: "Free claims assistance from VFW service officers" },
            { label: "Veterans Benefits Administration", url: "https://www.benefits.va.gov", desc: "Official VA benefits information" },
            { label: "NVLSP (Legal Help)", url: "https://www.nvlsp.org", desc: "Free legal representation for veterans benefits claims" },
          ].map(r => (
            <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm hover:shadow-md transition-all group">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: HUB_BG }}>
                <ExternalLink className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm group-hover:underline">{r.label}</div>
                <div className="text-xs text-gray-500">{r.desc}</div>
              </div>
            </a>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="veterans-benefits"
        guideTitle="Veterans Benefits Guide"
        guideHref="/veterans/benefits"
        hubName="Veterans Resource Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "Veterans Service Officer (VSO)", searchQuery: "veterans service officer VSO", description: "Free help filing VA disability claims" },
      { label: "VA Disability Attorney", searchQuery: "VA disability attorney", description: "Attorneys specializing in VA appeals" },
      { label: "Benefits Counselor", searchQuery: "veterans benefits counselor", description: "Counselors who navigate VA benefit programs" },
      { label: "Social Worker (VA)", searchQuery: "VA social worker", description: "VA social workers who connect veterans to services" },
    ]}
      />
    </HubLayout>
    </>
  );
}
