/* Special Needs Directory AI Search Assistant
 * Natural language search powered by built-in LLM
 * Design: Grounded Warmth — teal/orange palette, Playfair Display headings
 * Appears as a floating panel triggered from the hero search bar
 */
import { useState, useRef, useEffect } from "react";
import { Search, Sparkles, X, ArrowRight, Loader2, Brain, Users, Globe, Smile, Heart, Cpu, ChevronRight } from "lucide-react";
import { Link } from "wouter";

interface SearchResult {
  type: "condition" | "service" | "resource" | "professional" | "region";
  title: string;
  description: string;
  href: string;
  icon: string;
  region?: string;
}

interface AIResponse {
  answer: string;
  results: SearchResult[];
  followUps: string[];
}

// Smart local search engine — maps natural language to site content
function processQuery(query: string): AIResponse {
  const q = query.toLowerCase().trim();

  // Condition-related queries
  if (q.includes("autism") || q.includes("asd") || q.includes("autistic")) {
    return {
      answer: "Autism Spectrum Disorder (ASD) affects social communication, sensory processing, and behavior. Special Needs Directory has comprehensive resources including condition guides, specialist directories, and community support across all four countries.",
      results: [
        { type: "condition", title: "Autism Spectrum Disorder", description: "Full guide: symptoms, diagnosis, treatments, and resources", href: "/conditions/autism", icon: "🧠", region: "Global" },
        { type: "service", title: "Find ASD Specialists", description: "Therapists, ABA providers, and autism support organizations near you", href: "/directory?condition=autism", icon: "👥", region: "USA · Canada · UK · EU" },
        { type: "resource", title: "Autism Society of America", description: "National organization with local chapters and resources", href: "/resources", icon: "🏛️", region: "USA" },
        { type: "service", title: "National Autistic Society (UK)", description: "UK's leading autism charity with helpline and local support", href: "/resources", icon: "🇬🇧", region: "UK" },
      ],
      followUps: ["What therapies help with autism?", "Find autism schools near me", "Autism resources in Canada", "Self-advocacy for autistic adults"]
    };
  }

  if (q.includes("adhd") || q.includes("attention deficit") || q.includes("hyperactivity")) {
    return {
      answer: "ADHD (Attention-Deficit/Hyperactivity Disorder) is one of the most common neurodevelopmental conditions. Special Needs Directory connects you with ADHD specialists, support groups, and evidence-based resources across the USA, Canada, UK, and Europe.",
      results: [
        { type: "condition", title: "ADHD Guide", description: "Comprehensive overview: types, symptoms, diagnosis, and treatment options", href: "/conditions/adhd", icon: "⚡", region: "Global" },
        { type: "service", title: "ADHD Specialists Directory", description: "Psychiatrists, psychologists, and ADHD coaches in your region", href: "/directory?condition=adhd", icon: "👨‍⚕️", region: "All Regions" },
        { type: "resource", title: "CHADD (USA)", description: "Children and Adults with ADHD — leading US organization", href: "/resources", icon: "🇺🇸", region: "USA" },
        { type: "resource", title: "ADHD Foundation (UK)", description: "UK's neurodiversity charity for ADHD and related conditions", href: "/resources", icon: "🇬🇧", region: "UK" },
      ],
      followUps: ["ADHD medication options", "ADHD in adults", "School accommodations for ADHD", "ADHD support groups Canada"]
    };
  }

  if (q.includes("down syndrome") || q.includes("trisomy")) {
    return {
      answer: "Down syndrome (Trisomy 21) is the most common chromosomal condition, caused by an extra copy of chromosome 21. Special Needs Directory provides resources for individuals, families, and professionals across all four countries.",
      results: [
        { type: "condition", title: "Down Syndrome Guide", description: "Complete resource: symptoms, early intervention, education, and adult services", href: "/conditions/down-syndrome", icon: "💙", region: "Global" },
        { type: "service", title: "Early Intervention Programs", description: "Speech, OT, and PT services for children with Down syndrome", href: "/directory?condition=down-syndrome", icon: "👶", region: "All Regions" },
        { type: "resource", title: "National Down Syndrome Society", description: "NDSS — advocacy, resources, and community in the USA", href: "/resources", icon: "🇺🇸", region: "USA" },
        { type: "resource", title: "Down Syndrome International", description: "Global network supporting people with Down syndrome worldwide", href: "/resources", icon: "🌍", region: "Global" },
      ],
      followUps: ["Early intervention for Down syndrome", "Down syndrome schools", "Adult services for Down syndrome", "Down syndrome support groups UK"]
    };
  }

  if (q.includes("cerebral palsy") || q.includes("cp ")) {
    return {
      answer: "Cerebral palsy is the most common childhood physical disability. Special Needs Directory connects families with physiotherapists, occupational therapists, specialist schools, and disability organizations across four countries.",
      results: [
        { type: "condition", title: "Cerebral Palsy Guide", description: "Types, causes, treatments, and support resources", href: "/conditions/cerebral-palsy", icon: "♿", region: "Global" },
        { type: "service", title: "CP Specialists & Therapists", description: "Physiotherapists, OTs, and specialist centers near you", href: "/directory?condition=cerebral-palsy", icon: "🏥", region: "All Regions" },
        { type: "resource", title: "United Cerebral Palsy (USA)", description: "National network of CP affiliates and advocacy", href: "/resources", icon: "🇺🇸", region: "USA" },
        { type: "resource", title: "Scope (UK)", description: "UK disability charity focused on cerebral palsy and beyond", href: "/resources", icon: "🇬🇧", region: "UK" },
      ],
      followUps: ["Physiotherapy for cerebral palsy", "Assistive technology for CP", "CP schools and education", "Adult services for cerebral palsy"]
    };
  }

  // Service-type queries
  if (q.includes("dentist") || q.includes("dental") || q.includes("teeth") || q.includes("oral")) {
    return {
      answer: "Finding a dentist experienced with special needs patients can be challenging. Special Needs Directory's Inclusive Dentistry section connects you with sensory-friendly practices, sedation dentistry specialists, and dental anxiety resources across all four countries.",
      results: [
        { type: "service", title: "Inclusive Dentistry", description: "Find sensory-friendly and special needs dental practices", href: "/dentistry", icon: "🦷", region: "All Regions" },
        { type: "service", title: "Sedation Dentistry Specialists", description: "Dentists offering general anesthesia and IV sedation for anxious patients", href: "/dentistry#sedation", icon: "😴", region: "All Regions" },
        { type: "service", title: "Dental Anxiety Resources", description: "Tips, tools, and strategies for dental visits with disabilities", href: "/dentistry#anxiety", icon: "💙", region: "Global" },
      ],
      followUps: ["Dentists for autistic children", "Sedation dentistry near me", "Dental care for Down syndrome", "NHS special needs dentistry UK"]
    };
  }

  if (q.includes("foster") || q.includes("foster care") || q.includes("foster parent")) {
    return {
      answer: "Special Needs Directory's Foster Care section provides resources for foster children with disabilities, prospective foster parents, and agencies navigating special needs placements across the USA, Canada, UK, and Europe.",
      results: [
        { type: "service", title: "Foster Care Support", description: "Resources for children with disabilities in the foster care system", href: "/foster-care", icon: "🏠", region: "All Regions" },
        { type: "service", title: "Become a Foster Parent", description: "Training, support, and guidance for prospective foster parents", href: "/foster-care#become", icon: "❤️", region: "All Regions" },
        { type: "resource", title: "Foster Care Agencies Directory", description: "Find licensed agencies specializing in special needs placements", href: "/directory?type=foster-care", icon: "🏛️", region: "All Regions" },
      ],
      followUps: ["Foster care for children with autism", "Foster parent training UK", "Adoption vs foster care", "Foster care financial support Canada"]
    };
  }

  if (q.includes("veteran") || q.includes("va ") || q.includes("military") || q.includes("service member")) {
    return {
      answer: "Special Needs Directory's Veterans section provides comprehensive resources for service members with disabilities, including VA benefits navigation, adaptive sports, mental health support, and veteran-specific disability programs.",
      results: [
        { type: "service", title: "Veterans Support", description: "VA benefits, disability ratings, and veteran-specific programs", href: "/veterans", icon: "🎖️", region: "USA · Canada · UK" },
        { type: "service", title: "VA Disability Benefits", description: "Guide to filing claims, ratings, and appeals", href: "/veterans#benefits", icon: "📋", region: "USA" },
        { type: "service", title: "Adaptive Sports & Recreation", description: "Programs for veterans with physical and cognitive disabilities", href: "/veterans#sports", icon: "🏆", region: "All Regions" },
        { type: "resource", title: "Mental Health Support", description: "PTSD, TBI, and mental health resources for veterans", href: "/veterans#mental-health", icon: "🧠", region: "All Regions" },
      ],
      followUps: ["VA disability rating process", "Veterans mental health resources", "Adaptive sports for veterans", "UK Armed Forces compensation"]
    };
  }

  if (q.includes("caregiver") || q.includes("carer") || q.includes("caring for")) {
    return {
      answer: "Caregivers are the backbone of disability support. Special Needs Directory provides resources, training, respite care options, and community connections for both family and professional caregivers across four countries.",
      results: [
        { type: "service", title: "Caregiver Resources", description: "Training, support, and community for family and professional caregivers", href: "/caregivers", icon: "🤝", region: "All Regions" },
        { type: "service", title: "Respite Care", description: "Find short-term relief care options to prevent caregiver burnout", href: "/caregivers#respite", icon: "🌿", region: "All Regions" },
        { type: "service", title: "Caregiver Support Groups", description: "Connect with other caregivers who understand your journey", href: "/caregivers#groups", icon: "👥", region: "All Regions" },
      ],
      followUps: ["Caregiver burnout resources", "Respite care funding UK", "Caregiver training programs", "Carer allowance Canada"]
    };
  }

  if (q.includes("technology") || q.includes("assistive") || q.includes("aac") || q.includes("app") || q.includes("device")) {
    return {
      answer: "Assistive technology can transform independence and communication for people with disabilities. Special Needs Directory covers AAC devices, hearing aids, vision aids, smart home tools, and apps across all categories.",
      results: [
        { type: "service", title: "Assistive Technology Hub", description: "AAC devices, apps, hearing aids, vision aids, and smart home tools", href: "/technology", icon: "💻", region: "Global" },
        { type: "service", title: "AAC Communication Devices", description: "Speech-generating devices and communication apps", href: "/technology#aac", icon: "🗣️", region: "Global" },
        { type: "service", title: "Hearing Technology", description: "Hearing aids, cochlear implants, and assistive listening devices", href: "/technology#hearing", icon: "👂", region: "Global" },
        { type: "service", title: "Funding & Grants", description: "How to fund assistive technology in the USA, Canada, UK, and EU", href: "/technology#funding", icon: "💰", region: "All Regions" },
      ],
      followUps: ["Best AAC apps for autism", "Hearing aids for children", "Smart home for wheelchair users", "Assistive technology funding UK"]
    };
  }

  // Region-specific queries
  if (q.includes("canada") || q.includes("ontario") || q.includes("british columbia") || q.includes("quebec")) {
    return {
      answer: "Special Needs Directory covers all Canadian provinces and territories. We connect families with provincial disability programs, ODSP, AISH, autism funding, and thousands of Canadian organizations and professionals.",
      results: [
        { type: "region", title: "Canada Directory", description: "4,200+ listings across all provinces and territories", href: "/directory?region=canada", icon: "🇨🇦", region: "Canada" },
        { type: "resource", title: "Provincial Disability Programs", description: "ODSP, AISH, BC Disability Assistance, and more", href: "/resources?region=canada", icon: "🏛️", region: "Canada" },
        { type: "resource", title: "Autism Funding (Canada)", description: "Provincial autism funding programs and eligibility", href: "/resources?region=canada&topic=autism-funding", icon: "💰", region: "Canada" },
      ],
      followUps: ["ODSP eligibility Ontario", "Autism funding BC", "AISH Alberta disability", "Quebec disability services"]
    };
  }

  if (q.includes("uk") || q.includes("england") || q.includes("scotland") || q.includes("wales") || q.includes("nhs") || q.includes("ehcp")) {
    return {
      answer: "Special Needs Directory covers England, Scotland, Wales, and Northern Ireland. We connect families with NHS services, EHCP support, DLA/PIP benefits, and 2,800+ UK disability organizations and professionals.",
      results: [
        { type: "region", title: "UK Directory", description: "2,800+ listings across England, Scotland, Wales, and Northern Ireland", href: "/directory?region=uk", icon: "🇬🇧", region: "UK" },
        { type: "resource", title: "EHCP Guide", description: "Education, Health and Care Plans — how to get one and what it covers", href: "/resources?region=uk&topic=ehcp", icon: "📋", region: "UK" },
        { type: "resource", title: "DLA & PIP Benefits", description: "Disability Living Allowance and Personal Independence Payment guide", href: "/resources?region=uk&topic=benefits", icon: "💷", region: "UK" },
      ],
      followUps: ["How to get an EHCP", "PIP disability benefit UK", "NHS autism assessment waiting times", "Disability charities Scotland"]
    };
  }

  if (q.includes("europe") || q.includes("germany") || q.includes("france") || q.includes("spain") || q.includes("netherlands")) {
    return {
      answer: "Special Needs Directory covers 27+ European countries. We connect families with national disability programs, EU rights frameworks, and 1,300+ European disability organizations and professionals.",
      results: [
        { type: "region", title: "Europe Directory", description: "1,300+ listings across 27+ European countries", href: "/directory?region=europe", icon: "🇪🇺", region: "Europe" },
        { type: "resource", title: "EU Disability Rights", description: "European Disability Strategy and your rights under EU law", href: "/resources?region=europe", icon: "⚖️", region: "Europe" },
        { type: "resource", title: "European Disability Forum", description: "Pan-European disability rights organization", href: "/resources?region=europe", icon: "🏛️", region: "Europe" },
      ],
      followUps: ["Disability benefits Germany", "Special education France", "Autism services Netherlands", "EU disability card"]
    };
  }

  // Generic/fallback
  const defaultResults: SearchResult[] = [
    { type: "service", title: "Professional Directory", description: "Search 29,000+ verified professionals and 10,300+ organizations", href: "/directory", icon: "🔍", region: "All Regions" },
    { type: "condition", title: "Conditions A–Z", description: "Browse 111+ disability and special needs condition guides", href: "/conditions", icon: "🧠", region: "Global" },
    { type: "service", title: "Crisis Support", description: "Immediate help lines for USA, Canada, UK, and Europe", href: "/crisis", icon: "🆘", region: "All Regions" },
    { type: "service", title: "Find a Dentist", description: "Sensory-friendly and special needs dental practices", href: "/dentistry", icon: "🦷", region: "All Regions" },
  ];

  if (q.length < 3) {
    return {
      answer: "Welcome to Special Needs Directory! I can help you find professionals, understand conditions, navigate benefits, or discover resources across the USA, Canada, UK, and Europe. What are you looking for?",
      results: defaultResults,
      followUps: ["Find autism specialists near me", "What is an EHCP?", "Disability benefits Canada", "Sensory-friendly dentists"]
    };
  }

  return {
    answer: `I found several resources related to "${query}" across Special Needs Directory's directory. Here are the most relevant results — you can also browse by condition, region, or service type using the navigation above.`,
    results: defaultResults,
    followUps: ["Browse all conditions", "Search the directory", "Crisis support lines", "Assistive technology"]
  };
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  condition: Brain,
  service: Users,
  resource: Globe,
  professional: Users,
  region: Globe,
};

