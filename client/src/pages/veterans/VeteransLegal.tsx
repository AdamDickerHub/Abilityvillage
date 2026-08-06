// Veterans Legal Rights Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Car, Briefcase, Scale, Heart, Users, Globe, Building2, ExternalLink, CheckCircle, ChevronRight, Shield } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Hub", href: "/veterans", icon: Home },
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
    <HubLayout hubTitle="Veterans Legal Rights" hubTagline="VSOs, discharge upgrades, benefits appeals, legal aid, and SCRA protections" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Scale} navItems={VETERANS_NAV} rootLabel="Veterans Hub" rootHref="/veterans">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Veterans have significant legal rights and protections — but navigating the VA system, discharge upgrade process, and benefits appeals requires knowledge most veterans don't have. This guide covers every legal resource available to veterans, all of which are free or low-cost.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Veterans Service Organizations (VSOs) — Free Claims Help</h2>
        <p className="text-gray-700 mb-4">VSOs are nonprofit organizations that provide free assistance with VA claims, appeals, and other benefits. Working with a VSO significantly improves claim outcomes. <strong>Never pay someone to file a VA claim</strong> — VSO assistance is always free.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { name: "Disabled American Veterans (DAV)", url: "dav.org", desc: "Largest VSO focused on disabled veterans. Free claims assistance, transportation, and advocacy. Over 1,300 chapters nationwide.", phone: "1-800-827-1000" },
            { name: "Veterans of Foreign Wars (VFW)", url: "vfw.org", desc: "Free claims assistance through VFW Service Officers. Strong advocacy for veterans' benefits and healthcare.", phone: "1-816-756-3390" },
            { name: "American Legion", url: "legion.org", desc: "Largest veterans organization in the US. Free claims assistance, community programs, and legislative advocacy.", phone: "1-800-433-3318" },
            { name: "Paralyzed Veterans of America (PVA)", url: "pva.org", desc: "Specializes in spinal cord injury and disease. Free claims assistance and advocacy for severely disabled veterans.", phone: "1-800-424-8200" },
            { name: "Wounded Warrior Project (WWP)", url: "woundedwarriorproject.org", desc: "Focus on post-9/11 veterans. Benefits service, mental health programs, career counseling.", phone: "1-888-997-2586" },
            { name: "AMVETS", url: "amvets.org", desc: "Open to all veterans who served honorably. Free claims assistance and community service programs.", phone: "1-877-726-8387" },
          ].map(v => (
            <div key={v.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{v.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{v.url} | {v.phone}</p>
              <p className="text-sm text-gray-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Discharge Upgrade</h2>
        <p className="text-gray-700 mb-4">An estimated <strong>125,000 veterans</strong> have been discharged with less-than-honorable discharges related to PTSD, TBI, MST, or other service-connected conditions. A discharge upgrade can restore access to VA benefits, healthcare, and GI Bill education benefits.</p>
        <div className="space-y-3 mb-4">
          {[
            { body: "Discharge Review Board (DRB)", timeframe: "Within 15 years of discharge", desc: "Reviews discharges for equity and propriety. Can upgrade discharge characterization or change reason for discharge. Apply using DD Form 293. Strong success rates for PTSD/MST-related discharges." },
            { body: "Board for Correction of Military Records (BCMR/BCNR)", timeframe: "Within 3 years of discovering error (exceptions granted)", desc: "Can correct any military record, including discharge characterization. More powerful than DRB — can address injustice. Apply using DD Form 149. Recommended for complex cases or DRB denials." },
          ].map(b => (
            <div key={b.body} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{b.body}</h4>
                <span className="text-xs text-gray-500 shrink-0">{b.timeframe}</span>
              </div>
              <p className="text-sm text-gray-600">{b.desc}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <h4 className="font-semibold text-blue-900 mb-2">Free Help with Discharge Upgrades</h4>
          <ul className="space-y-1 text-sm text-blue-800">{["National Veterans Legal Services Program (NVLSP): nvlsp.org", "Swords to Plowshares: swords-to-plowshares.org", "Disability Rights Advocates: dralegal.org", "Law school veterans clinics (many offer free discharge upgrade help)", "ACLU Veterans Project: aclu.org/veterans"].map(i => <li key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}</ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>SCRA: Servicemembers Civil Relief Act</h2>
        <p className="text-gray-700 mb-4">The SCRA provides legal protections for active-duty service members and, in some cases, veterans. Key protections include:</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {["Interest rate cap of 6% on pre-service debts (mortgages, credit cards, auto loans)", "Protection against eviction from rental housing (landlord must get court order)", "Protection against foreclosure without court order", "Ability to terminate leases early when deploying or receiving PCS orders", "Protection against default judgments in civil cases", "Reduced auto insurance rates cannot be increased during deployment"].map(p => (
            <div key={p} className="flex items-start gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm text-sm text-gray-700">
              <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{p}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Free Legal Aid for Veterans</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "National Veterans Legal Services Program (NVLSP)", url: "nvlsp.org", desc: "Free legal representation for veterans benefits claims and appeals. Publishes the Veterans Benefits Manual." },
            { name: "Veterans Consortium Pro Bono Program", url: "vetsprobono.org", desc: "Matches veterans with volunteer attorneys for Court of Appeals for Veterans Claims (CAVC) cases." },
            { name: "Law School Veterans Clinics", url: "americanbar.org/groups/legal_services/milvets", desc: "Over 100 law school clinics provide free legal services to veterans. Find one near you through the ABA." },
            { name: "State Legal Aid Organizations", url: "lawhelp.org", desc: "Most states have legal aid organizations that serve veterans. Find your state's resources at lawhelp.org." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="veterans-legal"
        guideTitle="Veterans Legal Resources"
        guideHref="/veterans/legal"
        hubName="Veterans Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "VA Disability Attorney", searchQuery: "VA disability attorney", description: "Attorneys specializing in VA disability appeals" },
      { label: "Veterans Legal Aid Attorney", searchQuery: "veterans legal aid attorney", description: "Free legal services for veterans" },
      { label: "Discharge Upgrade Attorney", searchQuery: "discharge upgrade attorney", description: "Attorneys who help upgrade military discharges" },
      { label: "Benefits Accredited Attorney", searchQuery: "VA accredited attorney benefits", description: "VA-accredited attorneys for benefits claims" },
    ]}
      />
    </HubLayout>
  );
}
