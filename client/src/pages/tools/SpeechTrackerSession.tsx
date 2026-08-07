/**
 * Speech Progress Tracker — Track Session
 * Route: /tools/speech-progress-tracker/person/:personId/track
 *
 * Real-time word attempt recording during a natural interaction.
 * Caregiver-led: no audio, no automation.
 */

import { useState, useEffect } from "react";
import { Link, useParams, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft, Plus, CheckCircle, XCircle, HelpCircle,
  Loader2, AlertCircle, Mic, Check, ChevronDown, ChevronUp
} from "lucide-react";
import { PlayWordButton } from "@/components/speech/PlayWordButton";
import { toast } from "sonner";
import SEO from "@/components/SEO";

type Score = "clear" | "close" | "not_yet" | "not_sure" | "no_attempt" | "declined";
type AttemptType = "spontaneous" | "imitated" | "unknown";

const SCORE_OPTIONS: { value: Score; label: string; desc: string; color: string; bg: string }[] = [
  { value: "clear", label: "Clear", desc: "Recognisable to most listeners", color: "oklch(0.40 0.15 145)", bg: "oklch(0.92 0.06 145)" },
  { value: "close", label: "Close", desc: "Clearly attempting the word", color: "oklch(0.55 0.15 200)", bg: "oklch(0.92 0.06 200)" },
  { value: "not_yet", label: "Not yet", desc: "Attempting but not close", color: "oklch(0.55 0.15 30)", bg: "oklch(0.94 0.06 30)" },
  { value: "not_sure", label: "Not sure", desc: "Hard to tell", color: "oklch(0.50 0.05 240)", bg: "oklch(0.94 0.03 240)" },
  { value: "no_attempt", label: "No attempt", desc: "Did not try", color: "oklch(0.55 0.05 0)", bg: "oklch(0.95 0.02 0)" },
  { value: "declined", label: "Declined", desc: "Indicated they did not want to", color: "oklch(0.45 0.10 280)", bg: "oklch(0.94 0.04 280)" },
];

const ATTEMPT_TYPES: { value: AttemptType; label: string; desc: string }[] = [
  { value: "spontaneous", label: "Spontaneous", desc: "Said it on their own" },
  { value: "imitated", label: "Imitated", desc: "Said it after you modelled it" },
  { value: "unknown", label: "Not sure", desc: "Unclear" },
];

interface AttemptEntry {
  id: string;
  targetWord: string;
  attemptType: AttemptType;
  caregiverScore: Score;
  soundedLike?: string;
  beginningHeard?: boolean;
  middleHeard?: boolean;
  endingHeard?: boolean;
  notes?: string;
  saved: boolean;
  saving: boolean;
}

