import { useId, useState } from "react";
import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, BookOpen, Search, ChevronRight, ExternalLink, Star } from "lucide-react";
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

const CONDITIONS = ["All Conditions", "Autism", "Down Syndrome", "Cerebral Palsy", "Hearing Loss", "Visual Impairment", "Spina Bifida", "Muscular Dystrophy", "Learning Disabilities", "Veterans with Disabilities", "Any Disability", "Children with Disabilities"];
const TYPES = ["All Types", "Emergency", "Scholarship", "Equipment", "Treatment", "Services", "Organization Grant", "Recreation"];
const REGIONS = ["All Regions", "USA", "International", "UK/International", "USA/Canada", "USA/International", "USA (Regional)"];

export default function FundingGrants() {
  const conditionId = useId();
  const typeId = useId();
  const [search, setSearch] = useState("");
  const [condition, setCondition] = useState("All Conditions");
  const [type, setType] = useState("All Types");

  const filtered = GRANTS.filter(g => {
    const matchSearch = !search || g.name.toLowerCase().includes(search.toLowerCase()) || g.desc.toLowerCase().includes(search.toLowerCase()) || g.condition.toLowerCase().includes(search.toLowerCase());
    const matchCondition = condition === "All Conditions" || g.condition === condition;
    const matchType = type === "All Types" || g.type.includes(type);
    return matchSearch && matchCondition && matchType;
  });

  return (
    <>
    <SEO title="Disability Grants — Funding Hub" description="Grants for people with disabilities and their families — equipment, therapy, education, and housing grants." url="/funding/grants" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "Disability Grants", url: "https://abilityvillage.com/funding/grants" },
        ]}
      />
<HubLayout hubTitle="Grants & Scholarships Database" hubTagline="Disability-specific grants, scholarships, and emergency funds by condition and type" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Gift} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">
      <div className="prose prose-gray max-w-none mb-6">
        <p className="text-gray-700 text-lg leading-relaxed">This database covers disability-specific grants, scholarships, and emergency funds from foundations, nonprofits, and corporations. Use the filters to find grants that apply to your situation. Always check the grant organization's website for current eligibility and application deadlines.</p>
      </div>

      {/* FILTERS */}
      <div className="flex flex-col sm:flex-row sm:items-end gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input type="text" placeholder="Search grants..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 shadow-sm" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={conditionId} className="text-sm font-medium text-gray-700">Condition</label>
          <select id={conditionId} value={condition} onChange={e => setCondition(e.target.value)} className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none shadow-sm">
            {CONDITIONS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={typeId} className="text-sm font-medium text-gray-700">Grant type</label>
          <select id={typeId} value={type} onChange={e => setType(e.target.value)} className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none shadow-sm">
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="text-sm text-gray-500 mb-4">{filtered.length} grants found</div>

      {/* GRANTS LIST */}
      <div className="space-y-3 mb-10">
        {filtered.map(g => (
          <div key={g.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <h3 className="font-bold text-gray-900 text-sm">{g.name}</h3>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${HUB_COLOR}15`, color: HUB_COLOR }}>{g.condition}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{g.type}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{g.region}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-bold text-sm" style={{ color: HUB_COLOR }}>{g.amount}</div>
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-2">{g.desc}</p>
            <a href={`https://${g.url}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: HUB_COLOR }}>
              Apply at {g.url} <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Gift className="h-10 w-10 mx-auto mb-3 opacity-30" />
            <p>No grants found matching your search. Try different filters.</p>
          </div>
        )}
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
