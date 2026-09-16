import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Building2, Car, Briefcase, Scale, Heart, Users, Globe, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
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

export default function VeteransInternational() {
  return (
    <>
    <SEO title="International Veteran Resources" description="Veteran disability resources in Canada, UK, Australia, and globally." url="/veterans/international" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "International Veteran Resources", url: "https://abilityvillage.com/veterans/international" },
        ]}
      />
<HubLayout hubTitle="International Veteran Resources" hubTagline="Veteran benefits and support systems in Canada, UK, Australia, and around the world" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={VETERANS_NAV} rootLabel="Veterans Resource Hub" rootHref="/veterans">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Veterans around the world face similar challenges — transitioning to civilian life, managing service-related injuries and mental health conditions, and accessing the benefits they earned. This guide covers the veteran support systems in major countries.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada — Veterans Affairs Canada (VAC)</h2>
        <p className="text-gray-600 mb-5">Veterans Affairs Canada (VAC) provides a range of programs and services to Canadian Armed Forces veterans and their families.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "Disability Benefits", desc: "The Pain and Suffering Compensation (PSC) provides tax-free monthly payments for service-related disabilities. The Income Replacement Benefit (IRB) provides income support for veterans unable to work due to service-related conditions." },
            { title: "Mental Health Services", desc: "VAC funds Operational Stress Injury (OSI) Clinics across Canada providing specialized mental health care for veterans with PTSD, depression, and other service-related mental health conditions." },
            { title: "Rehabilitation Services", desc: "The Rehabilitation Services and Vocational Assistance Program helps veterans transition to civilian employment through medical, psychosocial, and vocational rehabilitation." },
            { title: "Veterans Emergency Fund", desc: "Provides financial assistance to veterans and their families facing urgent financial need. Can cover food, shelter, utilities, and other essential needs." },
          ].map(s => (
            <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{s.title}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
        <a href="https://veterans.gc.ca" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-700 hover:underline rounded-xl border border-gray-100 bg-white p-3 w-fit">
          <ExternalLink className="h-3.5 w-3.5 text-gray-400" />Veterans Affairs Canada — veterans.gc.ca
        </a>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom — Veterans UK</h2>
        <p className="text-gray-600 mb-5">The UK government provides a range of support services for veterans through Veterans UK and the Office for Veterans' Affairs.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "War Pension Scheme", desc: "Provides compensation for disablement or death due to service before April 2005. Administered by Veterans UK." },
            { title: "Armed Forces Compensation Scheme (AFCS)", desc: "Provides lump sum payments and guaranteed income payments for injuries, illness, or death caused by service on or after April 2005." },
            { title: "Op COURAGE", desc: "A dedicated NHS mental health service for veterans, providing specialist mental health support including PTSD treatment, substance use support, and complex trauma care." },
            { title: "Veterans' Gateway", desc: "A first point of contact for veterans seeking support. Connects veterans with the right organizations for their specific needs." },
          ].map(s => (
            <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{s.title}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { label: "Veterans UK", url: "https://gov.uk/government/organisations/veterans-uk" },
            { label: "Veterans' Gateway", url: "https://veteransgateway.org.uk" },
            { label: "Combat Stress (PTSD)", url: "https://combatstress.org.uk" },
          ].map(r => <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-700 hover:underline rounded-xl border border-gray-100 bg-white p-3"><ExternalLink className="h-3.5 w-3.5 text-gray-400 shrink-0" />{r.label}</a>)}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia — Department of Veterans' Affairs (DVA)</h2>
        <p className="text-gray-600 mb-5">The Australian Department of Veterans' Affairs provides compensation, healthcare, and support services for Australian veterans and their families.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "Military Rehabilitation and Compensation Act (MRCA)", desc: "Provides compensation and rehabilitation for injuries, illnesses, and deaths related to service from July 1, 2004 onward. Covers permanent impairment, incapacity payments, and death benefits." },
            { title: "Veterans' Health Card", desc: "Provides access to a wide range of healthcare services at DVA's expense. The Gold Card provides access to all clinically necessary healthcare; the White Card covers service-related conditions." },
            { title: "Open Arms — Veterans & Families Counselling", desc: "Free, confidential counselling and support for current and former Australian Defence Force members and their families. Available 24/7 by phone: 1800 011 046." },
            { title: "Veterans' Home Care", desc: "Provides basic home support services to eligible veterans to help them remain living independently at home." },
          ].map(s => (
            <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{s.title}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
        <a href="https://dva.gov.au" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-700 hover:underline rounded-xl border border-gray-100 bg-white p-3 w-fit">
          <ExternalLink className="h-3.5 w-3.5 text-gray-400" />Department of Veterans' Affairs Australia — dva.gov.au
        </a>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>International Veteran Organizations</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "World Veterans Federation", url: "https://wvf-fmac.org", desc: "International organization representing veterans' interests globally. Advocates for veteran rights at the UN and other international bodies." },
            { title: "NATO Veterans Organizations", url: "https://nvao.net", desc: "Network of veteran organizations from NATO member countries. Promotes cooperation and support among allied veterans." },
            { title: "International Society for Traumatic Stress Studies", url: "https://istss.org", desc: "International organization focused on PTSD and trauma research. Resources for veterans and clinicians worldwide." },
            { title: "Invictus Games Foundation", url: "https://invictusgames.org", desc: "International sporting event for wounded, injured, and sick service personnel and veterans. Promotes recovery and rehabilitation through sport." },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <ExternalLink className="h-4 w-4 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
              <div><div className="font-semibold text-sm text-gray-900 group-hover:underline">{r.title}</div><div className="text-xs text-gray-500 mt-0.5">{r.desc}</div></div>
            </a>
          ))}
        </div>
      </section>
    </HubLayout>
    </>
  );
}
