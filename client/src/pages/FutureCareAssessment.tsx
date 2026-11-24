/**
 * Future Care Plan — Readiness Assessment
 * Route: /future-care-plan/assessment
 *
 * Flow:
 *  1. Intro screen — explain the assessment, CTA to start
 *  2. Profile selection / creation (if authenticated)
 *  3. Question-by-question flow (20 questions, autosaved)
 *  4. Results screen with tier, score, category breakdown, and next steps
 */
import { useState, useEffect, useCallback, useId } from "react";
import { Link, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import {
  ChevronRight, ChevronLeft, CheckCircle, AlertTriangle,
  AlertCircle, Shield, ClipboardList, Loader2, ArrowRight,
  BarChart3, Info,
} from "lucide-react";
import SEO from "@/components/SEO";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

type Answer = "yes" | "no" | "partial" | "dont_know";

interface Question {
  id: string;
  category: string;
  text: string;
  weight: number;
}

interface CategoryScore {
  score: number;
  total: number;
  pct: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

const ANSWER_OPTIONS: { value: Answer; label: string; color: string; bg: string }[] = [
  { value: "yes", label: "Yes, this is in place", color: "oklch(0.48 0.15 145)", bg: "oklch(0.96 0.03 145)" },
  { value: "partial", label: "Partially / In progress", color: "oklch(0.48 0.12 55)", bg: "oklch(0.97 0.03 55)" },
  { value: "no", label: "No, not yet", color: "oklch(0.55 0.15 20)", bg: "oklch(0.97 0.02 20)" },
  { value: "dont_know", label: "I'm not sure", color: "oklch(0.50 0.05 240)", bg: "oklch(0.96 0.01 240)" },
];

const CATEGORY_LABELS: Record<string, string> = {
  emergency: "Emergency Readiness",
  medical: "Medical Planning",
  backup_caregiving: "Backup Caregiving",
  legal: "Legal & Decision-Making",
  financial: "Financial Planning",
  housing: "Housing & Living",
  communication: "Communication",
  support_circle: "Circle of Support",
  review: "Annual Review",
};

const TIER_CONFIG = {
  immediate_attention: {
    label: "Immediate Attention Needed",
    icon: AlertTriangle,
    color: "oklch(0.55 0.15 20)",
    bg: "oklch(0.97 0.02 20)",
    border: "oklch(0.80 0.10 20)",
    desc: "Your plan has significant gaps that could create a crisis if something happened to you today. We recommend starting with the Emergency Readiness and Medical sections immediately.",
  },
  important_gaps: {
    label: "Important Gaps to Address",
    icon: AlertCircle,
    color: "oklch(0.48 0.12 55)",
    bg: "oklch(0.97 0.03 55)",
    border: "oklch(0.85 0.10 55)",
    desc: "You have a foundation in place but there are meaningful gaps that need attention. Focus on the sections scoring below 50% first.",
  },
  building_strong: {
    label: "Building Strong",
    icon: Shield,
    color: "oklch(0.48 0.12 192)",
    bg: "oklch(0.96 0.03 192)",
    border: "oklch(0.80 0.10 192)",
    desc: "You're doing well. A few areas need strengthening. Review the sections below and work on closing the remaining gaps.",
  },
  well_developed: {
    label: "Well Developed",
    icon: CheckCircle,
    color: "oklch(0.48 0.15 145)",
    bg: "oklch(0.96 0.03 145)",
    border: "oklch(0.80 0.10 145)",
    desc: "Excellent work. Your planning is comprehensive. Continue to review annually and update when circumstances change.",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function FutureCareAssessment() {
  const [, navigate] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const profileFormId = useId();

  // Screen: "intro" | "profile" | "questions" | "results"
  const [screen, setScreen] = useState<"intro" | "profile" | "questions" | "results">("intro");
  const [profileId, setProfileId] = useState<number | null>(null);
  const [assessmentId, setAssessmentId] = useState<number | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [saving, setSaving] = useState(false);
  const [results, setResults] = useState<{
    score: number;
    tier: string;
    categoryScores: Record<string, CategoryScore>;
  } | null>(null);

  // New profile form state
  const [newPersonName, setNewPersonName] = useState("");
  const [newCountry, setNewCountry] = useState("usa");

  // tRPC queries and mutations
  const { data: questions = [] } = trpc.fcp.getQuestions.useQuery();
  const { data: profiles = [], refetch: refetchProfiles } = trpc.fcp.getProfiles.useQuery(
    undefined,
    { enabled: isAuthenticated && screen === "profile" }
  );

  const startAssessment = trpc.fcp.startAssessment.useMutation();
  const saveAnswer = trpc.fcp.saveAnswer.useMutation();
  const completeAssessment = trpc.fcp.completeAssessment.useMutation();
  const createProfile = trpc.fcp.createProfile.useMutation();

  const currentQuestion = questions[currentQ] as Question | undefined;
  const progress = questions.length > 0 ? Math.round(((currentQ) / questions.length) * 100) : 0;

  // ── Handlers ──

  const handleStartAssessment = async () => {
    if (!isAuthenticated) {
      startLogin();
      return;
    }
    setScreen("profile");
  };

  const handleSelectProfile = async (pid: number) => {
    setProfileId(pid);
    try {
      const { assessmentId: aid } = await startAssessment.mutateAsync({ familyProfileId: pid });
      setAssessmentId(aid);
      setScreen("questions");
    } catch (err) {
      console.error("Failed to start assessment:", err);
    }
  };

  const handleCreateProfile = async () => {
    if (!newPersonName.trim()) return;
    try {
      const { profileId: pid } = await createProfile.mutateAsync({
        personName: newPersonName.trim(),
        country: newCountry,
      });
      await handleSelectProfile(pid);
    } catch (err) {
      console.error("Failed to create profile:", err);
    }
  };

  const handleAnswer = useCallback(async (answer: Answer) => {
    if (!currentQuestion || !assessmentId) return;

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: answer }));
    setSaving(true);

    try {
      await saveAnswer.mutateAsync({
        assessmentId,
        questionId: currentQuestion.id,
        category: currentQuestion.category,
        answer,
      });
    } catch (err) {
      console.error("Failed to save answer:", err);
    } finally {
      setSaving(false);
    }

    // Auto-advance
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1);
    } else {
      // Last question — complete assessment
      try {
        const res = await completeAssessment.mutateAsync({ assessmentId });
        setResults(res as typeof results);
        setScreen("results");
      } catch (err) {
        console.error("Failed to complete assessment:", err);
      }
    }
  }, [currentQuestion, assessmentId, currentQ, questions.length, saveAnswer, completeAssessment]);

  const handleBack = () => {
    if (currentQ > 0) setCurrentQ((prev) => prev - 1);
  };

  // ── SCREENS ──

  if (screen === "intro") {
    return (
    <>
    <SEO title="Future Care Assessment — Ability Village" description="Assess your family's future care planning needs." url="/future-care/assessment" />
<div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px]">
          <div className="container max-w-3xl py-16">
            <div className="text-center mb-10">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                <ClipboardList className="h-8 w-8" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Future Care Readiness Assessment
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
                20 questions across 8 planning areas. Takes about 10 minutes. You'll receive an instant score and a personalised gap report showing exactly where to focus next.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {[
                { label: "20 questions", sub: "Across 8 key areas" },
                { label: "~10 minutes", sub: "At your own pace" },
                { label: "Instant results", sub: "With action steps" },
              ].map(({ label, sub }) => (
                <div key={label} className="text-center p-5 rounded-xl border border-gray-100 bg-gray-50">
                  <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)" }}>{label}</div>
                  <div className="text-sm text-gray-500">{sub}</div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-8 flex gap-3">
              <Info className="h-5 w-5 flex-shrink-0 mt-0.5 text-blue-500" />
              <p className="text-sm text-blue-700">
                Your answers are private and saved to your account. There are no right or wrong answers — honest responses give you the most useful results. You can retake the assessment at any time.
              </p>
            </div>

            <div className="text-center">
              <button
                onClick={handleStartAssessment}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                Begin Assessment <ChevronRight className="h-5 w-5" />
              </button>
              <p className="text-sm text-gray-600 mt-3">
                {isAuthenticated ? "Your progress will be saved automatically." : "You'll be asked to sign in to save your results."}
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
  }

  if (screen === "profile") {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px]">
          <div className="container max-w-2xl py-16">
            <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Who are you planning for?
            </h2>
            <p className="text-gray-500 mb-8">Select an existing profile or create a new one.</p>

            {profiles.length > 0 && (
              <div className="space-y-3 mb-8">
                {profiles.map((p: any) => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectProfile(p.id)}
                    className="w-full flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-teal-400 hover:bg-teal-50 transition-all duration-150 text-left"
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      {p.personName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{p.personName}</div>
                      <div className="text-xs text-gray-600">{p.planTitle ?? "My Future Care Plan"}</div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-600 ml-auto" />
                  </button>
                ))}
              </div>
            )}

            <div className="border border-dashed border-gray-300 rounded-xl p-6">
              <h3 className="font-semibold text-sm mb-4" style={{ color: "oklch(0.22 0.06 240)" }}>
                {profiles.length > 0 ? "Or create a new profile" : "Create a profile"}
              </h3>
              <div className="space-y-3">
                <div>
                  <label htmlFor={`${profileFormId}-person-name`} className="block text-xs font-medium text-gray-600 mb-1">Person's name (required)</label>
                  <input
                    id={`${profileFormId}-person-name`}
                    type="text"
                    aria-required="true"
                    placeholder="e.g. Jamie"
                    value={newPersonName}
                    onChange={(e) => setNewPersonName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>
                <div>
                  <label htmlFor={`${profileFormId}-country`} className="block text-xs font-medium text-gray-600 mb-1">Country</label>
                  <select
                    id={`${profileFormId}-country`}
                    value={newCountry}
                    onChange={(e) => setNewCountry(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                  >
                    <option value="usa">United States</option>
                    <option value="canada">Canada</option>
                    <option value="uk">United Kingdom</option>
                    <option value="europe">Europe</option>
                  </select>
                </div>
                <button
                  onClick={handleCreateProfile}
                  disabled={!newPersonName.trim() || createProfile.isPending}
                  className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  {createProfile.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Start Assessment
                </button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (screen === "questions" && currentQuestion) {
    const currentAnswer = answers[currentQuestion.id];
    const categoryLabel = CATEGORY_LABELS[currentQuestion.category] ?? currentQuestion.category;

    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px]">
          <div className="container max-w-2xl py-12">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                <span>Question {currentQ + 1} of {questions.length}</span>
                <span>{progress}% complete</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%`, backgroundColor: "oklch(0.48 0.12 192)" }}
                />
              </div>
            </div>

            {/* Category badge */}
            <div className="mb-4">
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)", color: "oklch(0.48 0.12 192)" }}>
                {categoryLabel}
              </span>
            </div>

            {/* Question */}
            <h2 className="text-xl md:text-2xl font-semibold mb-8 leading-relaxed" style={{ color: "oklch(0.22 0.06 240)" }}>
              {currentQuestion.text}
            </h2>

            {/* Answer options */}
            <div className="space-y-3 mb-8">
              {ANSWER_OPTIONS.map(({ value, label, color, bg }) => {
                const isSelected = currentAnswer === value;
                return (
                  <button
                    key={value}
                    onClick={() => handleAnswer(value)}
                    disabled={saving}
                    aria-pressed={isSelected}
                    className="w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-150 disabled:opacity-60"
                    style={{
                      borderColor: isSelected ? color : "oklch(0.90 0.01 240)",
                      backgroundColor: isSelected ? bg : "white",
                    }}
                  >
                    <div
                      className="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                      style={{ borderColor: isSelected ? color : "oklch(0.80 0.02 240)" }}
                    >
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />}
                    </div>
                    <span className="font-medium text-sm" style={{ color: isSelected ? (value === "partial" ? "oklch(0.48 0.12 55)" : color) : "oklch(0.30 0.05 240)" }}>
                      {label}
                    </span>
                    {saving && isSelected && <Loader2 className="h-4 w-4 animate-spin ml-auto text-gray-600" />}
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={currentQ === 0}
                className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-600 disabled:opacity-30 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              {currentAnswer && (
                <button
                  onClick={() => {
                    if (currentQ < questions.length - 1) {
                      setCurrentQ((prev) => prev + 1);
                    }
                  }}
                  className="inline-flex items-center gap-1 text-sm font-medium transition-colors"
                  style={{ color: "oklch(0.48 0.12 192)" }}
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (screen === "results" && results) {
    const tierConfig = TIER_CONFIG[results.tier as keyof typeof TIER_CONFIG] ?? TIER_CONFIG.important_gaps;
    const TierIcon = tierConfig.icon;

    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px]">
          <div className="container max-w-3xl py-12">
            {/* Score header */}
            <div className="text-center mb-10">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: tierConfig.bg, border: `3px solid ${tierConfig.border}` }}>
                <TierIcon className="h-10 w-10" style={{ color: tierConfig.color }} />
              </div>
              <div className="text-5xl font-bold mb-2" style={{ color: tierConfig.color, fontFamily: "'Playfair Display', serif" }}>
                {results.score}%
              </div>
              <div className="text-lg font-semibold mb-3" style={{ color: "oklch(0.22 0.06 240)" }}>{tierConfig.label}</div>
              <p className="text-gray-600 max-w-xl mx-auto text-sm leading-relaxed">{tierConfig.desc}</p>
            </div>

            {/* Category breakdown */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <h3 className="font-bold text-sm mb-5 flex items-center gap-2" style={{ color: "oklch(0.22 0.06 240)" }}>
                <BarChart3 className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                Score by Category
              </h3>
              <div className="space-y-4">
                {Object.entries(results.categoryScores ?? {}).map(([cat, scores]: [string, any]) => {
                  const pct = scores?.pct ?? 0;
                  const barColor = pct >= 80 ? "oklch(0.48 0.15 145)" : pct >= 50 ? "oklch(0.48 0.12 55)" : "oklch(0.55 0.15 20)";
                  return (
                    <div key={cat}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-medium text-gray-700">{CATEGORY_LABELS[cat] ?? cat}</span>
                        <span className="font-bold" style={{ color: barColor }}>{pct}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${pct}%`, backgroundColor: barColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Next steps */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-8">
              <h3 className="font-bold text-sm mb-4" style={{ color: "oklch(0.22 0.06 240)" }}>Recommended Next Steps</h3>
              <div className="space-y-3">
                {[
                  { icon: ClipboardList, text: "Start your Future Care Plan — begin with the sections that scored lowest", href: "/future-care-plan/start" },
                  { icon: Shield, text: "Build your Circle of Support — identify who fills each key role", href: "/future-care-plan/start" },
                  { icon: CheckCircle, text: "Set an annual review reminder — plans need to be updated as life changes", href: "/future-care-plan/start" },
                ].map(({ icon: Icon, text, href }) => (
                  <Link
                    key={text}
                    href={href}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                      <Icon className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                    </div>
                    <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors flex-1">{text}</span>
                    <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-teal-500 transition-colors flex-shrink-0 mt-0.5" />
                  </Link>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/future-care-plan/start"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                Start Building Your Plan <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/future-care-plan/navigator"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 border"
                style={{ borderColor: "oklch(0.48 0.12 192)", color: "oklch(0.48 0.12 192)" }}
              >
                Request a Navigator
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Loading state
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 pt-[88px] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </main>
      <Footer />
    </div>
  );
}
