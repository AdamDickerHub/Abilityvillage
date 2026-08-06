import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, BookOpen, CheckCircle, ChevronRight, ExternalLink } from "lucide-react";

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
const HUB_COLOR = "oklch(0.55 0.15 10)";
const HUB_BG = "oklch(0.98 0.02 10)";

const PROVINCES = [
  { name: "Ontario", abbr: "ON", programs: ["Ontario Disability Support Program (ODSP) — up to $1,228/month", "Assistive Devices Program (ADP) — 75% of approved devices", "Special Services at Home (SSAH) — funding for children with disabilities", "Passport Program — community participation for adults with DD", "Autism Ontario Funding — up to $140,000 for children under 6", "Ontario Works for those not eligible for ODSP"], contact: "ontario.ca/page/ontario-disability-support-program" },
  { name: "British Columbia", abbr: "BC", programs: ["Persons with Disabilities (PWD) designation — up to $1,358/month", "Community Living BC (CLBC) — services for adults with developmental disabilities", "At Home Program — medical benefits for children with complex needs", "Autism Funding — up to $22,000/year (ages 6-18)", "BC Disability Assistance", "Supported Child Development Program"], contact: "gov.bc.ca/gov/content/family-social-supports/individuals-with-disabilities" },
  { name: "Alberta", abbr: "AB", programs: ["Assured Income for the Severely Handicapped (AISH) — up to $1,685/month", "Persons with Developmental Disabilities (PDD) Program", "Family Support for Children with Disabilities (FSCD)", "Autism Spectrum Disorder (ASD) Services — up to $60,000/year", "Alberta Aids to Daily Living (AADL) — 75% of approved equipment", "Disability Related Employment Supports (DRES)"], contact: "alberta.ca/disability-services.aspx" },
  { name: "Quebec", abbr: "QC", programs: ["Programme de solidarité sociale (Social Solidarity) — up to $1,176/month", "Soutien aux enfants — child support for families with disabled children", "Programme d'allocation pour besoins particuliers (ANP)", "OPHQ (Office des personnes handicapées du Québec) services", "Répit-dépannage (respite care) funding", "Programme de remboursement des dépenses pour l'intégration en emploi"], contact: "ophq.gouv.qc.ca" },
  { name: "Manitoba", abbr: "MB", programs: ["Employment and Income Assistance (EIA) Disability", "Supported Living Program — residential and day services", "Community Living disABILITY Services (CLDS)", "Autism Spectrum Disorder — Intensive Therapy Program", "Manitoba Assistive Technology Program", "Respite Care Program"], contact: "gov.mb.ca/fs/pwd/index.html" },
  { name: "Saskatchewan", abbr: "SK", programs: ["Saskatchewan Assured Income for Disability (SAID) — up to $1,300/month", "Disability Supports Program (DSP)", "Autism Spectrum Disorder — Intensive Behavioral Intervention", "Saskatchewan Aids to Independent Living (SAIL)", "Community Living Service Delivery", "Supported Employment Program"], contact: "saskatchewan.ca/residents/health/accessing-health-care-services/disability-services" },
  { name: "Nova Scotia", abbr: "NS", programs: ["Disability Support Program (DSP)", "Direct Family Support (DFS) — family-directed funding", "Autism Spectrum Disorder — Intensive Behavioral Intervention", "Nova Scotia Assistive Technology Program", "Disability Tax Credit (federal, applies in all provinces)", "Community Supports for Adults with Disabilities"], contact: "novascotia.ca/coms/disabilities" },
  { name: "New Brunswick", abbr: "NB", programs: ["Disability Support Program (DSP)", "Autism Intervention Program — up to $30,000/year", "New Brunswick Assistive Technology Program", "Community Residences for Adults with Disabilities", "Social Development disability services", "Supported Employment NB"], contact: "gnb.ca/0017/disability-e.asp" },
  { name: "Newfoundland & Labrador", abbr: "NL", programs: ["Income Support for persons with disabilities", "Supported Community Living (SCL) Program", "Autism Spectrum Disorder — Intensive Behavioral Intervention", "Newfoundland Assistive Technology Program", "Community Supports for Adults with Intellectual Disabilities", "Respite Care Program"], contact: "gov.nl.ca/cssd/disability-services" },
  { name: "Prince Edward Island", abbr: "PE", programs: ["Disability Support Program", "Autism Spectrum Disorder Intervention Program", "PEI Assistive Technology Program", "Community Supports for Adults with Disabilities", "Respite Care Funding", "Supported Employment PEI"], contact: "princeedwardisland.ca/en/topic/disability-support-program" },
  { name: "Northwest Territories", abbr: "NT", programs: ["Income Assistance for persons with disabilities", "Territorial Disability Supplement", "NWT Assistive Technology Program", "Supported Independent Living Program", "Respite Care Program", "Child and Family Services disability supports"], contact: "hss.gov.nt.ca/en/services/disability-services" },
  { name: "Yukon", abbr: "YK", programs: ["Social Assistance for persons with disabilities", "Yukon Disability Supplement", "Yukon Assistive Technology Program", "Supported Independent Living", "Child Development Centre services", "Fetal Alcohol Spectrum Disorder (FASD) support"], contact: "yukon.ca/en/health-and-wellness/disability-services" },
  { name: "Nunavut", abbr: "NU", programs: ["Income Assistance for persons with disabilities", "Nunavut Disability Supplement", "Territorial Disability Supports", "Community Living supports", "Respite Care Program", "Early Childhood programs for children with disabilities"], contact: "gov.nu.ca/family-services/information/disability-services" },
];