function AttemptCard({
  attempt,
  onUpdate,
  onSave,
  onRemove,
}: {
  attempt: AttemptEntry;
  onUpdate: (id: string, updates: Partial<AttemptEntry>) => void;
  onSave: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(!attempt.saved);
  const score = SCORE_OPTIONS.find((s) => s.value === attempt.caregiverScore)!;

  if (attempt.saved && !expanded) {
    return (
    <>
    <SEO title="Speech Session — Speech Tracker" description="Record a speech practice session." url="/tools/speech-progress-tracker/session" />
<div
        className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(true)}
      >
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: score.bg }}>
          <Check className="h-4 w-4" style={{ color: score.color }} />
        </div>
        <div className="flex items-center gap-2 flex-1">
          <PlayWordButton word={attempt.targetWord} size="sm" />
          <div>
            <span className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{attempt.targetWord}</span>
            <span className="text-xs text-gray-500 ml-2">{score.label} · {attempt.attemptType}</span>
          </div>
        </div>
        <ChevronDown className="h-4 w-4 text-gray-400" />
      </div>
    </>
  );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PlayWordButton word={attempt.targetWord} size="sm" />
          <span className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>
            {attempt.targetWord}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {attempt.saved && (
            <button onClick={() => setExpanded(false)} className="text-gray-400 hover:text-gray-600">
              <ChevronUp className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => onRemove(attempt.id)}
            className="text-gray-400 hover:text-red-500 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Remove this attempt"
          >
            <XCircle className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Score */}
        <div>
          <Label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 block">How did it sound?</Label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SCORE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onUpdate(attempt.id, { caregiverScore: opt.value })}
                className="rounded-lg px-3 py-2 text-left border-2 transition-all duration-150 min-h-[44px]"
                style={{
                  borderColor: attempt.caregiverScore === opt.value ? opt.color : "transparent",
                  backgroundColor: attempt.caregiverScore === opt.value ? opt.bg : "oklch(0.97 0.01 240)",
                }}
                aria-pressed={attempt.caregiverScore === opt.value}
                aria-label={`Score: ${opt.label} — ${opt.desc}`}
              >
                <div className="text-xs font-semibold" style={{ color: opt.color }}>{opt.label}</div>
                <div className="text-xs text-gray-500 mt-0.5 leading-tight">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Attempt type */}
        <div>
          <Label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 block">Was it spontaneous or imitated?</Label>
          <div className="flex gap-2 flex-wrap">
            {ATTEMPT_TYPES.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onUpdate(attempt.id, { attemptType: opt.value })}
                className="rounded-lg px-3 py-2 border-2 text-xs font-semibold transition-all duration-150 min-h-[44px]"
                style={{
                  borderColor: attempt.attemptType === opt.value ? "oklch(0.48 0.12 192)" : "oklch(0.88 0.02 240)",
                  backgroundColor: attempt.attemptType === opt.value ? "oklch(0.92 0.06 192)" : "white",
                  color: attempt.attemptType === opt.value ? "oklch(0.35 0.10 192)" : "oklch(0.40 0.05 240)",
                }}
                aria-pressed={attempt.attemptType === opt.value}
                aria-label={`${opt.label}: ${opt.desc}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sound breakdown */}
        {(attempt.caregiverScore === "close" || attempt.caregiverScore === "not_yet") && (
          <div>
            <Label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 block">What parts did you hear?</Label>
            <div className="flex gap-2 flex-wrap">
              {[
                { key: "beginningHeard" as const, label: "Beginning" },
                { key: "middleHeard" as const, label: "Middle" },
                { key: "endingHeard" as const, label: "Ending" },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => onUpdate(attempt.id, { [key]: !attempt[key] })}
                  className="rounded-lg px-3 py-2 border-2 text-xs font-semibold transition-all duration-150 min-h-[44px]"
                  style={{
                    borderColor: attempt[key] ? "oklch(0.48 0.12 192)" : "oklch(0.88 0.02 240)",
                    backgroundColor: attempt[key] ? "oklch(0.92 0.06 192)" : "white",
                    color: attempt[key] ? "oklch(0.35 0.10 192)" : "oklch(0.40 0.05 240)",
                  }}
                  aria-pressed={!!attempt[key]}
                  aria-label={`${label} sound heard: ${attempt[key] ? "yes" : "no"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sounded like */}
        <div>
          <Label htmlFor={`sounded-${attempt.id}`} className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1 block">
            Sounded like (optional)
          </Label>
          <Input
            id={`sounded-${attempt.id}`}
            value={attempt.soundedLike ?? ""}
            onChange={(e) => onUpdate(attempt.id, { soundedLike: e.target.value })}
            placeholder='e.g. "buh" or "muh-muh"'
            className="text-sm"
          />
        </div>

        {/* Notes */}
        <div>
          <Label htmlFor={`notes-${attempt.id}`} className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1 block">
            Notes (optional)
          </Label>
          <Textarea
            id={`notes-${attempt.id}`}
            value={attempt.notes ?? ""}
            onChange={(e) => onUpdate(attempt.id, { notes: e.target.value })}
            placeholder="Any context about this attempt..."
            className="text-sm resize-none"
            rows={2}
          />
        </div>

        <Button
          onClick={() => onSave(attempt.id)}
          disabled={attempt.saving}
          className="w-full text-white min-h-[44px]"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          aria-label={attempt.saving ? "Saving attempt..." : attempt.saved ? "Update this attempt" : "Save this attempt"}
        >
          {attempt.saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : attempt.saved ? "Update" : "Save attempt"}
        </Button>
      </div>
    </div>
  );
}

