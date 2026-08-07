/**
 * Professionals Directory — /professionals
 * Full-featured directory of 28,971 healthcare professionals and therapists
 * from the specialneeds.help database, with state selector, condition filter,
 * insurance/telehealth filters, keyword search, and pagination.
 */
import { useState, useMemo } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import {
  Search, MapPin, Phone, Globe, Star, Shield, ChevronRight,
  Stethoscope, Filter, X, ChevronDown, Users, Heart, Brain,
  Baby, Accessibility, BookOpen, ExternalLink, Loader2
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
    <SEO title="Find Professionals — Ability Village" description="Find verified disability specialists, therapists, educators, and healthcare providers near you." url="/professionals" />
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
  const [selectedState, setSelectedState] = useState("NY");
  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [specialty, setSpecialty] = useState("");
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

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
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
              <div className="flex flex-col sm:flex-row gap-3">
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
                <select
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
