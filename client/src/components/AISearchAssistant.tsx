/* Ability Village AI Search Assistant — LLM-powered
 * Uses the aiSearch.search tRPC procedure for real AI responses
 * Shows redirect cards, tracks queries in DB
 */
import { useState, useRef, useEffect } from "react";
import { Search, Sparkles, X, ArrowRight, Loader2, Brain, Users, Globe, Heart, Wrench, Map, DollarSign, GraduationCap, Home, Scale, Smile, Cpu, CalendarDays, MessageCircle, Newspaper } from "lucide-react";
import { Link, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import type { LucideIcon } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

interface SearchResult {
  title: string;
  description: string;
  href: string;
  type: "condition" | "hub" | "tool" | "resource" | "planning" | "directory" | "article" | "event" | "community";
}

interface AIResponse {
  answer: string;
  results: SearchResult[];
  followUps: string[];
}

const TYPE_CONFIG: Record<string, { icon: LucideIcon; color: string; bg: string; label: string }> = {
  condition: { icon: Brain, color: "oklch(0.48 0.12 192)", bg: "oklch(0.94 0.04 192)", label: "Condition" },
  hub: { icon: Users, color: "oklch(0.55 0.15 140)", bg: "oklch(0.94 0.04 140)", label: "Hub" },
  tool: { icon: Wrench, color: "oklch(0.72 0.15 55)", bg: "oklch(0.97 0.04 55)", label: "Tool" },
  resource: { icon: Globe, color: "oklch(0.55 0.15 260)", bg: "oklch(0.94 0.04 260)", label: "Resource" },
  planning: { icon: Map, color: "oklch(0.65 0.15 10)", bg: "oklch(0.97 0.04 10)", label: "Planning" },
  directory: { icon: Globe, color: "oklch(0.48 0.12 192)", bg: "oklch(0.94 0.04 192)", label: "Directory" },
  article: { icon: Newspaper, color: "oklch(0.55 0.15 260)", bg: "oklch(0.94 0.04 260)", label: "Article" },
  event: { icon: CalendarDays, color: "oklch(0.65 0.15 10)", bg: "oklch(0.97 0.04 10)", label: "Event" },
  community: { icon: MessageCircle, color: "oklch(0.55 0.15 140)", bg: "oklch(0.94 0.04 140)", label: "Community" },
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export default function AISearchAssistant({ isOpen, onClose, initialQuery = "" }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [response, setResponse] = useState<AIResponse | null>(null);
  const [location] = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);
  const hasSearched = useRef(false);

  const searchMutation = trpc.aiSearch.search.useMutation({
    onSuccess: (data) => {
      setResponse(data as AIResponse);
    },
    onError: () => {
      setResponse({
        answer: "I'm having trouble connecting right now. Please try again in a moment, or browse our resources directly.",
        results: [
          { title: "Conditions A–Z", description: "Browse 120+ disability conditions", href: "/conditions", type: "condition" },
          { title: "Professional Directory", description: "Find specialists near you", href: "/directory", type: "directory" },
          { title: "Funding & Benefits", description: "SSI, Medicaid, ABLE accounts", href: "/funding", type: "hub" },
        ],
        followUps: ["What benefits does my child qualify for?", "How do I get an IEP?", "Find autism specialists near me"],
      });
    },
  });

  const handleSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setResponse(null);
    searchMutation.mutate({
      query: trimmed,
      sourcePage: location || "home",
      sessionId: sessionStorage.getItem("av_session_id") || undefined,
    });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      if (initialQuery && !hasSearched.current) {
        hasSearched.current = true;
        setQuery(initialQuery);
        handleSearch(initialQuery);
      }
    } else {
      hasSearched.current = false;
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[80vh] w-full max-w-2xl gap-0 overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl sm:max-w-2xl"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          inputRef.current?.focus();
        }}
        onEscapeKeyDown={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
            <Sparkles className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
          </div>
          <div className="flex-1">
            <DialogTitle className="text-base font-bold text-gray-950">Ask Anything</DialogTitle>
            <p className="text-xs text-gray-500">AI-powered search across all of Ability Village</p>
          </div>
          <DialogClose asChild>
            <button className="rounded-lg p-2 text-gray-700 outline-none transition-colors hover:bg-gray-100 focus-visible:ring-4 focus-visible:ring-teal-700/30" aria-label="Close Ask Anything and return to the page">
            <X className="h-4 w-4 text-gray-500" />
            </button>
          </DialogClose>
        </div>

        <DialogDescription className="sr-only">Search Ability Village resources. Press Escape or use Close to return to the page.</DialogDescription>

        {/* Search input */}
        <div className="px-5 py-4 border-b border-gray-100">
          <form onSubmit={(e) => { e.preventDefault(); handleSearch(query); }} className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. 'My child was just diagnosed with autism, where do I start?'"
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              disabled={!query.trim() || searchMutation.isPending}
              className="px-4 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all hover:opacity-90"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              {searchMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
            </button>
          </form>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">For your privacy, do not include names, addresses, account details, or medical records. Ability Village administrators may review search questions privately to improve guides and resources; searches never publish content automatically.</p>
          <p className="mt-2 text-sm font-medium text-gray-700">Press Escape or use Close to return to the page.</p>
        </div>

        {/* Results */}
        <div className="overflow-y-auto" style={{ maxHeight: "calc(80vh - 160px)" }}>
          {searchMutation.isPending && (
            <div className="flex flex-col items-center justify-center py-12 gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center animate-pulse" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                <Sparkles className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <p className="text-sm text-gray-500">Searching Ability Village...</p>
            </div>
          )}

          {response && (
            <div className="px-5 py-4 space-y-5">
              {/* AI Answer */}
              <div className="p-4 rounded-xl" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    <Sparkles className="h-3.5 w-3.5 text-white" />
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{response.answer}</p>
                </div>
              </div>

              {/* Redirect cards */}
              {response.results.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Relevant Pages</p>
                  <div className="grid grid-cols-1 gap-2">
                    {response.results.map((result, i) => {
                      const config = TYPE_CONFIG[result.type] || TYPE_CONFIG.resource;
                      const Icon = config.icon;
                      return (
                        <Link
                          key={i}
                          href={result.href}
                          onClick={onClose}
                          className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all group"
                        >
                          <div className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: config.bg }}>
                            <Icon className="h-4 w-4" style={{ color: config.color }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-semibold text-gray-900 truncate">{result.title}</p>
                              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: config.bg, color: config.color }}>
                                {config.label}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 truncate">{result.description}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0 transition-colors" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Follow-up suggestions */}
              {response.followUps.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">You might also ask</p>
                  <div className="flex flex-wrap gap-2">
                    {response.followUps.map((q, i) => (
                      <button
                        key={i}
                        onClick={() => { setQuery(q); handleSearch(q); }}
                        className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-teal-300 hover:text-teal-700 hover:bg-teal-50 transition-colors text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Empty state — show quick topic buttons */}
          {!searchMutation.isPending && !response && (
            <div className="px-5 py-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Popular topics</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Benefits & Funding", q: "What financial benefits are available for my child with a disability?", icon: DollarSign },
                  { label: "IEP & School Rights", q: "How do I get an IEP for my child?", icon: GraduationCap },
                  { label: "Find a Specialist", q: "How do I find a therapist or specialist near me?", icon: Users },
                  { label: "After I'm Gone", q: "How do I plan for my child's future after I die?", icon: Heart },
                  { label: "Housing Options", q: "What housing options are available for adults with disabilities?", icon: Home },
                  { label: "Legal Rights", q: "What are my child's disability rights at school?", icon: Scale },
                  { label: "Veterans Benefits", q: "What VA disability benefits am I entitled to?", icon: Smile },
                  { label: "Foster Care", q: "How do I become a foster parent for a child with disabilities?", icon: Cpu },
                  { label: "Postpartum Support", q: "I need postpartum mental health support, including Postpartum Support International.", icon: Heart },
                ].map(({ label, q, icon: Icon }) => (
                  <button
                    key={label}
                    onClick={() => { setQuery(q); handleSearch(q); }}
                    className="flex items-center gap-2 p-3 rounded-xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50 transition-all text-left group"
                  >
                    <Icon className="h-4 w-4 text-gray-400 group-hover:text-teal-600 flex-shrink-0" />
                    <span className="text-xs text-gray-600 group-hover:text-teal-700 font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
