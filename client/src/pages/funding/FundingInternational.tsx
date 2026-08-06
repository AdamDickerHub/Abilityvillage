import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, BookOpen, ChevronRight, ExternalLink } from "lucide-react";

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
const HUB_COLOR = "oklch(0.55 0.15 140)";
const HUB_BG = "oklch(0.97 0.02 140)";

const COUNTRIES = [
  { flag: "🇦🇺", country: "Australia", programs: ["NDIS (National Disability Insurance Scheme) — individualized funding plans averaging $50,000–$100,000+/year for eligible participants", "Carer Payment — $1,096.70/fortnight for carers who can't work full-time", "Carer Allowance — $153.50/fortnight supplementary payment", "Disability Support Pension — up to $1,096.70/fortnight", "JobAccess — workplace modifications and employment support", "DVA (Department of Veterans' Affairs) — comprehensive veteran disability benefits"], contact: "ndis.gov.au" },
  { flag: "🇮🇱", country: "Israel", programs: ["Disability Pension (Kitzba Nechut) — monthly payment based on disability percentage", "Long-Term Care Insurance (Bituach Sichui) — home care services for those needing assistance", "Rehabilitation Basket (Sal Shikum) — vocational rehabilitation, education, housing support", "Mobility Allowance — for people with mobility impairments", "Beit Halochem — rehabilitation services for disabled veterans", "Ministry of Social Equality — community services and grants for people with disabilities"], contact: "btl.gov.il" },
  { flag: "🇳🇿", country: "New Zealand", programs: ["Supported Living Payment — up to $422.48/week for people unable to work due to disability", "Disability Allowance — up to $75.52/week for ongoing disability-related costs", "Child Disability Allowance — $52.08/week for children with serious disabilities", "Carer Support — subsidized respite care for carers", "Enabling Good Lives — self-directed disability support funding", "ACC (Accident Compensation Corporation) — comprehensive coverage for injury-related disabilities"], contact: "workandincome.govt.nz" },
  { flag: "🇿🇦", country: "South Africa", programs: ["Disability Grant — R2,090/month (2024) for people with disabilities", "Care Dependency Grant — R2,090/month for parents of children with severe disabilities", "Foster Child Grant — R1,120/month for foster children", "SASSA (South African Social Security Agency) — administers all grants", "UIF (Unemployment Insurance Fund) — illness benefits", "NSFAS bursaries for students with disabilities"], contact: "sassa.gov.za" },
  { flag: "🇧🇷", country: "Brazil", programs: ["BPC (Benefício de Prestação Continuada) — R$1,412/month for people with disabilities with low income", "INSS Disability Pension — for workers who become disabled", "Passe Livre — free public transportation for people with disabilities", "Minha Casa Minha Vida — priority housing for people with disabilities", "APAE services — nationwide network of special education and rehabilitation"], contact: "gov.br/inss" },
  { flag: "🇲🇽", country: "Mexico", programs: ["Pensión para el Bienestar de las Personas con Discapacidad — 3,000 pesos/month for ages 0-29 with disabilities", "IMSS disability pension — for insured workers", "ISSSTE disability benefits — for government employees", "DIF (National System for Integral Family Development) — social services", "CONADIS — national disability council programs and services"], contact: "gob.mx/sipinna" },
  { flag: "🇨🇷", country: "Costa Rica", programs: ["CNREE (National Council for Persons with Disabilities) — services and advocacy", "CCSS disability pension — for insured workers", "FODESAF — social development fund for vulnerable populations", "Bono de Vivienda — housing subsidy (priority for people with disabilities)", "CENARE (National Rehabilitation Center) — rehabilitation services", "IMAS — social assistance for low-income families with disabilities"], contact: "cnree.go.cr" },
  { flag: "🇯🇲", country: "Jamaica", programs: ["Jamaica Council for Persons with Disabilities (JCPD) — services and advocacy", "PATH (Programme of Advancement Through Health and Education) — conditional cash transfers", "NIS disability benefits — for insured workers", "HEART/NSTA Trust — vocational training for people with disabilities", "Jamaica Association for the Deaf — services for deaf community"], contact: "jcpd.gov.jm" },
  { flag: "🇳🇬", country: "Nigeria", programs: ["National Commission for Persons with Disabilities (NCPD) — advocacy and services", "Social Investment Programme — conditional cash transfers", "NECO/WAEC exam accommodations for students with disabilities", "State-level disability support programs (Lagos, Abuja)", "CBM (Christian Blind Mission) — rehabilitation services"], contact: "ncpd.gov.ng" },
  { flag: "🇰🇪", country: "Kenya", programs: ["National Council for Persons with Disabilities (NCPWD) — disability card, assistive devices, cash transfers", "Inua Jamii — cash transfer program for vulnerable groups", "NHIF disability coverage", "Vocational Rehabilitation Fund — training and employment support", "Kenya Society for the Blind — services for visually impaired"], contact: "ncpwd.go.ke" },
];

export default function FundingInternational() {
  return (
    <HubLayout hubTitle="International Disability Funding" hubTagline="Australia NDIS, Israel, New Zealand, Africa, Latin America, and global resources" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Disability funding systems vary enormously around the world — from Australia's comprehensive NDIS to Brazil's BPC cash transfer program. This guide covers the key disability funding programs in countries across all regions served by AbilityHub.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-10">
        {COUNTRIES.map(c => (
          <div key={c.country} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900 text-lg">{c.flag} {c.country}</h3>
              <a href={`https://${c.contact}`} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold flex items-center gap-1" style={{ color: HUB_COLOR }}>{c.contact} <ExternalLink className="h-3 w-3" /></a>
            </div>
            <ul className="space-y-1.5">
              {c.programs.map(p => (
                <li key={p} className="text-xs text-gray-600 flex items-start gap-1.5">
                  <ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-6 mb-8" style={{ backgroundColor: HUB_BG }}>
        <h3 className="text-lg font-bold text-gray-900 mb-3">UN CRPD — Your International Rights</h3>
        <p className="text-sm text-gray-600 mb-3">The UN Convention on the Rights of Persons with Disabilities (CRPD) has been ratified by 185 countries. It establishes the right to social protection, adequate standard of living, and independent living for people with disabilities. If your country has ratified the CRPD, you have internationally recognized rights to disability support.</p>
        <a href="https://www.un.org/development/desa/disabilities/convention-on-the-rights-of-persons-with-disabilities.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: HUB_COLOR }}>
          View CRPD ratification status <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <GuideActions guideId="funding-international" guideTitle="International Disability Funding" guideHref="/funding/international" hubName="Funding & Grants Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "International Benefits Advisor", searchQuery: "international disability benefits advisor", description: "Advisors who navigate disability benefits internationally" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Canada Funding Guide", description: "All 13 Canadian provinces and territories.", href: "/funding/canada" }, { title: "UK & Europe Funding", description: "PIP, DLA, and European disability benefits.", href: "/funding/uk-europe" }, { title: "International Disability Rights", description: "UN CRPD and disability rights worldwide.", href: "/advocates/international" }, { title: "Directory — International", description: "Find disability organizations in your country.", href: "/directory" }]} />
    </HubLayout>
  );
}

