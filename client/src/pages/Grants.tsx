/**
 * Grants & Financial Assistance — /grants
 * Comprehensive national grants and financial assistance for autism families.
 * Includes 16 private foundations + government programs.
 * Features: multi-select category filters, save/favorite per card (localStorage), saved drawer.
 */
import { useState, useMemo, useEffect, useCallback } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  DollarSign, Search, ExternalLink, Heart, Mic, Brain,
  Accessibility, Baby, Shield, Globe, BookOpen, ChevronRight,
  Star, Filter, X, Info, Lightbulb, Building2, Users,
  Bookmark, BookmarkCheck, ChevronDown, Trash2, Check
} from "lucide-react";
import SEO from "@/components/SEO";

// ── Data ─────────────────────────────────────────────────────────────────────

type GrantCategory = "therapy" | "equipment" | "technology" | "safety" | "recreation" | "medical" | "caregiver" | "government";

interface Grant {
  id: string;
  name: string;
  website: string;
  description: string;
  covers: string[];
  categories: GrantCategory[];
  maxAmount?: string;
  notes?: string;
  featured?: boolean;
}

const PRIVATE_GRANTS: Grant[] = [
  {
    id: "special-angels",
    name: "Special Angels Foundation",
    website: "https://specialangelsfoundation.org",
    description: "Provides financial assistance to families of children with special needs to help cover therapy and medical expenses.",
    covers: ["Occupational Therapy (OT)", "Speech Therapy", "Adaptive equipment", "Medical expenses", "Therapy assistance"],
    categories: ["therapy", "equipment", "medical"],
  },
  {
    id: "orange-effect",
    name: "The Orange Effect Foundation",
    website: "https://theorangeeffect.org",
    description: "Dedicated to helping children and adults with speech disorders get the speech therapy and technology they need.",
    covers: ["Speech therapy", "AAC devices", "Communication technology", "Speech camps"],
    categories: ["therapy", "technology"],
    featured: true,
  },
  {
    id: "act-today",
    name: "Autism Care Today (ACT Today!)",
    website: "https://www.act-today.org",
    description: "Provides grants to families who cannot afford the treatments and therapies their children need.",
    covers: ["ABA Therapy", "Occupational Therapy", "Speech Therapy", "Communication devices", "GPS tracking devices", "Home safety equipment", "Sensory equipment", "Summer camps"],
    categories: ["therapy", "equipment", "technology", "safety", "recreation"],
    maxAmount: "$100–$5,000",
    featured: true,
  },
  {
    id: "flutie-foundation",
    name: "Doug Flutie Jr. Foundation for Autism",
    website: "https://www.flutiefoundation.org",
    description: "Supports individuals with autism and their families through direct assistance and community programs.",
    covers: ["Communication devices", "Sensory equipment", "Recreational programs", "Family assistance", "Community autism programs"],
    categories: ["technology", "equipment", "recreation"],
    featured: true,
  },
  {
    id: "mygoal",
    name: "MyGOAL Autism Grant Program",
    website: "https://mygoalautism.org",
    description: "Provides grants to families with children on the autism spectrum to help with everyday needs and therapies.",
    covers: ["Therapy", "Sensory equipment", "Daily living supports", "Educational needs", "Nutritional assistance"],
    categories: ["therapy", "equipment", "medical"],
  },
  {
    id: "my-gym",
    name: "My Gym Foundation",
    website: "https://www.mygymfoundation.org",
    description: "Helps children with special needs access adaptive equipment and specialized programs.",
    covers: ["Adaptive equipment", "Specialized classes", "Sensory items", "Adaptive bicycles"],
    categories: ["equipment", "recreation"],
    maxAmount: "Up to ~$500",
  },
  {
    id: "ability-found",
    name: "Ability Found",
    website: "https://abilityfound.org",
    description: "Provides durable medical equipment and mobility aids to individuals with disabilities.",
    covers: ["Wheelchairs", "Adaptive seating", "Bathing equipment", "Positioning devices", "Mobility equipment"],
    categories: ["equipment", "medical"],
  },
  {
    id: "uhccf",
    name: "UnitedHealthcare Children's Foundation (UHCCF)",
    website: "https://www.uhccf.org",
    description: "Provides medical grants to help families pay for services not covered by their commercial health insurance plan.",
    covers: ["Speech Therapy", "Occupational Therapy", "Physical Therapy", "Medical equipment", "Medical expenses", "Prescriptions"],
    categories: ["therapy", "medical", "equipment"],
    maxAmount: "Up to $5,000",
    featured: true,
  },
  {
    id: "national-autism-assoc",
    name: "National Autism Association",
    website: "https://nationalautismassociation.org",
    description: "Provides safety resources and assistive technology to families affected by autism.",
    covers: ["Give A Voice (AAC devices)", "Big Red Safety Box", "Wandering prevention resources", "Autism safety resources"],
    categories: ["technology", "safety"],
  },
  {
    id: "arch-respite",
    name: "ARCH National Respite Network",
    website: "https://archrespite.org",
    description: "Helps families locate respite care and caregiver relief programs in their state.",
    covers: ["State respite vouchers", "Caregiver relief programs", "Lifespan Respite Programs", "Family caregiver supports"],
    categories: ["caregiver"],
  },
  {
    id: "itaalk",
    name: "iTaalk Autism Foundation",
    website: "https://itaalk.org",
    description: "Provides iPads and interactive technology to children with autism to support communication.",
    covers: ["iPads", "Interactive technology", "AAC support", "Family training", "Educational technology"],
    categories: ["technology"],
  },
  {
    id: "first-hand",
    name: "First Hand Foundation",
    website: "https://www.firsthandfoundation.org",
    description: "Provides assistance for medical expenses and adaptive equipment for children with special needs.",
    covers: ["Medical expenses", "Therapy", "Adaptive equipment", "Travel for medical care"],
    categories: ["medical", "therapy", "equipment"],
  },
  {
    id: "small-steps-speech",
    name: "Small Steps in Speech",
    website: "https://www.smallstepsinspeech.org",
    description: "Provides grants specifically for speech therapy and communication services.",
    covers: ["Speech therapy", "Communication evaluations", "AAC devices", "Speech-related services"],
    categories: ["therapy", "technology"],
  },
  {
    id: "variety",
    name: "Variety – The Children's Charity",
    website: "https://variety.org",
    description: "Provides adaptive equipment and inclusive recreation opportunities for children with special needs.",
    covers: ["Adaptive bikes", "Wheelchairs", "Communication devices", "Medical equipment", "Inclusive recreation"],
    categories: ["equipment", "recreation", "technology"],
    notes: "Contact your local Variety chapter for available programs.",
  },
  {
    id: "different-needz",
    name: "Different Needz Foundation",
    website: "https://differentneedzfoundation.org",
    description: "Provides grants for therapy, adaptive equipment, and daily living supports for individuals with disabilities.",
    covers: ["Therapy", "Adaptive equipment", "Medical equipment", "Communication devices", "Daily living supports"],
    categories: ["therapy", "equipment", "medical", "technology"],
  },
  {
    id: "modest-needs",
    name: "Modest Needs Foundation",
    website: "https://www.modestneeds.org",
    description: "Emergency financial assistance for families facing unexpected financial hardship. Not autism-specific but many autism families qualify.",
    covers: ["Medical bills", "Housing", "Utilities", "Essential living expenses"],
    categories: ["medical"],
    notes: "Not autism-specific but many autism families qualify.",
  },
];

