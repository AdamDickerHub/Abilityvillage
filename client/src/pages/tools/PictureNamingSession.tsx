/**
 * PictureNamingSession
 *
 * Full-screen picture naming practice session.
 * - Shows one picture at a time (target word hidden from the person)
 * - Caregiver taps "Record" to capture the person's attempt via MediaRecorder
 * - On stop, audio is uploaded and processed through the existing speechAudio pipeline
 * - The target word is sent with the recording so the AI knows what they were trying to say
 * - Results show: what was heard (transcription), target word, quality rating, encouragement
 * - Caregiver can mark as "skip" or move to next word
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { PlayWordButton } from "@/components/speech/PlayWordButton";
import {
  Mic, MicOff, SkipForward, CheckCircle2, XCircle,
  ChevronRight, Volume2, RotateCcw, Trophy, ArrowLeft
} from "lucide-react";
import { getPictureWordById, type PictureWord } from "@/data/pictureLibrary";
import { cn } from "@/lib/utils";
import SEO from "@/components/SEO";

type AttemptResult = {
  wordId: string;
  word: string;
  transcription: string;
  quality: "clear" | "close" | "not_yet" | "no_attempt" | "skipped";
  encouragement?: string;
  recordingId?: number;
};

type SessionState = "ready" | "recording" | "uploading" | "result" | "complete";

export default function PictureNamingSession() {
  const { personId } = useParams<{ personId: string }>();
  const [, navigate] = useLocation();

  // Session state comes from URL query params (wordIds and sessionId)
  const searchParams = new URLSearchParams(window.location.search);
  const wordIds = (searchParams.get("words") || "").split(",").filter(Boolean);
  const sessionLabel = searchParams.get("label") || "Picture Naming";

  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionState, setSessionState] = useState<SessionState>("ready");
  const [results, setResults] = useState<AttemptResult[]>([]);
  const [currentResult, setCurrentResult] = useState<AttemptResult | null>(null);

  // MediaRecorder state
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentWordId = wordIds[currentIndex];
  const currentWord = currentWordId ? getPictureWordById(currentWordId) : null;
  const progress = wordIds.length > 0 ? ((currentIndex) / wordIds.length) * 100 : 0;
  const isLastWord = currentIndex === wordIds.length - 1;

  // tRPC mutations
  const startSession = trpc.speech.startSession.useMutation();
  const uploadAudio = trpc.speechAudio.uploadAudio.useMutation();
  // session created on first record
  const [sessionId, setSessionId] = useState<number | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startRecording = useCallback(async () => {
    if (!currentWord) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      audioChunksRef.current = [];

      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";

      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        await uploadAndAnalyze(blob, mimeType);
      };

      recorder.start(250);
      setSessionState("recording");
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => setRecordingSeconds(s => s + 1), 1000);
    } catch {
      toast.error("Microphone access denied — please allow microphone access in your browser settings.");
    }
  }, [currentWord]);

  const stopRecording = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    setSessionState("uploading");
  }, []);

  const uploadAndAnalyze = useCallback(async (blob: Blob, mimeType: string) => {
    if (!currentWord || !personId) return;

    try {
      // Ensure we have a session for this picture naming run
      let activeSessionId = sessionId;
      if (!activeSessionId) {
        const sess = await startSession.mutateAsync({
          personId: parseInt(personId),
          sessionType: "practice",
          context: `Picture naming: ${sessionLabel}`,
        });
        activeSessionId = sess.id;
        setSessionId(sess.id);
      }

      // Convert blob to base64
      const arrayBuffer = await blob.arrayBuffer();
      const uint8 = new Uint8Array(arrayBuffer);
      let binary = "";
      for (let i = 0; i < uint8.length; i++) binary += String.fromCharCode(uint8[i]);
      const audioBase64 = btoa(binary);

      const validMime = (
        mimeType === "audio/webm" || mimeType === "audio/webm;codecs=opus" ? "audio/webm" :
        mimeType === "audio/mp4" ? "audio/mp4" :
        mimeType === "audio/wav" ? "audio/wav" :
        "audio/webm"
      ) as "audio/webm" | "audio/mp4" | "audio/wav";

      // Upload with target word so AI knows what they were trying to say
      const result = await uploadAudio.mutateAsync({
        personId: parseInt(personId),
        sessionId: activeSessionId,
        targetWord: currentWord.word,
        audioBase64,
        mimeType: validMime,
        originalFilename: `picture-naming-${currentWord.word}-${Date.now()}.${validMime.split("/")[1]}`,
        fileSizeBytes: blob.size,
        consentGiven: true,
      });

      // Poll for analysis result (up to 30s) via fetch
      let analysis = null;
      let transcription = "";
      for (let attempt = 0; attempt < 15; attempt++) {
        await new Promise(r => setTimeout(r, 2000));
        try {
          const resp = await fetch(`/api/trpc/speechAudio.getRecording?batch=1&input=${encodeURIComponent(JSON.stringify({ "0": { json: { recordingId: result.recordingId } } }))}`, {
            credentials: "include",
          });
          if (resp.ok) {
            const data = await resp.json();
            const rec = data?.[0]?.result?.data?.json;
            if (rec?.analysisStatus === "completed" && rec?.analysisJson) {
              analysis = rec.analysisJson as Record<string, unknown>;
              transcription = rec.transcribedText || "";
              break;
            }
            if (rec?.analysisStatus === "failed") {
              transcription = rec.transcribedText || "(could not transcribe)";
              break;
            }
          }
        } catch { break; }
      }

      const quality = mapQuality((analysis as Record<string, string> | null)?.wordAttemptQuality);

      const attemptResult: AttemptResult = {
        wordId: currentWord.id,
        word: currentWord.word,
        transcription: transcription || "(no speech detected)",
        quality,
        encouragement: (analysis as Record<string, string> | null)?.encouragementMessage,
        recordingId: result.recordingId,
      };

      setCurrentResult(attemptResult);
      setSessionState("result");
    } catch (err) {
      console.error("Upload/analysis error:", err);
      toast.error("Could not process recording — please try again.");
      setSessionState("ready");
    }
  }, [currentWord, personId, sessionId, sessionLabel, startSession, uploadAudio]);

  function mapQuality(q?: string): AttemptResult["quality"] {
    if (!q) return "not_yet";
    const lower = q.toLowerCase();
    if (lower.includes("clear") || lower.includes("correct")) return "clear";
    if (lower.includes("close") || lower.includes("approximat")) return "close";
    if (lower.includes("no attempt") || lower.includes("no speech")) return "no_attempt";
    return "not_yet";
  }

  const acceptResult = useCallback(() => {
    if (!currentResult) return;
    setResults(prev => [...prev, currentResult]);
    setCurrentResult(null);
    if (isLastWord) {
      setSessionState("complete");
    } else {
      setCurrentIndex(i => i + 1);
      setSessionState("ready");
    }
  }, [currentResult, isLastWord]);

  const skipWord = useCallback(() => {
    if (!currentWord) return;
    const skipped: AttemptResult = {
      wordId: currentWord.id,
      word: currentWord.word,
      transcription: "",
      quality: "skipped",
    };
    setResults(prev => [...prev, skipped]);
    setCurrentResult(null);
    if (isLastWord) {
      setSessionState("complete");
    } else {
      setCurrentIndex(i => i + 1);
      setSessionState("ready");
    }
  }, [currentWord, isLastWord]);

  const retryWord = useCallback(() => {
    setCurrentResult(null);
    setSessionState("ready");
  }, []);

  // ── COMPLETE SCREEN ──────────────────────────────────────────────────────────
  if (sessionState === "complete") {
    const clearCount = results.filter(r => r.quality === "clear").length;
    const closeCount = results.filter(r => r.quality === "close").length;
    const notYetCount = results.filter(r => r.quality === "not_yet" || r.quality === "no_attempt").length;
    const skippedCount = results.filter(r => r.quality === "skipped").length;

    return (<div className="min-h-screen bg-gradient-to-br from-teal-50 to-amber-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 bg-white border-b">
          <Button variant="ghost" size="icon" onClick={() => navigate(`/tools/speech-progress-tracker/person/${personId}`)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <span className="font-semibold text-gray-700">{sessionLabel}</span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-lg mx-auto w-full">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Great practice!</h1>
          <p className="text-gray-500 mb-8 text-center">
            {wordIds.length} word{wordIds.length !== 1 ? "s" : ""} practised
          </p>

          {/* Score summary */}
          <div className="grid grid-cols-2 gap-4 w-full mb-8">
            <Card className="border-0 shadow-sm bg-green-50">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-green-600">{clearCount}</div>
                <div className="text-sm text-green-700 font-medium mt-1">Clear ✓</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm bg-amber-50">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-amber-600">{closeCount}</div>
                <div className="text-sm text-amber-700 font-medium mt-1">Close ~</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm bg-gray-50">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-gray-500">{notYetCount}</div>
                <div className="text-sm text-gray-600 font-medium mt-1">Not yet</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm bg-gray-50">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-gray-400">{skippedCount}</div>
                <div className="text-sm text-gray-500 font-medium mt-1">Skipped</div>
              </CardContent>
            </Card>
          </div>

          {/* Word-by-word results */}
          <div className="w-full space-y-2 mb-8">
            {results.map((r, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0",
                  r.quality === "clear" ? "bg-green-100 text-green-600" :
                  r.quality === "close" ? "bg-amber-100 text-amber-600" :
                  r.quality === "skipped" ? "bg-gray-100 text-gray-400" :
                  "bg-red-50 text-red-400"
                )}>
                  {r.quality === "clear" ? "✓" : r.quality === "close" ? "~" : r.quality === "skipped" ? "→" : "✗"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-800 capitalize">{r.word}</div>
                  {r.transcription && r.quality !== "skipped" && (
                    <div className="text-xs text-gray-500 truncate">Heard: "{r.transcription}"</div>
                  )}
                </div>
                <PlayWordButton word={r.word} size="sm" />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 w-full">
            <Button
              className="w-full"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              onClick={() => navigate(`/tools/speech-progress-tracker/person/${personId}/progress`)}
            >
              <Trophy className="h-4 w-4 mr-2" />
              View Progress Dashboard
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate(`/tools/speech-progress-tracker/person/${personId}`)}
            >
              Back to Person Hub
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentWord) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">No words selected for this session.</p>
          <Button onClick={() => navigate(`/tools/speech-progress-tracker/person/${personId}`)}>
            Back to Person Hub
          </Button>
        </div>
      </div>
    );
  }

  // ── MAIN SESSION SCREEN ──────────────────────────────────────────────────────
  return (<div className="min-h-screen bg-gradient-to-br from-teal-50 to-amber-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-white border-b">
        <Button variant="ghost" size="icon" onClick={() => navigate(`/tools/speech-progress-tracker/person/${personId}`)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-700">{sessionLabel}</div>
          <div className="text-xs text-gray-400">{currentIndex + 1} of {wordIds.length}</div>
        </div>
        <Button variant="ghost" size="sm" onClick={skipWord} className="text-gray-400 hover:text-gray-600">
          <SkipForward className="h-4 w-4 mr-1" />
          Skip
        </Button>
      </div>

      {/* Progress bar */}
      <Progress value={progress} className="h-1.5 rounded-none" />

      <div className="flex-1 flex flex-col items-center justify-between p-6 max-w-lg mx-auto w-full">

        {/* ── RESULT VIEW ── */}
        {sessionState === "result" && currentResult ? (
          <div className="flex-1 flex flex-col items-center justify-center w-full gap-6">
            {/* Picture (smaller) */}
            <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-lg">
              <img
                src={currentWord.imageUrl}
                alt={currentWord.altText}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/400x400/e2e8f0/64748b?text=${encodeURIComponent(currentWord.word)}`;
                }}
              />
            </div>

            {/* Result card */}
            <Card className={cn(
              "w-full border-2 shadow-md",
              currentResult.quality === "clear" ? "border-green-300 bg-green-50" :
              currentResult.quality === "close" ? "border-amber-300 bg-amber-50" :
              "border-gray-200 bg-white"
            )}>
              <CardContent className="p-5">
                {/* Target word */}
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">Target word</div>
                    <div className="text-2xl font-bold text-gray-800 capitalize flex items-center gap-2">
                      {currentWord.word}
                      <PlayWordButton word={currentWord.word} size="sm" />
                    </div>
                  </div>
                  <div className={cn(
                    "text-3xl",
                    currentResult.quality === "clear" ? "text-green-500" :
                    currentResult.quality === "close" ? "text-amber-500" :
                    currentResult.quality === "no_attempt" ? "text-gray-400" :
                    "text-red-400"
                  )}>
                    {currentResult.quality === "clear" ? "✅" :
                     currentResult.quality === "close" ? "🌟" :
                     currentResult.quality === "no_attempt" ? "🤫" : "💪"}
                  </div>
                </div>

                {/* What was heard */}
                {currentResult.transcription && (
                  <div className="mb-3 p-3 bg-white rounded-lg border border-gray-100">
                    <div className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">What I heard</div>
                    <div className="text-lg font-semibold text-gray-700 italic">"{currentResult.transcription}"</div>
                  </div>
                )}

                {/* Quality badge */}
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={cn(
                    "text-sm px-3 py-1",
                    currentResult.quality === "clear" ? "bg-green-100 text-green-700 border-green-200" :
                    currentResult.quality === "close" ? "bg-amber-100 text-amber-700 border-amber-200" :
                    currentResult.quality === "no_attempt" ? "bg-gray-100 text-gray-500 border-gray-200" :
                    "bg-red-50 text-red-500 border-red-100"
                  )}>
                    {currentResult.quality === "clear" ? "Clear — great job!" :
                     currentResult.quality === "close" ? "Close — keep practising!" :
                     currentResult.quality === "no_attempt" ? "No attempt this time" :
                     "Not yet — that's okay!"}
                  </Badge>
                </div>

                {/* Encouragement */}
                {currentResult.encouragement && (
                  <p className="text-sm text-gray-600 italic leading-relaxed">
                    {currentResult.encouragement}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Action buttons */}
            <div className="flex gap-3 w-full">
              <Button variant="outline" className="flex-1" onClick={retryWord}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Try again
              </Button>
              <Button
                className="flex-1 text-white"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                onClick={acceptResult}
              >
                {isLastWord ? (
                  <>
                    <Trophy className="h-4 w-4 mr-2" />
                    Finish
                  </>
                ) : (
                  <>
                    Next word
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          /* ── PICTURE + RECORD VIEW ── */
          <div className="flex-1 flex flex-col items-center justify-center w-full gap-8">
            {/* Big picture card */}
            <div className="relative w-full max-w-sm aspect-square rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <img
                src={currentWord.imageUrl}
                alt={currentWord.altText}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/400x400/e2e8f0/64748b?text=${encodeURIComponent(currentWord.word)}`;
                }}
              />
              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <Badge className="bg-white/90 text-gray-600 border-0 shadow-sm capitalize text-xs">
                  {currentWord.category}
                </Badge>
              </div>
              {/* Play word audio button (for caregiver to model) */}
              <div className="absolute top-3 right-3">
                <button
                  onClick={() => {/* PlayWordButton handles this */}}
                  className="w-10 h-10 bg-white/90 rounded-full shadow-sm flex items-center justify-center"
                  title="Hear the word (for caregiver)"
                >
                  <PlayWordButton word={currentWord.word} size="sm" />
                </button>
              </div>
            </div>

            {/* Caregiver prompt */}
            <div className="text-center">
              {sessionState === "ready" && (
                <p className="text-gray-500 text-sm">
                  Show the picture and ask <em>"What is this?"</em><br />
                  Then tap Record to capture the attempt.
                </p>
              )}
              {sessionState === "recording" && (
                <div className="flex flex-col items-center gap-2">
                  <div className="flex items-center gap-2 text-red-500 font-semibold">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
                    Recording… {recordingSeconds}s
                  </div>
                  <p className="text-gray-400 text-xs">Tap Stop when they finish</p>
                </div>
              )}
              {sessionState === "uploading" && (
                <p className="text-gray-500 text-sm animate-pulse">Analysing recording…</p>
              )}
            </div>

            {/* Record / Stop button */}
            <div className="flex flex-col items-center gap-4">
              {sessionState === "ready" && (
                <button
                  onClick={startRecording}
                  className="w-24 h-24 rounded-full bg-red-500 hover:bg-red-600 active:scale-95 transition-all duration-150 shadow-xl flex flex-col items-center justify-center text-white"
                >
                  <Mic className="h-8 w-8 mb-1" />
                  <span className="text-xs font-semibold">Record</span>
                </button>
              )}
              {sessionState === "recording" && (
                <button
                  onClick={stopRecording}
                  className="w-24 h-24 rounded-full bg-gray-800 hover:bg-gray-900 active:scale-95 transition-all duration-150 shadow-xl flex flex-col items-center justify-center text-white"
                >
                  <MicOff className="h-8 w-8 mb-1" />
                  <span className="text-xs font-semibold">Stop</span>
                </button>
              )}
              {sessionState === "uploading" && (
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center">
                  <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}