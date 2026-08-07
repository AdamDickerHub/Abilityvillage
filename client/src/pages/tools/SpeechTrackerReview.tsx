/**
 * Speech Progress Tracker — Session Review
 * Route: /tools/speech-progress-tracker/person/:personId/review/:sessionId
 *
 * Post-session review: confirm, edit score, or discard each attempt.
 * Only confirmed/edited attempts update the word inventory.
 * Caregivers can also change the score before confirming.
 */

import { Link, useParams, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft, Check, X, HelpCircle, Loader2, CheckCircle,
  ChevronRight, Edit2, ChevronDown, ChevronUp, BarChart2
} from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import AudioUploadPanel from "@/components/speech/AudioUploadPanel";
import { PlayWordButton } from "@/components/speech/PlayWordButton";
import SEO from "@/components/SEO";

const SCORE_OPTIONS = [
  { value: "clear", label: "Clear", desc: "Recognisable to most listeners", color: "oklch(0.40 0.15 145)", bg: "oklch(0.92 0.06 145)" },
  { value: "close", label: "Close", desc: "Recognisable with context", color: "oklch(0.48 0.12 192)", bg: "oklch(0.92 0.06 192)" },
  { value: "not_yet", label: "Not yet", desc: "Attempt heard, not recognisable", color: "oklch(0.55 0.15 30)", bg: "oklch(0.94 0.06 30)" },
  { value: "not_sure", label: "Not sure", desc: "Unclear what was produced", color: "oklch(0.50 0.05 240)", bg: "oklch(0.94 0.03 240)" },
  { value: "no_attempt", label: "No attempt", desc: "No vocalisation heard", color: "oklch(0.55 0.05 0)", bg: "oklch(0.95 0.02 0)" },
  { value: "declined", label: "Declined", desc: "Person chose not to attempt", color: "oklch(0.45 0.10 280)", bg: "oklch(0.94 0.04 280)" },
] as const;

type ScoreValue = typeof SCORE_OPTIONS[number]["value"];

const SCORE_MAP = Object.fromEntries(SCORE_OPTIONS.map((o) => [o.value, o])) as Record<ScoreValue, typeof SCORE_OPTIONS[number]>;