interface GovProgram {
  name: string;
  url: string;
  description: string;
  covers?: string[];
}

const GOV_PROGRAMS: GovProgram[] = [
  {
    name: "Social Security Administration (SSI)",
    url: "https://www.ssa.gov/ssi",
    description: "Monthly financial assistance for children and adults with disabilities who meet income and resource limits.",
  },
  {
    name: "Medicaid & Home and Community-Based Services (HCBS)",
    url: "https://www.medicaid.gov",
    description: "Health coverage and waiver programs that fund therapy, equipment, respite, and community supports.",
  },
  {
    name: "ABLE National Resource Center",
    url: "https://www.ablenrc.org",
    description: "Tax-advantaged savings accounts for individuals with disabilities to save without losing benefits eligibility.",
  },
  {
    name: "Early Childhood Technical Assistance Center (Early Intervention)",
    url: "https://ectacenter.org",
    description: "Federally funded early intervention services for children under 3 with developmental delays or disabilities.",
  },
  {
    name: "Center for Parent Information & Resources",
    url: "https://www.parentcenterhub.org",
    description: "Find your state's Parent Training and Information Center — free advocacy, IEP support, and resource navigation.",
  },
  {
    name: "Autism Speaks Resource Guide",
    url: "https://www.autismspeaks.org/resource-guide",
    description: "Search by state for grants, therapy resources, financial assistance, recreation, housing, and transition services.",
    covers: ["Grants", "Therapy resources", "Financial assistance", "Recreation", "Housing", "Transition services"],
  },
  {
    name: "Family Voices",
    url: "https://familyvoices.org",
    description: "Provides family support, healthcare navigation, and resources in every state for children with special health needs.",
  },
  {
    name: "Easterseals",
    url: "https://www.easterseals.com",
    description: "Nationwide network offering therapy, camps, respite, employment services, family supports, and adult programs.",
    covers: ["Therapy", "Camps", "Respite", "Employment services", "Family supports", "Adult programs"],
  },
  {
    name: "United Cerebral Palsy (UCP)",
    url: "https://ucp.org",
    description: "Provides assistive technology, family support, employment, community living, and advocacy services.",
    covers: ["Assistive technology", "Family support", "Employment", "Community living", "Advocacy"],
  },
];

