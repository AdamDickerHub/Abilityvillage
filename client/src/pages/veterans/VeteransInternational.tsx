// Veterans International Resources Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Car, Briefcase, Scale, Heart, Users, Globe, Building2, Phone, ExternalLink, ChevronRight } from "lucide-react";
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

export default function VeteransInternational() {
  return (
    <HubLayout hubTitle="International Veteran Resources" hubTagline="UK, Canada, Australia, Israel, New Zealand, and NATO veteran support systems" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={VETERANS_NAV} rootLabel="Veterans Hub" rootHref="/veterans">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Veterans around the world deserve access to the support they've earned through their service. This guide covers the veteran support systems in the UK, Canada, Australia, New Zealand, and Israel — including benefits, mental health services, housing, employment, and crisis resources.</p>
      </div>

      {[
        {
          flag: "🇬🇧", country: "United Kingdom", intro: "The UK has a comprehensive veteran support system administered through Veterans UK (part of the Ministry of Defence) and a network of charities.",
          sections: [
            { title: "Benefits & Compensation", items: ["War Pension Scheme (WPS) — for injuries/illness before April 6, 2005. Contact: 0808 1914 218", "Armed Forces Compensation Scheme (AFCS) — for injuries from April 6, 2005 onward. Lump sum payments up to £650,000", "Armed Forces Independence Payment (AFIP) — for seriously injured veterans, replaces PIP", "Council Tax exemption for veterans with 100% service-connected disability", "Veterans UK: 0808 1914 218 (free from UK landlines and mobiles)"] },
            { title: "Mental Health", items: ["Op COURAGE: The Veterans Mental Health and Wellbeing Service — NHS-funded, veteran-specific mental health care across England", "Combat Stress: 0800 138 1619 (24/7 helpline) — specialist mental health treatment for veterans", "Veterans' Gateway: 0808 802 1212 — connects veterans to support services", "Samaritans: 116 123 (24/7 crisis line)", "SSAFA mental health support for veterans and families"] },
            { title: "Housing & Homelessness", items: ["SPACES (Specialist Accommodation for Ex-Service Personnel) — transitional housing", "Veterans Aid: 020 7828 2468 — emergency accommodation and support", "Royal British Legion housing support and grants", "Local authority priority housing for veterans under the Armed Forces Covenant"] },
            { title: "Key Organizations", items: ["Royal British Legion: britishlegion.org.uk — largest UK veterans charity", "Help for Heroes: helpforheroes.org.uk — support for wounded veterans", "SSAFA: ssafa.org.uk — oldest national tri-service charity", "Poppy Scotland: poppyscotland.org.uk — Scottish veterans support"] },
          ]
        },
        {
          flag: "🇨🇦", country: "Canada", intro: "Veterans Affairs Canada (VAC) provides a comprehensive range of programs and services for Canadian veterans.",
          sections: [
            { title: "Benefits & Compensation", items: ["Pain and Suffering Compensation (PSC) — tax-free monthly payment for service-related disability", "Income Replacement Benefit (IRB) — 90% of pre-release salary for veterans unable to work", "Veterans Independence Program (VIP) — home care services to maintain independence", "Caregiver Recognition Benefit — $1,000/month for caregivers of seriously disabled veterans", "Veterans Affairs Canada: 1-866-522-2122"] },
            { title: "Mental Health", items: ["VAC mental health services — free mental health treatment for service-related conditions", "Operational Stress Injury Social Support (OSISS) — peer support for veterans with OSIs", "Ste. Anne's Hospital — specialized rehabilitation and long-term care for veterans", "Crisis Services Canada: 1-833-456-4566 (24/7)", "Wounded Warriors Canada: woundedwarriors.ca — mental health programs"] },
            { title: "Housing & Employment", items: ["Homes for Heroes Foundation — transitional housing communities for homeless veterans", "Canada Company — employment support and mentoring for veterans", "True Patriot Love Foundation — programs for veterans and their families", "Royal Canadian Legion — community support and advocacy"] },
          ]
        },
        {
          flag: "🇦🇺", country: "Australia", intro: "The Department of Veterans' Affairs (DVA) administers a comprehensive range of benefits and services for Australian veterans.",
          sections: [
            { title: "Benefits & Compensation", items: ["Military Rehabilitation and Compensation Act (MRCA) — for injuries from July 1, 2004", "Veterans' Entitlements Act (VEA) — for earlier service periods", "Totally and Permanently Incapacitated (TPI) pension — for severely disabled veterans", "DVA: 1800 VETERAN (1800 838 372)", "Gold Card — free healthcare for all conditions for eligible veterans"] },
            { title: "Mental Health", items: ["Open Arms Veterans & Families Counselling: 1800 011 046 (24/7) — free counseling for veterans and families", "Beyond Blue: 1300 22 4636 — mental health support", "Soldier On: soldieron.org.au — wellbeing programs for veterans", "RSL mental health programs — through local RSL branches", "Lifeline: 13 11 14 (24/7 crisis line)"] },
            { title: "Key Organizations", items: ["RSL (Returned Services League): rsl.org.au — largest veteran organization", "Soldier On: soldieron.org.au — employment and wellbeing", "Legacy Australia: legacy.com.au — support for families of deceased veterans", "DVA Rehabilitation Appliances Program (RAP) — assistive equipment"] },
          ]
        },
        {
          flag: "🇮🇱", country: "Israel", intro: "Israel's Ministry of Defense Rehabilitation Division provides comprehensive support for disabled veterans (Nifgaei Tzava).",
          sections: [
            { title: "Benefits & Compensation", items: ["Disability pension based on percentage of disability", "Vocational rehabilitation and retraining programs", "Housing assistance and adapted housing grants", "Ministry of Defense Rehabilitation Division: 03-737-1111", "LIBI Fund — financial assistance for disabled veterans and bereaved families"] },
            { title: "Rehabilitation Centers", items: ["Beit Halochem Tel Aviv — rehabilitation and sports center for disabled veterans", "Beit Halochem Haifa — northern Israel rehabilitation center", "Beit Halochem Jerusalem — central Israel rehabilitation center", "Beit Halochem Beer Sheva — southern Israel rehabilitation center", "Beit Halochem Ashdod — coastal rehabilitation center"] },
            { title: "Mental Health & Crisis", items: ["NATAL — Israel Trauma Center for Victims of Terror and War: 1-800-363-363", "ERAN crisis line: 1201 (24/7, multilingual)", "Ministry of Defense mental health services for veterans", "Amcha — mental health support for Holocaust survivors and veterans"] },
          ]
        },
        {
          flag: "🇳🇿", country: "New Zealand", intro: "Veterans' Affairs New Zealand provides support for New Zealand veterans and their families.",
          sections: [
            { title: "Benefits & Support", items: ["Veterans' Pension — for veterans with qualifying service", "Disability allowance for service-related conditions", "Veterans' Affairs NZ: 0800 483 8372", "Support for families of deceased veterans"] },
            { title: "Mental Health & Crisis", items: ["Need to Talk? 1737 (text or call, 24/7)", "Lifeline: 0800 543 354 (24/7)", "Veterans' Affairs mental health services", "RSA New Zealand: rsa.org.nz — community support"] },
          ]
        },
      ].map(country => (
        <section key={country.country} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            {country.flag} {country.country}
          </h2>
          <p className="text-gray-600 mb-4 text-sm">{country.intro}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {country.sections.map(section => (
              <div key={section.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">{section.title}</h4>
                <ul className="space-y-1">{section.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>International Crisis Lines</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Country</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Crisis Line</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Number</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[["USA", "Veterans Crisis Line", "988 Press 1"], ["UK", "Combat Stress", "0800 138 1619"], ["UK", "Samaritans", "116 123"], ["Canada", "Crisis Services Canada", "1-833-456-4566"], ["Australia", "Open Arms", "1800 011 046"], ["Australia", "Lifeline", "13 11 14"], ["New Zealand", "Need to Talk?", "1737"], ["Israel", "NATAL", "1-800-363-363"], ["Israel", "ERAN", "1201"]].map(([country, name, number]) => (
                <tr key={number} className="bg-white even:bg-gray-50"><td className="px-4 py-2">{country}</td><td className="px-4 py-2">{name}</td><td className="px-4 py-2 font-bold" style={{ color: HUB_COLOR }}>{number}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
          <GuideActions
        guideId="veterans-international"
        guideTitle="International Veterans Resources"
        guideHref="/veterans/international"
        hubName="Veterans Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "Veterans Affairs Case Worker", searchQuery: "veterans affairs case worker", description: "Case workers who navigate veteran benefit systems" },
      { label: "Military Transition Counselor", searchQuery: "military transition counselor", description: "Counselors specializing in military-to-civilian transition" },
      { label: "PTSD Specialist", searchQuery: "PTSD specialist veteran", description: "Clinicians with veteran-specific PTSD expertise" },
    ]}
      />
    </HubLayout>
  );
}

