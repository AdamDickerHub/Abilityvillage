/* Community Q&A Board — redesigned with modern forum layout
 * Features: featured questions, category tags, better cards, improved detail view
 */
import { useState, useMemo, useCallback, useEffect, useId } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { conditions } from "@/data/conditions";
import {
  ChevronRight, MessageSquare, ThumbsUp, Plus, X, Search, Flag,
  Filter, Clock, CheckCircle, Loader2, Users, TrendingUp, Star,
  BookOpen, Heart, GraduationCap, Shield, Home, Baby, ArrowRight, Share2,
} from "lucide-react";
import { toast } from "sonner";
import HoneypotField from "@/components/forms/HoneypotField";

const ROLE_OPTIONS = [
  { value: "parent", label: "Parent / Guardian", icon: "👨‍👩‍👧" },
  { value: "caregiver", label: "Caregiver", icon: "🤝" },
  { value: "self", label: "Self-Advocate", icon: "✊" },
  { value: "professional", label: "Professional", icon: "🩺" },
  { value: "educator", label: "Educator", icon: "🎓" },
  { value: "veteran", label: "Veteran", icon: "🎖️" },
];

const REGION_OPTIONS = [
  { value: "usa", label: "🇺🇸 United States" },
  { value: "canada", label: "🇨🇦 Canada" },
  { value: "uk", label: "🇬🇧 United Kingdom" },
  { value: "europe", label: "🇪🇺 Europe" },
  { value: "australia", label: "🇦🇺 Australia" },
  { value: "other", label: "🌍 Other" },
];

const TOPIC_CATEGORIES = [
  { value: "", label: "All Topics", icon: <TrendingUp className="h-3.5 w-3.5" />, color: "oklch(0.48 0.12 192)" },
  { value: "parent", label: "Parents", icon: <Baby className="h-3.5 w-3.5" />, color: "oklch(0.72 0.15 55)" },
  { value: "veteran", label: "Veterans", icon: <Shield className="h-3.5 w-3.5" />, color: "oklch(0.45 0.12 260)" },
  { value: "caregiver", label: "Caregivers", icon: <Heart className="h-3.5 w-3.5" />, color: "oklch(0.55 0.15 140)" },
  { value: "educator", label: "Education", icon: <GraduationCap className="h-3.5 w-3.5" />, color: "oklch(0.60 0.15 200)" },
  { value: "self", label: "Self-Advocates", icon: <Users className="h-3.5 w-3.5" />, color: "oklch(0.60 0.15 30)" },
  { value: "professional", label: "Professionals", icon: <BookOpen className="h-3.5 w-3.5" />, color: "oklch(0.55 0.15 260)" },
];

const ROLE_COLORS: Record<string, string> = {
  parent: "oklch(0.72 0.15 55)",
  caregiver: "oklch(0.55 0.15 140)",
  self: "oklch(0.60 0.15 30)",
  professional: "oklch(0.55 0.15 260)",
  educator: "oklch(0.60 0.15 200)",
  veteran: "oklch(0.45 0.12 260)",
};

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function RoleBadge({ role }: { role: string | null | undefined }) {
  if (!role) return null;
  const opt = ROLE_OPTIONS.find(r => r.value === role);
  if (!opt) return null;
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium text-white"
      style={{ backgroundColor: ROLE_COLORS[role] ?? "oklch(0.48 0.12 192)" }}>
      {opt.icon} {opt.label}
    </span>
  );
}

function AskQuestionModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [authorName, setAuthorName] = useState(user?.name ?? "");
  const [conditionTag, setConditionTag] = useState("");
  const [region, setRegion] = useState("");
  const [roleTag, setRoleTag] = useState("");
  const [conditionSearch, setConditionSearch] = useState("");
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const filteredConditions = useMemo(() =>
    conditionSearch.length < 2 ? conditions.slice(0, 8) :
    conditions.filter(c => c.name.toLowerCase().includes(conditionSearch.toLowerCase())).slice(0, 8),
    [conditionSearch]
  );

  const postMutation = trpc.community.postQuestion.useMutation({
    onSuccess: () => { toast.success("Question submitted! It will appear after review."); onSuccess(); onClose(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl z-10">
          <div>
            <h2 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Ask the Community</h2>
            <p className="text-xs text-gray-500 mt-0.5">Get answers from parents, caregivers, and professionals</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 transition-colors"><X className="h-4 w-4 text-gray-400" /></button>
        </div>
        <div className="relative space-y-4 p-5">
          <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
          {!user && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Your Name <span className="text-gray-400 font-normal">(optional)</span></label>
              <input value={authorName} onChange={e => setAuthorName(e.target.value)} placeholder="Anonymous" className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Question Title <span className="text-red-400">*</span></label>
            <input value={title} onChange={e => setTitle(e.target.value)}
              placeholder="e.g. My 4-year-old was just diagnosed with autism in Texas — where do I start?"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" maxLength={500} />
            <p className="text-xs text-gray-400 mt-1">{title.length}/500</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Details <span className="text-red-400">*</span></label>
            <textarea value={body} onChange={e => setBody(e.target.value)}
              placeholder="Share more context — the more detail you provide, the better answers you'll get."
              rows={5} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none" maxLength={5000} />
            <p className="text-xs text-gray-400 mt-1">{body.length}/5000</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Condition <span className="text-gray-400 font-normal">(optional)</span></label>
              <input value={conditionSearch} onChange={e => { setConditionSearch(e.target.value); setConditionTag(""); }}
                placeholder="Search conditions..." className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400 mb-1" />
              {conditionSearch && !conditionTag && (
                <div className="border border-gray-100 rounded-xl overflow-hidden max-h-32 overflow-y-auto shadow-sm">
                  {filteredConditions.map(c => (
                    <button key={c.slug} onClick={() => { setConditionTag(c.slug); setConditionSearch(c.name); }}
                      className="w-full text-left px-3 py-1.5 text-xs hover:bg-teal-50 transition-colors">{c.name}</button>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Region <span className="text-gray-400 font-normal">(optional)</span></label>
              <select value={region} onChange={e => setRegion(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400">
                <option value="">Any region</option>
                {REGION_OPTIONS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-2">I am a... <span className="text-gray-400 font-normal">(optional)</span></label>
            <div className="flex flex-wrap gap-2">
              {ROLE_OPTIONS.map(r => (
                <button key={r.value} onClick={() => setRoleTag(roleTag === r.value ? "" : r.value)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${roleTag === r.value ? "border-teal-400 bg-teal-50 text-teal-700 font-semibold" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                  {r.icon} {r.label}
                </button>
              ))}
            </div>
          </div>
          <div className="pt-2">
            <button
              onClick={() => postMutation.mutate({ title, body, authorName: authorName || "Anonymous", conditionTag: conditionTag || undefined, region: region || undefined, roleTag: roleTag || undefined, websiteConfirm })}
              disabled={title.length < 10 || body.length < 20 || postMutation.isPending}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              {postMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mx-auto" /> : "Post Question →"}
            </button>
            <p className="text-xs text-gray-400 text-center mt-2">Questions are reviewed before appearing publicly.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CommunityAskPage() {
  const { isAuthenticated } = useAuth();
  const conditionFilterId = useId();
  const regionFilterId = useId();
  const [conditionFilter, setConditionFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [answerBody, setAnswerBody] = useState("");
  const [answerName, setAnswerName] = useState("");
  const [answerWebsiteConfirm, setAnswerWebsiteConfirm] = useState("");

  useEffect(() => {
    const questionId = Number(new URLSearchParams(window.location.search).get("q"));
    if (Number.isInteger(questionId) && questionId > 0) {
      setSelectedQuestion(questionId);
    }
  }, []);

  const { data, refetch, isLoading } = trpc.community.listQuestions.useQuery({
    conditionTag: conditionFilter || undefined,
    region: regionFilter || undefined,
    limit: 20,
    offset: 0,
  });

  const { data: questionDetail, refetch: refetchDetail } = trpc.community.getQuestion.useQuery(
    { id: selectedQuestion! },
    { enabled: selectedQuestion !== null }
  );

  const upvoteMutation = trpc.community.upvote.useMutation({
    onSuccess: () => { refetch(); refetchDetail(); },
    onError: () => {},
  });

  // Anonymous upvote tracking via localStorage — no login required for answers
  const getAnonVotes = useCallback((): Record<string, boolean> => {
    try { return JSON.parse(localStorage.getItem("av_answer_votes") || "{}"); } catch { return {}; }
  }, []);

  const [anonVotes, setAnonVotes] = useState<Record<string, boolean>>(() => getAnonVotes());
  const [localUpvotes, setLocalUpvotes] = useState<Record<number, number>>({});

  const handleAnswerUpvote = useCallback((answerId: number, currentUpvotes: number) => {
    const key = `a_${answerId}`;
    const votes = getAnonVotes();
    const alreadyVoted = votes[key];
    const newVotes = { ...votes, [key]: !alreadyVoted };
    localStorage.setItem("av_answer_votes", JSON.stringify(newVotes));
    setAnonVotes(newVotes);
    // Optimistic local count update
    setLocalUpvotes(prev => ({ ...prev, [answerId]: (prev[answerId] ?? currentUpvotes) + (alreadyVoted ? -1 : 1) }));
    // Also fire the real mutation if logged in (for DB persistence)
    if (isAuthenticated) {
      upvoteMutation.mutate({ targetType: "answer", targetId: answerId });
    }
  }, [getAnonVotes, isAuthenticated, upvoteMutation]);

  const answerMutation = trpc.community.postAnswer.useMutation({
    onSuccess: () => { setAnswerBody(""); refetchDetail(); toast.success("Answer submitted! It will appear after review."); },
    onError: (e) => toast.error(e.message),
  });

  const reportMutation = trpc.community.reportContent.useMutation({
    onSuccess: () => toast.success("Report submitted. Thank you."),
    onError: () => toast.error("Failed to submit report."),
  });

  // Filter questions by role and search
  const allQuestions = data?.questions ?? [];
  const filteredQuestions = allQuestions.filter(q => {
    if (roleFilter && q.roleTag !== roleFilter) return false;
    if (searchQuery) {
      const sq = searchQuery.toLowerCase();
      return q.title.toLowerCase().includes(sq) || q.body.toLowerCase().includes(sq);
    }
    return true;
  });

  const featuredQuestion = filteredQuestions.find(q => q.upvotes >= 30) ?? filteredQuestions[0];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.97 0.01 240)" }}>
      <SEO
        title="Community Q&A — Ask Disability Questions"
        description="Ask questions and get answers from parents, caregivers, self-advocates, and professionals in the disability community. Filter by condition, region, and role."
        url="https://abilityvillage.com/community/ask"
      />
      <Header />
      <main className="flex-1 pt-[88px]">

        {/* ── HERO ── */}
        <section className="py-14" style={{ background: "linear-gradient(135deg, oklch(0.20 0.07 240) 0%, oklch(0.26 0.09 200) 100%)" }}>
          <div className="container">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/community" className="hover:text-white transition-colors">Community</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Q&amp;A Board</span>
            </nav>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                    <MessageSquare className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Community Q&amp;A</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Ask. Answer. Support.
                </h1>
                <p className="text-base text-blue-100 leading-relaxed">
                  Real answers from parents, caregivers, veterans, educators, and professionals who've been there. Ask anything about disability, special needs, benefits, education, or daily life.
                </p>
              </div>
              <div className="flex flex-col gap-3 flex-shrink-0">
                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-lg"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                >
                  <Plus className="h-4 w-4" /> Ask a Question
                </button>
                <div className="flex gap-4 text-center">
                  <div className="text-white">
                    <div className="text-xl font-bold">{allQuestions.length}+</div>
                    <div className="text-xs text-blue-200">Questions</div>
                  </div>
                  <div className="text-white">
                    <div className="text-xl font-bold">100%</div>
                    <div className="text-xs text-blue-200">Free</div>
                  </div>
                  <div className="text-white">
                    <div className="text-xl font-bold">24/7</div>
                    <div className="text-xs text-blue-200">Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TOPIC CATEGORY CHIPS ── */}
        <div className="bg-white border-b border-gray-100 py-3 sticky top-[88px] z-20 shadow-sm">
          <div className="container">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide mr-1">Browse:</span>
              {TOPIC_CATEGORIES.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setRoleFilter(cat.value)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                  style={{
                    backgroundColor: roleFilter === cat.value ? cat.color : "transparent",
                    color: roleFilter === cat.value ? "white" : "oklch(0.40 0.02 240)",
                    border: roleFilter === cat.value ? "none" : "1px solid oklch(0.88 0.01 240)",
                  }}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <div className="container py-8">

          {/* Question Detail View */}
          {selectedQuestion !== null && questionDetail ? (
            <div className="max-w-3xl mx-auto">
              <button onClick={() => setSelectedQuestion(null)}
                className="flex items-center gap-2 text-sm font-medium mb-6 transition-colors hover:text-teal-700"
                style={{ color: "oklch(0.48 0.12 192)" }}>
                ← Back to all questions
              </button>

              {/* Question card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 shadow-sm">
                <div className="flex items-start gap-4">
                  {/* Upvote column */}
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => isAuthenticated ? upvoteMutation.mutate({ targetType: "question", targetId: questionDetail.question.id }) : startLogin()}
                      className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-teal-50 transition-colors border border-gray-100"
                      title={isAuthenticated ? "Upvote" : "Sign in to upvote"}
                    >
                      <ThumbsUp className="h-4 w-4 text-gray-400" />
                    </button>
                    <span className="text-sm font-bold text-gray-700">{questionDetail.question.upvotes}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <RoleBadge role={questionDetail.question.roleTag} />
                      {questionDetail.question.conditionTag && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100 font-medium">
                          {conditions.find(c => c.slug === questionDetail.question.conditionTag)?.name ?? questionDetail.question.conditionTag}
                        </span>
                      )}
                      {questionDetail.question.region && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                          {REGION_OPTIONS.find(r => r.value === questionDetail.question.region)?.label ?? questionDetail.question.region}
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3 leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {questionDetail.question.title}
                    </h2>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4 whitespace-pre-wrap">{questionDetail.question.body}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-400 pt-3 border-t border-gray-50">
                      <span>Asked by <strong className="text-gray-600">{questionDetail.question.authorName}</strong></span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{timeAgo(questionDetail.question.createdAt)}</span>
                      <button onClick={() => reportMutation.mutate({ contentType: "question", contentId: questionDetail.question.id, reason: "spam" })}
                        className="ml-auto flex items-center gap-1 text-gray-300 hover:text-red-400 transition-colors">
                        <Flag className="h-3 w-3" /> Report
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Answers */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {questionDetail.answers.length} Answer{questionDetail.answers.length !== 1 ? "s" : ""}
              </h3>
            </div>
            <div className="space-y-4 mb-8">
                {[...questionDetail.answers].sort((a, b) => (b.isAccepted ? 1 : 0) - (a.isAccepted ? 1 : 0)).map(a => (
                  <div key={a.id} className={`rounded-2xl border p-5 transition-all ${a.isAccepted
                    ? "bg-gradient-to-br from-green-50 to-emerald-50/40 border-green-300 shadow-md ring-1 ring-green-200/60"
                    : "bg-white border-gray-100 shadow-sm"
                  }`}>
                    {a.isAccepted && (
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-green-200/60">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1.5 text-xs font-bold text-white bg-green-600 px-2.5 py-1 rounded-full">
                            <CheckCircle className="h-3.5 w-3.5" />
                            Most Helpful
                          </span>
                          <span className="text-xs text-green-700 font-medium">Best answer selected by the community</span>
                        </div>
                        <span className="text-lg">✓</span>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center gap-1 flex-shrink-0">
                        <button onClick={() => handleAnswerUpvote(a.id, a.upvotes)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all border ${anonVotes[`a_${a.id}`] ? "bg-teal-50 border-teal-200" : "hover:bg-teal-50 border-gray-100"}`}
                          title={anonVotes[`a_${a.id}`] ? "Remove vote" : "Mark as helpful"}>
                          <ThumbsUp className={`h-3.5 w-3.5 ${anonVotes[`a_${a.id}`] ? "text-teal-600 fill-teal-100" : "text-gray-400"}`} />
                        </button>
                        <span className="text-xs font-bold text-gray-600">{localUpvotes[a.id] ?? a.upvotes}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{a.body}</p>
                        <div className="flex gap-2 text-xs text-gray-400 mt-3 pt-3 border-t border-gray-50">
                          <span className="font-semibold text-gray-600">{a.authorName}</span>
                          <span>·</span>
                          <span>{timeAgo(a.createdAt)}</span>
                          <button onClick={() => reportMutation.mutate({ contentType: "answer", contentId: a.id, reason: "spam" })}
                            className="ml-auto flex items-center gap-1 text-gray-300 hover:text-red-400 transition-colors">
                            <Flag className="h-3 w-3" /> Report
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {questionDetail.answers.length === 0 && (
                  <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
                    <MessageSquare className="h-10 w-10 mx-auto mb-3 text-gray-200" />
                    <p className="font-semibold text-gray-500 mb-1">No answers yet</p>
                    <p className="text-sm text-gray-400">Be the first to help this person!</p>
                  </div>
                )}
              </div>

              {/* Post answer */}
              <div className="relative rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                <HoneypotField value={answerWebsiteConfirm} onChange={setAnswerWebsiteConfirm} />
                <h4 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Share Your Answer</h4>
                <p className="text-xs text-gray-500 mb-4">Your experience and knowledge can make a real difference. Answers are reviewed before appearing.</p>
                {!isAuthenticated && (
                  <input value={answerName} onChange={e => setAnswerName(e.target.value)}
                    placeholder="Your name (optional — leave blank for Anonymous)"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 mb-3" />
                )}
                <textarea value={answerBody} onChange={e => setAnswerBody(e.target.value)}
                  placeholder="Share your experience, resources, or advice. Be specific — what worked for you or your family?"
                  rows={5} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none mb-3" />
                <button
                  onClick={() => answerMutation.mutate({ questionId: selectedQuestion, body: answerBody, authorName: answerName || "Anonymous", websiteConfirm: answerWebsiteConfirm })}
                  disabled={answerBody.length < 10 || answerMutation.isPending}
                  className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm disabled:opacity-50 transition-all hover:opacity-90"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  {answerMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Post Answer →"}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-7 items-start flex-col lg:flex-row">

              {/* ── SIDEBAR ── */}
              <aside className="lg:w-64 flex-shrink-0 space-y-4">
                {/* Search */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search questions..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                    />
                  </div>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Filter className="h-4 w-4 text-gray-400" />
                    <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Filter Questions</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label htmlFor={conditionFilterId} className="text-xs font-medium text-gray-500 mb-1 block">Condition</label>
                      <select id={conditionFilterId} value={conditionFilter} onChange={e => setConditionFilter(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400">
                        <option value="">All conditions</option>
                        {conditions.slice(0, 50).map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={regionFilterId} className="text-xs font-medium text-gray-500 mb-1 block">Region</label>
                      <select id={regionFilterId} value={regionFilter} onChange={e => setRegionFilter(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400">
                        <option value="">All regions</option>
                        {REGION_OPTIONS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                      </select>
                    </div>
                    {(conditionFilter || regionFilter || searchQuery) && (
                      <button onClick={() => { setConditionFilter(""); setRegionFilter(""); setSearchQuery(""); setRoleFilter(""); }}
                        className="w-full text-xs text-teal-600 hover:text-teal-800 transition-colors py-1 font-medium">
                        ✕ Clear all filters
                      </button>
                    )}
                  </div>
                </div>

                {/* Ask CTA */}
                <div className="rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.38 0.12 220) 100%)" }}>
                  <h3 className="font-bold text-sm mb-1">Have a question?</h3>
                  <p className="text-xs text-white/80 mb-3 leading-relaxed">Our community of parents, caregivers, and professionals is here to help.</p>
                  <button onClick={() => setShowModal(true)}
                    className="w-full py-2 rounded-lg bg-white text-xs font-semibold transition-colors hover:bg-gray-50"
                    style={{ color: "oklch(0.48 0.12 192)" }}>
                    Ask a Question →
                  </button>
                </div>

                {/* Popular conditions */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                  <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">Popular Conditions</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["Autism", "ADHD", "Down Syndrome", "Cerebral Palsy", "Epilepsy", "Dyslexia", "PTSD", "Anxiety"].map(cond => (
                      <button key={cond} onClick={() => { const c = conditions.find(x => x.name.toLowerCase().includes(cond.toLowerCase())); if (c) setConditionFilter(c.slug); }}
                        className="text-xs px-2 py-1 rounded-full border border-gray-200 text-gray-600 hover:border-teal-400 hover:text-teal-700 transition-colors">
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              {/* ── QUESTION LIST ── */}
              <div className="flex-1 min-w-0">
                {/* Featured question */}
                {!isLoading && featuredQuestion && !searchQuery && !conditionFilter && !regionFilter && !roleFilter && (
                  <div className="mb-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">Most Helpful This Week</span>
                    </div>
                    <button onClick={() => setSelectedQuestion(featuredQuestion.id)}
                      className="w-full text-left rounded-2xl border-2 border-amber-200 bg-amber-50/50 p-5 hover:border-amber-300 hover:shadow-md transition-all duration-200 group">
                      <div className="flex items-start gap-4">
                        <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-0.5">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-100">
                            <ThumbsUp className="h-4 w-4 text-amber-600" />
                          </div>
                          <span className="text-sm font-bold text-amber-700">{featuredQuestion.upvotes}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap gap-2 mb-2">
                            <RoleBadge role={featuredQuestion.roleTag} />
                            {featuredQuestion.conditionTag && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100 font-medium">
                                {conditions.find(c => c.slug === featuredQuestion.conditionTag)?.name ?? featuredQuestion.conditionTag}
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>
                            {featuredQuestion.title}
                          </h3>
                          <p className="text-xs text-gray-500 line-clamp-2 mb-3">{featuredQuestion.body}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-400">
                            <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" />{featuredQuestion.answerCount} answer{featuredQuestion.answerCount !== 1 ? "s" : ""}</span>
                            <span>·</span>
                            <span>{featuredQuestion.authorName}</span>
                            <span className="ml-auto inline-flex items-center gap-1 font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                              Read answers <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                )}

                {/* Section header */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {searchQuery ? `Results for "${searchQuery}"` : roleFilter ? `${TOPIC_CATEGORIES.find(c => c.value === roleFilter)?.label} Questions` : "All Questions"}
                  </h2>
                  {!isLoading && (
                    <span className="text-xs text-gray-400">{filteredQuestions.length} question{filteredQuestions.length !== 1 ? "s" : ""}</span>
                  )}
                </div>

                {isLoading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                ) : filteredQuestions.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                    <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                    <p className="font-semibold text-gray-600 mb-1">No questions found</p>
                    <p className="text-sm text-gray-400 mb-4">
                      {searchQuery ? `No results for "${searchQuery}"` : "No questions in this category yet."}
                    </p>
                    <button onClick={() => setShowModal(true)}
                      className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      Ask the First Question
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredQuestions.map((q, idx) => {
                      if (q.id === featuredQuestion?.id && !searchQuery && !conditionFilter && !regionFilter && !roleFilter) return null;
                      return (
                        <button key={q.id} onClick={() => setSelectedQuestion(q.id)}
                          className="w-full text-left bg-white rounded-2xl border border-gray-100 p-5 hover:border-teal-200 hover:shadow-md transition-all duration-200 group">
                          <div className="flex items-start gap-4">
                            {/* Vote count */}
                            <div className="flex flex-col items-center gap-0.5 flex-shrink-0 pt-0.5 w-10">
                              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-50 group-hover:bg-teal-50 transition-colors">
                                <ThumbsUp className="h-4 w-4 text-gray-300 group-hover:text-teal-400 transition-colors" />
                              </div>
                              <span className="text-xs font-bold text-gray-500">{q.upvotes}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap gap-1.5 mb-2">
                                <RoleBadge role={q.roleTag} />
                                {q.conditionTag && (
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100 font-medium">
                                    {conditions.find(c => c.slug === q.conditionTag)?.name ?? q.conditionTag}
                                  </span>
                                )}
                                {q.region && (
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                                    {REGION_OPTIONS.find(r => r.value === q.region)?.label ?? q.region}
                                  </span>
                                )}
                              </div>
                              <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1.5 group-hover:text-teal-700 transition-colors">
                                {q.title}
                              </h3>
                              <p className="text-xs text-gray-500 line-clamp-2 mb-3">{q.body}</p>
                              <div className="flex flex-wrap gap-3 items-center text-xs text-gray-400">
                                <span className={`flex items-center gap-1 font-medium ${q.answerCount > 0 ? "text-teal-600" : "text-gray-400"}`}>
                                  <MessageSquare className="h-3 w-3" />
                                  {q.answerCount} answer{q.answerCount !== 1 ? "s" : ""}
                                </span>
                                <span>·</span>
                                <span>{q.authorName}</span>
                                <span>·</span>
                                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{timeAgo(q.createdAt)}</span>
                                <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "oklch(0.48 0.12 192)" }}>
                                  View <ArrowRight className="h-3 w-3" />
                                </span>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const url = `${window.location.origin}/community/ask?q=${q.id}`;
                                    const text = encodeURIComponent(`Anyone have advice on this? "${q.title}" — via @abilityvillage`);
                                    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`, "_blank", "noopener");
                                  }}
                                  className="ml-1 flex items-center gap-1 text-xs text-gray-300 hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100"
                                  title="Share this question on Twitter/X"
                                >
                                  <Share2 className="h-3 w-3" />
                                  Share
                                </button>
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      {showModal && <AskQuestionModal onClose={() => setShowModal(false)} onSuccess={() => refetch()} />}
    </div>
  );
}
