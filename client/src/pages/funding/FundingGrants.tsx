import { useId } from "react";
import { useLocation, useSearch } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, BookOpen, Search, ExternalLink, Star } from "lucide-react";
import SEO from "@/components/SEO";
import { conditions } from "@/data/conditions";
import { resolveFinancialCondition } from "@/components/DirectoryFinancialHelp";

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
const HUB_COLOR = "oklch(0.65 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

const GRANTS = [
  // Autism
  { name: "ACT Today! (Autism Care and Treatment Today)", amount: "Varies", condition: "Autism", type: "Treatment", region: "USA", desc: "Grants for autism treatment, therapy, and assistive technology for families who cannot afford services.", url: "act-today.org" },
  { name: "Generation Rescue Family Grant", amount: "Up to $3,000", condition: "Autism", type: "Treatment", region: "USA", desc: "Biomedical treatment grants for children with autism whose families demonstrate financial need.", url: "generationrescue.org" },
  { name: "Autism Care Today Quarterly Assistance Program", amount: "Up to $1,000/quarter", condition: "Autism", type: "Ongoing", region: "USA", desc: "Quarterly financial assistance for autism-related expenses including therapy, supplements, and medical equipment.", url: "autismcaretoday.org" },
  // Down Syndrome
  { name: "National Down Syndrome Society Grants", amount: "Varies", condition: "Down Syndrome", type: "Education/Services", region: "USA", desc: "Grants for education, therapy, and community inclusion for people with Down syndrome.", url: "ndss.org" },
  { name: "Down Syndrome Association of Greater Cincinnati", amount: "Up to $500", condition: "Down Syndrome", type: "Emergency", region: "USA (Regional)", desc: "Emergency financial assistance for families of individuals with Down syndrome.", url: "dsagc.com" },
  // Cerebral Palsy
  { name: "United Cerebral Palsy Grants", amount: "Varies", condition: "Cerebral Palsy", type: "Services/Equipment", region: "USA", desc: "Grants for assistive technology, therapy, and community services for people with cerebral palsy.", url: "ucp.org" },
  { name: "Cerebral Palsy Alliance Research Foundation", amount: "Varies", condition: "Cerebral Palsy", type: "Research/Services", region: "International", desc: "Funding for research and services related to cerebral palsy.", url: "cparf.org" },
  // Hearing Loss
  { name: "Alexander Graham Bell Association Scholarships", amount: "$1,000–$5,000", condition: "Hearing Loss", type: "Scholarship", region: "USA", desc: "Scholarships for students with hearing loss who use spoken language as their primary communication mode.", url: "agbell.org" },
  { name: "Starkey Hearing Foundation", amount: "Free hearing aids", condition: "Hearing Loss", type: "Equipment", region: "International", desc: "Provides free hearing aids to people in need worldwide.", url: "starkeyhearingfoundation.org" },
  // Vision
  { name: "American Foundation for the Blind Scholarships", amount: "$500–$3,500", condition: "Visual Impairment", type: "Scholarship", region: "USA", desc: "Scholarships for college students who are blind or visually impaired.", url: "afb.org" },
  { name: "Foundation Fighting Blindness Research Grants", amount: "Varies", condition: "Visual Impairment", type: "Research", region: "International", desc: "Funds research into treatments and cures for retinal degenerative diseases.", url: "blindness.org" },
  // Spina Bifida
  { name: "Spina Bifida Association Scholarship", amount: "$2,000–$5,000", condition: "Spina Bifida", type: "Scholarship", region: "USA", desc: "Scholarships for students with spina bifida pursuing post-secondary education.", url: "spinabifidaassociation.org" },
  // Muscular Dystrophy
  { name: "MDA Summer Camp Scholarship", amount: "Free camp", condition: "Muscular Dystrophy", type: "Recreation", region: "USA", desc: "Free summer camp for children with neuromuscular diseases including MD, SMA, and ALS.", url: "mda.org" },
  { name: "Parent Project Muscular Dystrophy", amount: "Varies", condition: "Muscular Dystrophy", type: "Research/Services", region: "USA", desc: "Funding for Duchenne MD research and family support programs.", url: "parentprojectmd.org" },
  // General Disability
  { name: "Easter Seals Disability Services", amount: "Varies", condition: "Any Disability", type: "Services", region: "USA", desc: "Grants and services for people with disabilities including therapy, employment, and housing.", url: "easterseals.com" },
  { name: "United Way Emergency Assistance", amount: "Varies", condition: "Any Disability", type: "Emergency", region: "USA/International", desc: "Emergency financial assistance through local United Way chapters. Dial 211 to find local resources.", url: "unitedway.org" },
  { name: "Sam's Club Foundation Grants", amount: "Up to $5,000", condition: "Any Disability", type: "Organization Grant", region: "USA", desc: "Grants for nonprofits serving people with disabilities. Organizations can apply annually.", url: "samsclub.com/content/sam-s-club-foundation" },
  { name: "Walmart Foundation Grants", amount: "Varies", condition: "Any Disability", type: "Organization Grant", region: "USA/International", desc: "Community grants for organizations serving people with disabilities and special needs.", url: "walmart.org" },
  // Veterans
  { name: "DAV Charitable Service Trust", amount: "Varies", condition: "Veterans with Disabilities", type: "Emergency/Services", region: "USA", desc: "Emergency financial assistance and services for disabled veterans and their families.", url: "dav.org" },
  { name: "Wounded Warrior Project Financial Assistance", amount: "Varies", condition: "Veterans with Disabilities", type: "Emergency", region: "USA", desc: "Financial assistance for post-9/11 veterans with service-connected disabilities.", url: "woundedwarriorproject.org" },
  // Education
  { name: "Google Lime Scholarship", amount: "$10,000", condition: "Any Disability", type: "Scholarship", region: "USA/Canada", desc: "Scholarship for students with disabilities studying computer science or related fields.", url: "limeconnect.com" },
  { name: "Microsoft Disability Scholarship", amount: "Varies", condition: "Any Disability", type: "Scholarship", region: "USA", desc: "Scholarships for students with disabilities pursuing STEM degrees.", url: "microsoft.com/en-us/diversity/programs/disabilityscholarship" },
  { name: "Anne Ford & Allegra Ford Thomas Scholarship (NCLD)", amount: "$2,500–$10,000", condition: "Learning Disabilities", type: "Scholarship", region: "USA", desc: "Scholarships for students with learning disabilities and ADHD pursuing post-secondary education.", url: "ncld.org" },
  // International
  { name: "Leonard Cheshire Disability Grants (UK)", amount: "Varies", condition: "Any Disability", type: "Services/Equipment", region: "UK/International", desc: "Grants for assistive equipment, home adaptations, and services for people with disabilities in the UK and developing countries.", url: "leonardcheshire.org" },
  { name: "Variety — The Children's Charity", amount: "Varies", condition: "Children with Disabilities", type: "Equipment/Services", region: "International", desc: "Grants for mobility equipment, communication devices, and other needs for children with disabilities worldwide.", url: "variety.org" },
];

