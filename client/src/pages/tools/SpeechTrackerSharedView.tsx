/**
 * Speech Progress Tracker — Shared View (Public, Read-Only)
 * Route: /tools/speech-progress-tracker/share/:token
 *
 * No authentication required. Accessed via a share link created by a caregiver.
 * Designed for SLPs and support professionals to review progress.
 *
 * Privacy-first: shows only the person's first name, word inventory summary,
 * recent session list, and sound profile. No clinical scores, no severity labels.
 */

import { useParams, Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { Loader2, Star, BookOpen, Calendar, Info, ExternalLink, Volume2, Printer } from "lucide-react";
import { PlayWordButton } from "@/components/speech/PlayWordButton";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; desc: string }> = {
  consistent: { label: "Consistent", color: "oklch(0.35 0.15 145)", bg: "oklch(0.90 0.08 145)", desc: "Produced clearly across multiple sessions" },
  close: { label: "Close", color: "oklch(0.45 0.15 200)", bg: "oklch(0.90 0.06 200)", desc: "Clearly attempting, not yet fully clear" },
  emerging: { label: "Emerging", color: "oklch(0.50 0.15 55)", bg: "oklch(0.94 0.08 55)", desc: "Beginning to appear" },
  not_yet: { label: "Not yet", color: "oklch(0.50 0.10 30)", bg: "oklch(0.94 0.06 30)", desc: "Attempted but not close" },
  not_observed: { label: "Not observed", color: "oklch(0.55 0.05 240)", bg: "oklch(0.94 0.03 240)", desc: "No clear attempts recorded" },
};

const SOUND_STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  reliable: { label: "Reliable", color: "oklch(0.35 0.15 145)", bg: "oklch(0.90 0.08 145)" },
  emerging: { label: "Emerging", color: "oklch(0.50 0.15 55)", bg: "oklch(0.94 0.08 55)" },
  inconsistent: { label: "Inconsistent", color: "oklch(0.50 0.10 30)", bg: "oklch(0.94 0.06 30)" },
  not_observed: { label: "Not observed", color: "oklch(0.55 0.05 240)", bg: "oklch(0.94 0.03 240)" },
};

function WordChip({ word, status, isMeaningful }: { word: string; status: string; isMeaningful?: boolean }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.not_observed;
  return (
    <>
    <SEO title="Shared Speech Report — Speech Tracker" description="View a shared speech progress report." url="/tools/speech-progress-tracker/shared" />
<span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
      style={{ backgroundColor: cfg.bg, color: cfg.color }}
    >
      {isMeaningful && <Star className="h-3 w-3 fill-current opacity-70" aria-hidden="true" />}
      {word}
      <PlayWordButton word={word} size="sm" className="opacity-70 hover:opacity-100" />
    </span>
    </>
  );
}

function SoundChip({ sound, position, status }: { sound: string; position: string; status: string }) {
  const cfg = SOUND_STATUS_CONFIG[status] ?? SOUND_STATUS_CONFIG.not_observed;
  const posLabel = position === "initial" ? "Initial" : position === "medial" ? "Medial" : position === "final" ? "Final" : "Any";
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
      style={{ backgroundColor: cfg.bg, color: cfg.color }}
      title={`${posLabel} position — ${cfg.label}`}
    >
      <Volume2 className="h-3 w-3 opacity-60" aria-hidden="true" />
      /{sound}/ <span className="opacity-60 text-xs">({posLabel})</span>
    </span>
  );
}

