/**
 * Speech Progress Tracker — Progress Dashboard
 * Route: /tools/speech-progress-tracker/person/:personId/progress
 *
 * Shows word inventory, session history, and summary statistics.
 * Warm, non-clinical language throughout.
 */

import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Loader2, BarChart2, Star, BookOpen,
  TrendingUp, MessageCircle, Calendar, Download
} from "lucide-react";

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; desc: string }> = {
  consistent: { label: "Consistent", color: "oklch(0.35 0.15 145)", bg: "oklch(0.90 0.08 145)", desc: "Produced clearly 3+ times" },
  close: { label: "Close", color: "oklch(0.45 0.15 200)", bg: "oklch(0.90 0.06 200)", desc: "Clearly attempting, not yet clear" },
  emerging: { label: "Emerging", color: "oklch(0.50 0.15 55)", bg: "oklch(0.94 0.08 55)", desc: "Beginning to appear" },
  not_yet: { label: "Not yet", color: "oklch(0.50 0.10 30)", bg: "oklch(0.94 0.06 30)", desc: "Attempted but not close" },
  not_observed: { label: "Not observed", color: "oklch(0.55 0.05 240)", bg: "oklch(0.94 0.03 240)", desc: "No clear attempts yet" },
};

function WordChip({ word, status, isMeaningful }: { word: string; status: string; isMeaningful?: boolean }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.not_observed;
  return (
    <span
      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium"
      style={{ backgroundColor: cfg.bg, color: cfg.color }}
    >
      {isMeaningful && <Star className="h-3 w-3 fill-current opacity-70" />}
      {word}
    </span>
  );
}

export default function SpeechTrackerProgress() {
  const { personId } = useParams<{ personId: string }>();
  const id = parseInt(personId ?? "0", 10);
  const { isAuthenticated } = useAuth();

  const { data: person } = trpc.speech.getPerson.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const { data: dashboard, isLoading } = trpc.speech.getProgressDashboard.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  const summary = dashboard?.summary;
  const wordInventory = dashboard?.wordInventory;
  const recentSessions = dashboard?.recentSessions ?? [];
  const activeTargets = dashboard?.activeTargets ?? [];

  const allWords = [
    ...(wordInventory?.consistent ?? []).map((w: any) => ({ ...w, status: "consistent" })),
    ...(wordInventory?.close ?? []).map((w: any) => ({ ...w, status: "close" })),
    ...(wordInventory?.emerging ?? []).map((w: any) => ({ ...w, status: "emerging" })),
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">
        <div className="container py-8 max-w-3xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
            <Link href={`/tools/speech-progress-tracker/person/${id}`} className="hover:text-gray-700 flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" /> {person?.name ?? "Profile"}
            </Link>
            <span className="text-gray-300">/</span>
            <span style={{ color: "oklch(0.48 0.12 192)" }}>Progress</span>
          </div>

          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              {person?.name}'s Progress
            </h1>
            <Link href={`/tools/speech-progress-tracker/person/${id}/export`}>
              <Button variant="outline" className="flex items-center gap-2 text-sm">
                <Download className="h-4 w-4" /> Export
              </Button>
            </Link>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-6">
            <strong>Family-reported observations only.</strong> This is not a clinical assessment or formal speech evaluation. Please share with a speech-language pathologist for professional interpretation.
          </div>

          {/* Summary stats */}
          {summary && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Sessions completed", value: summary.totalSessions, icon: Calendar },
                { label: "Words tracked", value: summary.totalWordsTracked, icon: BookOpen },
                { label: "Consistent words", value: summary.consistentWords, icon: TrendingUp },
                { label: "Spontaneous attempts", value: summary.spontaneousAttempts, icon: MessageCircle },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
                  <Icon className="h-5 w-5 mx-auto mb-2" style={{ color: "oklch(0.48 0.12 192)" }} />
                  <div className="text-2xl font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>{value}</div>
                  <div className="text-xs text-gray-500 mt-0.5 leading-tight">{label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Word inventory */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Word inventory</h2>
              <p className="text-xs text-gray-500 mt-0.5">Based on confirmed observations. <Star className="h-3 w-3 inline" style={{ color: "oklch(0.72 0.15 55)" }} /> = personally meaningful word.</p>
            </div>

            {allWords.length === 0 ? (
              <div className="px-6 py-12 text-center text-gray-400">
                <BarChart2 className="h-10 w-10 mx-auto mb-3 opacity-40" />
                <p className="text-sm">No words in the inventory yet.</p>
                <p className="text-xs mt-1">Complete a tracking session and confirm some attempts to start building the inventory.</p>
              </div>
            ) : (
              <div className="p-6 space-y-6">
                {(["consistent", "close", "emerging"] as const).map((status) => {
                  const words = allWords.filter((w) => w.status === status);
                  if (words.length === 0) return null;
                  const cfg = STATUS_CONFIG[status];
                  return (
                    <div key={status}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm font-semibold" style={{ color: cfg.color }}>{cfg.label}</span>
                        <span className="text-xs text-gray-400">— {cfg.desc}</span>
                        <span className="ml-auto text-xs text-gray-400">{words.length} word{words.length !== 1 ? "s" : ""}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {words.map((w: any) => (
                          <WordChip key={w.word} word={w.word} status={status} isMeaningful={w.isMeaningful} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active practice targets */}
          {activeTargets.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Current practice targets</h2>
              </div>
              <div className="p-4 space-y-3">
                {activeTargets.map((target: any) => (
                  <div key={target.id} className="flex items-start gap-3 px-4 py-3 rounded-xl"
                    style={{ backgroundColor: "oklch(0.96 0.03 192)" }}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      {target.targetWord.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{target.targetWord}</div>
                      <div className="text-xs text-gray-600 mt-0.5">{target.reason}</div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        {target.recommendedBy === "system" ? "Suggested by the tool" : "Caregiver-selected"}
                        {target.practiceSessionCount > 0 && ` · ${target.practiceSessionCount} practice session${target.practiceSessionCount !== 1 ? "s" : ""}`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-6 pb-4">
                <Link href={`/tools/speech-progress-tracker/person/${id}/practice`}>
                  <Button variant="outline" className="w-full text-sm">
                    Go to practice cards
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* Recent sessions */}
          {recentSessions.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Recent sessions</h2>
              </div>
              <div className="divide-y divide-gray-50">
                {recentSessions.map((session: any) => (
                  <div key={session.id} className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                      <BookOpen className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium" style={{ color: "oklch(0.22 0.06 240)" }}>
                        {session.sessionType === "track" ? "Tracking session" : session.sessionType === "practice" ? "Practice session" : "Track & practice"}
                      </div>
                      {session.context && <div className="text-xs text-gray-500">{session.context}</div>}
                      <div className="text-xs text-gray-400">
                        {new Date(session.createdAt).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
                      </div>
                    </div>
                    <Link href={`/tools/speech-progress-tracker/person/${id}/review/${session.id}`}>
                      <Button variant="outline" size="sm" className="text-xs">Review</Button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Start session CTA */}
          <div className="mt-6 text-center">
            <Link href={`/tools/speech-progress-tracker/person/${id}/track`}>
              <Button className="text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                Start a new session
              </Button>
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