export type GrantResource = (typeof GRANTS)[number];
export const GRANT_RESOURCES = GRANTS;
export const GRANT_TYPES = Array.from(new Set(GRANTS.flatMap(grant => grant.type.split("/")))).sort();
const GRANT_CONDITIONS = Array.from(new Set([...conditions.map(condition => condition.name), ...GRANTS.map(grant => normalizeGrantCondition(grant.condition))])).sort();
export const GRANT_REGIONS = [
  { value: "all", label: "All region labels" },
  { value: "usa", label: "USA — national label" },
  { value: "usa-regional", label: "USA (Regional) label" },
  { value: "usa-canada", label: "USA/Canada label" },
  { value: "usa-international", label: "USA/International label" },
  { value: "international", label: "International label" },
  { value: "uk-international", label: "UK/International label" },
  { value: "canada", label: "Canada — explicitly labeled resources" },
  { value: "uk", label: "UK — explicitly labeled resources" },
  { value: "europe", label: "Europe — explicitly labeled resources" },
  { value: "australia", label: "Australia — explicitly labeled resources" },
  { value: "africa", label: "Africa — explicitly labeled resources" },
  { value: "south-america", label: "South America — explicitly labeled resources" },
  { value: "middle-east", label: "Middle East — explicitly labeled resources" },
  { value: "asia-pacific", label: "Asia-Pacific — explicitly labeled resources" },
  { value: "central-america", label: "Central America — explicitly labeled resources" },
  { value: "caribbean", label: "Caribbean — explicitly labeled resources" },
  { value: "other", label: "Other regions — explicitly labeled resources" },
];