function AttemptReviewCard({
  attempt,
  sessionId,
  personId,
  onConfirm,
  onEdit,
  onDiscard,
  onUnable,
  isPending,
}: {
  attempt: any;
  sessionId: number;
  personId: number;
  onConfirm: (id: number) => void;
  onEdit: (id: number, editedScore: ScoreValue, editNotes: string) => void;
  onDiscard: (id: number) => void;
  onUnable: (id: number) => void;
  isPending: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [editScore, setEditScore] = useState<ScoreValue>(attempt.caregiverScore as ScoreValue);
  const [editNotes, setEditNotes] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [showAudio, setShowAudio] = useState(false);

  const score = SCORE_MAP[attempt.caregiverScore as ScoreValue] ?? SCORE_MAP.not_sure;
  const isReviewed = attempt.confirmationStatus !== "unreviewed";

  const handleEditSubmit = () => {
    onEdit(attempt.id, editScore, editNotes);
    setEditing(false);
  };

  return (
    <>
    <SEO title="Session Review — Speech Tracker" description="Review and confirm speech session attempts." url="/tools/speech-progress-tracker/review" />
<div className={`bg-white rounded-xl border transition-all duration-200 overflow-hidden ${
      isReviewed
        ? attempt.confirmationStatus === "confirmed" || attempt.confirmationStatus === "edited"
          ? "border-green-200 bg-green-50/30"
          : attempt.confirmationStatus === "discarded"
          ? "border-red-100 opacity-60"
          : "border-gray-200 opacity-70"
        : "border-gray-200 shadow-sm"
    }`}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Word avatar */}
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            aria-hidden="true"
          >
            {attempt.targetWord.charAt(0).toUpperCase()}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <PlayWordButton word={attempt.targetWord} size="sm" />
              <span className="font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>
                {attempt.targetWord}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: score.bg, color: score.color }}
              >
                {score.label}
              </span>
              {attempt.attemptType && attempt.attemptType !== "unknown" && (
                <span className="text-xs text-gray-400 capitalize">{attempt.attemptType}</span>
              )}
              {isReviewed && (
                <span className="flex items-center gap-1 text-xs text-gray-400">
                  {(attempt.confirmationStatus === "confirmed" || attempt.confirmationStatus === "edited") && (
                    <CheckCircle className="h-3.5 w-3.5 text-green-500" aria-hidden="true" />
                  )}
                  {attempt.confirmationStatus === "discarded" && (
                    <X className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                  )}
                  {attempt.confirmationStatus === "unable_to_determine" && (
                    <HelpCircle className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                  )}
                  <span className="capitalize">{attempt.confirmationStatus.replace(/_/g, " ")}</span>
                </span>
              )}
            </div>

            {/* Expandable details */}
            {(attempt.soundedLike || attempt.beginningHeard || attempt.middleHeard || attempt.endingHeard || attempt.notes) && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-1 text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors"
                aria-expanded={expanded}
              >
                {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                {expanded ? "Hide details" : "Show details"}
              </button>
            )}

            {expanded && (
              <div className="mt-2 space-y-1">
                {attempt.soundedLike && (
                  <p className="text-xs text-gray-500">Sounded like: <em>"{attempt.soundedLike}"</em></p>
                )}
                {(attempt.beginningHeard || attempt.middleHeard || attempt.endingHeard) && (
                  <div className="flex gap-1">
                    {attempt.beginningHeard && <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">Beginning</span>}
                    {attempt.middleHeard && <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">Middle</span>}
                    {attempt.endingHeard && <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">Ending</span>}
                  </div>
                )}
                {attempt.notes && (
                  <p className="text-xs text-gray-500 italic">{attempt.notes}</p>
                )}
              </div>
            )}
          </div>

          {/* Action buttons — only shown when not yet reviewed */}
          {!isReviewed && !editing && (
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={() => onConfirm(attempt.id)}
                disabled={isPending}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-green-50 disabled:opacity-50"
                aria-label={`Confirm attempt: ${attempt.targetWord}`}
                title="Confirm"
              >
                <Check className="h-5 w-5 text-green-600" aria-hidden="true" />
              </button>
              <button
                onClick={() => setEditing(true)}
                disabled={isPending}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 disabled:opacity-50"
                aria-label={`Edit score for attempt: ${attempt.targetWord}`}
                title="Edit score before confirming"
              >
                <Edit2 className="h-4 w-4 text-blue-500" aria-hidden="true" />
              </button>
              <button
                onClick={() => onUnable(attempt.id)}
                disabled={isPending}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-gray-100 disabled:opacity-50"
                aria-label={`Mark as unable to determine: ${attempt.targetWord}`}
                title="Unable to determine"
              >
                <HelpCircle className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </button>
              <button
                onClick={() => onDiscard(attempt.id)}
                disabled={isPending}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-red-50 disabled:opacity-50"
                aria-label={`Discard attempt: ${attempt.targetWord}`}
                title="Discard"
              >
                <X className="h-5 w-5 text-red-400" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Audio upload toggle */}
        {!editing && (
          <div className="px-4 pb-2">
            <button
              onClick={() => setShowAudio((v) => !v)}
              className="flex items-center gap-1.5 text-xs text-teal-600 hover:text-teal-800 transition-colors"
            >
              {showAudio ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              {showAudio ? "Hide audio analysis" : "Upload audio for AI analysis"}
            </button>
          </div>
        )}
        {showAudio && !editing && (
          <div className="px-4 pb-4 pt-2 border-t border-gray-100">
            <AudioUploadPanel
              personId={personId}
              sessionId={sessionId}
              attemptId={attempt.id}
              targetWord={attempt.targetWord}
            />
          </div>
        )}

        {/* Inline edit panel */}
        {editing && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Change score before confirming
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SCORE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setEditScore(opt.value)}
                  className="rounded-lg px-3 py-2 text-left border-2 transition-all duration-150 min-h-[44px]"
                  style={{
                    borderColor: editScore === opt.value ? opt.color : "transparent",
                    backgroundColor: editScore === opt.value ? opt.bg : "oklch(0.97 0.01 240)",
                  }}
                  aria-pressed={editScore === opt.value}
                  aria-label={`${opt.label}: ${opt.desc}`}
                >
                  <div className="text-xs font-semibold" style={{ color: opt.color }}>{opt.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5 leading-tight">{opt.desc}</div>
                </button>
              ))}
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                Reason for change (optional)
              </label>
              <Textarea
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="e.g. Listened again — it was clearer than I thought..."
                className="text-sm resize-none"
                rows={2}
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleEditSubmit}
                disabled={isPending}
                className="flex-1 text-white min-h-[44px]"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm with new score"}
              </Button>
              <Button
                variant="outline"
                onClick={() => setEditing(false)}
                className="min-h-[44px]"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}

export default function SpeechTrackerReview() {
  const { personId, sessionId } = useParams<{ personId: string; sessionId: string }>();
  const [, navigate] = useLocation();
  const pId = parseInt(personId ?? "0", 10);
  const sId = parseInt(sessionId ?? "0", 10);
  const { isAuthenticated } = useAuth();
  const [pendingId, setPendingId] = useState<number | null>(null);

  const utils = trpc.useUtils();

  const { data, isLoading, refetch } = trpc.speech.getSession.useQuery(
    { sessionId: sId },
    { enabled: isAuthenticated && sId > 0 }
  );

  const confirmMutation = trpc.speech.confirmAttempt.useMutation({
    onSuccess: () => {
      refetch();
      utils.speech.getProgressDashboard.invalidate({ personId: pId });
      utils.speech.getProgressTimeline.invalidate({ personId: pId });
      setPendingId(null);
    },
    onError: (err) => {
      toast.error("Could not update: " + err.message);
      setPendingId(null);
    },
  });

  const handleConfirm = (attemptId: number) => {
    setPendingId(attemptId);
    confirmMutation.mutate({ attemptId, confirmationStatus: "confirmed" });
  };

  const handleEdit = (attemptId: number, editedScore: string, editNotes: string) => {
    setPendingId(attemptId);
    confirmMutation.mutate({
      attemptId,
      confirmationStatus: "edited",
      editedScore: editedScore as any,
      editNotes: editNotes || undefined,
    });
  };

  const handleDiscard = (attemptId: number) => {
    setPendingId(attemptId);
    confirmMutation.mutate({ attemptId, confirmationStatus: "discarded" });
  };

  const handleUnable = (attemptId: number) => {
    setPendingId(attemptId);
    confirmMutation.mutate({ attemptId, confirmationStatus: "unable_to_determine" });
  };

  const handleConfirmAll = () => {
    const unreviewedAttempts = attempts.filter((a: any) => a.confirmationStatus === "unreviewed");
    if (unreviewedAttempts.length === 0) return;
    // Confirm sequentially
    unreviewedAttempts.forEach((a: any) => {
      confirmMutation.mutate({ attemptId: a.id, confirmationStatus: "confirmed" });
    });
    toast.success(`Confirming all ${unreviewedAttempts.length} attempts...`);
  };

  const attempts = data?.attempts ?? [];
  const unreviewed = attempts.filter((a: any) => a.confirmationStatus === "unreviewed");
  const reviewed = attempts.filter((a: any) => a.confirmationStatus !== "unreviewed");
  const confirmed = attempts.filter((a: any) =>
    a.confirmationStatus === "confirmed" || a.confirmationStatus === "edited"
  );
  const allReviewed = attempts.length > 0 && unreviewed.length === 0;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">
        <div className="container py-8 max-w-2xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
            <Link
              href={`/tools/speech-progress-tracker/person/${pId}`}
              className="hover:text-gray-700 flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" /> Profile
            </Link>
            <span className="text-gray-300">/</span>
            <span style={{ color: "oklch(0.48 0.12 192)" }}>Review session</span>
          </div>

          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <h1
                className="text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}
              >
                Review session
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Confirm, edit, or discard each attempt. Only confirmed attempts update the word inventory.
              </p>
            </div>
            {unreviewed.length > 1 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleConfirmAll}
                disabled={confirmMutation.isPending}
                className="flex-shrink-0 text-xs"
                aria-label="Confirm all unreviewed attempts"
              >
                <Check className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                Confirm all
              </Button>
            )}
          </div>

          {/* Progress bar */}
          {attempts.length > 0 && (
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm mb-6 mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">
                  {reviewed.length} of {attempts.length} reviewed
                </span>
                <span className="font-semibold" style={{ color: "oklch(0.40 0.15 145)" }}>
                  {confirmed.length} confirmed
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full bg-gray-100 overflow-hidden"
                role="progressbar"
                aria-valuenow={reviewed.length}
                aria-valuemin={0}
                aria-valuemax={attempts.length}
                aria-label={`${reviewed.length} of ${attempts.length} attempts reviewed`}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${attempts.length > 0 ? (reviewed.length / attempts.length) * 100 : 0}%`,
                    backgroundColor: "oklch(0.48 0.12 192)",
                  }}
                />
              </div>
              {allReviewed && (
                <p className="text-xs text-green-600 font-medium mt-2 flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  All attempts reviewed — word inventory updated.
                </p>
              )}
            </div>
          )}

          {/* Unreviewed attempts */}
          {unreviewed.length > 0 && (
            <section className="mb-6" aria-label="Attempts needing review">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">
                Needs review ({unreviewed.length})
              </h2>
              <div className="space-y-3">
                {unreviewed.map((attempt: any) => (
                  <AttemptReviewCard
                    key={attempt.id}
                    attempt={attempt}
                    sessionId={sId}
                    personId={pId}
                    onConfirm={handleConfirm}
                    onEdit={handleEdit}
                    onDiscard={handleDiscard}
                    onUnable={handleUnable}
                    isPending={pendingId === attempt.id && confirmMutation.isPending}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Reviewed attempts */}
          {reviewed.length > 0 && (
            <section className="mb-6" aria-label="Reviewed attempts">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">
                Reviewed ({reviewed.length})
              </h2>
              <div className="space-y-3">
                {reviewed.map((attempt: any) => (
                  <AttemptReviewCard
                    key={attempt.id}
                    attempt={attempt}
                    sessionId={sId}
                    personId={pId}
                    onConfirm={handleConfirm}
                    onEdit={handleEdit}
                    onDiscard={handleDiscard}
                    onUnable={handleUnable}
                    isPending={pendingId === attempt.id && confirmMutation.isPending}
                  />
                ))}
              </div>
            </section>
          )}

          {attempts.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p className="text-sm">No attempts were recorded in this session.</p>
              <Link href={`/tools/speech-progress-tracker/person/${pId}`}>
                <Button variant="outline" className="mt-4">Back to profile</Button>
              </Link>
            </div>
          )}

          {/* Footer CTA */}
          {attempts.length > 0 && (
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mt-6 space-y-3">
              <p className="text-sm text-gray-600">
                {unreviewed.length > 0
                  ? `${unreviewed.length} attempt${unreviewed.length > 1 ? "s" : ""} still need review. You can come back to this later.`
                  : "All done! The word inventory reflects today's session."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => navigate(`/tools/speech-progress-tracker/person/${pId}/progress`)}
                  className="flex-1 text-white min-h-[44px]"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  <BarChart2 className="h-4 w-4 mr-2" aria-hidden="true" />
                  View progress dashboard
                </Button>
                <Link href={`/tools/speech-progress-tracker/person/${pId}`}>
                  <Button variant="outline" className="w-full sm:w-auto min-h-[44px]">
                    Back to profile <ChevronRight className="h-4 w-4 ml-1" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
