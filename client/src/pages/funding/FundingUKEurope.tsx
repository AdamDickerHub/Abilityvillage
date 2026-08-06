import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, BookOpen, CheckCircle, ChevronRight, ExternalLink, Phone } from "lucide-react";

const FUNDING_NAV: HubNavItem[] = [
  { label: "Funding Hub", href: "/funding", icon: DollarSign },
  { label: "Federal Benefits (USA)", href: "/funding/federal", icon: DollarSign },
  { label: "State-by-State (USA)", href: "/funding/states", icon: MapPin },
  { label: "Medicaid Waivers", href: "/funding/waivers", icon: Building2 },
  { label: "ABLE Accounts & Trusts", href: "/funding/able-trusts", icon: PiggyBank },
  { label: "Grants Database", href: "/funding/grants", icon: Gift },
  { label: "Canada — Provinces", href: "/funding/canada", icon: Globe },
  { label: "UK & Europe", href: "/funding/uk-europe", icon: BookOpen },
  { label: "International", href: "/funding/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.12 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function FundingUKEurope() {
  return (
    <HubLayout hubTitle="UK & Europe Disability Funding" hubTagline="PIP, DLA, Carer's Allowance, EU disability benefits, and country-by-country guides" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">

      {/* UK */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom</h2>
        <div className="space-y-4">
          {[
            { name: "Personal Independence Payment (PIP)", amount: "£28.70–£184.30/week", desc: "For adults 16–64 with a long-term health condition or disability. Replaces DLA for working-age adults. Two components: Daily Living (£28.70–£108.55/week) and Mobility (£28.70–£75.75/week). Not means-tested — income and savings don't affect eligibility.", apply: "Apply by calling 0800 917 2222 or at gov.uk/pip" },
            { name: "Disability Living Allowance (DLA) for Children", amount: "£28.70–£184.30/week", desc: "For children under 16 with care or mobility needs. Two components: Care (£28.70–£108.55/week) and Mobility (£28.70–£75.75/week). Not means-tested. Apply as soon as your child is diagnosed.", apply: "Apply at gov.uk/disability-living-allowance-children" },
            { name: "Attendance Allowance", amount: "£72.65–£108.55/week", desc: "For people over State Pension age who need help with personal care due to illness or disability. Not means-tested. Two rates: lower (day or night care) and higher (day and night care).", apply: "Apply using form AA1 from gov.uk" },
            { name: "Carer's Allowance", amount: "£81.90/week", desc: "For people who spend at least 35 hours per week caring for someone with a disability. The person you care for must receive PIP, DLA, or Attendance Allowance. Can affect other benefits — check the benefits calculator.", apply: "Apply at gov.uk/carers-allowance" },
            { name: "Universal Credit (Disability Premium)", amount: "Up to £416.19/month extra", desc: "Universal Credit includes additional amounts for people with limited capability for work. The Limited Capability for Work and Work-Related Activity (LCWRA) element adds £416.19/month. Requires a Work Capability Assessment.", apply: "Apply at gov.uk/universal-credit" },
            { name: "NHS Continuing Healthcare (CHC)", amount: "Full care costs covered", desc: "For adults with complex medical needs — NHS pays for all care costs including nursing home fees. Eligibility based on health needs, not financial situation. Requires a multidisciplinary assessment.", apply: "Request assessment through your GP or hospital" },
            { name: "Local Authority Care Packages", amount: "Varies", desc: "Local councils fund care and support services after a Care Needs Assessment. Personal budgets allow people to direct their own care. Direct Payments allow cash payments to arrange your own care.", apply: "Contact your local council's adult social care department" },
            { name: "Access to Work", amount: "Up to £66,000/year", desc: "Grant for disabled people who need support to work. Covers adapted equipment, support workers, travel costs, and mental health support. Available to employees and self-employed people.", apply: "Apply at gov.uk/access-to-work" },
          ].map(b => (
            <div key={b.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{b.name}</h4>
                <span className="text-sm font-bold shrink-0" style={{ color: HUB_COLOR }}>{b.amount}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{b.desc}</p>
              <p className="text-xs text-gray-400">{b.apply}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EUROPE */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>🇪🇺 European Countries</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { country: "🇩🇪 Germany", programs: ["Schwerbehindertenausweis (Severely Disabled ID) — tax benefits, public transport discounts, workplace protections", "Pflegegeld (Care Allowance) — €316–€901/month for home care", "Eingliederungshilfe (Integration Assistance) — services for people with disabilities", "Behindertengerechtes Wohnen — accessible housing grants", "Bundesagentur für Arbeit — employment support for disabled workers"] },
            { country: "🇫🇷 France", programs: ["Allocation aux Adultes Handicapés (AAH) — up to €971.37/month", "Prestation de Compensation du Handicap (PCH) — personalized compensation for disability costs", "AEEH (Allocation d'Education de l'Enfant Handicapé) — for children with disabilities", "MDPH (Maison Départementale des Personnes Handicapées) — local disability services", "RQTH (Reconnaissance de la Qualité de Travailleur Handicapé) — employment protections"] },
            { country: "🇳🇱 Netherlands", programs: ["Wmo (Social Support Act) — home care and community support", "Jeugdwet — youth care for children with disabilities", "WIA (Work and Income according to Labour Capacity) — disability income", "PGB (Personal Budget) — self-directed care budget", "UWV — employment support for disabled workers"] },
            { country: "🇸🇪 Sweden", programs: ["LSS (Act on Support and Service for Persons with Certain Functional Impairments) — personal assistance, housing, day activities", "Aktivitetsersättning — for young people with disabilities (ages 19–29)", "Sjukersättning — disability pension for adults", "Assistansersättning — personal assistance allowance", "Försäkringskassan (Social Insurance Agency) — all disability benefits"] },
            { country: "🇪🇸 Spain", programs: ["LISMI (Social Integration of Disabled Persons Act) — employment quotas and benefits", "Pensión de Invalidez — disability pension", "IMSERSO — social services for people with disabilities", "ONCE — services for people with visual impairments", "Certificado de Discapacidad — disability certificate for accessing benefits"] },
            { country: "🇮🇹 Italy", programs: ["Pensione di Invalidità Civile — civil disability pension (€333/month)", "Indennità di Accompagnamento — attendance allowance (€531/month)", "Legge 104/92 — workplace protections and caregiver leave", "INPS disability benefits — social security disability", "Collocamento Mirato — supported employment program"] },
            { country: "🇮🇪 Ireland", programs: ["Disability Allowance — €232/week", "Domiciliary Care Allowance — €340/month for children with disabilities", "Carer's Allowance — €248/week", "Housing Adaptation Grant — up to €30,000", "Reasonable Accommodation Fund — workplace supports"] },
            { country: "🇵🇹 Portugal", programs: ["Prestação Social para a Inclusão (PSI) — social inclusion benefit", "Subsídio de Assistência a Terceira Pessoa — care allowance", "Programa de Emprego e Apoio às Empresas — employment support", "IEFP — vocational training for people with disabilities", "SNRIPD — national disability services"] },
          ].map(c => (
            <div key={c.country} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{c.country}</h4>
              <ul className="space-y-1">{c.programs.map(p => <li key={p} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <GuideActions guideId="funding-uk-europe" guideTitle="UK & Europe Disability Funding" guideHref="/funding/uk-europe" hubName="Funding & Grants Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "UK Benefits Advisor", searchQuery: "disability benefits advisor UK", description: "Advisors who help navigate UK disability benefits" }, { label: "EU Disability Rights Advocate", searchQuery: "disability rights advocate Europe", description: "Advocates for disability rights in European countries" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Canada Funding Guide", description: "Provincial disability funding across Canada.", href: "/funding/canada" }, { title: "International Funding", description: "Disability funding in Australia, Israel, and worldwide.", href: "/funding/international" }, { title: "International Disability Rights", description: "Disability rights laws in the UK and Europe.", href: "/advocates/international" }]} />
    </HubLayout>
  );
}