export interface GrantFilters {
  condition: string;
  type: string;
  q: string;
  region: string;
}

export function normalizeGrantCondition(value: string) {
  const trimmed = value.trim();
  if (!trimmed || ["all", "any", "all conditions", "any condition"].includes(trimmed.toLowerCase())) return "";
  return resolveFinancialCondition(trimmed)?.name ?? GRANTS.find(grant => grant.condition.toLowerCase() === trimmed.toLowerCase())?.condition ?? trimmed;
}

export function normalizeGrantRegion(value: string) {
  const key = value.trim().toLowerCase();
  const aliases: Record<string, string> = {
    "": "all", "all regions": "all", global: "all", us: "usa", "united states": "usa",
    "usa (regional)": "usa-regional", "usa/canada": "usa-canada", "usa/international": "usa-international",
    "uk/international": "uk-international", "united kingdom": "uk", eu: "europe", ca: "canada", au: "australia",
  };
  return aliases[key] ?? key;
}

export function parseGrantFilters(search: string): GrantFilters {
  const params = new URLSearchParams(search);
  const rawType = (params.get("type") ?? "").trim();
  return {
    condition: normalizeGrantCondition(params.get("condition") ?? ""),
    type: ["all", "all types"].includes(rawType.toLowerCase()) ? "" : GRANT_TYPES.find(type => type.toLowerCase() === rawType.toLowerCase()) ?? rawType,
    q: params.get("q") ?? params.get("query") ?? "",
    region: normalizeGrantRegion(params.get("region") ?? "all"),
  };
}

/** Persist only these filters, retaining unrelated parameters and anchors. */
export function grantFilterHref(search: string, filters: GrantFilters, hash = "") {
  const params = new URLSearchParams(search);
  params.delete("query");
  for (const key of ["condition", "type", "q", "region"] as const) {
    const value = filters[key];
    if (value && !(key === "region" && value === "all")) params.set(key, value);
    else params.delete(key);
  }
  const query = params.toString();
  return `/funding/grants${query ? `?${query}` : ""}${hash}`;
}

export function grantMatchesRegion(label: string, region: string) {
  const selected = normalizeGrantRegion(region);
  if (selected === "all") return true;
  if (selected === "canada") return label === "USA/Canada";
  if (selected === "uk") return label === "UK/International";
  // National, regional and mixed labels remain distinct; international does not prove local eligibility.
  return normalizeGrantRegion(label) === selected;
}

export function groupGrantResources(filters: GrantFilters, resources: GrantResource[] = GRANTS) {
  const condition = normalizeGrantCondition(filters.condition);
  const query = filters.q.trim().toLowerCase();
  const matches = resources.filter(grant => {
    const canonicalName = normalizeGrantCondition(grant.condition);
    const searchText = [grant.name, grant.desc, grant.condition, canonicalName, grant.type].join(" ").toLowerCase();
    return (!query || searchText.includes(query))
      && (!filters.type || grant.type.toLowerCase().split("/").includes(filters.type.toLowerCase()) || grant.type.toLowerCase() === filters.type.toLowerCase())
      && grantMatchesRegion(grant.region, filters.region)
      && (!condition || canonicalName === condition || grant.condition === "Any Disability");
  });
  return {
    specific: matches.filter(grant => grant.condition !== "Any Disability"),
    general: matches.filter(grant => grant.condition === "Any Disability"),
  };
}

