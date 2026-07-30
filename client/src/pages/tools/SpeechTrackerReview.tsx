/**
 * Speech Progress Tracker — Session Review
 * Route: /tools/speech-progress-tracker/person/:personId/review/:sessionId
 *
 * Post-session review: confirm, edit, or discard each attempt.
 * Only confirmed attempts update the word inventory.
 */

import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Check, X, HelpCircle, Loader2, CheckCircle, ChevronRight
} from "lucide-react";
import { toast } from "sonner";

const SCORE_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  clear: { label: "Clear", color: "oklch(0.40 0.15 145)", bg: "oklch(0.92 0.06 145)" },
  close: { label: "Close", color: "oklch(0.55 0.15 200)", bg: "oklch(0.92 0.06 200)" },
  not_yet: { label: "Not yet", color: "oklch(0.55 0.15 30)", bg: "oklch(0.94 0.06 30)" },
  not_sure: { label: "Not sure", color: "oklch(0.50 0.05 240)", bg: "oklch(0.94 0.03 240)" },
  no_attempt: { label: "No attempt", color: "oklch(0.55 0.05 0)", bg: "oklch(0.95 0.02 0)" },
  declined: { label: "Declined", color: "oklch(0.45 0.10 280)", bg: "oklch(0.94 0.04 280)" },
};

function AttemptReviewCard({ attempt, onConfirm, onDiscard }: {
  attempt: any;
  onConfirm: (id: number) => void;
  onDiscard: (id: number) => void;
}) {
  const score = SCORE_LABELS[attempt.caregiverScore] ?? SCORE_LABELS.not_sure;
  const isReviewed = attempt.confirmationStatus !== "unreviewed";

  return (
    <div className={`bg-white rounded-xl border p-4 transition-all duration-200 ${isReviewed ? "opacity-70" : "border-gray-200 shadow-sm"}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
          {attempt.targetWord.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>{attempt.targetWord}</span>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: score.bg, color: score.color }}>
              {score.label}
            </span>
            <span className="text-xs text-gray-500">{attempt.attemptType}</span>
          </div>

          {attempt.soundedLike && (
            <p className="text-xs text-gray-500 mt-1">Sounded like: "{attempt.soundedLike}"</p>
          )}

          {(attempt.beginningHeard || attempt.middleHeard || attempt.endingHeard) && (
            <div className="flex gap-1 mt-1">
              {attempt.beginningHeard && <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">Beginning</span>}
              {attempt.middleHeard && <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">Middle</span>}
              {attempt.endingHeard && <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">Ending</span>}
            </div>
          )}

          {attempt.notes && (
            <p className="text-xs text-gray-500 mt-1 italic">{attempt.notes}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {isReviewed ? (
            <div className="flex items-center gap-1 text-xs text-gray-400">
              {attempt.confirmationStatus === "confirmed" && <CheckCircle className="h-4 w-4 text-green-500" />}
              {attempt.confirmationStatus === "discarded" && <X className="h-4 w-4 text-red-400" />}
              {attempt.confirmationStatus === "unable_to_determine" && <HelpCircle className="h-4 w-4 text-gray-400" />}
              <span className="capitalize">{attempt.confirmationStatus.replace(/_/g, " ")}</span>
            </div>
          ) : (
            <>
              <button
                onClick={() => onConfirm(attempt.id)}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-green-50"
                title="Confirm this attempt"
              >
                <Check className="h-5 w-5 text-green-600" />
              </button>
              <button
                onClick={() => onDiscard(attempt.id)}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-red-50"
                title="Discard this attempt"
              >
                <X className="h-5 w-5 text-red-400" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SpeechTrackerReview() {
  const { personId, sessionId } = useParams<{ personId: string; sessionId: string }>();
  const pId = parseInt(personId ?? "0", 10);
  const sId = parseInt(sessionId ?? "0", 10);
  const { isAuthenticated } = useAuth();

  const utils = trpc.useUtils();

  const { data, isLoading, refetch } = trpc.speech.getSession.useQuery(
    { sessionId: sId },
    { enabled: isAuthenticated && sId > 0 }
  );

  const confirmMutation = trpc.speech.confirmAttempt.useMutation({
    onSuccess: () => {
      refetch();
      utils.speech.getProgressDashboard.invalidate({ personId: pId });
    },
    onError: (err) => toast.error("Could not confirm: " + err.message),
  });

  const handleConfirm = (attemptId: number) => {
    confirmMutation.mutate({ attemptId, confirmationStatus: "confirmed" });
  };

  const handleDiscard = (attemptId: number) => {
    confirmMutation.mutate({ attemptId, confirmationStatus: "discarded" });
  };

  const attempts = data?.attempts ?? [];
  const unreviewed = attempts.filter((a: any) => a.confirmationStatus === "unreviewed");
  const reviewed = attempts.filter((a: any) => a.confirmationStatus !== "unreviewed");
  const confirmed = attempts.filter((a: any) => a.confirmationStatus === "confirmed");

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
            <Link href={`/tools/speech-progress-tracker/person/${pId}`} className="hover:text-gray-700 flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" /> Profile
            </Link>
            <span className="text-gray-300">/</span>
            <span style={{ color: "oklch(0.48 0.12 192)" }}>Review session</span>
          </div>

          <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
            Review session
          </h1>
          <p className="text-gray-600 text-sm mb-6">
            Confirm or discard each attempt while the session is fresh. Only confirmed attempts update the word inventory.
          </p>

          {/* Progress bar */}
          {attempts.length > 0 && (
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm mb-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">{reviewed.length} of {attempts.length} reviewed</span>
                <span className="font-semibold" style={{ color: "oklch(0.40 0.15 145)" }}>{confirmed.length} confirmed</span>
              </div>
              <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(reviewed.length / attempts.length) * 100}%`,
                    backgroundColor: "oklch(0.48 0.12 192)",
                  }}
                />
              </div>
            </div>
          )}

          {/* Unreviewed */}
          {unreviewed.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">
                Needs review ({unreviewed.length})
              </h2>
              <div className="space-y-3">
                {unreviewed.map((attempt: any) => (
                  <AttemptReviewCard
                    key={attempt.id}
                    attempt={attempt}
                    onConfirm={handleConfirm}
                    onDiscard={handleDiscard}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Reviewed */}
          {reviewed.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">
                Reviewed ({reviewed.length})
              </h2>
              <div className="space-y-3">
                {reviewed.map((attempt: any) => (
                  <AttemptReviewCard
                    key={attempt.id}
                    attempt={attempt}
                    onConfirm={handleConfirm}
                    onDiscard={handleDiscard}
                  />
                ))}
              </div>
            </div>
          )}

          {attempts.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p className="text-sm">No attempts recorded in this session.</p>
            </div>
          )}

          {/* Done */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mt-6">
            <p className="text-sm text-gray-600 mb-4">
              {unreviewed.length > 0
                ? `${unreviewed.length} attempt${unreviewed.length > 1 ? "s" : ""} still need review. You can come back to this later.`
                : "All attempts reviewed. The word inventory has been updated."}
            </p>
            <Link href={`/tools/speech-progress-tracker/person/${pId}/progress`}>
              <Button className="w-full text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                View progress dashboard <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
