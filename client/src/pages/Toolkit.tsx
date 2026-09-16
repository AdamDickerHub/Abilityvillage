/* My Disability Toolkit — 5-question onboarding quiz + personalized resource dashboard
 * Stores answers in localStorage so returning users skip the quiz
 */
import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useLocalDraft } from "@/hooks/useLocalDraft";
import { conditions } from "@/data/conditions";
import {
  ChevronLeft, ChevronRight, ArrowRight, RotateCcw, CheckCircle,
  DollarSign, GraduationCap, Home as HomeIcon, Heart,
  Users, Medal, Baby, HandHeart, UserCheck, Cpu, Scale,
  BookOpen, LifeBuoy, ClipboardList, Wrench
} from "lucide-react";

const STORAGE_KEY = "abilityhub_toolkit";
const DRAFT_KEY = "abilityhub_toolkit_draft";

interface ToolkitAnswers {
  role: string;
  condition: string;
  ageGroup: string;
  country: string;
  topNeed: string;
}

type ToolkitDraft = { answers: Partial<ToolkitAnswers>; step: number };
const EMPTY_DRAFT: ToolkitDraft = { answers: {}, step: 1 };

const isToolkitDraft = (value: unknown): value is ToolkitDraft => {
  if (!value || typeof value !== "object") return false;
  const draft = value as Partial<ToolkitDraft>;
  return typeof draft.step === "number" && draft.step >= 1 && draft.step <= 5 && typeof draft.answers === "object" && draft.answers !== null;
};

// ── Quiz questions ────────────────────────────────────────────────────────────

const ROLES = [
  { value: "parent", label: "Parent / Guardian", icon: "👨‍👩‍👧" },
  { value: "caregiver", label: "Family Caregiver", icon: "🤲" },
  { value: "self", label: "Self-Advocate", icon: "✊" },
  { value: "professional", label: "Professional / Therapist", icon: "🩺" },
  { value: "veteran", label: "Veteran", icon: "🎖️" },
  { value: "foster", label: "Foster Parent", icon: "🏠" },
  { value: "educator", label: "Educator", icon: "📚" },
  { value: "advocate", label: "Advocate / Social Worker", icon: "⚖️" },
];

const AGE_GROUPS = [
  { value: "0-3", label: "0–3 (Early Intervention)" },
  { value: "3-12", label: "3–12 (School Age)" },
  { value: "13-17", label: "13–17 (Transition Age)" },
  { value: "18-25", label: "18–25 (Young Adult)" },
  { value: "26-64", label: "26–64 (Adult)" },
  { value: "65+", label: "65+ (Senior)" },
  { value: "myself", label: "Myself (any age)" },
];

const COUNTRIES = [
  { value: "usa", label: "🇺🇸 United States" },
  { value: "canada", label: "🇨🇦 Canada" },
  { value: "uk", label: "🇬🇧 United Kingdom" },
  { value: "europe", label: "🇪🇺 Europe" },
  { value: "australia", label: "🇦🇺 Australia" },
  { value: "other", label: "🌍 Other Country" },
];

const TOP_NEEDS = [
  { value: "funding", label: "💰 Financial Help & Benefits" },
  { value: "school", label: "🎓 School Rights & IEP" },
  { value: "therapy", label: "🩺 Finding Therapists" },
  { value: "housing", label: "🏠 Housing & Independent Living" },
  { value: "legal", label: "⚖️ Legal Rights & Advocacy" },
  { value: "community", label: "🤝 Support Groups & Community" },
  { value: "planning", label: "📋 Future Planning" },
  { value: "crisis", label: "🆘 Crisis Support" },
];

// ── Recommendation engine ─────────────────────────────────────────────────────

interface Recommendation {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  badge?: string;
  priority: number;
}

