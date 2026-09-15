/**
 * Support Groups — /support-groups
 * Directory of disability support groups globally, with online and in-person options.
 */
import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import {
  Users, Search, ExternalLink, Heart, Globe, MapPin,
  Video, Calendar, ChevronRight, Phone, Mail, Star, List, Map as MapIcon
} from "lucide-react";
import SEO from "@/components/SEO";
import { ResourceReviewMeta } from "@/components/ResourceReviewMeta";

type GroupType = "parent" | "caregiver" | "self-advocate" | "sibling" | "professional" | "condition-specific";
type GroupFormat = "online" | "in-person" | "both";

interface SupportGroup {
  id: string;
  name: string;
  type: GroupType;
  format: GroupFormat;
  region: string;
  condition?: string;
  summary: string;
  url: string;
  contact?: string;
  featured?: boolean;
}

const GROUPS: SupportGroup[] = [
  // ── Parent Groups ─────────────────────────────────────────────────────────
  { id: "autism-society", name: "Autism Society of America — Local Chapters", type: "parent", format: "both", region: "USA",
    condition: "Autism", summary: "Local chapters across all 50 states offering parent support groups, social events, and advocacy.",
    url: "https://autismsociety.org/find-a-chapter/", featured: true },
  { id: "arc-local", name: "The Arc — Local Chapters", type: "parent", format: "both", region: "USA",
    summary: "Over 600 local chapters providing support groups, advocacy, and services for people with intellectual and developmental disabilities.",
    url: "https://thearc.org/find-a-chapter/", featured: true },
  { id: "down-syndrome-network", name: "National Down Syndrome Society — Support Groups", type: "parent", format: "both", region: "USA/International",
    condition: "Down Syndrome", summary: "Local support groups and online communities for families of individuals with Down syndrome.",
    url: "https://www.ndss.org/resources/local-support/", featured: true },
  { id: "nami-family", name: "NAMI Family Support Group", type: "parent", format: "both", region: "USA/Canada",
    summary: "Free, peer-led support groups for family members, caregivers, and loved ones of individuals with mental illness.",
    url: "https://www.nami.org/Support-Education/Support-Groups/NAMI-Family-Support-Group", featured: true },
  { id: "epilepsy-foundation-groups", name: "Epilepsy Foundation — Support Groups", type: "parent", format: "both", region: "USA",
    condition: "Epilepsy", summary: "Local and online support groups for people with epilepsy and their families.",
    url: "https://www.epilepsy.com/connect/support-groups" },
  { id: "cerebral-palsy-foundation", name: "Cerebral Palsy Foundation — Community", type: "parent", format: "online", region: "USA/International",
    condition: "Cerebral Palsy", summary: "Online community and resources for families of individuals with cerebral palsy.",
    url: "https://www.yourcpf.org" },
  { id: "fragile-x-network", name: "FRAXA Research Foundation — Parent Network", type: "parent", format: "both", region: "USA/International",
    condition: "Fragile X Syndrome", summary: "Parent support network and research updates for families affected by Fragile X syndrome.",
    url: "https://www.fraxa.org" },
  // ── Online Communities ────────────────────────────────────────────────────
  { id: "facebook-autism-parents", name: "Autism Parents Support Group (Facebook)", type: "parent", format: "online", region: "International",
    condition: "Autism", summary: "Large online community of autism parents sharing experiences, resources, and support.",
    url: "https://www.facebook.com/groups/autismparentssupportgroup/" },
  { id: "inspire-network", name: "Inspire — Health Condition Support Communities", type: "parent", format: "online", region: "International",
    summary: "Online support communities for over 200 health conditions, including many disability-related conditions.",
    url: "https://www.inspire.com", featured: true },
  { id: "smart-patients", name: "Smart Patients", type: "self-advocate", format: "online", region: "International",
    summary: "Online patient communities for rare and chronic conditions, with a focus on evidence-based peer support.",
    url: "https://www.smartpatients.com" },
  // ── Caregiver Groups ──────────────────────────────────────────────────────
  { id: "caregiver-action-network", name: "Caregiver Action Network", type: "caregiver", format: "online", region: "USA",
    summary: "Support and resources for family caregivers of all ages and conditions.",
    url: "https://www.caregiveraction.org", featured: true },
  { id: "well-spouse", name: "Well Spouse Association", type: "caregiver", format: "both", region: "USA",
    summary: "Support for spouses and partners of chronically ill or disabled individuals.",
    url: "https://www.wellspouse.org" },
  { id: "nami-family-to-family", name: "NAMI Family-to-Family", type: "caregiver", format: "both", region: "USA",
    summary: "Free 8-session education program for family members, caregivers, and loved ones of adults with mental illness.",
    url: "https://www.nami.org/Support-Education/Mental-Health-Education/NAMI-Family-to-Family" },
  // ── Sibling Groups ────────────────────────────────────────────────────────
  { id: "sibshops", name: "Sibshops — Sibling Support Project", type: "sibling", format: "both", region: "USA/International",
    summary: "Workshops and support groups for brothers and sisters of individuals with developmental disabilities.",
    url: "https://www.siblingsupport.org", featured: true },
  { id: "sibling-leadership-network", name: "Sibling Leadership Network", type: "sibling", format: "both", region: "USA",
    summary: "National organization supporting siblings of individuals with disabilities across the lifespan.",
    url: "https://siblingleadership.org" },
  // ── Self-Advocate Groups ──────────────────────────────────────────────────
  { id: "self-advocates-becoming-empowered", name: "Self Advocates Becoming Empowered (SABE)", type: "self-advocate", format: "both", region: "USA",
    summary: "National self-advocacy organization run by and for people with intellectual and developmental disabilities.",
    url: "https://www.sabeusa.org", featured: true },
  { id: "autistic-self-advocacy-network", name: "Autistic Self Advocacy Network (ASAN)", type: "self-advocate", format: "both", region: "USA/International",
    condition: "Autism", summary: "Disability rights organization run by and for autistic people.",
    url: "https://autisticadvocacy.org", featured: true },
  { id: "disability-rights-advocates", name: "Disability Rights Advocates", type: "self-advocate", format: "both", region: "USA",
    summary: "Legal advocacy organization protecting the rights of people with disabilities.",
    url: "https://dralegal.org" },
  // ── International Groups ──────────────────────────────────────────────────
  { id: "autism-europe", name: "Autism-Europe", type: "parent", format: "both", region: "Europe",
    condition: "Autism", summary: "European umbrella organization of autism associations, with member organizations in 35+ countries.",
    url: "https://www.autismeurope.org", featured: true },
  { id: "inclusion-international", name: "Inclusion International", type: "parent", format: "both", region: "International",
    summary: "Global federation of organizations representing people with intellectual disabilities and their families in 115+ countries.",
    url: "https://inclusion-international.org", featured: true },
  { id: "down-syndrome-international", name: "Down Syndrome International", type: "parent", format: "both", region: "International",
    condition: "Down Syndrome", summary: "International organization connecting Down syndrome associations in 80+ countries.",
    url: "https://www.ds-int.org" },
  { id: "autism-canada", name: "Autism Canada", type: "parent", format: "both", region: "Canada",
    condition: "Autism", summary: "National organization supporting Canadians affected by autism spectrum disorder.",
    url: "https://autismcanada.org" },
  { id: "nas-uk", name: "National Autistic Society (NAS) — UK", type: "parent", format: "both", region: "UK",
    condition: "Autism", summary: "UK's leading charity for autistic people and their families, with local branches and online communities.",
    url: "https://www.autism.org.uk", featured: true },
  { id: "mencap-uk", name: "Mencap — UK", type: "parent", format: "both", region: "UK",
    summary: "UK charity supporting people with learning disabilities and their families.",
    url: "https://www.mencap.org.uk" },
  { id: "costa-rica-autism", name: "Asociación de Padres de Personas con Autismo (APAC) — Costa Rica", type: "parent", format: "both", region: "Costa Rica",
    condition: "Autism", summary: "Costa Rican parent association supporting families of individuals with autism.",
    url: "https://www.apaccr.org" },
  { id: "israel-elwyn", name: "Elwyn Israel", type: "parent", format: "both", region: "Israel",
    summary: "Israeli organization providing services and support for people with disabilities and their families.",
    url: "https://www.elwyn.org.il" },
];