export default function SpeechTrackerSession() {
  const { personId } = useParams<{ personId: string }>();
  const id = parseInt(personId ?? "0", 10);
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();

  const [sessionId, setSessionId] = useState<number | null>(null);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [context, setContext] = useState("");
  const [newWord, setNewWord] = useState("");
  const [attempts, setAttempts] = useState<AttemptEntry[]>([]);
  const [completing, setCompleting] = useState(false);

  const { data: person } = trpc.speech.getPerson.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const { data: personalWords } = trpc.speech.getPersonalWords.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const startSessionMutation = trpc.speech.startSession.useMutation({
    onSuccess: (data) => {
      setSessionId(data.id);
      setSessionStarted(true);
    },
    onError: (err) => toast.error("Could not start session: " + err.message),
  });

  const recordAttemptMutation = trpc.speech.recordAttempt.useMutation({
    onError: (err) => toast.error("Could not save attempt: " + err.message),
  });

  const completeSessionMutation = trpc.speech.completeSession.useMutation({
    onSuccess: () => {
      toast.success("Session saved");
      navigate(`/tools/speech-progress-tracker/person/${id}/review/${sessionId}`);
    },
    onError: (err) => toast.error("Could not complete session: " + err.message),
  });

  const handleStartSession = () => {
    startSessionMutation.mutate({
      personId: id,
      sessionType: "track",
      context: context.trim() || undefined,
    });
  };

  const handleAddWord = () => {
    const word = newWord.trim();
    if (!word) return;
    const entry: AttemptEntry = {
      id: crypto.randomUUID(),
      targetWord: word,
      attemptType: "unknown",
      caregiverScore: "not_sure",
      saved: false,
      saving: false,
    };
    setAttempts((prev) => [entry, ...prev]);
    setNewWord("");
  };

  const handleUpdate = (entryId: string, updates: Partial<AttemptEntry>) => {
    setAttempts((prev) => prev.map((a) => (a.id === entryId ? { ...a, ...updates } : a)));
  };

  const handleSave = async (entryId: string) => {
    if (!sessionId) return;
    const attempt = attempts.find((a) => a.id === entryId);
    if (!attempt) return;

    setAttempts((prev) => prev.map((a) => (a.id === entryId ? { ...a, saving: true } : a)));

    try {
      await recordAttemptMutation.mutateAsync({
        sessionId,
        targetWord: attempt.targetWord,
        attemptType: attempt.attemptType,
        caregiverScore: attempt.caregiverScore,
        soundedLike: attempt.soundedLike || undefined,
        beginningHeard: attempt.beginningHeard,
        middleHeard: attempt.middleHeard,
        endingHeard: attempt.endingHeard,
        notes: attempt.notes || undefined,
      });
      setAttempts((prev) => prev.map((a) => (a.id === entryId ? { ...a, saved: true, saving: false } : a)));
    } catch {
      setAttempts((prev) => prev.map((a) => (a.id === entryId ? { ...a, saving: false } : a)));
    }
  };

  const handleRemove = (entryId: string) => {
    setAttempts((prev) => prev.filter((a) => a.id !== entryId));
  };

  const handleComplete = async () => {
    if (!sessionId) return;
    setCompleting(true);
    try {
      await completeSessionMutation.mutateAsync({ sessionId });
    } finally {
      setCompleting(false);
    }
  };

  const savedCount = attempts.filter((a) => a.saved).length;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">
        <div className="container py-8 max-w-2xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
            <Link href={`/tools/speech-progress-tracker/person/${id}`} className="hover:text-gray-700 flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" /> {person?.name ?? "Profile"}
            </Link>
            <span className="text-gray-300">/</span>
            <span style={{ color: "oklch(0.48 0.12 192)" }}>Track session</span>
          </div>

          <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
            Track a session
          </h1>
          <p className="text-gray-600 text-sm mb-8">
            Record word attempts as they happen during a natural interaction. You can review and confirm them after.
          </p>

          {/* Session setup */}
          {!sessionStarted ? (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
              <h2 className="font-semibold mb-4" style={{ color: "oklch(0.22 0.06 240)" }}>Before you start</h2>
              <div className="mb-4">
                <Label htmlFor="context">What are you doing? (optional)</Label>
                <Input
                  id="context"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="e.g. Lunch, work program, walk in the park"
                  className="mt-1"
                />
              </div>
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 mb-4 text-sm text-amber-800">
                <AlertCircle className="h-4 w-4 inline mr-1.5 mb-0.5" />
                <strong>Reminder:</strong> This tool records your observations only. It is not a clinical assessment. Records are labelled as family-reported.
              </div>
              <Button
                onClick={handleStartSession}
                disabled={startSessionMutation.isPending}
                className="w-full text-white"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                {startSessionMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Start session"}
              </Button>
            </div>
          ) : (
            <>
              {/* Session active */}
              <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm mb-6">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-gray-700">Session active</span>
                {context && <span className="text-sm text-gray-500">· {context}</span>}
                <span className="ml-auto text-sm text-gray-500">{savedCount} saved</span>
              </div>

              {/* Add word */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-6">
                <Label htmlFor="new-word" className="font-semibold mb-2 block" style={{ color: "oklch(0.22 0.06 240)" }}>
                  Add a word attempt
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="new-word"
                    value={newWord}
                    onChange={(e) => setNewWord(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddWord()}
                    placeholder="Type a word..."
                    className="flex-1"
                  />
                  <Button
                    onClick={handleAddWord}
                    disabled={!newWord.trim()}
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                    className="text-white"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                {/* Quick-add from personal words */}
                {personalWords && personalWords.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-2">Quick-add from meaningful words:</p>
                    <div className="flex flex-wrap gap-1">
                      {personalWords.slice(0, 12).map((w: any) => (
                        <button
                          key={w.id}
                          onClick={() => setNewWord(w.word)}
                          className="text-xs px-2 py-1 rounded-full border border-gray-200 hover:border-teal-400 hover:bg-teal-50 transition-colors"
                        >
                          {w.word}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Attempts */}
              {attempts.length > 0 && (
                <div className="space-y-3 mb-6">
                  {attempts.map((attempt) => (
                    <AttemptCard
                      key={attempt.id}
                      attempt={attempt}
                      onUpdate={handleUpdate}
                      onSave={handleSave}
                      onRemove={handleRemove}
                    />
                  ))}
                </div>
              )}

              {attempts.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <Mic className="h-10 w-10 mx-auto mb-3 opacity-40" />
                  <p className="text-sm">Add word attempts as they happen</p>
                </div>
              )}

              {/* Complete session */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <p className="text-sm text-gray-600 mb-4">
                  When you're done, complete the session. You'll be taken to a review screen where you can confirm each attempt.
                </p>
                <Button
                  onClick={handleComplete}
                  disabled={completing || savedCount === 0}
                  className="w-full text-white"
                  style={{ backgroundColor: "oklch(0.40 0.15 145)" }}
                >
                  {completing ? <Loader2 className="h-4 w-4 animate-spin" /> : `Complete session (${savedCount} attempts)`}
                </Button>
                {savedCount === 0 && (
                  <p className="text-xs text-gray-400 text-center mt-2">Save at least one attempt to complete</p>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