function buildRecommendations(answers: ToolkitAnswers): Recommendation[] {
  const recs: Recommendation[] = [];
  const { role, ageGroup, country, topNeed, condition } = answers;

  // Always include condition page if set
  if (condition) {
    const c = conditions.find(x => x.slug === condition);
    if (c) {
      recs.push({ title: `${c.name} Hub`, description: `Full guide: symptoms, treatments, financial benefits, school rights, FAQ, and therapy guide for ${c.name}.`, href: `/conditions/${c.slug}`, icon: BookOpen, color: "oklch(0.48 0.12 192)", badge: "Your Condition", priority: 10 });
    }
  }

  // Role-based
  if (role === "parent" || role === "foster") {
    recs.push({ title: "Parents Resource Hub", description: "Newly diagnosed guide, school rights, therapy, financial assistance, siblings support, and single parent resources.", href: "/parents", icon: Baby, color: "oklch(0.72 0.15 55)", priority: 9 });
  }
  if (role === "caregiver") {
    recs.push({ title: "Caregivers Resource Hub", description: "Family caregiver guide, burnout prevention, respite care, legal rights, and paid caregiver programs.", href: "/caregivers", icon: HandHeart, color: "oklch(0.55 0.15 140)", priority: 9 });
  }
  if (role === "veteran") {
    recs.push({ title: "Veterans Resource Hub", description: "VA disability benefits, mental health, housing, employment, legal rights, and women veteran resources.", href: "/veterans", icon: Medal, color: "oklch(0.45 0.12 260)", priority: 9 });
  }
  if (role === "self") {
    recs.push({ title: "Self-Advocates Resource Hub", description: "Know your rights, employment, housing, healthcare, college, and voting resources.", href: "/self-advocates", icon: UserCheck, color: "oklch(0.60 0.15 30)", priority: 9 });
  }
  if (role === "advocate" || role === "educator") {
    recs.push({ title: "Advocates & Legal Resource Hub", description: "ADA rights, IEP advocacy, legal aid, employment rights, and housing rights.", href: "/advocates", icon: Scale, color: "oklch(0.55 0.15 260)", priority: 9 });
  }
  if (role === "foster") {
    recs.push({ title: "Foster Care Resource Hub", description: "Becoming a foster parent, children with disabilities, financial support, legal rights, and transition planning.", href: "/foster-care", icon: Heart, color: "oklch(0.65 0.15 10)", priority: 8 });
  }

  // Age-based
  if (ageGroup === "0-3") {
    recs.push({ title: "Early Intervention Guide", description: "Services for children 0–3: speech therapy, OT, PT, and developmental support. Free under IDEA Part C.", href: "/education/early-intervention", icon: GraduationCap, color: "oklch(0.60 0.15 30)", priority: 8 });
  }
  if (["3-12", "13-17"].includes(ageGroup)) {
    recs.push({ title: "IEP Guide", description: "Step-by-step IEP process, your rights as a parent, what to ask for, and how to appeal.", href: "/education/iep", icon: GraduationCap, color: "oklch(0.60 0.15 30)", priority: 8 });
  }
  if (ageGroup === "13-17") {
    recs.push({ title: "Transition Planning", description: "Preparing for adult life: post-secondary education, employment, independent living, and benefits transition.", href: "/playbooks/transition", icon: ClipboardList, color: "oklch(0.65 0.15 10)", priority: 7 });
  }
  if (["18-25", "26-64"].includes(ageGroup)) {
    recs.push({ title: "Adult Life Playbook", description: "Employment, housing, healthcare, relationships, and community for adults with disabilities.", href: "/playbooks/adult", icon: ClipboardList, color: "oklch(0.65 0.15 10)", priority: 7 });
  }
  if (ageGroup === "65+") {
    recs.push({ title: "Senior Housing Guide", description: "Assisted living, memory care, aging in place modifications, and senior disability benefits.", href: "/housing/senior", icon: HomeIcon, color: "oklch(0.55 0.15 140)", priority: 7 });
  }

  // Top need
  if (topNeed === "funding") {
    recs.push({ title: "Funding & Grants Resource Hub", description: "SSI, SSDI, Medicaid waivers, ABLE accounts, state grants, and international benefits.", href: "/funding", icon: DollarSign, color: "oklch(0.48 0.12 192)", badge: "Your Priority", priority: 10 });
    if (country === "usa") recs.push({ title: "Federal Benefits Guide", description: "SSI, SSDI, Medicaid, Medicare, CHIP, and other federal programs explained.", href: "/funding/federal", icon: DollarSign, color: "oklch(0.48 0.12 192)", priority: 8 });
    if (country === "canada") recs.push({ title: "Canadian Disability Benefits", description: "DTC, RDSP, CPP-D, provincial programs, and ODSP explained.", href: "/funding/canada", icon: DollarSign, color: "oklch(0.48 0.12 192)", priority: 8 });
    if (country === "uk") recs.push({ title: "UK & Europe Benefits", description: "PIP, ESA, DLA, Universal Credit, and EU disability benefits.", href: "/funding/uk-europe", icon: DollarSign, color: "oklch(0.48 0.12 192)", priority: 8 });
  }
  if (topNeed === "school") {
    recs.push({ title: "Education Resource Hub", description: "IEP, 504 plans, early intervention, college disability services, and vocational training.", href: "/education", icon: GraduationCap, color: "oklch(0.60 0.15 30)", badge: "Your Priority", priority: 10 });
  }
  if (topNeed === "therapy") {
    recs.push({ title: "Find a Therapist", description: "Search 29,000+ verified therapists, specialists, and educators in your area.", href: "/directory", icon: Users, color: "oklch(0.55 0.15 260)", badge: "Your Priority", priority: 10 });
  }
  if (topNeed === "housing") {
    recs.push({ title: "Housing Resource Hub", description: "Section 8, supported living, group homes, home modifications, and veteran housing.", href: "/housing", icon: HomeIcon, color: "oklch(0.55 0.15 140)", badge: "Your Priority", priority: 10 });
  }
  if (topNeed === "legal") {
    recs.push({ title: "Advocates & Legal Resource Hub", description: "ADA rights, IEP advocacy, legal aid, employment rights, and housing rights.", href: "/advocates", icon: Scale, color: "oklch(0.55 0.15 260)", badge: "Your Priority", priority: 10 });
  }
  if (topNeed === "community") {
    recs.push({ title: "Support Groups", description: "Find local and online support groups for 120+ conditions worldwide.", href: "/support-groups", icon: Users, color: "oklch(0.60 0.15 30)", badge: "Your Priority", priority: 10 });
  }
  if (topNeed === "planning") {
    recs.push({ title: "Planning Ahead Hub", description: "Special Needs Trusts, Letter of Intent, guardianship, ABLE accounts, and future care planning.", href: "/planning-ahead", icon: ClipboardList, color: "oklch(0.65 0.15 10)", badge: "Your Priority", priority: 10 });
  }
  if (topNeed === "crisis") {
    recs.push({ title: "Crisis Support", description: "Crisis playbook, 988 Lifeline, emergency resources, and immediate help guides.", href: "/crisis", icon: LifeBuoy, color: "oklch(0.65 0.15 10)", badge: "Your Priority", priority: 10 });
  }

  // Always add tools
  recs.push({ title: "Speech Progress Tracker", description: "Free tool: track word development, upload recordings, and share reports with SLPs.", href: "/tools/speech-progress-tracker", icon: Wrench, color: "oklch(0.48 0.12 192)", priority: 5 });
  recs.push({ title: "Condition Comparison Tool", description: "Compare conditions side by side — symptoms, treatments, financial benefits, school rights.", href: "/compare", icon: Wrench, color: "oklch(0.55 0.15 260)", priority: 5 });

  // Deduplicate and sort by priority
  const seen = new Set<string>();
  return recs
    .filter(r => { if (seen.has(r.href)) return false; seen.add(r.href); return true; })
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 10);
}

