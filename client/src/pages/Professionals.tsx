/**
 * Professionals Directory — /professionals
 * Full-featured directory of 28,971 healthcare professionals and therapists
 * from the Ability Village directory dataset, with state selector, condition filter,
 * insurance/telehealth filters, keyword search, and pagination.
 */
import { useState, useMemo, useEffect, useId } from "react";
import { Link, useSearch } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import RecentlyViewed from "@/components/RecentlyViewed";
import { trackRecentlyViewed } from "@/lib/recentlyViewed";
import { trpc } from "@/lib/trpc";
import {
  Search, MapPin, Phone, Globe, Star, Shield, ChevronRight,
  Stethoscope, Filter, X, ChevronDown, Users, Heart, Brain,
  Baby, Accessibility, BookOpen, ExternalLink, Loader2, Award, Target, Lightbulb, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SEO from "@/components/SEO";

const US_STATES = [
  ["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],
  ["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["FL","Florida"],["GA","Georgia"],
  ["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],
  ["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],
  ["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],
  ["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],
  ["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],
  ["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],
  ["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],
  ["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"],
  ["DC","Washington D.C."],
];

const SPECIALTY_CATEGORIES = [
  { value: "", label: "All Specialties" },
  { value: "autism", label: "Autism Spectrum" },
  { value: "adhd", label: "ADHD" },
  { value: "coach", label: "Coaching" },
  { value: "speech", label: "Speech-Language" },
  { value: "occupational", label: "Occupational Therapy" },
  { value: "physical", label: "Physical Therapy" },
  { value: "behavioral", label: "Behavioral / ABA" },
  { value: "developmental", label: "Developmental Pediatrics" },
  { value: "neurologist", label: "Neurology" },
  { value: "psychiatry", label: "Psychiatry" },
  { value: "psychology", label: "Psychology" },
  { value: "social work", label: "Social Work" },
  { value: "education", label: "Special Education" },
  { value: "feeding", label: "Feeding Therapy" },
  { value: "vision", label: "Vision / Optometry" },
  { value: "hearing", label: "Audiology / Hearing" },
];

const PAGE_SIZE = 20;

function ProfessionalCard({ pro, verified }: { pro: any; verified?: boolean }) {
  const specialties: string[] = Array.isArray(pro.specialties)
    ? pro.specialties
    : typeof pro.specialties === "string"
    ? JSON.parse(pro.specialties || "[]")
    : [];

  return (
    <>
	<div className="group relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
      {verified && (
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
          <Shield className="h-3 w-3" /> Verified
        </div>
      )}
      <div className="flex items-start gap-3 mb-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white text-sm font-bold"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
          {(pro.name || "?").charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight truncate">{pro.name}</h3>
          <p className="text-xs text-gray-500 truncate">{pro.title || pro.category || "Professional"}</p>
          {pro.city && (
            <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
              <MapPin className="h-3 w-3" />
              {pro.city}{pro.state ? `, ${pro.state}` : ""}
            </p>
          )}
        </div>
      </div>

      {specialties.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {specialties.slice(0, 3).map((s: string) => (
            <span key={s} className="rounded-full bg-teal-50 px-2 py-0.5 text-xs text-teal-700">{s}</span>
          ))}
          {specialties.length > 3 && (
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">+{specialties.length - 3}</span>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-2 text-xs">
        {pro.phone && (
          <a href={`tel:${pro.phone}`} className="flex items-center gap-1 text-gray-600 hover:text-teal-700 transition-colors">
            <Phone className="h-3 w-3" /> {pro.phone}
          </a>
        )}
        {pro.website && (
          <a href={pro.website} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 text-teal-600 hover:text-teal-800 transition-colors">
            <Globe className="h-3 w-3" /> Website
          </a>
        )}
      </div>
    </div>
    </>
  );
}

export default function ProfessionalsPage() {
  const stateSelectId = useId();
  const search = useSearch();
  const query = useMemo(() => new URLSearchParams(search), [search]);
  const [selectedState, setSelectedState] = useState(() => query.get("state") || "NY");
  const [keyword, setKeyword] = useState(() => query.get("q") || "");
  const [debouncedKeyword, setDebouncedKeyword] = useState(() => query.get("q") || "");
  const [specialty, setSpecialty] = useState(() => query.get("specialty") || "");
  const [page, setPage] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  // Debounce keyword
  const handleKeywordChange = (val: string) => {
    setKeyword(val);
    clearTimeout((window as any)._proSearchTimer);
    (window as any)._proSearchTimer = setTimeout(() => {
      setDebouncedKeyword(val);
      setPage(0);
    }, 400);
  };

  const { data, isLoading } = trpc.directory.search.useQuery({
    query: debouncedKeyword || specialty || undefined,
    state: selectedState || undefined,
    type: "Professional",
    sortBy: "relevance",
    limit: PAGE_SIZE,
    offset: page * PAGE_SIZE,
  });

  const results = data?.results ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const stateLabel = US_STATES.find(([code]) => code === selectedState)?.[1] ?? selectedState;
  const specialtyLabel = SPECIALTY_CATEGORIES.find(category => category.value === specialty)?.label;
  const professionalsHref = useMemo(() => {
    const params = new URLSearchParams();
    if (selectedState) params.set("state", selectedState);
    if (specialty) params.set("specialty", specialty);
    if (debouncedKeyword) params.set("q", debouncedKeyword);
    const queryString = params.toString();
    return `/professionals${queryString ? `?${queryString}` : ""}`;
  }, [selectedState, specialty, debouncedKeyword]);
  const professionalBreadcrumbItems = [
    { name: "Directory", href: "/directory?type=Professional" },
    { name: "Professionals", href: "/professionals" },
    ...(selectedState ? [{ name: stateLabel, href: "/professionals" }] : []),
    ...(specialtyLabel ? [{ name: specialtyLabel, href: selectedState ? `/professionals?state=${encodeURIComponent(selectedState)}` : "/professionals" }] : []),
    ...(debouncedKeyword ? [{ name: `Search: ${debouncedKeyword}` }] : []),
  ];

  useEffect(() => {
    window.history.replaceState(window.history.state, "", professionalsHref);
  }, [professionalsHref]);

  useEffect(() => {
    trackRecentlyViewed({
      id: `directory:professionals:${professionalsHref}`,
      kind: "directory",
      title: specialtyLabel ? `${specialtyLabel} professionals` : "Professional finder",
      subtitle: selectedState ? stateLabel : "All locations",
      href: professionalsHref,
    });
  }, [professionalsHref, selectedState, specialtyLabel, stateLabel]);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <SEO
          title={specialtyLabel ? `${specialtyLabel} Professionals` : "Find Disability Professionals"}
          description="Find disability specialists, therapists, educators, and healthcare providers with location and specialty filters."
          url={professionalsHref}
          breadcrumbs={[
            ...professionalBreadcrumbItems.map(({ name, href }) => ({ name, url: href ?? professionalsHref })),
            { name: specialtyLabel ? `${specialtyLabel} Professionals` : "Find Disability Professionals", url: professionalsHref },
          ]}
        />
        {/* Hero */}
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <Breadcrumb variant="light" className="mb-5" items={professionalBreadcrumbItems} />
              <RecentlyViewed variant="light" excludeHref={professionalsHref} className="mb-5" />
              <div className="flex items-center gap-2 mb-3">
                <Stethoscope className="h-5 w-5 text-teal-400" />
                <span className="text-teal-300 text-sm font-semibold uppercase tracking-widest">Professional Directory</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Find a Specialist Near You
              </h1>
              <p className="text-gray-300 text-lg mb-6">
                Search 28,000+ therapists, doctors, specialists, and educators across all 50 states — filtered by condition, specialty, and location.
              </p>
              {/* Search bar */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, specialty, or keyword..."
                    value={keyword}
                    onChange={e => handleKeywordChange(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-lg"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={stateSelectId} className="text-sm font-medium text-white">State</label>
                  <select
                    id={stateSelectId}
                    value={selectedState}
                    onChange={e => { setSelectedState(e.target.value); setPage(0); }}
                    className="py-3.5 px-4 rounded-xl bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-lg min-w-[160px]"
                  >
                    <option value="">All States</option>
                    {US_STATES.map(([code, name]) => (
                      <option key={code} value={code}>{name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar filters */}
            <aside className="lg:w-56 shrink-0">
              <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sticky top-24">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Filter className="h-4 w-4" /> Filter by Specialty
                </h3>
                <div className="space-y-1">
                  {SPECIALTY_CATEGORIES.map(cat => (
                    <button
                      key={cat.value}
                      onClick={() => { setSpecialty(cat.value); setPage(0); }}
                      className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                        specialty === cat.value
                          ? "bg-teal-50 text-teal-700 font-semibold"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-2 font-medium">Looking for an organization?</p>
                  <Link href="/directory" className="text-xs text-teal-600 hover:underline flex items-center gap-1">
                    Browse Full Directory <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Results */}
            <div className="flex-1 min-w-0">
              {/* Results header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-semibold text-gray-900">
                    {isLoading ? "Searching..." : `${total.toLocaleString()} professionals`}
                    {selectedState && <span className="text-gray-500 font-normal"> in {stateLabel}</span>}
                  </h2>
                  {(keyword || specialty) && (
                    <div className="flex flex-wrap gap-2 mt-1">
                      {keyword && (
                        <span className="flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-xs text-teal-700">
                          "{keyword}"
                          <button onClick={() => { setKeyword(""); setDebouncedKeyword(""); setPage(0); }}>
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      )}
                      {specialty && (
                        <span className="flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-xs text-teal-700">
                          {SPECIALTY_CATEGORIES.find(c => c.value === specialty)?.label}
                          <button onClick={() => { setSpecialty(""); setPage(0); }}>
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="h-8 w-8 animate-spin text-teal-500" />
                </div>
              ) : results.length === 0 ? (
                <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center">
                  <Stethoscope className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-700 mb-1">No professionals found</h3>
                  <p className="text-sm text-gray-500">Try a different state or clear your filters.</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
                    {results.map((pro: any) => (
                      <ProfessionalCard key={pro.id} pro={pro} verified={pro.isVerified} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        disabled={page === 0}
                      >
                        Previous
                      </Button>
                      <span className="text-sm text-gray-500">
                        Page {page + 1} of {totalPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                        disabled={page >= totalPages - 1}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* COACHES SECTION */}
        <section className="py-14 border-t border-gray-100" style={{ backgroundColor: "oklch(0.98 0.02 192)" }}>
          <div className="container">
            {/* Sponsor Ad — planningandvision.com */}
            <a
              href="https://www.planningandvision.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group block mb-10 rounded-2xl overflow-hidden border-2 border-teal-200 hover:border-teal-400 shadow-md hover:shadow-xl transition-all"
              style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.35 0.10 210) 100%)" }}
            >
              <div className="flex flex-col sm:flex-row items-center gap-6 p-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  <Target className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex items-center gap-2 mb-1 justify-center sm:justify-start">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>FEATURED PARTNER</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Planning &amp; Vision
                  </h3>
                  <p className="text-sm text-teal-100 leading-relaxed max-w-xl">
                    Specialized coaching and life planning services for individuals with disabilities and their families. Expert guidance on future planning, goal-setting, and building a life of purpose and independence.
                  </p>
                  <p className="text-xs text-teal-300 mt-2 font-medium">planningandvision.com</p>
                </div>
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white group-hover:scale-105 transition-transform" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                    Visit Website <ExternalLink className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </a>

            {/* Coaches Section Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.48 0.12 192)" }}>Coaching Services</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Disability &amp; Special Needs Coaches
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Coaches specializing in disability support help individuals and families set goals, navigate systems, build independence, and create meaningful life plans. Unlike therapists, coaches focus on the future — what&apos;s possible, not what&apos;s wrong.
              </p>
            </div>

            {/* Coach Type Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
              {[
                { icon: Target, title: "Life Coaches", desc: "Help individuals with disabilities set and achieve personal goals, build self-confidence, and create a vision for their future. Work on independence, relationships, and quality of life.", tags: ["Goal Setting", "Independence", "Self-Advocacy"], color: "oklch(0.48 0.12 192)" },
                { icon: TrendingUp, title: "Career & Employment Coaches", desc: "Support job seekers with disabilities in identifying career paths, preparing for interviews, navigating workplace accommodations, and building professional skills.", tags: ["Job Search", "ADA Accommodations", "Resume"], color: "oklch(0.55 0.15 140)" },
                { icon: Brain, title: "ADHD Coaches", desc: "Specialized coaching for individuals with ADHD — executive function skills, time management, organization, and strategies for school, work, and daily life.", tags: ["Executive Function", "Time Management", "Focus"], color: "oklch(0.60 0.15 260)" },
                { icon: Award, title: "Autism Coaches", desc: "Support autistic individuals in developing social skills, navigating sensory challenges, building routines, and achieving personal and professional goals.", tags: ["Social Skills", "Sensory", "Routines"], color: "oklch(0.55 0.15 30)" },
                { icon: Lightbulb, title: "Parent Coaches", desc: "Guide parents of children with disabilities through IEP processes, behavior strategies, self-care, and building a sustainable caregiving approach.", tags: ["IEP Support", "Behavior", "Caregiver Wellbeing"], color: "oklch(0.72 0.15 55)" },
                { icon: Heart, title: "Transition Coaches", desc: "Specialize in supporting young adults with disabilities through the transition from school to adult life — college, employment, independent living, and community participation.", tags: ["School to Adult", "College", "Independent Living"], color: "oklch(0.55 0.20 27)" },
              ].map(({ icon: Icon, title, desc, tags, color }) => (
                <div key={title} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${color}20` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">{desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${color}15`, color }}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Coaching vs Therapy */}
            <div className="rounded-2xl border border-teal-200 bg-white p-6 mb-8">
              <h3 className="font-bold text-gray-900 text-lg mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Coaching vs. Therapy: What&apos;s the Difference?</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Coaching</h4>
                  <ul className="space-y-2">
                    {["Focuses on the present and future", "Goal-oriented and action-based", "Builds on strengths and possibilities", "Does not diagnose or treat conditions", "Often not covered by insurance", "Sessions are forward-looking and practical"].map(item => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-600"><span className="text-green-500 mt-0.5">✓</span>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Therapy</h4>
                  <ul className="space-y-2">
                    {["Focuses on past experiences and healing", "Addresses mental health conditions", "Diagnoses and treats disorders", "Licensed and regulated by state boards", "Often covered by insurance or Medicaid", "Sessions may explore trauma and emotions"].map(item => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-600"><span className="text-blue-500 mt-0.5">✓</span>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Find a Coach CTA */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
              <div>
                <h3 className="font-bold text-white text-lg mb-1">Looking for a Disability Coach?</h3>
                <p className="text-teal-100 text-sm">Search our directory for coaches specializing in disability and special needs support, or visit our featured partner Planning &amp; Vision.</p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <Link href="/directory?category=coach">
                  <Button className="text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Search Coaches</Button>
                </Link>
                <a href="https://www.planningandvision.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10">Planning &amp; Vision</Button>
                </a>
              </div>
            </div>
            {/* Submit Coaching Profile CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl border-2 mt-4" style={{ borderColor: "oklch(0.88 0.04 192)", backgroundColor: "oklch(0.97 0.02 192)" }}>
              <div>
                <h3 className="font-bold text-gray-900 text-base mb-0.5">Are you a disability coach or life planner?</h3>
                <p className="text-gray-600 text-sm">List your coaching practice on Ability Village and connect with families who need your expertise. Free to submit.</p>
              </div>
              <Link href="/submit-organization?category=Coaching" className="flex-shrink-0">
                <Button style={{ backgroundColor: "oklch(0.72 0.15 55)" }} className="text-white whitespace-nowrap">
                  Submit Your Coaching Profile
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 border-t border-gray-100">
          <div className="container text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Are you a professional?
            </h2>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
              Join 28,000+ professionals listed on Ability Village and connect with families who need your expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/list-your-practice">
                <Button style={{ backgroundColor: "oklch(0.48 0.12 192)" }} className="text-white">
                  List Your Practice
                </Button>
              </Link>
              <Link href="/claim-listing">
                <Button variant="outline">Claim Your Listing</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
