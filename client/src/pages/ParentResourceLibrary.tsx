/* Ability Village — Parent Resource Library
   Aggregates all downloadable guides, resource packs, and printable tools in one place
*/
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Download, Printer, ExternalLink, BookOpen, FileText, Star, ChevronRight, Search, Filter } from "lucide-react";
import { useId, useState } from "react";
import { ResourceReviewMeta } from "@/components/ResourceReviewMeta";

const TEAL = "oklch(0.48 0.12 192)";
const ORANGE = "oklch(0.72 0.15 55)";

type ResourceItem = {
  title: string;
  description: string;
  href: string;
  type: "resource-pack" | "guide" | "tool" | "checklist";
  category: string;
  tags: string[];
  printable: boolean;
  downloadable: boolean;
  featured?: boolean;
};

const RESOURCES: ResourceItem[] = [
  // Resource Packs
  { title: "Veterans Resource Pack", description: "VA benefits, key contacts (Veterans Crisis Line, DAV, VFW), and a benefits checklist. Ideal for veterans and their families.", href: "/veterans/resource-pack", type: "resource-pack", category: "Veterans", tags: ["veterans", "benefits", "VA"], printable: true, downloadable: true, featured: true },
  { title: "Foster Care Resource Pack", description: "Stipend ranges, Medicaid, legal rights, and key contacts for prospective and current foster parents.", href: "/foster-care/resource-pack", type: "resource-pack", category: "Foster Care", tags: ["foster care", "Medicaid", "legal"], printable: true, downloadable: true, featured: true },
  { title: "Parents Resource Pack", description: "SSI, Medicaid waivers, ABLE accounts, IEP rights, and key contacts for newly diagnosed families.", href: "/parents/resource-pack", type: "resource-pack", category: "Parents", tags: ["parents", "SSI", "IEP", "ABLE"], printable: true, downloadable: true, featured: true },
  { title: "Caregivers Resource Pack", description: "FMLA, Medicaid self-direction, respite care options, and caregiver tax benefits.", href: "/caregivers/resource-pack", type: "resource-pack", category: "Caregivers", tags: ["caregivers", "FMLA", "respite"], printable: true, downloadable: true },
  { title: "Self-Advocates Resource Pack", description: "Rights, employment, housing, healthcare, and voting resources for self-advocates.", href: "/self-advocates/resource-pack", type: "resource-pack", category: "Self-Advocates", tags: ["self-advocates", "rights", "employment"], printable: true, downloadable: true },
  { title: "Advocates & Legal Resource Pack", description: "IEP advocacy, ADA, disability rights law, and legal aid resources.", href: "/advocates/resource-pack", type: "resource-pack", category: "Advocates", tags: ["advocates", "ADA", "legal", "IEP"], printable: true, downloadable: true },
  { title: "Assistive Technology Resource Pack", description: "AAC devices, hearing aids, vision aids, apps, and funding sources for AT.", href: "/technology/resource-pack", type: "resource-pack", category: "Assistive Technology", tags: ["AT", "AAC", "hearing", "vision"], printable: true, downloadable: true },
  { title: "Housing Resource Pack", description: "Section 8, supported living, group homes, aging out, and housing modifications.", href: "/housing/resource-pack", type: "resource-pack", category: "Housing", tags: ["housing", "Section 8", "supported living"], printable: true, downloadable: true },
  { title: "Education Resource Pack", description: "Key education rights, IEP checklist, 504 plan overview, and early intervention contacts.", href: "/education/resource-pack", type: "resource-pack", category: "Education", tags: ["education", "IEP", "504", "early intervention"], printable: true, downloadable: true },
  { title: "Dentistry Resource Pack", description: "Finding sensory-friendly dentists, sedation options, insurance tips, and oral health resources.", href: "/dentistry/resource-pack", type: "resource-pack", category: "Dentistry", tags: ["dentistry", "sensory", "insurance"], printable: true, downloadable: true },
  // Guides
  { title: "School Options Parent Guide", description: "A Supportive Minds™ guide to 19 school types, ABA therapy questions, red flags, and a step-by-step decision process.", href: "/education/school-options-guide", type: "guide", category: "Education", tags: ["education", "school", "ABA", "IEP"], printable: true, downloadable: true, featured: true },
  { title: "Medical vs. Educational Disability Parent Guide", description: "Understand diagnosis, IEP eligibility, Section 504, and the next school-support conversation for your child.", href: "/guides/medical-vs-educational-disability", type: "guide", category: "Education", tags: ["education", "IEP", "504", "diagnosis", "parents"], printable: true, downloadable: true, featured: true },
  { title: "Planning Ahead for Your Child with a Disability", description: "Special Needs Trusts, Letter of Intent, guardianship, ABLE accounts, housing waitlists, and sibling planning.", href: "/planning-ahead", type: "guide", category: "Future Planning", tags: ["planning", "SNT", "guardianship", "ABLE"], printable: false, downloadable: false, featured: true },
  { title: "Letter of Intent Builder", description: "Interactive step-by-step form where parents fill in their child's daily routines, medical info, and preferences, then download as PDF.", href: "/letter-of-intent", type: "tool", category: "Future Planning", tags: ["planning", "letter of intent", "PDF"], printable: true, downloadable: true },
  { title: "Future Care Plan", description: "Comprehensive future care planning tools — assessment, care circle, navigator, and dashboard.", href: "/future-care-plan", type: "tool", category: "Future Planning", tags: ["planning", "care plan", "future"], printable: false, downloadable: false },
  { title: "IEP Meeting Prep Wizard", description: "Step-by-step wizard to help parents prepare for IEP meetings with questions, goals, and talking points.", href: "/iep-prep", type: "tool", category: "Education", tags: ["IEP", "education", "meeting prep"], printable: true, downloadable: false },
  { title: "Rate My IEP AI Analyzer", description: "Upload your IEP and get AI-powered feedback on strengths, gaps, and specific improvements.", href: "/iep-analyzer", type: "tool", category: "Education", tags: ["IEP", "AI", "education"], printable: false, downloadable: false },
  { title: "Benefits Eligibility Calculator", description: "Answer a few questions to see which federal and state disability benefits your family may qualify for.", href: "/benefits-calculator", type: "tool", category: "Benefits", tags: ["benefits", "SSI", "Medicaid", "ABLE"], printable: false, downloadable: false },
  { title: "Benefits Appeal-Readiness Toolkit", description: "Prepare a decision notice, deadline, records, questions, and next steps before requesting an official review. Saves only in your browser and prints cleanly.", href: "/benefits/appeal-readiness", type: "tool", category: "Benefits", tags: ["benefits", "appeal", "deadline", "advocacy", "printable"], printable: true, downloadable: false, featured: true },
  { title: "Appointment Preparation Worksheet", description: "Privately organize questions, access needs, records, medications, and follow-up steps before a medical, therapy, dental, school, benefits, or provider visit. Saves only in your browser.", href: "/tools/appointment-preparation", type: "tool", category: "Healthcare", tags: ["appointment", "healthcare", "therapy", "benefits", "printable"], printable: true, downloadable: false, featured: true },
  { title: "Transition Planning Timeline", description: "Age-by-age timeline of key transition milestones from school to adult life for people with disabilities.", href: "/transition-timeline", type: "tool", category: "Education", tags: ["transition", "education", "adult life"], printable: true, downloadable: false },
  { title: "My Disability Toolkit", description: "5-question onboarding quiz that builds a personalized toolkit of resources based on your situation.", href: "/toolkit", type: "tool", category: "Getting Started", tags: ["toolkit", "personalized", "getting started"], printable: false, downloadable: false },
  { title: "Condition Comparison Tool", description: "Compare two conditions side-by-side across symptoms, treatments, financial benefits, and school rights.", href: "/compare", type: "tool", category: "Conditions", tags: ["conditions", "comparison", "symptoms"], printable: false, downloadable: false },
  { title: "Spanish Hub — Recursos en Español", description: "20+ conditions and key resources available in Spanish for Spanish-speaking families.", href: "/es", type: "guide", category: "International", tags: ["Spanish", "international", "recursos"], printable: false, downloadable: false },
  { title: "Crisis Playbook", description: "Step-by-step crisis response guide for disability-related emergencies, mental health crises, and safety planning.", href: "/crisis-playbook", type: "checklist", category: "Crisis & Safety", tags: ["crisis", "safety", "mental health"], printable: true, downloadable: false },
  { title: "Questions to Ask a Dentist", description: "Compare up to 3 dental offices side-by-side — covering services, sedation, Medicaid, and sensory accommodations. Answers auto-saved in your browser.", href: "/dentistry/sensory-friendly", type: "checklist", category: "Dentistry", tags: ["dentistry", "checklist", "sensory", "Medicaid"], printable: true, downloadable: false, featured: true },
  { title: "Questions to Ask a School", description: "Evaluate schools for a child with special needs — IEP experience, inclusion model, related services, staff training, and more. Compare up to 3 schools.", href: "/education/school-questions-checklist", type: "checklist", category: "Education", tags: ["education", "school", "IEP", "checklist"], printable: true, downloadable: false },
  { title: "Condition Resource Packs", description: "Downloadable one-page summaries for 120+ conditions with key facts, financial benefits, and therapy resources.", href: "/conditions", type: "resource-pack", category: "Conditions", tags: ["conditions", "resource pack", "printable"], printable: true, downloadable: true },
  { title: "Getting Started: Your First Support Steps", description: "A calm first path after a new diagnosis or major change in support needs, with links to the right next guide or tool.", href: "/guides/getting-started", type: "guide", category: "Getting Started", tags: ["new diagnosis", "parents", "first steps"], printable: true, downloadable: false, featured: true },
  { title: "How to Use Ability Village", description: "Learn how to use the directory, condition guides, hubs, community tools, and privacy-aware support resources.", href: "/guides/using-ability-village", type: "guide", category: "Getting Started", tags: ["site guide", "directory", "resources"], printable: true, downloadable: false },
  { title: "Legal & Advocacy Navigator", description: "Navigate ADA, IDEA, Section 504, record preparation, advocacy pathways, and official elected-representative lookup.", href: "/advocates/legal-navigator", type: "guide", category: "Advocates", tags: ["legal", "ADA", "IDEA", "504"], printable: true, downloadable: false, featured: true },
  { title: "Taxes, Credits & Records", description: "Organize records and prepare focused disability-related tax questions with official IRS resources.", href: "/guides/taxes-credits-records", type: "guide", category: "Benefits", tags: ["taxes", "records", "EITC", "benefits"], printable: true, downloadable: false },
  { title: "Communication Choices Guide", description: "AAC, communication access, independent expression, and evidence-aware questions about spelling methods.", href: "/guides/communication-choices", type: "guide", category: "Assistive Technology", tags: ["AAC", "communication", "S2C", "RPM"], printable: true, downloadable: false },
  { title: "Behavioral & Developmental Assessments", description: "Prepare for developmental monitoring, screening, evaluations, reports, and next-step conversations.", href: "/education/evaluations-assessments", type: "guide", category: "Parents", tags: ["assessment", "screening", "development"], printable: true, downloadable: false },
  { title: "Community Health Centers & Low-Cost Care", description: "Find accessible local health centers and prepare for primary-care, specialty, and referral conversations.", href: "/guides/community-health-centers", type: "guide", category: "Healthcare", tags: ["health centers", "low cost care", "referrals"], printable: true, downloadable: false },
  { title: "Readiness for Work, Career & Military Life", description: "Cross-link transition, vocational, employment, self-advocacy, and Veteran readiness resources.", href: "/employment/readiness", type: "guide", category: "Employment", tags: ["career", "vocational", "Veterans", "employment"], printable: true, downloadable: false },
  { title: "Canada & UK Rights and Benefits", description: "Country-specific official starting points for disability rights, benefits, tax, and support pathways in Canada and the United Kingdom.", href: "/guides/international-rights", type: "guide", category: "International", tags: ["Canada", "UK", "rights", "benefits"], printable: true, downloadable: false, featured: true },
  { title: "Men’s Health Resource Hub", description: "Accessible health-care preparation, wellbeing, life transitions, crisis support, and local professional discovery.", href: "/mens-health", type: "guide", category: "Healthcare", tags: ["men", "health", "accessibility", "crisis"], printable: true, downloadable: false, featured: true },
  { title: "Women’s Health Resource Hub", description: "Accessible health-care preparation, preventive-care conversations, autonomy, safety planning, crisis support, and local discovery.", href: "/womens-health", type: "guide", category: "Healthcare", tags: ["women", "health", "accessibility", "crisis"], printable: true, downloadable: false, featured: true },
];