// ── Quiz component ────────────────────────────────────────────────────────────

function QuizStep({ step, total, title, children }: { step: number; total: number; title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <div key={i} className="h-1.5 w-8 rounded-full transition-all duration-300" style={{ backgroundColor: i < step ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }} />
          ))}
        </div>
        <span className="text-xs text-gray-400 font-medium">{step}/{total}</span>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
      {children}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function ToolkitPage() {
  const saved = useMemo(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as ToolkitAnswers | null; } catch { return null; }
  }, []);

  const { value: storedDraft, setValue: setStoredDraft, clear: clearStoredDraft, lastSavedAt } = useLocalDraft<ToolkitDraft>({
    key: DRAFT_KEY,
    initialValue: EMPTY_DRAFT,
    isValid: isToolkitDraft,
  });
  const [step, setStep] = useState<number>(saved ? 6 : storedDraft.step);
  const [answers, setAnswers] = useState<Partial<ToolkitAnswers>>(saved ?? storedDraft.answers);
  const [conditionQuery, setConditionQuery] = useState("");

  const filteredConditions = useMemo(() =>
    conditionQuery.length < 2 ? conditions.slice(0, 8) :
    conditions.filter(c => c.name.toLowerCase().includes(conditionQuery.toLowerCase())).slice(0, 8),
    [conditionQuery]
  );

  const set = (key: keyof ToolkitAnswers, value: string) => setAnswers(a => ({ ...a, [key]: value }));

  useEffect(() => {
    if (step < 6 && Object.keys(answers).length > 0) setStoredDraft({ answers, step });
  }, [answers, setStoredDraft, step]);

  const finish = (final: Partial<ToolkitAnswers>) => {
    const complete = { role: "parent", condition: "", ageGroup: "3-12", country: "usa", topNeed: "funding", ...final } as ToolkitAnswers;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complete));
    clearStoredDraft();
    setAnswers(complete);
    setStep(6);
  };

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY);
    clearStoredDraft();
    setAnswers({});
    setStep(1);
  };

  const recs = step === 6 ? buildRecommendations(answers as ToolkitAnswers) : [];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="My Disability Toolkit — Personalized Resources"
        description="Answer 5 quick questions and get a personalized dashboard of disability resources, funding guides, therapy finders, and hub pages tailored to your situation."
        url="https://abilityvillage.com/toolkit"
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-16" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <nav className="flex items-center gap-1.5 text-sm mb-6" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">My Toolkit</span>
            </nav>
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-4" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>Personalized</span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>My Disability Toolkit</h1>
              <p className="text-gray-300 text-lg">Answer 5 quick questions and get a personalized dashboard of resources tailored to your exact situation.</p>
            </div>
          </div>
        </section>

        <div className="container py-12">
          {step < 6 && Object.keys(answers).length > 0 && (
            <div className="mx-auto mb-5 flex max-w-2xl items-center justify-between gap-3 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-800">
              <span>{lastSavedAt ? "Saved on this device" : "Saving your progress…"}</span>
              <button type="button" onClick={() => { clearStoredDraft(); setAnswers({}); setStep(1); }} className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950">Clear draft</button>
            </div>
          )}
          {/* Step 1: Role */}
          {step === 1 && (
            <QuizStep step={1} total={5} title="Who are you?">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ROLES.map(r => (
                  <button key={r.value} onClick={() => set("role", r.value)}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl border-2 bg-white hover:border-teal-400 hover:shadow-md transition-all duration-150 active:scale-[0.97]"
                    style={{ borderColor: answers.role === r.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >
                    <span className="text-3xl">{r.icon}</span>
                    <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{r.label}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button onClick={() => setStep(2)} disabled={!answers.role} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:-translate-y-0.5 active:scale-[0.97]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Next <ChevronRight className="h-4 w-4" /></button>
              </div>
            </QuizStep>
          )}

          {/* Step 2: Condition */}
          {step === 2 && (
            <QuizStep step={2} total={5} title="What condition are you navigating?">
              <div className="relative mb-4">
                <input type="text" placeholder="Search conditions (e.g. Autism, ADHD, Down Syndrome...)" value={conditionQuery} onChange={e => setConditionQuery(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white" autoFocus />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                {filteredConditions.map(c => (
                  <button key={c.slug} onClick={() => set("condition", c.slug)}
                    className="flex items-center gap-3 p-3 rounded-xl border-2 bg-white hover:border-teal-400 hover:shadow-sm transition-all text-left"
                    style={{ borderColor: answers.condition === c.slug ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: CATEGORY_COLORS[c.category] ?? "oklch(0.48 0.12 192)" }}>
                      {c.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-800">{c.name}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button onClick={() => set("condition", "")} className="text-sm text-gray-400 transition-colors hover:text-gray-600 underline">Skip — not sure yet</button>
                <div className="flex items-center gap-3">
                  <button onClick={() => setStep(1)} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /> Back</button>
                  <button onClick={() => setStep(3)} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:scale-[0.97]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Next <ChevronRight className="h-4 w-4" /></button>
                </div>
              </div>
            </QuizStep>
          )}

          {/* Step 3: Age group */}
          {step === 3 && (
            <QuizStep step={3} total={5} title="What age group are you supporting?">
              <div className="mb-5 flex items-center justify-between gap-3">
                <button onClick={() => setStep(2)} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /> Back</button>
                <button onClick={() => setStep(4)} disabled={!answers.ageGroup} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:-translate-y-0.5 active:scale-[0.97]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Next <ChevronRight className="h-4 w-4" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AGE_GROUPS.map(a => (
                  <button key={a.value} onClick={() => set("ageGroup", a.value)}
                    className="flex items-center gap-3 p-4 rounded-2xl border-2 bg-white hover:border-teal-400 hover:shadow-sm transition-all text-left"
                    style={{ borderColor: answers.ageGroup === a.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >
                    <CheckCircle className="h-5 w-5 flex-shrink-0" style={{ color: answers.ageGroup === a.value ? "oklch(0.48 0.12 192)" : "oklch(0.80 0.01 240)" }} />
                    <span className="text-sm font-medium text-gray-800">{a.label}</span>
                  </button>
                ))}
              </div>
            </QuizStep>
          )}

          {/* Step 4: Country */}
          {step === 4 && (
            <QuizStep step={4} total={5} title="Where are you located?">
              <div className="mb-5 flex items-center justify-between gap-3">
                <button onClick={() => setStep(3)} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /> Back</button>
                <button onClick={() => setStep(5)} disabled={!answers.country} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:-translate-y-0.5 active:scale-[0.97]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Next <ChevronRight className="h-4 w-4" /></button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {COUNTRIES.map(c => (
                  <button key={c.value} onClick={() => set("country", c.value)}
                    className="flex items-center gap-3 p-4 rounded-2xl border-2 bg-white hover:border-teal-400 hover:shadow-sm transition-all text-left"
                    style={{ borderColor: answers.country === c.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >
                    <span className="text-sm font-medium text-gray-800">{c.label}</span>
                  </button>
                ))}
              </div>
            </QuizStep>
          )}

          {/* Step 5: Top need */}
          {step === 5 && (
            <QuizStep step={5} total={5} title="What do you need most right now?">
              <div className="mb-5 flex items-center justify-between gap-3">
                <button onClick={() => setStep(4)} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /> Back</button>
                <button onClick={() => finish(answers)} disabled={!answers.topNeed} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:-translate-y-0.5 active:scale-[0.97]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>View My Toolkit <ArrowRight className="h-4 w-4" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TOP_NEEDS.map(n => (
                  <button key={n.value} onClick={() => set("topNeed", n.value)}
                    className="flex items-center gap-3 p-4 rounded-2xl border-2 bg-white hover:border-teal-400 hover:shadow-sm transition-all text-left"
                    style={{ borderColor: answers.topNeed === n.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >
                    <span className="text-lg">{n.label.split(" ")[0]}</span>
                    <span className="text-sm font-medium text-gray-800">{n.label.slice(n.label.indexOf(" ") + 1)}</span>
                  </button>
                ))}
              </div>
            </QuizStep>
          )}

          {/* Step 6: Dashboard */}
          {step === 6 && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Your Personalized Toolkit</h2>
                  <p className="text-gray-500 mt-1 text-sm">Based on your answers — curated just for you.</p>
                </div>
                <button onClick={reset} className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors px-3 py-2 rounded-xl hover:bg-gray-100">
                  <RotateCcw className="h-4 w-4" /> Retake Quiz
                </button>
              </div>

              {/* Summary chips */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  ROLES.find(r => r.value === answers.role)?.label,
                  conditions.find(c => c.slug === answers.condition)?.name,
                  AGE_GROUPS.find(a => a.value === answers.ageGroup)?.label,
                  COUNTRIES.find(c => c.value === answers.country)?.label,
                ].filter(Boolean).map(label => (
                  <span key={label} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600">{label}</span>
                ))}
              </div>

              {/* Recommendation cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {recs.map(rec => {
                  const Icon = rec.icon;
                  return (
                    <Link key={rec.href} href={rec.href}
                      className="group bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${rec.color.replace(")", " / 0.12)")}` }}>
                          <span style={{ color: rec.color }}><Icon className="h-5 w-5" /></span>
                        </div>
                        {rec.badge && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white ml-auto" style={{ backgroundColor: rec.color }}>{rec.badge}</span>
                        )}
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{rec.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed mb-3">{rec.description}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold group-hover:underline" style={{ color: rec.color }}>
                        Open <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Quick links row */}
              <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
                <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">Quick Access</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Find Professionals", href: "/directory", icon: "🔍" },
                    { label: "Conditions A–Z", href: "/conditions", icon: "📋" },
                    { label: "Compare Conditions", href: "/compare", icon: "⚖️" },
                    { label: "Crisis Support", href: "/crisis", icon: "🆘" },
                  ].map(({ label, href, icon }) => (
                    <Link key={href} href={href} className="flex items-center gap-2 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white text-sm font-medium">
                      <span>{icon}</span>{label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

const CATEGORY_COLORS: Record<string, string> = {
  neurological: "oklch(0.55 0.15 260)",
  developmental: "oklch(0.48 0.12 192)",
  physical: "oklch(0.55 0.15 140)",
  sensory: "oklch(0.60 0.15 200)",
  "mental-health": "oklch(0.65 0.15 10)",
  genetic: "oklch(0.72 0.15 55)",
  learning: "oklch(0.60 0.15 30)",
};