const CATEGORY_CONFIG: Record<GrantCategory, { label: string; color: string; bg: string; activeBorder: string }> = {
  therapy:    { label: "Therapy",    color: "text-teal-700",   bg: "bg-teal-100",   activeBorder: "border-teal-400" },
  equipment:  { label: "Equipment",  color: "text-blue-700",   bg: "bg-blue-100",   activeBorder: "border-blue-400" },
  technology: { label: "Technology", color: "text-purple-700", bg: "bg-purple-100", activeBorder: "border-purple-400" },
  safety:     { label: "Safety",     color: "text-red-700",    bg: "bg-red-100",    activeBorder: "border-red-400" },
  recreation: { label: "Recreation", color: "text-green-700",  bg: "bg-green-100",  activeBorder: "border-green-400" },
  medical:    { label: "Medical",    color: "text-orange-700", bg: "bg-orange-100", activeBorder: "border-orange-400" },
  caregiver:  { label: "Caregiver",  color: "text-pink-700",   bg: "bg-pink-100",   activeBorder: "border-pink-400" },
  government: { label: "Government", color: "text-indigo-700", bg: "bg-indigo-100", activeBorder: "border-indigo-400" },
};

const STORAGE_KEY = "abilityhub_saved_grants";

// ── Hooks ─────────────────────────────────────────────────────────────────────

function useSavedGrants() {
  const [savedIds, setSavedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set<string>();
    } catch {
      return new Set<string>();
    }
  });

  const persist = useCallback((next: Set<string>) => {
    setSavedIds(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
    } catch { /* quota exceeded — silently ignore */ }
  }, []);

  const toggle = useCallback((id: string) => {
    setSavedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next))); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setSavedIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next))); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const clearAll = useCallback(() => persist(new Set()), [persist]);

  return { savedIds, toggle, remove, clearAll };
}

// ── Sub-components ────────────────────────────────────────────────────────────

function CategoryBadge({ cat }: { cat: GrantCategory }) {
  const cfg = CATEGORY_CONFIG[cat];
  return (
    <>
    <SEO title="Disability Grants & Funding — Ability Village" description="Find grants, scholarships, and funding for people with disabilities and their families." url="/grants" />
<span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
    </>
  );
}