const TYPE_LABELS: Record<GroupType, string> = {
  "parent": "Parent Groups",
  "caregiver": "Caregiver Groups",
  "self-advocate": "Self-Advocate Groups",
  "sibling": "Sibling Groups",
  "professional": "Professional Networks",
  "condition-specific": "Condition-Specific",
};

const FORMAT_ICONS: Record<GroupFormat, React.ElementType> = {
  online: Video, "in-person": MapPin, both: Globe,
};

export default function SupportGroupsPage() {
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState<GroupType | "all">("all");
  const [activeFormat, setActiveFormat] = useState<GroupFormat | "all">("all");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const filtered = useMemo(() => {
    return GROUPS.filter(g => {
      const matchType = activeType === "all" || g.type === activeType;
      const matchFormat = activeFormat === "all" || g.format === activeFormat || g.format === "both";
      const q = search.toLowerCase();
      const matchSearch = !q || g.name.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q) || (g.condition || "").toLowerCase().includes(q) || g.region.toLowerCase().includes(q);
      return matchType && matchFormat && matchSearch;
    });
  }, [search, activeType, activeFormat]);

  const featured = filtered.filter(g => g.featured);
  const rest = filtered.filter(g => !g.featured);
  // Groups with in-person component for map view
  const inPersonGroups = filtered.filter(g => g.format === "in-person" || g.format === "both");

  return (
    <>
    <SEO title="Support Groups — Ability Village" description="Find disability and special needs support groups near you — in-person and online." url="/support-groups" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <Users className="h-5 w-5 text-purple-400" />
                <span className="text-purple-300 text-sm font-semibold uppercase tracking-widest">Support Groups</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Find Your Community
              </h1>
              <p className="text-gray-300 text-lg mb-6">
                You are not alone. Connect with parent groups, caregiver networks, self-advocacy organizations, and sibling support groups — locally and globally.
              </p>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input type="text" placeholder="Search by condition, region, or group name..."
                  value={search} onChange={e => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        <div className="container py-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {(["all", "parent", "caregiver", "self-advocate", "sibling"] as const).map(t => (
              <button key={t} onClick={() => setActiveType(t)}
                className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors ${activeType === t ? "bg-purple-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                {t === "all" ? "All Groups" : TYPE_LABELS[t as GroupType]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {(["all", "online", "in-person", "both"] as const).map(f => (
              <button key={f} onClick={() => setActiveFormat(f)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${activeFormat === f ? "bg-gray-900 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                {f === "all" ? "All Formats" : f === "in-person" ? "In-Person" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">{filtered.length} group{filtered.length !== 1 ? "s" : ""} found</p>
            <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
              <button onClick={() => setViewMode("list")} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === "list" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}>
                <List className="h-3.5 w-3.5" /> List
              </button>
              <button onClick={() => setViewMode("map")} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === "map" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}>
                <MapIcon className="h-3.5 w-3.5" /> Map
              </button>
            </div>
          </div>

          {/* Map view */}
          {viewMode === "map" && (
            <div className="mb-8">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" style={{ height: "480px" }}>
                {/* Interactive map placeholder with group pins */}
                <div className="relative w-full h-full" style={{ backgroundColor: "oklch(0.94 0.02 220)" }}>
                  {/* Map background grid */}
                  <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(0.48 0.12 192)" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>

                  {/* Center message */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-sm">
                      <MapIcon className="h-10 w-10 mx-auto mb-3" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {inPersonGroups.length} In-Person Groups
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Interactive map coming soon. For now, click any group below to find local chapters near you.
                      </p>
                      <div className="space-y-2 text-left max-h-48 overflow-y-auto">
                        {inPersonGroups.slice(0, 8).map(g => (
                          <a key={g.id} href={g.url} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 p-2 rounded-xl hover:bg-gray-50 transition-colors group">
                            <MapPin className="h-3.5 w-3.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-gray-900 truncate group-hover:text-teal-700 transition-colors">{g.name}</p>
                              <p className="text-xs text-gray-400">{g.region}</p>
                            </div>
                            <ExternalLink className="h-3 w-3 text-gray-300 flex-shrink-0" />
                          </a>
                        ))}
                        {inPersonGroups.length > 8 && (
                          <p className="text-xs text-gray-400 text-center pt-1">+{inPersonGroups.length - 8} more groups below</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">Switch to List view to see all groups with full details and links.</p>
            </div>
          )}

          {/* List view */}
          {viewMode === "list" && (
          <>
          {featured.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" /> Featured Organizations
              </h2>
              <p className="mb-4 max-w-3xl text-sm leading-relaxed text-slate-600">Featured organizations are selected using the <Link href="/resource-standards" className="font-semibold text-teal-800 underline underline-offset-4">Resource Alignment Policy</Link>. A featured selection is not a guarantee of any outside organization’s services or availability.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {featured.map(g => {
                  const FormatIcon = FORMAT_ICONS[g.format];
                  return (
                    <a key={g.id} href={g.url} target="_blank" rel="noopener noreferrer"
                      className="group rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 text-sm leading-tight">{g.name}</h3>
                          <div className="flex flex-wrap gap-1 mt-1">
                            <span className="text-xs text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">{TYPE_LABELS[g.type]}</span>
                            <span className="text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <FormatIcon className="h-2.5 w-2.5" /> {g.format}
                            </span>
                            <span className="text-xs text-gray-500">{g.region}</span>
                          </div>
                        </div>
                        <ExternalLink className="h-4 w-4 text-gray-400 shrink-0 group-hover:text-purple-500 transition-colors" />
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{g.summary}</p>
                      <div className="mt-3"><ResourceReviewMeta compact /></div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {rest.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">All Groups ({rest.length})</h2>
              <div className="space-y-2">
                {rest.map(g => {
                  const FormatIcon = FORMAT_ICONS[g.format];
                  return (
                    <a key={g.id} href={g.url} target="_blank" rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all duration-200">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-50">
                        <Users className="h-5 w-5 text-purple-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm">{g.name}</h3>
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          <span className="text-xs text-gray-500">{g.region}</span>
                          {g.condition && <span className="text-xs text-teal-600">• {g.condition}</span>}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{g.summary}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-gray-400 shrink-0 group-hover:text-purple-500 transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center">
              <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-700 mb-1">No groups found</h3>
              <p className="text-sm text-gray-500">Try a different search term or filter.</p>
            </div>
          )}
          </>
          )}
        </div>

        {/* Submit a group CTA */}
        <section className="py-10 border-t border-gray-100">
          <div className="container text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Know a group that should be listed?
            </h2>
            <p className="text-gray-600 mb-5 max-w-xl mx-auto">
              Help other families find community. Submit a support group to be added to this directory.
            </p>
            <Link href="/directory">
              <button className="px-6 py-3 rounded-xl text-white font-semibold transition-colors"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                Submit an Organization
              </button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  );
}
