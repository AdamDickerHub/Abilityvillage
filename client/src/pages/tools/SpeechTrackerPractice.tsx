/**
 * Speech Progress Tracker — Practice Cards
 * Route: /tools/speech-progress-tracker/person/:personId/practice
 *
 * Shows suggested practice targets with guidance cards.
 * Caregivers can accept suggestions, add their own, and start a practice session.
 */

import { useState } from "react";
import { Link, useParams, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft, Loader2, Sparkles, Plus, Play, BookOpen,
  Info, ChevronRight, RefreshCw, AlertCircle, Cpu, MessageCircle
} from "lucide-react";
import { toast } from "sonner";
import SEO from "@/components/SEO";

const PRACTICE_TIPS = [
  "Model the word naturally in conversation — don't ask them to repeat it.",
  "Use the word in a motivating context (during a favourite activity or around a preferred item).",
  "Celebrate any attempt, even if it's not clear — the effort matters.",
  "Keep practice sessions short (5–10 minutes) and end on a positive note.",
  "If they decline, respect that and try again another time.",
];

function PracticeCard({ target, onStartPractice }: { target: any; onStartPractice: (word: string) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
    <SEO title="Speech Practice — Speech Tracker" description="Practice speech sounds and words." url="/tools/speech-progress-tracker/practice" />
<div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl font-bold text-white"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
            {target.targetWord.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>
                {target.targetWord}
              </h3>
              {target.recommendedBy === "system" && (
                <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: "oklch(0.92 0.06 192)", color: "oklch(0.35 0.10 192)" }}>
                  Suggested
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">{target.reason}</p>
            {target.practiceSessionCount > 0 && (
              <p className="text-xs text-gray-400 mt-1">
                {target.practiceSessionCount} practice session{target.practiceSessionCount !== 1 ? "s" : ""} completed
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <Button
            onClick={() => onStartPractice(target.targetWord)}
            className="flex-1 text-white flex items-center justify-center gap-2 min-h-[44px]"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            aria-label={`Start practice session for the word: ${target.targetWord}`}
          >
            <Play className="h-4 w-4" aria-hidden="true" /> Practice this word
          </Button>
          <Button
            variant="outline"
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-sm min-h-[44px] min-w-[44px]"
            aria-expanded={expanded}
            aria-label={expanded ? "Hide practice tips" : "Show practice tips"}
          >
            <Info className="h-4 w-4" aria-hidden="true" />
            Tips
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="px-5 pb-5 border-t border-gray-100 pt-4">
          <h4 className="text-sm font-semibold mb-3" style={{ color: "oklch(0.22 0.06 240)" }}>
            Practice tips
          </h4>
          <ul className="space-y-2">
            {PRACTICE_TIPS.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white mt-0.5"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                  {i + 1}
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
    </>
  );
}

export default function SpeechTrackerPractice() {
  const { personId } = useParams<{ personId: string }>();
  const id = parseInt(personId ?? "0", 10);
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();

  const [addingCustom, setAddingCustom] = useState(false);
  const [customWord, setCustomWord] = useState("");
  const [customReason, setCustomReason] = useState("");

  const utils = trpc.useUtils();

  const { data: person } = trpc.speech.getPerson.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const { data: targets, isLoading, refetch } = trpc.speech.getPracticeTargets.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const generateMutation = trpc.speech.generateTargets.useMutation({
    onSuccess: (data) => {
      refetch();
      if (data.targets.length === 0) {
        toast.info(data.message);
      } else {
        toast.success(data.message);
      }
    },
    onError: (err) => toast.error("Could not generate targets: " + err.message),
  });

  const acceptMutation = trpc.speech.acceptTarget.useMutation({
    onSuccess: () => {
      setAddingCustom(false);
      setCustomWord("");
      setCustomReason("");
      refetch();
      toast.success("Practice target added");
    },
    onError: (err) => toast.error("Could not add target: " + err.message),
  });

  const startSessionMutation = trpc.speech.startSession.useMutation({
    onSuccess: (data) => {
      navigate(`/tools/speech-progress-tracker/person/${id}/track?session=${data.id}&type=practice`);
    },
    onError: (err) => toast.error("Could not start session: " + err.message),
  });

  const handleStartPractice = (word: string) => {
    startSessionMutation.mutate({
      personId: id,
      sessionType: "practice",
      context: `Practice: ${word}`,
    });
  };

  const handleAddCustom = () => {
    if (!customWord.trim()) return;
    acceptMutation.mutate({
      personId: id,
      targetWord: customWord.trim(),
      reason: customReason.trim() || "Caregiver-selected practice target.",
    });
  };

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
            <span style={{ color: "oklch(0.48 0.12 192)" }}>Practice cards</span>
          </div>

          <div className="flex items-center justify-between mb-2 flex-wrap gap-4">
            <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Practice cards
            </h1>
            <Button
              variant="outline"
              onClick={() => generateMutation.mutate({ personId: id })}
              disabled={generateMutation.isPending}
              className="flex items-center gap-2 text-sm"
            >
              {generateMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Suggest targets
            </Button>
          </div>

          <p className="text-gray-600 text-sm mb-8">
            Words to focus on in your next practice session. Based on what's emerging in recent tracking sessions.
          </p>

          {/* Loading */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>
          )}

          {/* Empty state */}
          {!isLoading && (!targets || targets.length === 0) && (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                <Sparkles className="h-8 w-8" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <h2 className="text-lg font-bold mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>
                No practice targets yet
              </h2>
              <p className="text-gray-600 text-sm mb-6 max-w-sm mx-auto">
                The tool can suggest words to practise based on what's emerging in tracking sessions. Or you can add your own.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={() => generateMutation.mutate({ personId: id })}
                  disabled={generateMutation.isPending}
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                  className="text-white flex items-center gap-2"
                >
                  {generateMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  Suggest targets
                </Button>
                <Button variant="outline" onClick={() => setAddingCustom(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" /> Add my own
                </Button>
              </div>
            </div>
          )}

          {/* Target cards */}
          {!isLoading && targets && targets.length > 0 && (
            <div className="space-y-4 mb-6">
              {targets.map((target: any) => (
                <PracticeCard
                  key={target.id}
                  target={target}
                  onStartPractice={handleStartPractice}
                />
              ))}
            </div>
          )}

          {/* Add custom target */}
          {!isLoading && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              {!addingCustom ? (
                <button
                  onClick={() => setAddingCustom(true)}
                  className="w-full flex items-center gap-3 text-left hover:bg-gray-50 rounded-xl p-2 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                    <Plus className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>Add your own target</div>
                    <div className="text-xs text-gray-500">Choose a word you want to focus on</div>
                  </div>
                </button>
              ) : (
                <div className="space-y-4">
                  <h3 className="font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>Add a practice target</h3>
                  <div>
                    <Label htmlFor="custom-word">Word to practise</Label>
                    <Input
                      id="custom-word"
                      value={customWord}
                      onChange={(e) => setCustomWord(e.target.value)}
                      placeholder="e.g. more, help, mum"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="custom-reason">Why this word? (optional)</Label>
                    <Input
                      id="custom-reason"
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      placeholder="e.g. They use it in AAC and we want to support the spoken version"
                      className="mt-1"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setAddingCustom(false)}>Cancel</Button>
                    <Button
                      onClick={handleAddCustom}
                      disabled={!customWord.trim() || acceptMutation.isPending}
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                      className="text-white"
                    >
                      {acceptMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add target"}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* AAC Safeguard Notice */}
          <div className="mt-6 bg-amber-50 rounded-xl border border-amber-200 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5 text-amber-600" />
              <div>
                <div className="text-sm font-semibold text-amber-800 mb-1">AAC safeguard reminder</div>
                <p className="text-xs text-amber-700 leading-relaxed">
                  If the person you support uses an AAC device, picture board, or sign language — always make sure those
                  communication tools are available and accessible during practice. Spoken-word practice should
                  complement, never replace, their primary communication system.
                </p>
              </div>
            </div>
          </div>

          {/* Directory links — SLP & AAC */}
          <div className="mt-4 rounded-xl border border-teal-100 p-4" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
            <div className="text-sm font-semibold mb-3" style={{ color: "oklch(0.30 0.08 192)" }}>
              Looking for professional support?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/directory?type=speech-language-pathologist"
                className="group flex items-start gap-3 bg-white rounded-lg p-3 border border-teal-100 hover:border-teal-300 hover:shadow-sm transition-all"
              >
                <div className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                  <MessageCircle className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
                <div>
                  <div className="text-sm font-semibold group-hover:text-teal-700 transition-colors" style={{ color: "oklch(0.22 0.06 240)" }}>Find an SLP</div>
                  <div className="text-xs text-gray-500 mt-0.5">Speech-language pathologists in our directory</div>
                </div>
              </Link>
              <Link
                href="/technology#aac"
                className="group flex items-start gap-3 bg-white rounded-lg p-3 border border-teal-100 hover:border-teal-300 hover:shadow-sm transition-all"
              >
                <div className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                  <Cpu className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
                <div>
                  <div className="text-sm font-semibold group-hover:text-teal-700 transition-colors" style={{ color: "oklch(0.22 0.06 240)" }}>AAC devices & apps</div>
                  <div className="text-xs text-gray-500 mt-0.5">Assistive technology resources and guides</div>
                </div>
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