const CATEGORIES = ["All", ...Array.from(new Set(RESOURCES.map(r => r.category))).sort()];
const TYPE_LABELS: Record<ResourceItem["type"], string> = {
  "resource-pack": "Resource Pack",
  "guide": "Guide",
  "tool": "Interactive Tool",
  "checklist": "Checklist",
};
const TYPE_COLORS: Record<ResourceItem["type"], string> = {
  "resource-pack": "oklch(0.48 0.12 192)",
  "guide": "oklch(0.55 0.16 80)",
  "tool": "oklch(0.72 0.15 55)",
  "checklist": "oklch(0.60 0.15 140)",
};

export default function ParentResourceLibrary() {
  const typeFilterId = useId();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState<string>("All");

  const filtered = RESOURCES.filter(r => {
    const matchesSearch = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase()) || r.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = activeCategory === "All" || r.category === activeCategory;
    const matchesType = activeType === "All" || r.type === activeType;
    return matchesSearch && matchesCategory && matchesType;
  });

  const featured = RESOURCES.filter(r => r.featured);

  return (
    <>
      <SEO
        title="Parent Resource Library — Guides & Tools"
        description="All downloadable guides, printable resource packs, and interactive tools for parents, caregivers, veterans, and self-advocates with disabilities — in one place."
        url="https://abilityvillage.com/resources/parent-library"
        keywords="disability resource packs, parent guides, IEP resources, printable disability tools, special needs planning"
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.98 0.01 192)" }}>

        {/* Hero */}
        <div className="py-12" style={{ background: `linear-gradient(135deg, oklch(0.22 0.08 192) 0%, oklch(0.28 0.10 240) 100%)` }}>
          <div className="container max-w-5xl">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: ORANGE }} />
              <span className="text-sm font-semibold uppercase tracking-widest text-orange-300">Free Resources</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Parent Resource Library
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mb-6">
              Every guide, resource pack, checklist, and interactive tool on Ability Village — organized in one place. All free. All printable where noted.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-white/70">
              <span className="flex items-center gap-1.5"><FileText className="h-4 w-4 text-teal-300" /> {RESOURCES.filter(r => r.type === "resource-pack").length} Resource Packs</span>
              <span className="flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-orange-300" /> {RESOURCES.filter(r => r.type === "guide").length} Guides</span>
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-yellow-300" /> {RESOURCES.filter(r => r.type === "tool").length} Interactive Tools</span>
              <span className="flex items-center gap-1.5"><Printer className="h-4 w-4 text-green-300" /> {RESOURCES.filter(r => r.printable).length} Printable</span>
            </div>
          </div>
        </div>

        <div className="container max-w-5xl py-10">

          {/* Featured */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: ORANGE }} />
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Most Popular Resources</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featured.map(r => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="group flex flex-col bg-white rounded-2xl border-2 p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
                  style={{ borderColor: TYPE_COLORS[r.type] + "40" }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: TYPE_COLORS[r.type] }}>{TYPE_LABELS[r.type]}</span>
                    <div className="flex gap-1">
                      {r.printable && <span title="Printable" className="text-green-600"><Printer className="h-3.5 w-3.5" /></span>}
                      {r.downloadable && <span title="Downloadable" className="text-blue-600"><Download className="h-3.5 w-3.5" /></span>}
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-2 leading-snug group-hover:text-gray-700" style={{ fontFamily: "'Playfair Display', serif" }}>{r.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed flex-1">{r.description}</p>
                  <div className="mt-3 min-h-4">{r.featured && <ResourceReviewMeta compact />}</div>
                  <div className="flex items-center gap-1 mt-3 text-xs font-semibold" style={{ color: TYPE_COLORS[r.type] }}>
                    Open <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Search + Filters */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm mb-8">
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search resources, guides, tools..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                  style={{ "--tw-ring-color": TEAL } as React.CSSProperties}
                />
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor={typeFilterId} className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Resource type
                </label>
                <select
                  id={typeFilterId}
                  value={activeType}
                  onChange={e => setActiveType(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none"
                >
                  <option value="All">All Types</option>
                  {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                  style={{
                    backgroundColor: activeCategory === cat ? TEAL : "oklch(0.96 0.01 192)",
                    color: activeCategory === cat ? "white" : "oklch(0.40 0.08 192)",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-gray-500">{filtered.length} resource{filtered.length !== 1 ? "s" : ""} found</span>
            {(search || activeCategory !== "All" || activeType !== "All") && (
              <button onClick={() => { setSearch(""); setActiveCategory("All"); setActiveType("All"); }} className="text-xs font-semibold text-gray-500 hover:text-gray-700 underline">Clear filters</button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <Search className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No resources match your search. Try different keywords or clear the filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(r => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="group flex flex-col bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: TYPE_COLORS[r.type] }}>{TYPE_LABELS[r.type]}</span>
                    <div className="flex gap-1">
                      {r.printable && <span title="Printable" className="text-green-600"><Printer className="h-3.5 w-3.5" /></span>}
                      {r.downloadable && <span title="Downloadable" className="text-blue-600"><Download className="h-3.5 w-3.5" /></span>}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 mb-1">{r.category}</span>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5 leading-snug group-hover:text-gray-700">{r.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed flex-1 line-clamp-3">{r.description}</p>
                  <div className="flex items-center gap-1 mt-3 text-xs font-semibold" style={{ color: TYPE_COLORS[r.type] }}>
                    Open <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 rounded-2xl p-8 text-center" style={{ background: `linear-gradient(135deg, oklch(0.22 0.08 192) 0%, oklch(0.28 0.10 240) 100%)` }}>
            <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Can't find what you need?</h3>
            <p className="text-white/80 text-sm mb-5 max-w-md mx-auto">Use our AI-powered search to find resources, conditions, and professionals across the entire Ability Village site.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: ORANGE }}>
              <Star className="h-4 w-4" /> Ask AI Anything
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