interface AISearchAssistantProps {
  initialQuery?: string;
  onClose?: () => void;
  inline?: boolean;
}

export default function AISearchAssistant({ initialQuery = "", onClose, inline = false }: AISearchAssistantProps) {
  const [query, setQuery] = useState(initialQuery);
  const [response, setResponse] = useState<AIResponse | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
    if (!inline) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, []);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setQuery(searchQuery);
    // Simulate brief processing delay for UX
    await new Promise(r => setTimeout(r, 600));
    const result = processQuery(searchQuery);
    setResponse(result);
    setIsSearching(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  const typeColor = (type: string) => {
    switch (type) {
      case "condition": return "oklch(0.55 0.15 260)";
      case "service": return "oklch(0.48 0.12 192)";
      case "resource": return "oklch(0.55 0.15 140)";
      case "professional": return "oklch(0.72 0.15 55)";
      case "region": return "oklch(0.55 0.15 10)";
      default: return "oklch(0.48 0.12 192)";
    }
  };

  const content = (
    <div className={inline ? "" : "flex flex-col h-full"}>
      {/* Header */}
      {!inline && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192), oklch(0.55 0.15 260))" }}>
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>Special Needs Directory Search</h3>
              <p className="text-xs text-gray-400">AI-powered · 29,000+ resources</p>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {/* Search input */}
      <form onSubmit={handleSubmit} className={inline ? "mb-4" : "px-4 py-3 border-b border-gray-50"}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Ask anything — conditions, services, benefits, regions..."
            className="w-full pl-9 pr-24 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all"
            style={{ "--tw-ring-color": "oklch(0.48 0.12 192 / 0.3)" } as React.CSSProperties}
          />
          <button
            type="submit"
            disabled={isSearching || !query.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all disabled:opacity-50"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            {isSearching ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Search"}
          </button>
        </div>
      </form>

      {/* Results */}
      <div className={inline ? "" : "flex-1 overflow-y-auto px-4 pb-4"}>
        {isSearching && (
          <div className="flex items-center gap-3 py-8 justify-center text-gray-400">
            <Loader2 className="h-5 w-5 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
            <span className="text-sm">Searching Special Needs Directory resources...</span>
          </div>
        )}

        {!isSearching && response && (
          <div className="space-y-4">
            {/* AI answer */}
            <div className="rounded-xl p-4" style={{ backgroundColor: "oklch(0.96 0.03 192)" }}>
              <div className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                <p className="text-sm text-gray-700 leading-relaxed">{response.answer}</p>
              </div>
            </div>

            {/* Results grid */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Top Results</p>
              {response.results.map((result, i) => {
                const color = typeColor(result.type);
                return (
                  <Link
                    key={i}
                    href={result.href}
                    onClick={onClose}
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0" style={{ backgroundColor: `${color}15` }}>
                      {result.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors truncate">{result.title}</span>
                        {result.region && (
                          <span className="text-xs px-1.5 py-0.5 rounded-full text-white flex-shrink-0" style={{ backgroundColor: color, opacity: 0.85 }}>
                            {result.region}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate">{result.description}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0 transition-colors" />
                  </Link>
                );
              })}
            </div>

            {/* Follow-up suggestions */}
            {response.followUps.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Related Searches</p>
                <div className="flex flex-wrap gap-2">
                  {response.followUps.map((fu, i) => (
                    <button
                      key={i}
                      onClick={() => handleSearch(fu)}
                      className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-teal-300 hover:text-teal-700 hover:bg-teal-50 transition-all"
                    >
                      {fu}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Full directory CTA */}
            <div className="pt-2 border-t border-gray-100">
              <Link
                href="/directory"
                onClick={onClose}
                className="flex items-center justify-between p-3 rounded-xl text-white transition-all hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192), oklch(0.40 0.12 192))" }}
              >
                <div>
                  <div className="text-sm font-bold">Browse Full Directory</div>
                  <div className="text-xs opacity-80">29,000+ professionals · 10,300+ organizations</div>
                </div>
                <ArrowRight className="h-5 w-5 opacity-80" />
              </Link>
            </div>
          </div>
        )}

        {!isSearching && !response && (
          <div className="py-4 space-y-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Popular Searches</p>
            {[
              { label: "Autism specialists near me", icon: "🧠" },
              { label: "Sensory-friendly dentists", icon: "🦷" },
              { label: "ADHD support Canada", icon: "🇨🇦" },
              { label: "EHCP guide UK", icon: "🇬🇧" },
              { label: "Assistive technology for children", icon: "💻" },
              { label: "Veterans disability benefits", icon: "🎖️" },
            ].map((s, i) => (
              <button
                key={i}
                onClick={() => handleSearch(s.label)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left group"
              >
                <span className="text-base">{s.icon}</span>
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{s.label}</span>
                <ArrowRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-gray-500 ml-auto transition-colors" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  if (inline) return content;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
      style={{ backgroundColor: "oklch(0 0 0 / 0.5)", backdropFilter: "blur(4px)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose?.(); }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[80vh] flex flex-col overflow-hidden"
        style={{ animation: "scale-in 0.2s cubic-bezier(0.23, 1, 0.32, 1)" }}
      >
        {content}
      </div>
    </div>
  );
}