function SaveButton({
  saved,
  onToggle,
}: {
  saved: boolean;
  onToggle: () => void;
}) {
  const [flash, setFlash] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle();
    if (!saved) {
      setFlash(true);
      setTimeout(() => setFlash(false), 1200);
    }
  };

  return (
    <button
      onClick={handleClick}
      title={saved ? "Remove from saved grants" : "Save this grant"}
      className={`relative flex items-center justify-center w-9 h-9 rounded-xl border transition-all duration-200 active:scale-95 ${
        saved
          ? "bg-teal-50 border-teal-300 text-teal-600 hover:bg-red-50 hover:border-red-300 hover:text-red-500"
          : "bg-white border-gray-200 text-gray-400 hover:border-teal-300 hover:text-teal-600 hover:bg-teal-50"
      }`}
    >
      {flash ? (
        <Check className="h-4 w-4 text-teal-600 animate-bounce" />
      ) : saved ? (
        <BookmarkCheck className="h-4 w-4" />
      ) : (
        <Bookmark className="h-4 w-4" />
      )}
    </button>
  );
}

function GrantCard({
  grant,
  saved,
  onToggleSave,
}: {
  grant: Grant;
  saved: boolean;
  onToggleSave: () => void;
}) {
  return (
    <div className={`group bg-white rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 flex flex-col overflow-hidden ${
      saved ? "border-teal-300 shadow-md shadow-teal-100" : "border-gray-200 hover:border-teal-300 hover:shadow-lg"
    }`}>
      {/* Top accent */}
      <div className={`h-1 w-full bg-gradient-to-r ${saved ? "from-teal-500 to-emerald-400" : "from-teal-500 to-teal-400"}`} />

      <div className="p-5 flex flex-col flex-1 gap-3">
        {/* Header row: badges + save button */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {grant.featured && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">
                  <Star className="h-3 w-3" /> Featured
                </span>
              )}
              {grant.maxAmount && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                  <DollarSign className="h-3 w-3" /> {grant.maxAmount}
                </span>
              )}
              {saved && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-700">
                  <BookmarkCheck className="h-3 w-3" /> Saved
                </span>
              )}
            </div>
            <h3 className="font-bold text-gray-900 text-base leading-snug group-hover:text-teal-700 transition-colors">
              {grant.name}
            </h3>
          </div>
          <SaveButton saved={saved} onToggle={onToggleSave} />
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed">{grant.description}</p>

        {/* Covers */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">May help cover:</p>
          <ul className="space-y-1">
            {grant.covers.map(item => (
              <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                <div className="h-1.5 w-1.5 rounded-full bg-teal-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-1.5">
          {grant.categories.map(cat => (
            <CategoryBadge key={cat} cat={cat} />
          ))}
        </div>

        {/* Notes */}
        {grant.notes && (
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-3">
            <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800">{grant.notes}</p>
          </div>
        )}

        {/* CTA row: Visit + Save */}
        <div className="mt-auto pt-3 border-t border-gray-100 flex gap-2">
          <a
            href={grant.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 py-2.5 rounded-xl transition-colors"
          >
            Visit Website <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            onClick={onToggleSave}
            title={saved ? "Remove from saved" : "Save for later"}
            className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-200 active:scale-95 ${
              saved
                ? "bg-teal-50 border-teal-300 text-teal-700 hover:bg-red-50 hover:border-red-300 hover:text-red-600"
                : "bg-white border-gray-200 text-gray-600 hover:border-teal-300 hover:text-teal-700 hover:bg-teal-50"
            }`}
          >
            {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

function GovProgramCard({ program }: { program: GovProgram }) {
  return (
    <div className="group bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all duration-200 p-5 flex gap-4">
      <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
        <Building2 className="h-5 w-5 text-indigo-600" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-gray-900 text-sm leading-snug mb-1 group-hover:text-indigo-700 transition-colors">
          {program.name}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-2">{program.description}</p>
        {program.covers && (
          <div className="flex flex-wrap gap-1 mb-2">
            {program.covers.map(item => (
              <span key={item} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-medium">{item}</span>
            ))}
          </div>
        )}
        <a
          href={program.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          Learn more <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

/** Saved Grants slide-over drawer */
function SavedGrantsDrawer({
  open,
  onClose,
  savedIds,
  onRemove,
  onClearAll,
}: {
  open: boolean;
  onClose: () => void;
  savedIds: Set<string>;
  onRemove: (id: string) => void;
  onClearAll: () => void;
}) {
  const savedGrants = PRIVATE_GRANTS.filter(g => savedIds.has(g.id));

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />
      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="h-5 w-5 text-teal-600" />
            <h2 className="font-bold text-gray-900 text-lg">Saved Grants</h2>
            {savedGrants.length > 0 && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-700">
                {savedGrants.length}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedGrants.length === 0 ? (
            <div className="text-center py-16">
              <Bookmark className="h-12 w-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No saved grants yet</p>
              <p className="text-sm text-gray-400 mt-1">Click the bookmark icon on any grant card to save it here.</p>
            </div>
          ) : (
            savedGrants.map(grant => (
              <div key={grant.id} className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    {grant.featured && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 mb-1">
                        <Star className="h-3 w-3" /> Featured
                      </span>
                    )}
                    <h3 className="font-semibold text-gray-900 text-sm leading-snug">{grant.name}</h3>
                  </div>
                  <button
                    onClick={() => onRemove(grant.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors shrink-0"
                    title="Remove from saved"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                {grant.maxAmount && (
                  <p className="text-xs text-emerald-700 font-semibold mb-2">Up to {grant.maxAmount}</p>
                )}
                <div className="flex flex-wrap gap-1 mb-3">
                  {grant.categories.map(cat => (
                    <CategoryBadge key={cat} cat={cat} />
                  ))}
                </div>
                <a
                  href={grant.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 py-2 rounded-lg transition-colors"
                >
                  Visit Website <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {savedGrants.length > 0 && (
          <div className="p-4 border-t border-gray-100">
            <button
              onClick={onClearAll}
              className="w-full flex items-center justify-center gap-2 text-sm text-red-500 hover:text-red-700 font-medium py-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
              Clear all saved grants
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function GrantsPage() {
  const [search, setSearch] = useState("");
  // Multi-select: Set of active categories. Empty set = show all.
  const [activeCategories, setActiveCategories] = useState<Set<GrantCategory>>(new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { savedIds, toggle: toggleSave, remove: removeSave, clearAll: clearSaved } = useSavedGrants();

  const toggleCategory = useCallback((cat: GrantCategory) => {
    setActiveCategories(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat); else next.add(cat);
      return next;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setSearch("");
    setActiveCategories(new Set());
  }, []);

  const hasFilters = search.trim() !== "" || activeCategories.size > 0;

  const filteredGrants = useMemo(() => {
    return PRIVATE_GRANTS.filter(grant => {
      // Multi-select: grant must match ALL selected categories (intersection)
      if (activeCategories.size > 0) {
        const matchesAll = Array.from(activeCategories).every(cat => grant.categories.includes(cat));
        if (!matchesAll) return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = [grant.name, grant.description, ...grant.covers, grant.notes ?? ""].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, activeCategories]);

  const featuredGrants = filteredGrants.filter(g => g.featured);
  const otherGrants = filteredGrants.filter(g => !g.featured);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 pt-[88px]">
        {/* ── Hero ── */}
        <section className="bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-700 py-16">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-1 w-8 rounded-full bg-orange-400" />
                <span className="text-sm font-semibold uppercase tracking-widest text-teal-200">Financial Support</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Grants & Financial Assistance<br />for Autism Families
              </h1>
              <p className="text-teal-100 text-lg leading-relaxed mb-8">
                A comprehensive guide to national grants, foundations, and government programs that can help cover therapy, equipment, technology, and daily living costs for individuals with autism and their families.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: "16", label: "Private Foundations" },
                  { value: "9", label: "Government Programs" },
                  { value: "$5,000", label: "Max Grant Amount" },
                  { value: "Free", label: "To Apply" },
                ].map(s => (
                  <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                    <div className="text-2xl font-bold text-white">{s.value}</div>
                    <div className="text-xs text-teal-200 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>{/* end left column */}

            {/* ── Right column: hero image ── */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-4 rounded-3xl opacity-20" style={{ background: "radial-gradient(circle, oklch(0.7 0.15 160), transparent 70%)" }} />
                <img
                  src="/manus-storage/grants-hero_39edefb8-optimized_8b9386a1.webp"
                  alt="Father playing basketball with daughter in wheelchair — disability grants and financial assistance"
                  className="relative w-full rounded-2xl shadow-2xl object-cover"
                  style={{ aspectRatio: "4/3" }}
                />
                <div className="absolute bottom-4 left-4 right-4 bg-teal-900/70 backdrop-blur-sm rounded-xl px-4 py-3">
                  <p className="text-white text-sm font-medium text-center">&ldquo;Financial support exists — you just need to know where to look.&rdquo;</p>
                </div>
              </div>
            </div>

          </div>{/* end grid */}
          </div>
        </section>

        {/* ── Tips Banner ── */}
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="container py-4">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800 leading-relaxed">
                <strong>Application tip:</strong> Many families qualify for multiple grants simultaneously. Apply to several at once — most have separate application windows and different eligibility criteria. Keep documentation of diagnoses, therapy receipts, and insurance denials ready.
              </p>
            </div>
          </div>
        </div>

        {/* ── Search & Filter Bar ── */}
        <div className="bg-white border-b border-gray-200 sticky top-[88px] z-30 shadow-sm">
          <div className="container py-3">
            <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
              {/* Search */}
              <div className="relative flex-shrink-0 w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search grants, therapies..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Multi-select category chips */}
              <div className="flex flex-wrap gap-1.5 flex-1">
                {(Object.entries(CATEGORY_CONFIG) as [GrantCategory, typeof CATEGORY_CONFIG[GrantCategory]][]).map(([key, cfg]) => {
                  const active = activeCategories.has(key);
                  return (
                    <button
                      key={key}
                      onClick={() => toggleCategory(key)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all duration-150 active:scale-95 ${
                        active
                          ? `${cfg.bg} ${cfg.color} ${cfg.activeBorder} shadow-sm`
                          : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      {cfg.label}
                    </button>
                  );
                })}
              </div>

              {/* Saved grants button */}
              <button
                onClick={() => setDrawerOpen(true)}
                className="relative flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl border border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors shrink-0"
              >
                <BookmarkCheck className="h-4 w-4" />
                Saved
                {savedIds.size > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-teal-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {savedIds.size}
                  </span>
                )}
              </button>
            </div>

            {/* Active filter summary */}
            {hasFilters && (
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Filter className="h-3.5 w-3.5 text-gray-400" />
                <span className="text-sm text-gray-500">
                  {filteredGrants.length} grant{filteredGrants.length !== 1 ? "s" : ""} match
                  {activeCategories.size > 0 && (
                    <span className="text-gray-700 font-medium">
                      {" "}                  ({Array.from(activeCategories).map(c => CATEGORY_CONFIG[c as GrantCategory].label).join(" + ")})
                    </span>
                  )}
                </span>
                {activeCategories.size > 1 && (
                  <span className="text-xs text-gray-400 italic">showing grants that cover all selected categories</span>
                )}
                <button onClick={clearFilters} className="text-teal-600 hover:text-teal-800 text-sm font-medium ml-1">
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Main Content ── */}
        <div className="container py-10">

          {/* Featured Grants */}
          {featuredGrants.length > 0 && (
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-1 w-8 rounded-full bg-orange-400" />
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Featured Grants
                </h2>
                <span className="text-sm text-gray-500 font-medium">Higher award amounts & broad eligibility</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {featuredGrants.map(grant => (
                  <GrantCard
                    key={grant.id}
                    grant={grant}
                    saved={savedIds.has(grant.id)}
                    onToggleSave={() => toggleSave(grant.id)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* All Other Grants */}
          {otherGrants.length > 0 && (
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-1 w-8 rounded-full bg-teal-500" />
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {featuredGrants.length > 0 ? "More Foundations" : "All Foundations"}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {otherGrants.map(grant => (
                  <GrantCard
                    key={grant.id}
                    grant={grant}
                    saved={savedIds.has(grant.id)}
                    onToggleSave={() => toggleSave(grant.id)}
                  />
                ))}
              </div>
            </section>
          )}

          {filteredGrants.length === 0 && (
            <div className="text-center py-24">
              <DollarSign className="h-16 w-16 text-gray-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No grants found</h3>
              <p className="text-gray-500 mb-2">Try adjusting your search or category filters.</p>
              {activeCategories.size > 1 && (
                <p className="text-sm text-gray-400 mb-4">
                  Showing grants that cover <em>all</em> selected categories simultaneously. Try selecting fewer categories.
                </p>
              )}
              <button onClick={clearFilters} className="text-teal-600 hover:text-teal-800 font-medium">
                Clear filters
              </button>
            </div>
          )}

          {/* Government & Long-Term Assistance */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-8 rounded-full bg-indigo-500" />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Government & Long-Term Assistance
              </h2>
            </div>
            <p className="text-gray-600 mb-6 ml-11">
              Federal and state programs that provide ongoing financial support, health coverage, and services for individuals with autism and their families.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GOV_PROGRAMS.map(program => (
                <GovProgramCard key={program.name} program={program} />
              ))}
            </div>
          </section>

          {/* How to Apply Tips */}
          <section className="bg-white rounded-2xl border border-gray-200 p-8 mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-teal-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Tips for a Successful Application
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: Shield,
                  title: "Gather documentation first",
                  desc: "Have your child's official diagnosis letter, therapy evaluations, insurance denial letters, and recent therapy receipts ready before applying.",
                },
                {
                  icon: Users,
                  title: "Apply to multiple grants",
                  desc: "Most foundations allow you to receive grants from multiple sources simultaneously. Apply to several at once to maximize your chances.",
                },
                {
                  icon: Brain,
                  title: "Be specific in your application",
                  desc: "Describe exactly what the funds will be used for, how it will benefit your child, and why you cannot afford it without assistance.",
                },
                {
                  icon: Heart,
                  title: "Follow up after submitting",
                  desc: "Many foundations have limited staff. A polite follow-up email 2–3 weeks after submission can help ensure your application was received.",
                },
                {
                  icon: Globe,
                  title: "Check state-specific programs",
                  desc: "Many states have Medicaid waivers, ABLE accounts, and autism-specific programs not listed here. Use the Autism Speaks Resource Guide to search by state.",
                },
                {
                  icon: Mic,
                  title: "Connect with a parent advocate",
                  desc: "Your state's Parent Training and Information Center (PTI) offers free help navigating grants, IEPs, and financial assistance programs.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Related Links */}
          <section className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl border border-teal-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Related Resources on Ability Village
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { label: "Autism Spectrum Disorder Guide", href: "/conditions/autism-spectrum-disorder", icon: Brain },
                { label: "Find Therapists & Specialists", href: "/directory", icon: Search },
                { label: "Assistive Technology", href: "/technology", icon: Accessibility },
                { label: "Parents & Families Resources", href: "/parents", icon: Baby },
                { label: "Advocates & Legal Aid", href: "/advocates", icon: Shield },
                { label: "Caregivers Support", href: "/caregivers", icon: Heart },
              ].map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex items-center gap-3 bg-white rounded-xl border border-teal-200 p-3 hover:border-teal-400 hover:shadow-sm transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-800 group-hover:text-teal-700 transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 text-gray-400 ml-auto shrink-0 group-hover:text-teal-500 transition-colors" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {/* Saved Grants Drawer */}
      <SavedGrantsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedIds={savedIds}
        onRemove={removeSave}
        onClearAll={clearSaved}
      />
    </div>
  );
}