function ErrorCard({ title, message, suggestion }: { title: string; message: string; suggestion?: string }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />
      <main className="flex-1 pt-[88px] flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "oklch(0.94 0.04 30)" }}
            >
              <Info className="h-6 w-6" style={{ color: "oklch(0.55 0.15 30)" }} aria-hidden="true" />
            </div>
            <h1
              className="text-xl font-bold mb-2"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}
            >
              {title}
            </h1>
            <p className="text-gray-600 text-sm mb-4">{message}</p>
            {suggestion && <p className="text-gray-400 text-xs mb-6">{suggestion}</p>}
            <Link href="/tools/speech-progress-tracker">
              <Button variant="outline" className="text-sm">
                Go to Speech Tracker
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function SpeechTrackerSharedView() {
  const { token } = useParams<{ token: string }>();

  const { data, isLoading, error } = trpc.speech.getSharedView.useQuery(
    { token: token ?? "" },
    { enabled: !!token, retry: false }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    const code = (error as any)?.data?.code;
    if (code === "FORBIDDEN") {
      const msg = error.message ?? "";
      if (msg.includes("revoked")) {
        return (
          <ErrorCard
            title="Link revoked"
            message="This share link has been revoked by the caregiver."
            suggestion="Please contact the caregiver to request a new link."
          />
        );
      }
      return (
        <ErrorCard
          title="Link expired"
          message="This share link has expired."
          suggestion="Please contact the caregiver to request a new link."
        />
      );
    }
    return (
      <ErrorCard
        title="Link not found"
        message="This share link doesn't exist or may have been removed."
        suggestion="Please check the link and try again."
      />
    );
  }

  if (!data) return null;

  const consistentWords = data.wordInventory.filter((w) => w.status === "consistent");
  const closeWords = data.wordInventory.filter((w) => w.status === "close");
  const emergingWords = data.wordInventory.filter((w) => w.status === "emerging");
  const meaningfulWords = data.wordInventory.filter((w) => w.isMeaningful);

  const reliableSounds = data.soundProfile.filter((s) => s.status === "reliable");
  const emergingSounds = data.soundProfile.filter((s) => s.status === "emerging");

  const expiresAt = data.expiresAt ? new Date(data.expiresAt) : null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      {/* Print styles for clean PDF export */}
      <style dangerouslySetInnerHTML={{ __html: PRINT_STYLES }} />
      <Header />

      <main className="flex-1 pt-[88px]">
        <div className="container py-8 max-w-3xl mx-auto">

          {/* Header banner */}
          <div
            className="rounded-2xl px-6 py-5 mb-6 text-white"
            style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192), oklch(0.40 0.14 220))" }}
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">
                  Shared Progress Report
                </div>
                <h1
                  className="text-2xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {data.displayName}'s Speech Progress
                </h1>
                {data.label && (
                  <p className="text-sm opacity-80 mt-1">{data.label}</p>
                )}
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-right text-xs opacity-70">
                  <div>Read-only view</div>
                  {expiresAt && (
                    <div className="mt-1">
                      Expires {expiresAt.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                    </div>
                  )}
                </div>
                <button
                  onClick={handlePrint}
                  className="print:hidden flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-white"
                  aria-label="Download as PDF"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Save as PDF
                </button>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-6 flex items-start gap-2">
            <Info className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Family-reported observations only.</strong> This data was recorded by a caregiver using the Ability Village Speech Progress Tracker.
              It is not a clinical assessment or formal speech evaluation. Please use your professional judgment when interpreting this information.
            </span>
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Sessions recorded", value: data.sessionCount, icon: Calendar },
              { label: "Words tracked", value: data.wordInventory.length, icon: BookOpen },
              { label: "Consistent words", value: consistentWords.length, icon: Star },
              { label: "Meaningful words", value: meaningfulWords.length, icon: Star },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
                <Icon className="h-5 w-5 mx-auto mb-2" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                <div className="text-2xl font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>{value}</div>
                <div className="text-xs text-gray-500 mt-0.5 leading-tight">{label}</div>
              </div>
            ))}
          </div>

          {/* Word inventory */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Word inventory</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Based on caregiver-confirmed observations.{" "}
                <Star className="h-3 w-3 inline" style={{ color: "oklch(0.72 0.15 55)" }} aria-hidden="true" />{" "}
                = personally meaningful word.
              </p>
            </div>

            {data.wordInventory.length === 0 ? (
              <div className="px-6 py-10 text-center text-gray-400">
                <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-30" aria-hidden="true" />
                <p className="text-sm">No words in the inventory yet.</p>
              </div>
            ) : (
              <div className="p-6 space-y-6">
                {([
                  { key: "consistent", words: consistentWords },
                  { key: "close", words: closeWords },
                  { key: "emerging", words: emergingWords },
                ] as const).map(({ key, words }) => {
                  if (words.length === 0) return null;
                  const cfg = STATUS_CONFIG[key];
                  return (
                    <div key={key}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm font-semibold" style={{ color: cfg.color }}>{cfg.label}</span>
                        <span className="text-xs text-gray-400">— {cfg.desc}</span>
                        <span className="ml-auto text-xs text-gray-400">
                          {words.length} word{words.length !== 1 ? "s" : ""}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {words.map((w) => (
                          <WordChip key={w.word} word={w.word} status={key} isMeaningful={w.isMeaningful ?? false} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sound profile */}
          {data.soundProfile.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Sound profile</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Sounds observed by caregivers across sessions, grouped by status.
                </p>
              </div>
              <div className="p-6 space-y-5">
                {reliableSounds.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-semibold" style={{ color: "oklch(0.35 0.15 145)" }}>Reliable</span>
                      <span className="text-xs text-gray-400">— consistently produced</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {reliableSounds.map((s) => (
                        <SoundChip key={`${s.sound}-${s.position}`} sound={s.sound} position={s.position} status={s.status} />
                      ))}
                    </div>
                  </div>
                )}
                {emergingSounds.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-semibold" style={{ color: "oklch(0.50 0.15 55)" }}>Emerging</span>
                      <span className="text-xs text-gray-400">— beginning to appear</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {emergingSounds.map((s) => (
                        <SoundChip key={`${s.sound}-${s.position}`} sound={s.sound} position={s.position} status={s.status} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* AI Sound Analysis from audio recordings */}
          {(data as any).soundInsights && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>AI Sound Analysis</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Aggregated from {(data as any).soundInsights.recordingCount} audio recording{(data as any).soundInsights.recordingCount !== 1 ? "s" : ""}.
                  Transcription is exact — never corrected.
                </p>
              </div>
              <div className="p-6 space-y-5">
                {(data as any).soundInsights.solidSounds.length > 0 && (
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: "oklch(0.35 0.15 145)" }}>Solid sounds</div>
                    <div className="flex flex-wrap gap-2">
                      {(data as any).soundInsights.solidSounds.map((s: string) => (
                        <span key={s} className="px-2.5 py-1 rounded-full text-xs font-medium"
                          style={{ backgroundColor: "oklch(0.90 0.08 145)", color: "oklch(0.35 0.15 145)" }}>
                          /{s}/
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {(data as any).soundInsights.emergingSounds.length > 0 && (
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: "oklch(0.50 0.15 55)" }}>Emerging sounds</div>
                    <div className="flex flex-wrap gap-2">
                      {(data as any).soundInsights.emergingSounds.map((s: string) => (
                        <span key={s} className="px-2.5 py-1 rounded-full text-xs font-medium"
                          style={{ backgroundColor: "oklch(0.94 0.08 55)", color: "oklch(0.50 0.15 55)" }}>
                          /{s}/
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {(data as any).soundInsights.notYetSounds.length > 0 && (
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: "oklch(0.50 0.10 30)" }}>Not yet sounds</div>
                    <div className="flex flex-wrap gap-2">
                      {(data as any).soundInsights.notYetSounds.map((s: string) => (
                        <span key={s} className="px-2.5 py-1 rounded-full text-xs font-medium"
                          style={{ backgroundColor: "oklch(0.94 0.06 30)", color: "oklch(0.50 0.10 30)" }}>
                          /{s}/
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {(data as any).soundInsights.activePatterns.length > 0 && (
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: "oklch(0.45 0.12 260)" }}>Substitution patterns</div>
                    <div className="space-y-1.5">
                      {(data as any).soundInsights.activePatterns.map((p: { pattern: string; description: string; count: number }) => (
                        <div key={p.pattern} className="flex items-start gap-2 text-xs">
                          <span className="font-mono font-semibold px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: "oklch(0.92 0.04 260)", color: "oklch(0.45 0.12 260)" }}>
                            {p.pattern}
                          </span>
                          <span className="text-gray-600 pt-0.5">{p.description}</span>
                          {p.count > 1 && (
                            <span className="ml-auto text-gray-400 flex-shrink-0">×{p.count}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {(data as any).soundInsights.suggestedNextWords.length > 0 && (
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: "oklch(0.48 0.12 192)" }}>Suggested next words</div>
                    <div className="flex flex-wrap gap-2">
                      {(data as any).soundInsights.suggestedNextWords.map((w: { word: string; reason: string }) => (
                        <span key={w.word}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                          style={{ backgroundColor: "oklch(0.94 0.04 192)", color: "oklch(0.35 0.10 192)" }}
                          title={w.reason}
                        >
                          {w.word}
                          <PlayWordButton word={w.word} size="sm" className="opacity-70 hover:opacity-100" />
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Recent sessions */}
          {data.recentSessions.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Recent sessions</h2>
                <p className="text-xs text-gray-500 mt-0.5">Last {data.recentSessions.length} sessions recorded by caregivers.</p>
              </div>
              <div className="divide-y divide-gray-50">
                {data.recentSessions.map((session, i) => (
                  <div key={i} className="px-6 py-4 flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: session.completed ? "oklch(0.90 0.08 145)" : "oklch(0.94 0.04 192)" }}
                    >
                      <BookOpen
                        className="h-4 w-4"
                        style={{ color: session.completed ? "oklch(0.35 0.15 145)" : "oklch(0.48 0.12 192)" }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium" style={{ color: "oklch(0.22 0.06 240)" }}>
                        {session.completed ? "Completed session" : "Session in progress"}
                      </div>
                      {session.context && (
                        <div className="text-xs text-gray-500 mt-0.5">{session.context}</div>
                      )}
                      {session.notes && (
                        <div className="text-xs text-gray-500 mt-0.5 italic">"{session.notes}"</div>
                      )}
                      {(session as any).totalAttempts > 0 && (
                        <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ backgroundColor: "oklch(0.94 0.03 240)", color: "oklch(0.45 0.06 240)" }}>
                            {(session as any).totalAttempts} word{(session as any).totalAttempts !== 1 ? "s" : ""} attempted
                          </span>
                          {(session as any).clearAttempts > 0 && (
                            <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ backgroundColor: "oklch(0.90 0.08 145)", color: "oklch(0.35 0.15 145)" }}>
                              {(session as any).clearAttempts} clear
                            </span>
                          )}
                          {(session as any).closeAttempts > 0 && (
                            <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ backgroundColor: "oklch(0.90 0.06 200)", color: "oklch(0.45 0.15 200)" }}>
                              {(session as any).closeAttempts} close
                            </span>
                          )}
                        </div>
                      )}
                      <div className="text-xs text-gray-400 mt-0.5">
                        {new Date(session.date).toLocaleDateString(undefined, {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer note */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
            <p className="text-sm text-gray-600 mb-3">
              This report was shared via{" "}
              <a
                href="https://abilityvillage.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
                style={{ color: "oklch(0.48 0.12 192)" }}
              >
                Ability Village
              </a>{" "}
              — a free, privacy-first speech progress tracker for families and caregivers.
            </p>
            <p className="text-xs text-gray-400 mb-4">
              Looking for an SLP or AAC specialist? Ability Village's directory lists verified professionals across the USA, Canada, UK, and Europe.
            </p>
            <a
              href="/directory?specialty=speech-language-pathology"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="text-sm flex items-center gap-2 mx-auto">
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Find an SLP in the directory
              </Button>
            </a>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

// Print styles injected via a style tag so the shared view prints cleanly as PDF
// without the site header, footer, or navigation chrome.
const PRINT_STYLES = `
@media print {
  /* Hide site chrome */
  header, footer, nav { display: none !important; }
  /* Remove top padding that compensates for the fixed header */
  main { padding-top: 0 !important; }
  /* Ensure white background */
  body, .min-h-screen { background: white !important; }
  /* Remove shadows and borders that don't print well */
  .shadow-sm { box-shadow: none !important; }
  /* Keep color chips readable in B&W */
  @page { margin: 1.5cm; }
}
`;