export default function FundingCanada() {
  return (
    <HubLayout hubTitle="Canada — Disability Funding by Province" hubTagline="All 13 provinces and territories — RDSP, provincial disability benefits, autism funding, and more" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">
      {/* FEDERAL PROGRAMS */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Federal Programs (Apply in All Provinces)</h2>
        <div className="space-y-3 mb-6">
          {[
            { name: "Registered Disability Savings Plan (RDSP)", desc: "Tax-advantaged savings plan for Canadians with disabilities. Government contributes up to $3,500/year in grants and $1,000/year in bonds. No annual contribution limit. Assets don't affect most provincial disability benefits. Apply through any major bank.", amount: "Up to $4,500/yr in government contributions" },
            { name: "Disability Tax Credit (DTC)", desc: "Non-refundable tax credit that reduces income tax for people with significant disabilities. Also opens access to RDSP and other programs. Apply using Form T2201 certified by a medical practitioner.", amount: "~$1,500–$2,000/yr tax savings" },
            { name: "Canada Pension Plan Disability (CPP-D)", desc: "Monthly benefit for Canadians who have contributed to CPP and have a severe and prolonged disability. Average payment ~$1,100/month. Apply through Service Canada.", amount: "Average $1,100/month" },
            { name: "Child Disability Benefit (CDB)", desc: "Tax-free monthly payment for families caring for a child under 18 with a severe and prolonged disability. Paid with Canada Child Benefit. Must qualify for DTC.", amount: "Up to $248.75/month (2024)" },
            { name: "Canada Caregiver Credit", desc: "Non-refundable tax credit for people who support a spouse, common-law partner, or dependent with a physical or mental impairment.", amount: "Up to $7,999 (2024)" },
            { name: "Employment Insurance (EI) Sickness Benefits", desc: "Up to 26 weeks of income replacement for people unable to work due to illness, injury, or quarantine. Apply through Service Canada.", amount: "55% of earnings up to $668/week" },
          ].map(p => (
            <div key={p.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{p.name}</h4>
                <span className="text-xs font-bold shrink-0" style={{ color: HUB_COLOR }}>{p.amount}</span>
              </div>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROVINCIAL PROGRAMS */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Provincial & Territorial Programs</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {PROVINCES.map(p => (
            <div key={p.abbr} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">{p.name} <span className="text-gray-400 font-normal text-sm">({p.abbr})</span></h3>
                <a href={`https://${p.contact}`} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold flex items-center gap-1" style={{ color: HUB_COLOR }}>Website <ExternalLink className="h-3 w-3" /></a>
              </div>
              <ul className="space-y-1">
                {p.programs.map(prog => (
                  <li key={prog} className="text-xs text-gray-600 flex items-start gap-1.5">
                    <ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    {prog}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <GuideActions guideId="funding-canada" guideTitle="Canada Disability Funding by Province" guideHref="/funding/canada" hubName="Funding & Grants Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Canadian Benefits Counselor", searchQuery: "disability benefits counselor Canada", description: "Counselors who navigate Canadian disability benefits" }, { label: "RDSP Advisor", searchQuery: "RDSP registered disability savings plan advisor", description: "Financial advisors specializing in RDSP" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "ABLE Accounts & Trusts", description: "US equivalent savings tools — RDSP comparison.", href: "/funding/able-trusts" }, { title: "UK & Europe Funding", description: "Disability funding in the UK and European countries.", href: "/funding/uk-europe" }, { title: "International Funding", description: "Disability funding resources worldwide.", href: "/funding/international" }]} />
    </HubLayout>
  );
}