export default function FundingGrants() {
  const search = useSearch();
  const [, navigate] = useLocation();
  // The URL is the sole filter state, so deep links, reload, Back and Forward cannot drift.
  const filters = parseGrantFilters(search);
  const conditionId = useId();
  const typeId = useId();
  const queryId = useId();
  const regionId = useId();
  const { specific, general } = groupGrantResources(filters);
  const total = specific.length + general.length;
  const changeFilters = (patch: Partial<GrantFilters>) => navigate(grantFilterHref(search, { ...filters, ...patch }, window.location.hash));
  const clearFilters = () => navigate(grantFilterHref(search, { condition: "", type: "", q: "", region: "all" }, window.location.hash));
  const hasFilters = Boolean(filters.condition || filters.type || filters.q || filters.region !== "all");

  return (
    <>
    <SEO title="Disability Grants — Funding Hub" description="Grants for people with disabilities and their families — equipment, therapy, education, and housing grants." url="/funding/grants" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "Disability Grants", url: "https://abilityvillage.com/funding/grants" },
        ]}
      />
<HubLayout hubTitle="Grants & Scholarships Resources" hubTagline="Existing grant, scholarship, and funding guidance by condition and source region label" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Gift} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">
      <div className="prose prose-gray max-w-none mb-6">
        <p className="text-gray-700 text-lg leading-relaxed">Explore 25 existing static resource entries from foundations, nonprofits, and corporations. These are funding leads, not directory listings or verified open grants. Confirm current amounts, application deadlines, availability, and eligibility directly with the provider; figures and descriptions below have not been re-verified.</p>
        <p className="text-sm text-gray-600">Region filters match existing catalogue labels only. USA national labels are separate from regional and mixed-country labels. A national or international label does not establish state/local eligibility, nationwide availability, or eligibility for you. This catalogue has no state-level eligibility data.</p>
      </div>

      {/* FILTERS */}
      <div className="grid gap-3 mb-6 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex min-w-0 flex-col gap-1">
          <label htmlFor={queryId} className="text-sm font-medium text-gray-700">Search resources</label>
          <div className="relative">
            <Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input id={queryId} type="search" placeholder="Search grants..." value={filters.q} onChange={e => changeFilters({ q: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus-visible:ring-2 focus-visible:ring-orange-700 shadow-sm" />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <label htmlFor={conditionId} className="text-sm font-medium text-gray-700">Condition</label>
          <select id={conditionId} value={filters.condition} onChange={e => changeFilters({ condition: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus-visible:ring-2 focus-visible:ring-orange-700 shadow-sm">
            <option value="">All Conditions</option>
            {filters.condition && !GRANT_CONDITIONS.includes(filters.condition) && <option value={filters.condition}>{filters.condition} (not a catalogue condition label)</option>}
            {GRANT_CONDITIONS.map(condition => <option key={condition} value={condition}>{condition}</option>)}
          </select>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <label htmlFor={typeId} className="text-sm font-medium text-gray-700">Grant type</label>
          <select id={typeId} value={filters.type} onChange={e => changeFilters({ type: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus-visible:ring-2 focus-visible:ring-orange-700 shadow-sm">
            <option value="">All Types</option>
            {filters.type && !GRANT_TYPES.includes(filters.type) && <option value={filters.type}>{filters.type}</option>}
            {GRANT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <label htmlFor={regionId} className="text-sm font-medium text-gray-700">Resource region label</label>
          <select id={regionId} value={filters.region} onChange={e => changeFilters({ region: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus-visible:ring-2 focus-visible:ring-orange-700 shadow-sm">
            {!GRANT_REGIONS.some(region => region.value === filters.region) && <option value={filters.region}>Unmapped region: {filters.region}</option>}
            {GRANT_REGIONS.map(region => <option key={region.value} value={region.value}>{region.label}</option>)}
          </select>
        </div>
        {hasFilters && <button type="button" onClick={clearFilters} className="justify-self-start text-sm font-semibold text-orange-900 underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-orange-700">Clear filters</button>}
      </div>

      <p role="status" className="text-sm text-gray-600 mb-4">{total} static resource {total === 1 ? "entry" : "entries"} match these filters — not a count of open or eligible grants.</p>

      {/* GRANTS LIST */}
      <div className="space-y-8 mb-10">
        {filters.condition !== "Any Disability" && <GrantResourceGroup title={filters.condition ? `Condition-labeled resources: ${filters.condition}` : "Condition- and audience-labeled resources"} description="These entries carry a condition or audience label in the existing catalogue. The label is not an eligibility determination." resources={specific} empty="No condition-labeled entries match these filters in this limited catalogue. This does not mean that no funding exists." testId="condition-grant-resources" />}
        <GrantResourceGroup title="General disability resources — Any Disability" description="Additional entries labeled Any Disability. They are not specific to the selected diagnosis; individual, organizational, age, and other requirements still apply." resources={general} empty="No Any Disability entries match these filters in this limited catalogue." testId="general-grant-resources" />
      </div>

      <div className="rounded-2xl p-5 mb-8" style={{ backgroundColor: HUB_BG }}>
        <h3 className="font-bold text-gray-900 mb-3">Tips for Applying for Grants</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {["Apply to multiple grants simultaneously — there's no limit", "Keep a folder of medical records, diagnosis letters, and financial documents ready", "Write a compelling personal statement — be specific about your child's needs", "Follow up after submitting — a polite email shows commitment", "Check for local grants through your state's DD council and United Way", "Many grants have annual cycles — set calendar reminders to reapply"].map(t => (
            <div key={t} className="flex items-start gap-2 text-sm text-gray-700"><Star className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{t}</div>
          ))}
        </div>
      </div>

      <GuideActions guideId="funding-grants" guideTitle="Grants & Scholarships Database" guideHref="/funding/grants" hubName="Funding & Grants Resource Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Grant Writer", searchQuery: "grant writer disability nonprofit", description: "Professional grant writers for disability organizations" }, { label: "Benefits Counselor", searchQuery: "benefits counselor disability", description: "Counselors who identify available funding sources" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Federal Benefits (SSI/SSDI)", description: "Federal programs that provide ongoing financial support.", href: "/funding/federal" }, { title: "State-by-State Funding", description: "State-specific grants and programs.", href: "/funding/states" }, { title: "ABLE Accounts & Trusts", description: "Tax-advantaged savings for people with disabilities.", href: "/funding/able-trusts" }, { title: "Veterans Benefits", description: "VA grants and financial benefits for veterans.", href: "/veterans/benefits" }]} />
    </HubLayout>
    </>
  );
}

function GrantResourceGroup({ title, description, resources, empty, testId }: { title: string; description: string; resources: GrantResource[]; empty: string; testId: string }) {
  const headingId = useId();
  return <section aria-labelledby={headingId} data-testid={testId}>
    <h2 id={headingId} className="text-lg font-bold text-gray-900">{title} ({resources.length})</h2>
    <p className="mt-1 mb-4 text-sm text-gray-600">{description}</p>
    <div className="space-y-3">
      {resources.map(grant => <article key={grant.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <h3 className="font-bold text-gray-900 text-sm">{grant.name}</h3>
        <div className="flex flex-wrap gap-1.5 mt-2">
          <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-orange-50 text-orange-900">{normalizeGrantCondition(grant.condition)}</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">{grant.type}</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">{grant.region}</span>
        </div>
        <p className="mt-2 text-xs font-semibold text-gray-700">Previously listed amount/support: {grant.amount} — confirm with provider</p>
        <p className="text-sm text-gray-600 mt-2 mb-2">{grant.desc}</p>
        <a href={`https://${grant.url}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 break-all text-sm font-semibold text-orange-900 underline underline-offset-4">Check provider details at {grant.url} <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0" /><span className="sr-only"> (opens in a new tab)</span></a>
      </article>)}
      {resources.length === 0 && <p className="rounded-xl border border-dashed border-gray-300 p-5 text-sm text-gray-600">{empty}</p>}
    </div>
  </section>;
}
