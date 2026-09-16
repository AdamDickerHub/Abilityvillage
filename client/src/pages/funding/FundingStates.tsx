import { useState } from "react";
import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, BookOpen, Search, ChevronRight, ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";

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

const HUB_COLOR = "oklch(0.48 0.18 145)";
const HUB_BG = "oklch(0.97 0.02 145)";

const STATES = [
  { name: "Alabama", abbr: "AL", dd: "Alabama Department of Mental Health", ddUrl: "mh.alabama.gov", waivers: ["ID/DD Waiver", "SAIL Waiver (elderly/disabled adults)"], medicaidUrl: "medicaid.alabama.gov", vr: "Alabama Department of Rehabilitation Services", grants: "Alabama Special Education Services" },
  { name: "Alaska", abbr: "AK", dd: "Alaska Division of Senior and Disabilities Services", ddUrl: "dhss.alaska.gov/dsds", waivers: ["Alaskans Living Independently Waiver", "Intellectual Disabilities Waiver"], medicaidUrl: "dhss.alaska.gov/dpa/Pages/medicaid", vr: "Alaska Division of Vocational Rehabilitation", grants: "Alaska Mental Health Trust Authority grants" },
  { name: "Arizona", abbr: "AZ", dd: "Division of Developmental Disabilities (DDD)", ddUrl: "des.az.gov/ddd", waivers: ["DDD Waiver", "Arizona Long Term Care System (ALTCS)"], medicaidUrl: "healthearizonaplus.gov", vr: "Arizona Rehabilitation Services Administration", grants: "Arizona Developmental Disabilities Planning Council grants" },
  { name: "Arkansas", abbr: "AR", dd: "Division of Developmental Disabilities Services", ddUrl: "humanservices.arkansas.gov/ddds", waivers: ["ARChoices Waiver", "Developmental Disabilities Waiver"], medicaidUrl: "medicaid.mmis.arkansas.gov", vr: "Arkansas Rehabilitation Services", grants: "Arkansas Developmental Disabilities Council grants" },
  { name: "California", abbr: "CA", dd: "Department of Developmental Services (DDS)", ddUrl: "dds.ca.gov", waivers: ["Home and Community Based Alternatives (HCBA)", "Self-Determination Program"], medicaidUrl: "dhcs.ca.gov", vr: "California Department of Rehabilitation", grants: "Golden State Autism Funding ($3,000/yr for autism services), Regional Center services" },
  { name: "Colorado", abbr: "CO", dd: "Developmental Disabilities Services", ddUrl: "cdhs.colorado.gov/developmental-disabilities", waivers: ["Supported Living Services (SLS)", "Children's Extensive Support (CES)", "Comprehensive (COMP) Waiver"], medicaidUrl: "colorado.gov/hcpf", vr: "Colorado Division of Vocational Rehabilitation", grants: "Colorado Developmental Disabilities Council grants" },
  { name: "Connecticut", abbr: "CT", dd: "Department of Developmental Services (DDS)", ddUrl: "portal.ct.gov/dds", waivers: ["DDS Comprehensive Waiver", "DDS Individual and Family Support Waiver"], medicaidUrl: "ct.gov/dss/medicaid", vr: "Bureau of Rehabilitation Services", grants: "Connecticut Council on Developmental Disabilities grants" },
  { name: "Delaware", abbr: "DE", dd: "Division of Developmental Disabilities Services (DDDS)", ddUrl: "dhss.delaware.gov/dhss/ddds", waivers: ["DDDS Waiver", "Lifespan Waiver"], medicaidUrl: "dhss.delaware.gov/dhss/dss/medicaid", vr: "Division of Vocational Rehabilitation", grants: "Delaware Developmental Disabilities Council grants" },
  { name: "Florida", abbr: "FL", dd: "Agency for Persons with Disabilities (APD)", ddUrl: "apdcares.org", waivers: ["iBudget Florida Waiver", "Family and Supported Living Waiver"], medicaidUrl: "myflorida.com/accessflorida", vr: "Division of Vocational Rehabilitation", grants: "Florida Developmental Disabilities Council grants, Gardiner Scholarship (special needs students)" },
  { name: "Georgia", abbr: "GA", dd: "Division of Developmental Disabilities", ddUrl: "dbhdd.georgia.gov/developmental-disabilities", waivers: ["NOW Waiver", "COMP Waiver", "ICWP Waiver"], medicaidUrl: "medicaid.georgia.gov", vr: "Georgia Vocational Rehabilitation Agency", grants: "Georgia Council on Developmental Disabilities grants" },
  { name: "Hawaii", abbr: "HI", dd: "Developmental Disabilities Division", ddUrl: "health.hawaii.gov/ddd", waivers: ["Community Care Services Waiver", "Home and Community-Based Services Waiver"], medicaidUrl: "med-quest.hawaii.gov", vr: "Hawaii Division of Vocational Rehabilitation", grants: "Hawaii Developmental Disabilities Council grants" },
  { name: "Idaho", abbr: "ID", dd: "Division of Developmental Disabilities", ddUrl: "healthandwelfare.idaho.gov/ddd", waivers: ["Developmental Disabilities Waiver", "Children's Developmental Disability Waiver"], medicaidUrl: "healthandwelfare.idaho.gov/medicaid", vr: "Idaho Division of Vocational Rehabilitation", grants: "Idaho Council on Developmental Disabilities grants" },
  { name: "Illinois", abbr: "IL", dd: "Division of Developmental Disabilities (DDD)", ddUrl: "dhs.state.il.us/ddd", waivers: ["CILA Waiver", "Home-Based Support Services Waiver", "Bogard Waiver"], medicaidUrl: "hfs.illinois.gov", vr: "Illinois Division of Rehabilitation Services", grants: "Illinois Council on Developmental Disabilities grants, Illinois Autism Program" },
  { name: "Indiana", abbr: "IN", dd: "Division of Disability and Rehabilitative Services", ddUrl: "in.gov/fssa/ddrs", waivers: ["Family Supports Waiver", "Community Integration and Habilitation (CIH) Waiver"], medicaidUrl: "in.gov/medicaid", vr: "Bureau of Rehabilitation Services", grants: "Indiana Council on Developmental Disabilities grants" },
  { name: "Iowa", abbr: "IA", dd: "Division of Mental Health and Disability Services", ddUrl: "dhs.iowa.gov/mhds", waivers: ["Intellectual Disability Waiver", "Brain Injury Waiver", "Children's Mental Health Waiver"], medicaidUrl: "dhs.iowa.gov/ime/members", vr: "Iowa Vocational Rehabilitation Services", grants: "Iowa Developmental Disabilities Council grants" },
  { name: "Kansas", abbr: "KS", dd: "Disability and Behavioral Health Services", ddUrl: "kdads.ks.gov", waivers: ["Intellectual/Developmental Disability Waiver", "Physical Disability Waiver"], medicaidUrl: "kancare.ks.gov", vr: "Kansas Division of Vocational Rehabilitation", grants: "Kansas Council on Developmental Disabilities grants" },
  { name: "Kentucky", abbr: "KY", dd: "Division of Developmental and Intellectual Disabilities", ddUrl: "chfs.ky.gov/agencies/dbhdid/ddid", waivers: ["Supports for Community Living (SCL) Waiver", "Michelle P. Waiver (MPW)"], medicaidUrl: "chfs.ky.gov/agencies/dms", vr: "Office of Vocational Rehabilitation", grants: "Kentucky Council on Developmental Disabilities grants" },
  { name: "Louisiana", abbr: "LA", dd: "Office for Citizens with Developmental Disabilities (OCDD)", ddUrl: "ldh.la.gov/ocdd", waivers: ["New Opportunities Waiver (NOW)", "Residential Options Waiver (ROW)"], medicaidUrl: "ldh.la.gov/medicaid", vr: "Louisiana Rehabilitation Services", grants: "Louisiana Developmental Disabilities Council grants" },
  { name: "Maine", abbr: "ME", dd: "Office of Aging and Disability Services", ddUrl: "maine.gov/dhhs/oads", waivers: ["Section 21 Waiver (ID/DD)", "Section 29 Waiver (Brain Injury)"], medicaidUrl: "maine.gov/dhhs/ofi/programs-services/mainecare", vr: "Division of Vocational Rehabilitation", grants: "Maine Developmental Disabilities Council grants" },
  { name: "Maryland", abbr: "MD", dd: "Developmental Disabilities Administration (DDA)", ddUrl: "dda.health.maryland.gov", waivers: ["Community Pathways Waiver", "Family Supports Waiver", "Medical Day Care Waiver"], medicaidUrl: "mmcp.health.maryland.gov", vr: "Division of Rehabilitation Services (DORS)", grants: "Maryland Developmental Disabilities Council grants" },
  { name: "Massachusetts", abbr: "MA", dd: "Department of Developmental Services (DDS)", ddUrl: "mass.gov/dds", waivers: ["Adult Supports Waiver", "Intensive Supports Waiver", "Family Supports Waiver"], medicaidUrl: "mass.gov/masshealth", vr: "Massachusetts Rehabilitation Commission", grants: "Massachusetts Developmental Disabilities Council grants, Autism Omnibus Act funding" },
  { name: "Michigan", abbr: "MI", dd: "Michigan Department of Health and Human Services (MDHHS)", ddUrl: "michigan.gov/mdhhs/0,5885,7-339-71550_2941---,00.html", waivers: ["Habilitation Supports Waiver (HSW)", "MI Choice Waiver"], medicaidUrl: "michigan.gov/mdhhs/0,5885,7-339-71547_4860---,00.html", vr: "Michigan Rehabilitation Services", grants: "Michigan Developmental Disabilities Council grants" },
  { name: "Minnesota", abbr: "MN", dd: "Disability Services Division", ddUrl: "mn.gov/dhs/people-we-serve/adults/services/developmental-disabilities", waivers: ["Brain Injury (BI) Waiver", "Community Access for Disability Inclusion (CADI) Waiver", "Developmental Disabilities (DD) Waiver"], medicaidUrl: "mn.gov/dhs/people-we-serve/adults/health-care/health-care-programs/programs-and-services/medical-assistance.jsp", vr: "Minnesota Vocational Rehabilitation Services", grants: "Minnesota Developmental Disabilities Council grants" },
  { name: "Mississippi", abbr: "MS", dd: "Division of Medicaid — Intellectual Disabilities", ddUrl: "medicaid.ms.gov", waivers: ["Intellectual Disabilities/Developmental Disabilities (ID/DD) Waiver", "Independent Living Waiver"], medicaidUrl: "medicaid.ms.gov", vr: "Mississippi Department of Rehabilitation Services", grants: "Mississippi Council on Developmental Disabilities grants" },
  { name: "Missouri", abbr: "MO", dd: "Division of Developmental Disabilities (DD)", ddUrl: "dmh.mo.gov/dd", waivers: ["Missouri Children with Developmental Disabilities (MOCDD) Waiver", "Comprehensive Waiver"], medicaidUrl: "dss.mo.gov/mhd", vr: "Missouri Division of Vocational Rehabilitation", grants: "Missouri Developmental Disabilities Council grants" },
  { name: "Montana", abbr: "MT", dd: "Developmental Services Division", ddUrl: "dphhs.mt.gov/dsd", waivers: ["Developmental Disabilities Waiver", "Elderly and Physically Disabled (EPD) Waiver"], medicaidUrl: "dphhs.mt.gov/MontanaHealthcarePrograms", vr: "Montana Vocational Rehabilitation", grants: "Montana Developmental Disabilities Planning and Advisory Council grants" },
  { name: "Nebraska", abbr: "NE", dd: "Division of Developmental Disabilities", ddUrl: "dhhs.ne.gov/developmental-disabilities", waivers: ["Developmental Disabilities Waiver", "Aged and Disabled Waiver"], medicaidUrl: "dhhs.ne.gov/medicaid", vr: "Nebraska Vocational Rehabilitation", grants: "Nebraska Developmental Disabilities Planning Council grants" },
  { name: "Nevada", abbr: "NV", dd: "Division of Public and Behavioral Health — Developmental Services", ddUrl: "dpbh.nv.gov/Programs/Developmental_Services", waivers: ["Developmental Services Waiver", "Autism Treatment Assistance Program (ATAP)"], medicaidUrl: "dwss.nv.gov/Medicaid", vr: "Nevada Bureau of Vocational Rehabilitation", grants: "Nevada Governor's Council on Developmental Disabilities grants" },
  { name: "New Hampshire", abbr: "NH", dd: "Bureau of Developmental Services (BDS)", ddUrl: "dhhs.nh.gov/dcbcs/bds", waivers: ["Developmental Services Waiver", "In-Home Supports Waiver"], medicaidUrl: "dhhs.nh.gov/ombp/medicaid", vr: "New Hampshire Vocational Rehabilitation", grants: "NH Council on Developmental Disabilities grants" },
  { name: "New Jersey", abbr: "NJ", dd: "Division of Developmental Disabilities (DDD)", ddUrl: "state.nj.us/humanservices/ddd", waivers: ["Community Care Waiver", "Supports Program Waiver"], medicaidUrl: "state.nj.us/humanservices/dmahs/clients/medicaid", vr: "Division of Vocational Rehabilitation Services", grants: "NJ Council on Developmental Disabilities grants, NJ Special Education Scholarship" },
  { name: "New Mexico", abbr: "NM", dd: "Developmental Disabilities Supports Division (DDSD)", ddUrl: "nmhealth.org/about/ddsd", waivers: ["Mi Via Waiver", "Developmental Disabilities Waiver"], medicaidUrl: "hsd.state.nm.us/mad", vr: "New Mexico Division of Vocational Rehabilitation", grants: "NM Developmental Disabilities Planning Council grants" },
  { name: "New York", abbr: "NY", dd: "Office for People with Developmental Disabilities (OPWDD)", ddUrl: "opwdd.ny.gov", waivers: ["Comprehensive Waiver", "Consolidated Supports and Services (CSS) Waiver", "Family Support Services Waiver"], medicaidUrl: "health.ny.gov/health_care/medicaid", vr: "Adult Career and Continuing Education Services – Vocational Rehabilitation (ACCES-VR)", grants: "NY Developmental Disabilities Planning Council grants, NY Autism Spectrum Disorder Initiative" },
  { name: "North Carolina", abbr: "NC", dd: "Division of Mental Health, Developmental Disabilities and Substance Abuse Services", ddUrl: "ncdhhs.gov/divisions/mhddsas", waivers: ["Innovations Waiver", "TBI Waiver", "CAP/DA Waiver"], medicaidUrl: "ncdhhs.gov/assistance/medicaid-and-nc-health-choice", vr: "Division of Vocational Rehabilitation Services", grants: "NC Council on Developmental Disabilities grants" },
  { name: "North Dakota", abbr: "ND", dd: "Developmental Disabilities Division", ddUrl: "nd.gov/dhs/services/disabilities/dd", waivers: ["Developmental Disabilities Waiver", "Basic Care Waiver"], medicaidUrl: "nd.gov/dhs/services/medicalserv/medicaid", vr: "Vocational Rehabilitation", grants: "ND Developmental Disabilities Council grants" },
  { name: "Ohio", abbr: "OH", dd: "Ohio Department of Developmental Disabilities (DODD)", ddUrl: "dodd.ohio.gov", waivers: ["Individual Options (IO) Waiver", "Level One Waiver", "SELF Waiver"], medicaidUrl: "medicaid.ohio.gov", vr: "Opportunities for Ohioans with Disabilities (OOD)", grants: "Ohio DD Council grants, Ohio Autism Scholarship" },
  { name: "Oklahoma", abbr: "OK", dd: "Developmental Disabilities Services (DDS)", ddUrl: "okdhs.org/programsandservices/dd", waivers: ["Homeward Bound Waiver", "In-Home Supports Waiver"], medicaidUrl: "okhca.org", vr: "Oklahoma Department of Rehabilitation Services", grants: "Oklahoma DD Council grants" },
  { name: "Oregon", abbr: "OR", dd: "Office of Developmental Disability Services (ODDS)", ddUrl: "oregon.gov/dhs/SENIORS-DISABILITIES/DD", waivers: ["K Plan (Oregon K Waiver)", "Community First Choice (CFC)"], medicaidUrl: "oregon.gov/oha/hsd/ohp", vr: "Oregon Vocational Rehabilitation", grants: "Oregon Council on Developmental Disabilities grants" },
  { name: "Pennsylvania", abbr: "PA", dd: "Office of Developmental Programs (ODP)", ddUrl: "dhs.pa.gov/providers/Providers/Pages/Mental-Health/Office-of-Developmental-Programs.aspx", waivers: ["Consolidated Waiver", "Person/Family Directed Support (P/FDS) Waiver", "Community Living Waiver"], medicaidUrl: "dhs.pa.gov/Services/Assistance/Pages/MA-Program-Information.aspx", vr: "Office of Vocational Rehabilitation (OVR)", grants: "PA Developmental Disabilities Council grants, PA Autism Services Education Resources and Training (ASERT)" },
  { name: "Rhode Island", abbr: "RI", dd: "Division of Developmental Disabilities (DDD)", ddUrl: "bhddh.ri.gov/dd", waivers: ["Comprehensive Waiver", "Limited Waiver"], medicaidUrl: "eohhs.ri.gov/programs-and-services/adults/medicaid", vr: "Office of Rehabilitation Services", grants: "RI Developmental Disabilities Council grants" },
  { name: "South Carolina", abbr: "SC", dd: "Department of Disabilities and Special Needs (DDSN)", ddUrl: "ddsn.sc.gov", waivers: ["Community Supports Waiver", "Intellectual Disability/Related Disabilities Waiver"], medicaidUrl: "scdhhs.gov", vr: "Vocational Rehabilitation Department", grants: "SC Developmental Disabilities Council grants" },
  { name: "South Dakota", abbr: "SD", dd: "Division of Developmental Disabilities", ddUrl: "dss.sd.gov/developmentaldisabilities", waivers: ["Developmental Disabilities Waiver", "Elderly and Disabled Waiver"], medicaidUrl: "dss.sd.gov/medicaid", vr: "Division of Rehabilitation Services", grants: "SD Developmental Disabilities Council grants" },
  { name: "Tennessee", abbr: "TN", dd: "Tennessee Department of Disability and Aging (DDA)", ddUrl: "https://www.tn.gov/disability-and-aging.html", waivers: ["Employment and Community First CHOICES (ECF) — current IDD enrollment pathway", "Katie Beckett — for eligible children whose parent income/assets may prevent Medicaid eligibility", "Medicaid Alternative Pathways (MAPs) — transition and skill-building support, not concurrent with another LTSS program"], medicaidUrl: "https://www.tn.gov/tenncare.html", vr: "Tennessee Vocational Rehabilitation", grants: "Tennessee Council on Developmental Disabilities grants and Tennessee Autism Scholarship; confirm current availability with the administering program" },
  { name: "Texas", abbr: "TX", dd: "Texas Health and Human Services — Intellectual and Developmental Disabilities", ddUrl: "hhs.texas.gov/services/disability/intellectual-developmental-disabilities", waivers: ["Home and Community-based Services (HCS) Waiver", "Texas Home Living (TxHmL) Waiver", "STAR+PLUS Waiver"], medicaidUrl: "hhs.texas.gov/services/health/medicaid-chip", vr: "Texas Workforce Commission — Vocational Rehabilitation", grants: "Texas Council for Developmental Disabilities grants, Texas Autism Supplemental Payment" },
  { name: "Utah", abbr: "UT", dd: "Division of Services for People with Disabilities (DSPD)", ddUrl: "dspd.utah.gov", waivers: ["Acquired Brain Injury Waiver", "Comprehensive Waiver", "New Choices Waiver"], medicaidUrl: "medicaid.utah.gov", vr: "Utah State Office of Rehabilitation", grants: "Utah Developmental Disabilities Council grants" },
  { name: "Vermont", abbr: "VT", dd: "Division of Disability and Aging Services", ddUrl: "dcf.vermont.gov/benefits/dd", waivers: ["Developmental Disabilities Waiver", "Choices for Care Waiver"], medicaidUrl: "greenmountaincare.vermont.gov", vr: "Division of Vocational Rehabilitation", grants: "Vermont Developmental Disabilities Council grants" },
  { name: "Virginia", abbr: "VA", dd: "Department of Behavioral Health and Developmental Services (DBHDS)", ddUrl: "dbhds.virginia.gov/developmental-services", waivers: ["Building Independence Waiver", "Community Living Waiver", "Family and Individual Supports (FIS) Waiver"], medicaidUrl: "coverva.org", vr: "Department for Aging and Rehabilitative Services (DARS)", grants: "Virginia Board for People with Disabilities grants" },
  { name: "Washington", abbr: "WA", dd: "Developmental Disabilities Administration (DDA)", ddUrl: "dshs.wa.gov/dda", waivers: ["Community Protection Waiver", "Core Waiver", "Basic Plus Waiver"], medicaidUrl: "hca.wa.gov/medicaid", vr: "Division of Vocational Rehabilitation", grants: "Washington State Developmental Disabilities Council grants" },
  { name: "West Virginia", abbr: "WV", dd: "Office of Developmental Services", ddUrl: "dhhr.wv.gov/bhhf/ods", waivers: ["Intellectual/Developmental Disabilities Waiver", "Aged and Disabled Waiver"], medicaidUrl: "dhhr.wv.gov/bms", vr: "Division of Rehabilitation Services", grants: "WV Developmental Disabilities Council grants" },
  { name: "Wisconsin", abbr: "WI", dd: "Bureau of Long-Term Care Financing", ddUrl: "dhs.wisconsin.gov/ltcare", waivers: ["Family Care Waiver", "IRIS (Include, Respect, I Self-Direct) Waiver", "Children's Community Options Program (CCOP)"], medicaidUrl: "dhs.wisconsin.gov/medicaid", vr: "Division of Vocational Rehabilitation", grants: "Wisconsin Board for People with Developmental Disabilities grants" },
  { name: "Wyoming", abbr: "WY", dd: "Developmental Disabilities Division", ddUrl: "health.wyo.gov/behavioralhealth/dd", waivers: ["Comprehensive Waiver", "Supports Waiver"], medicaidUrl: "health.wyo.gov/healthcarefin/medicaid", vr: "Wyoming Vocational Rehabilitation", grants: "Wyoming Governor's Planning Council on Developmental Disabilities grants" },
  { name: "Washington D.C.", abbr: "DC", dd: "Department on Disability Services (DDS)", ddUrl: "dds.dc.gov", waivers: ["Individual and Family Support Waiver", "Supported Living Waiver"], medicaidUrl: "dhcf.dc.gov", vr: "Rehabilitation Services Administration", grants: "DC Developmental Disabilities State Council grants" },
];

