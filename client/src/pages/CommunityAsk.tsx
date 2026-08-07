/* Community Ask a Question Board
 * Lists questions with condition/region/role filters, upvoting, and a post form.
 * Anonymous posting allowed; upvoting requires login.
 */
import { useState, useMemo } from "react";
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
  Filter, Clock, CheckCircle, Loader2
} from "lucide-react";
import { toast } from "sonner";

const ROLE_OPTIONS = [
  { value: "parent", label: "Parent / Guardian" },
  { value: "caregiver", label: "Caregiver" },
  { value: "self", label: "Self-Advocate" },
  { value: "professional", label: "Professional" },
  { value: "educator", label: "Educator" },
  { value: "veteran", label: "Veteran" },
];

const REGION_OPTIONS = [
  { value: "usa", label: "🇺🇸 United States" },
  { value: "canada", label: "🇨🇦 Canada" },
  { value: "uk", label: "🇬🇧 United Kingdom" },
  { value: "europe", label: "🇪🇺 Europe" },
];

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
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

  const filteredConditions = useMemo(() =>
    conditionSearch.length < 2 ? conditions.slice(0, 8) :
    conditions.filter(c => c.name.toLowerCase().includes(conditionSearch.toLowerCase())).slice(0, 8),
    [conditionSearch]
  );

  const postMutation = trpc.community.postQuestion.useMutation({
    onSuccess: () => { toast.success("Question posted!"); onSuccess(); onClose(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Ask a Question</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 transition-colors"><X className="h-4 w-4 text-gray-400" /></button>
        </div>
        <div className="p-5 space-y-4">
          {!user && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Your Name (optional)</label>
              <input value={authorName} onChange={e => setAuthorName(e.target.value)} placeholder="Anonymous" className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Question Title <span className="text-red-400">*</span></label>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. My 4-year-old was just diagnosed with autism in Texas — where do I start?" className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" maxLength={500} />
            <p className="text-xs text-gray-400 mt-1">{title.length}/500</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Details <span className="text-red-400">*</span></label>
            <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Share more context — the more detail you provide, the better answers you'll get." rows={4} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none" maxLength={5000} />
            <p className="text-xs text-gray-400 mt-1">{body.length}/5000</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Condition (optional)</label>
              <input value={conditionSearch} onChange={e => { setConditionSearch(e.target.value); setConditionTag(""); }} placeholder="Search conditions..." className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400 mb-1" />
              {conditionSearch && !conditionTag && (
                <div className="border border-gray-100 rounded-xl overflow-hidden max-h-32 overflow-y-auto">
                  {filteredConditions.map(c => (
                    <button key={c.slug} onClick={() => { setConditionTag(c.slug); setConditionSearch(c.name); }} className="w-full text-left px-3 py-1.5 text-xs hover:bg-gray-50 transition-colors">{c.name}</button>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Region (optional)</label>
              <select value={region} onChange={e => setRegion(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400">
                <option value="">Any region</option>
                {REGION_OPTIONS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">I am a... (optional)</label>
            <div className="flex flex-wrap gap-2">
              {ROLE_OPTIONS.map(r => (
                <button key={r.value} onClick={() => setRoleTag(roleTag === r.value ? "" : r.value)} className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${roleTag === r.value ? "border-teal-400 bg-teal-50 text-teal-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>{r.label}</button>
              ))}
            </div>
          </div>
          <button
            onClick={() => postMutation.mutate({ title, body, authorName: authorName || "Anonymous", conditionTag: conditionTag || undefined, region: region || undefined, roleTag: roleTag || undefined })}
            disabled={title.length < 10 || body.length < 20 || postMutation.isPending}
            className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            {postMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mx-auto" /> : "Post Question"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CommunityAskPage() {
  const { isAuthenticated } = useAuth();
  const [conditionFilter, setConditionFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [answerBody, setAnswerBody] = useState("");
  const [answerName, setAnswerName] = useState("");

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

  const reportMutation = trpc.community.reportContent.useMutation({
    onSuccess: () => toast.success("Report submitted. Thank you for helping keep the community safe."),
    onError: () => toast.error("Failed to submit report. Please try again."),
  });
  const [reportingId, setReportingId] = useState<{type: "question"|"answer"|"review", id: number} | null>(null);
  const [reportReason, setReportReason] = useState<"spam"|"offensive"|"misinformation"|"harassment"|"other">("spam");

  const upvoteMutation = trpc.community.upvote.useMutation({
    onSuccess: () => { refetch(); refetchDetail(); },
    onError: () => toast.error("Sign in to upvote"),
  });

  const answerMutation = trpc.community.postAnswer.useMutation({
    onSuccess: () => { setAnswerBody(""); refetchDetail(); toast.success("Answer posted!"); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="Ask a Question — Disability & Special Needs Community Board | Ability Village"
        description="Ask questions and get answers from parents, caregivers, self-advocates, and professionals in the disability community. Filter by condition, region, and role."
        url="https://abilityvillage.com/community/ask"
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-14" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Community Q&A</span>
            </nav>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="max-w-xl">
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-3" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>Community</span>
                <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Ask a Question</h1>
                <p className="text-gray-300">Get answers from parents, caregivers, self-advocates, and professionals in the disability community.</p>
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-lg mt-2"
                style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
              >
                <Plus className="h-4 w-4" /> Ask a Question
              </button>
            </div>
          </div>
        </section>

        <div className="container py-8">
          {/* Question detail view */}
          {selectedQuestion !== null && questionDetail ? (
            <div>
              <button onClick={() => setSelectedQuestion(null)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors">
                ← Back to all questions
              </button>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center gap-1">
                    <button
                      onClick={() => isAuthenticated ? upvoteMutation.mutate({ targetType: "question", targetId: questionDetail.question.id }) : startLogin()}
                      className="p-2 rounded-xl hover:bg-teal-50 transition-colors"
                      title={isAuthenticated ? "Upvote" : "Sign in to upvote"}
                    >
                      <ThumbsUp className="h-5 w-5 text-gray-400" />
                    </button>
                    <span className="text-sm font-bold text-gray-700">{questionDetail.question.upvotes}</span>
                    <button
                      onClick={() => setReportingId({ type: "question", id: questionDetail.question.id })}
                      className="ml-2 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                      title="Report this question"
                    >
                      <Flag className="h-4 w-4 text-gray-300 hover:text-red-400" />
                    </button>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{questionDetail.question.title}</h2>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4 whitespace-pre-wrap">{questionDetail.question.body}</p>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                      <span>Asked by <strong>{questionDetail.question.authorName}</strong></span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{timeAgo(questionDetail.question.createdAt)}</span>
                      {questionDetail.question.conditionTag && <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">{conditions.find(c => c.slug === questionDetail.question.conditionTag)?.name ?? questionDetail.question.conditionTag}</span>}
                      {questionDetail.question.region && <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">{REGION_OPTIONS.find(r => r.value === questionDetail.question.region)?.label ?? questionDetail.question.region}</span>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Answers */}
              <h3 className="font-bold text-gray-900 mb-4">{questionDetail.answers.length} Answer{questionDetail.answers.length !== 1 ? "s" : ""}</h3>
              <div className="space-y-4 mb-8">
                {questionDetail.answers.map(a => (
                  <div key={a.id} className={`bg-white rounded-2xl border p-5 shadow-sm ${a.isAccepted ? "border-green-200" : "border-gray-100"}`}>
                    {a.isAccepted && <div className="flex items-center gap-1.5 text-xs font-semibold text-green-700 mb-3"><CheckCircle className="h-4 w-4" /> Accepted Answer</div>}
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center gap-1">
                        <button onClick={() => isAuthenticated ? upvoteMutation.mutate({ targetType: "answer", targetId: a.id }) : startLogin()} className="p-1.5 rounded-lg hover:bg-teal-50 transition-colors">
                          <ThumbsUp className="h-4 w-4 text-gray-400" />
                        </button>
                        <button onClick={() => setReportingId({ type: "answer", id: a.id })} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="Report this answer">
                          <Flag className="h-4 w-4 text-gray-300 hover:text-red-400" />
                        </button>
                        <span className="text-xs font-bold text-gray-600">{a.upvotes}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{a.body}</p>
                        <div className="flex gap-2 text-xs text-gray-400 mt-3">
                          <span><strong>{a.authorName}</strong></span>
                          <span>·</span>
                          <span>{timeAgo(a.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {questionDetail.answers.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">No answers yet. Be the first to help!</p>
                  </div>
                )}
              </div>

              {/* Post answer */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <h4 className="font-bold text-gray-900 mb-4 text-sm">Your Answer</h4>
                {!isAuthenticated && (
                  <input value={answerName} onChange={e => setAnswerName(e.target.value)} placeholder="Your name (optional)" className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 mb-3" />
                )}
                <textarea value={answerBody} onChange={e => setAnswerBody(e.target.value)} placeholder="Share your experience, resources, or advice..." rows={4} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none mb-3" />
                <button
                  onClick={() => answerMutation.mutate({ questionId: selectedQuestion, body: answerBody, authorName: answerName || "Anonymous" })}
                  disabled={answerBody.length < 10 || answerMutation.isPending}
                  className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm disabled:opacity-50"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  {answerMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Post Answer"}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-6 flex-col lg:flex-row">
              {/* Filters sidebar */}
              <div className="lg:w-56 flex-shrink-0">
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm sticky top-24">
                  <div className="flex items-center gap-2 mb-4">
                    <Filter className="h-4 w-4 text-gray-400" />
                    <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Filter</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">Condition</label>
                      <select value={conditionFilter} onChange={e => setConditionFilter(e.target.value)} className="w-full px-2 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400">
                        <option value="">All conditions</option>
                        {conditions.slice(0, 30).map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">Region</label>
                      <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)} className="w-full px-2 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400">
                        <option value="">All regions</option>
                        {REGION_OPTIONS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                      </select>
                    </div>
                    {(conditionFilter || regionFilter) && (
                      <button onClick={() => { setConditionFilter(""); setRegionFilter(""); }} className="w-full text-xs text-gray-400 hover:text-gray-600 transition-colors py-1">Clear filters</button>
                    )}
                  </div>
                </div>
              </div>

              {/* Question list */}
              <div className="flex-1">
                {isLoading ? (
                  <div className="flex items-center justify-center py-16"><Loader2 className="h-8 w-8 animate-spin text-gray-300" /></div>
                ) : !data?.questions.length ? (
                  <div className="text-center py-16 text-gray-400">
                    <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p className="font-semibold text-gray-600 mb-1">No questions yet</p>
                    <p className="text-sm mb-4">Be the first to ask a question in this community.</p>
                    <button onClick={() => setShowModal(true)} className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Ask the First Question</button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {data.questions.map(q => (
                      <button key={q.id} onClick={() => setSelectedQuestion(q.id)} className="w-full text-left bg-white rounded-2xl border border-gray-100 p-5 hover:border-teal-200 hover:shadow-md transition-all duration-200 group">
                        <div className="flex items-start gap-4">
                          <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-0.5">
                            <ThumbsUp className="h-4 w-4 text-gray-300 group-hover:text-teal-400 transition-colors" />
                            <span className="text-xs font-bold text-gray-500">{q.upvotes}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-2 group-hover:text-teal-700 transition-colors">{q.title}</h3>
                            <p className="text-xs text-gray-500 line-clamp-2 mb-3">{q.body}</p>
                            <div className="flex flex-wrap gap-2 items-center">
                              <span className="flex items-center gap-1 text-xs text-gray-400"><MessageSquare className="h-3 w-3" />{q.answerCount} answer{q.answerCount !== 1 ? "s" : ""}</span>
                              <span className="text-xs text-gray-300">·</span>
                              <span className="text-xs text-gray-400">{q.authorName}</span>
                              <span className="text-xs text-gray-300">·</span>
                              <span className="flex items-center gap-1 text-xs text-gray-400"><Clock className="h-3 w-3" />{timeAgo(q.createdAt)}</span>
                              {q.conditionTag && <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">{conditions.find(c => c.slug === q.conditionTag)?.name ?? q.conditionTag}</span>}
                              {q.region && <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">{REGION_OPTIONS.find(r => r.value === q.region)?.label ?? q.region}</span>}
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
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