export default function FundingStates() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof STATES[0] | null>(null);

  const filtered = STATES.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.abbr.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    <SEO title="State Disability Benefits — Funding Hub" description="State-by-state disability benefits, Medicaid waivers, and DD agency resources." url="/funding/states" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "State Disability Benefits", url: "https://abilityvillage.com/funding/states" },
        ]}
      />
<HubLayout
      hubTitle="State-by-State Disability Funding (USA)"
      hubTagline="All 50 states + DC — Medicaid waivers, DD services, grants, and VR programs"
      hubColor={HUB_COLOR}
      hubBg={HUB_BG}
      hubIcon={MapPin}
      navItems={FUNDING_NAV}
      rootLabel="Funding Hub"
      rootHref="/funding"
    >
      <div className="prose prose-gray max-w-none mb-6">
        <p className="text-gray-700 text-lg leading-relaxed">
          Every state has its own disability services system, Medicaid waiver programs, and funding sources — on top of federal programs. This guide covers all 50 states and Washington D.C. Click your state to see its specific programs, waivers, and how to apply.
        </p>
      </div>

      {/* SEARCH */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search your state..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 shadow-sm"
          style={{ "--tw-ring-color": HUB_COLOR } as React.CSSProperties}
        />
      </div>

      {/* STATE DETAIL PANEL */}
      {selected && (
        <div className="rounded-2xl border-2 p-6 mb-6 shadow-md" style={{ borderColor: HUB_COLOR, backgroundColor: HUB_BG }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{selected.name}</h2>
            <button onClick={() => setSelected(null)} className="text-sm text-gray-500 hover:text-gray-700 font-medium">✕ Close</button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Developmental Disabilities Agency</h4>
              <p className="text-sm text-gray-700 mb-1">{selected.dd}</p>
              <a href={`https://${selected.ddUrl}`} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold flex items-center gap-1" style={{ color: HUB_COLOR }}>{selected.ddUrl} <ExternalLink className="h-3 w-3" /></a>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Medicaid / Health Coverage</h4>
              <a href={`https://${selected.medicaidUrl}`} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold flex items-center gap-1" style={{ color: HUB_COLOR }}>{selected.medicaidUrl} <ExternalLink className="h-3 w-3" /></a>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">HCBS Medicaid Waivers</h4>
              <ul className="space-y-1">{selected.waivers.map(w => <li key={w} className="text-sm text-gray-600 flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{w}</li>)}</ul>
              <Link href="/funding/waivers" className="text-xs font-semibold mt-2 flex items-center gap-1" style={{ color: HUB_COLOR }}>Learn about waivers <ChevronRight className="h-3 w-3" /></Link>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Vocational Rehabilitation</h4>
              <p className="text-sm text-gray-600 mb-1">{selected.vr}</p>
              <p className="text-xs text-gray-500">Free job training, education funding, and employment services for people with disabilities.</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm sm:col-span-2">
              <h4 className="font-semibold text-gray-900 mb-2">State Grants & Special Programs</h4>
              <p className="text-sm text-gray-600">{selected.grants}</p>
              <Link href="/funding/grants" className="text-xs font-semibold mt-2 flex items-center gap-1" style={{ color: HUB_COLOR }}>See full grants database <ChevronRight className="h-3 w-3" /></Link>
            </div>
          </div>
        </div>
      )}

      {/* STATE GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 mb-10">
        {filtered.map(state => (
          <button
            key={state.abbr}
            onClick={() => setSelected(selected?.abbr === state.abbr ? null : state)}
            className="rounded-xl border p-3 text-left transition-all duration-150 hover:shadow-md"
            style={{
              borderColor: selected?.abbr === state.abbr ? HUB_COLOR : "#e5e7eb",
              backgroundColor: selected?.abbr === state.abbr ? `${HUB_COLOR}15` : "white",
            }}
          >
            <div className="font-bold text-lg" style={{ color: HUB_COLOR }}>{state.abbr}</div>
            <div className="text-xs text-gray-600 leading-tight">{state.name}</div>
          </button>
        ))}
      </div>

      {/* WHAT TO LOOK FOR */}
      <div className="rounded-2xl p-6 mb-8" style={{ backgroundColor: HUB_BG }}>
        <h3 className="text-lg font-bold text-gray-900 mb-4">What to Look for in Your State</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Medicaid HCBS Waivers", desc: "Home and Community Based Services waivers fund personal care, respite, day programs, and supported employment. Apply through your state's DD agency — waitlists can be long, so apply early.", link: "/funding/waivers" },
            { title: "DD Agency Registration", desc: "Register with your state's Developmental Disabilities agency as early as possible. This opens access to services and puts you on waiver waitlists. Many states have multi-year waitlists.", link: null },
            { title: "Katie Beckett / TEFRA", desc: "Many states have this program that allows children with significant disabilities to qualify for Medicaid regardless of family income. Check if your state participates.", link: "/funding/federal" },
            { title: "State Autism Funding", desc: "Several states (California, Florida, Texas, Ohio, Tennessee, Nevada, New Jersey) have specific autism funding programs beyond Medicaid. Check your state's DD agency website.", link: null },
          ].map(({ title, desc, link }) => (
            <div key={title} className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{title}</h4>
              <p className="text-xs text-gray-600 mb-2">{desc}</p>
              {link && <Link href={link} className="text-xs font-semibold" style={{ color: HUB_COLOR }}>Learn more →</Link>}
            </div>
          ))}
        </div>
      </div>

      <GuideActions
        guideId="funding-states"
        guideTitle="State-by-State Disability Funding"
        guideHref="/funding/states"
        hubName="Funding & Grants Resource Hub"
        accentColor={HUB_COLOR}
        relatedProfessionals={[
          { label: "State DD Case Manager", searchQuery: "developmental disabilities case manager", description: "Case managers who navigate state DD services" },
          { label: "Medicaid Waiver Specialist", searchQuery: "Medicaid waiver specialist", description: "Specialists in Medicaid HCBS waivers" },
        ]}
      />
      <RelatedGuides
        accentColor={HUB_COLOR}
        guides={[
          { title: "Medicaid Waivers Guide", description: "HCBS waivers explained — what they cover and how to apply.", href: "/funding/waivers" },
          { title: "Federal Benefits (SSI/SSDI)", description: "Federal disability benefits that apply in every state.", href: "/funding/federal" },
          { title: "Grants Database", description: "Disability-specific grants and scholarships.", href: "/funding/grants" },
          { title: "Canada — Provinces Guide", description: "Provincial disability funding across all 13 Canadian provinces.", href: "/funding/canada" },
        ]}
      />
    </HubLayout>
    </>
  );
}
