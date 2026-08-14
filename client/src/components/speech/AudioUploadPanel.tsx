/**
 * AudioUploadPanel
 *
 * Allows caregivers to upload an audio recording of a word attempt.
 * The system transcribes exactly what was heard (no correction) and
 * runs a clinical AI analysis using standard phonological process categories.
 *
 * Privacy: consent is required before upload. Audio is stored in S3.
 * Transcription is exact — substitutions are preserved as evidence.
 */

import { useState, useRef, useCallback } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  Upload, Mic, Loader2, CheckCircle2, AlertCircle,
  Volume2, ChevronDown, ChevronUp, RefreshCw
} from "lucide-react";
import type { SpeechAnalysisResult } from "../../../../server/routers/speechAudio";

interface AudioUploadPanelProps {
  personId: number;
  sessionId: number;
  attemptId?: number;
  targetWord: string;
  onAnalysisComplete?: (analysis: SpeechAnalysisResult) => void;
}

const ACCEPTED_TYPES = [
  "audio/mpeg", "audio/mp3", "audio/wav", "audio/ogg",
  "audio/m4a", "audio/webm", "audio/mp4"
] as const;
type AcceptedMimeType = typeof ACCEPTED_TYPES[number];

const MAX_FILE_SIZE = 16 * 1024 * 1024; // 16 MB

export default function AudioUploadPanel({
  personId,
  sessionId,
  attemptId,
  targetWord,
  onAnalysisComplete,
}: AudioUploadPanelProps) {
  const [consentGiven, setConsentGiven] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [recordingId, setRecordingId] = useState<number | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = trpc.speechAudio.uploadAudio.useMutation({
    onSuccess: (data) => {
      setRecordingId(data.recordingId);
      toast.success("Audio uploaded — transcription and analysis are running (about 30 seconds).");
    },
    onError: (err) => {
      toast.error(`Upload failed: ${err.message}`);
    },
  });

  // Poll for analysis result every 5 seconds while processing
  const { data: recording, refetch } = trpc.speechAudio.getRecording.useQuery(
    recordingId !== null ? { recordingId: recordingId } : undefined as never,
    {
      enabled: recordingId !== null,
      refetchInterval: 5000,
    }
  );

  // Notify parent when analysis completes
  const prevAnalysisStatus = useRef<string | null>(null);
  if (
    recording?.analysisStatus === "done" &&
    recording.analysis &&
    prevAnalysisStatus.current !== "done" &&
    onAnalysisComplete
  ) {
    prevAnalysisStatus.current = "done";
    onAnalysisComplete(recording.analysis);
  }

  const handleFile = useCallback(
    async (file: File) => {
      if (!ACCEPTED_TYPES.includes(file.type as AcceptedMimeType)) {
        toast.error("Unsupported file type — please upload an MP3, WAV, M4A, OGG, or WebM audio file.");
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        toast.error("File too large — maximum audio file size is 16 MB.");
        return;
      }
      if (!consentGiven) {
        toast.error("Consent required — please confirm consent before uploading audio.");
        return;
      }

      setSelectedFile(file);

      // Convert to base64
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64 = (e.target?.result as string).split(",")[1];
        uploadMutation.mutate({
          personId,
          sessionId,
          attemptId,
          targetWord,
          audioBase64: base64,
          mimeType: file.type as AcceptedMimeType,
          originalFilename: file.name,
          fileSizeBytes: file.size,
          consentGiven: true,
        });
      };
      reader.readAsDataURL(file);
    },
    [consentGiven, personId, sessionId, attemptId, targetWord, uploadMutation]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const isProcessing =
    recording &&
    (recording.transcriptionStatus === "processing" ||
      recording.analysisStatus === "processing" ||
      recording.transcriptionStatus === "pending" ||
      recording.analysisStatus === "pending");

  const isDone =
    recording &&
    recording.transcriptionStatus === "done" &&
    recording.analysisStatus === "done";

  const isFailed =
    recording &&
    (recording.transcriptionStatus === "failed" || recording.analysisStatus === "failed");

  return (
    <div className="space-y-4">
      {/* Consent checkbox */}
      {!recordingId && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
          <div className="flex items-start gap-3">
            <Checkbox
              id="audio-consent"
              checked={consentGiven}
              onCheckedChange={(v) => setConsentGiven(!!v)}
              className="mt-0.5"
            />
            <Label htmlFor="audio-consent" className="text-sm text-amber-900 leading-relaxed cursor-pointer">
              I have the person’s permission when they can give it, or the authority to consent for them. The audio is stored securely for this person’s progress tracking and used only to transcribe and analyse this recording. The exact transcription, including approximations, is preserved as heard. A primary or editing caregiver can remove the recording and its analysis from the tracker at any time in Recordings History.
            </Label>
          </div>
          <div className="ml-7 mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-amber-900">
            <Link href="/tools/speech-progress-tracker/audio-privacy" className="underline underline-offset-2">Read the Audio Records & Privacy Guide</Link>
            <Link href="/tools/speech-progress-tracker/consent-acknowledgment" className="underline underline-offset-2">Print optional consent acknowledgment</Link>
          </div>
        </div>
      )}

      {/* Upload area */}
      {!recordingId && (
        <div
          className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-200 cursor-pointer ${
            isDragging
              ? "border-teal-500 bg-teal-50"
              : consentGiven
              ? "border-gray-300 hover:border-teal-400 hover:bg-gray-50"
              : "border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed"
          }`}
          onDragOver={(e) => { e.preventDefault(); if (consentGiven) setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={consentGiven ? handleDrop : undefined}
          onClick={() => consentGiven && fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          {uploadMutation.isPending ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-8 w-8 text-teal-600 animate-spin" />
              <p className="text-sm text-gray-600">Uploading audio…</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-teal-100 flex items-center justify-center">
                <Upload className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Drop audio file here or <span className="text-teal-600">browse</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  MP3, WAV, M4A, OGG, WebM · Max 16 MB
                </p>
                {selectedFile && (
                  <p className="text-xs text-teal-700 mt-2 font-medium">
                    Selected: {selectedFile.name}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Processing state */}
      {recordingId && isProcessing && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-blue-200">
          <Loader2 className="h-5 w-5 text-blue-600 animate-spin flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-blue-900">
              {recording?.transcriptionStatus !== "done"
                ? "Transcribing audio…"
                : "Analysing speech patterns…"}
            </p>
            <p className="text-xs text-blue-700 mt-0.5">
              This usually takes 20–40 seconds. You can leave this page and come back.
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            className="text-blue-700 flex-shrink-0"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Failed state */}
      {isFailed && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-900">Processing failed</p>
            <p className="text-xs text-red-700 mt-0.5">
              {recording?.transcriptionStatus === "failed"
                ? "Transcription failed — the audio may be too quiet or in an unsupported format."
                : "Analysis failed — the transcription was saved but could not be analysed."}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { setRecordingId(null); setSelectedFile(null); }}
            className="text-red-700"
          >
            Try again
          </Button>
        </div>
      )}

      {/* Analysis results */}
      {isDone && recording?.analysis && (
        <AnalysisResultCard
          analysis={recording.analysis}
          transcribedText={recording.transcribedText ?? ""}
          targetWord={targetWord}
          show={showAnalysis}
          onToggle={() => setShowAnalysis((v) => !v)}
        />
      )}
    </div>
  );
}

// ─── Analysis Result Card ─────────────────────────────────────────────────────

interface AnalysisResultCardProps {
  analysis: SpeechAnalysisResult;
  transcribedText: string;
  targetWord: string;
  show: boolean;
  onToggle: () => void;
}

function AnalysisResultCard({ analysis, transcribedText, targetWord, show, onToggle }: AnalysisResultCardProps) {
  const qualityColors: Record<string, string> = {
    clear: "bg-green-100 text-green-800 border-green-200",
    close_approximation: "bg-teal-100 text-teal-800 border-teal-200",
    substitution_present: "bg-amber-100 text-amber-800 border-amber-200",
    unclear: "bg-gray-100 text-gray-700 border-gray-200",
    no_attempt: "bg-gray-100 text-gray-500 border-gray-200",
  };
  const qualityLabels: Record<string, string> = {
    clear: "Clear",
    close_approximation: "Close approximation",
    substitution_present: "Substitution present",
    unclear: "Unclear",
    no_attempt: "No attempt",
  };

  return (
    <Card className="border-teal-200 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-teal-600" />
            <CardTitle className="text-base text-teal-900">Speech Analysis</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onToggle} className="text-gray-500">
            {show ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>

        {/* Transcription + quality badge always visible */}
        <div className="mt-2 space-y-2">
          <div className="flex items-start gap-2">
            <Volume2 className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-gray-500 uppercase tracking-wide">Heard: </span>
              <span className="text-sm font-mono text-gray-900">"{transcribedText}"</span>
              <span className="text-xs text-gray-400 ml-2">(target: "{targetWord}")</span>
            </div>
          </div>
          <Badge
            variant="outline"
            className={`text-xs font-medium ${qualityColors[analysis.wordAttemptQuality] ?? qualityColors.unclear}`}
          >
            {qualityLabels[analysis.wordAttemptQuality] ?? analysis.wordAttemptQuality}
          </Badge>
        </div>
      </CardHeader>

      {show && (
        <CardContent className="space-y-5 pt-0">
          {/* Encouragement message */}
          <div className="p-3 rounded-lg bg-teal-50 border border-teal-100">
            <p className="text-sm text-teal-900 leading-relaxed">{analysis.encouragementMessage}</p>
          </div>

          {/* Sound inventory */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
              Sounds in this attempt
            </h4>
            <div className="space-y-2">
              {analysis.soundInventory.solid.length > 0 && (
                <SoundRow
                  label="Solid"
                  sounds={analysis.soundInventory.solid}
                  color="bg-green-100 text-green-800"
                  dotColor="bg-green-500"
                />
              )}
              {analysis.soundInventory.emerging.length > 0 && (
                <SoundRow
                  label="Emerging"
                  sounds={analysis.soundInventory.emerging}
                  color="bg-amber-100 text-amber-800"
                  dotColor="bg-amber-500"
                />
              )}
              {analysis.soundInventory.notYet.length > 0 && (
                <SoundRow
                  label="Not yet"
                  sounds={analysis.soundInventory.notYet}
                  color="bg-gray-100 text-gray-600"
                  dotColor="bg-gray-400"
                />
              )}
            </div>
          </div>

          {/* Substitution patterns */}
          {analysis.substitutionPatterns.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Patterns observed
              </h4>
              <div className="space-y-2">
                {analysis.substitutionPatterns.map((p, i) => (
                  <div key={i} className="flex gap-2 text-sm">
                    <span className="font-medium text-gray-700 min-w-[140px]">{p.pattern}</span>
                    <span className="text-gray-500">{p.example}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Word shape */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
              Word shape
            </h4>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="text-gray-700">
                <span className="font-medium">{analysis.wordShapeAnalysis.syllableCount}</span>
                {" "}syllable{analysis.wordShapeAnalysis.syllableCount !== 1 ? "s" : ""}
              </span>
              <span className="text-gray-400">·</span>
              <span className="font-mono text-gray-700">{analysis.wordShapeAnalysis.syllableStructure}</span>
              <span className="text-gray-400">·</span>
              <span className={analysis.wordShapeAnalysis.finalSoundPresent ? "text-green-700" : "text-amber-700"}>
                Final sound {analysis.wordShapeAnalysis.finalSoundPresent ? "present" : "dropped"}
              </span>
            </div>
            {analysis.wordShapeAnalysis.notes && (
              <p className="text-xs text-gray-500 mt-1">{analysis.wordShapeAnalysis.notes}</p>
            )}
          </div>

          {/* Suggested next words */}
          {analysis.suggestedNextWords.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Words to try next
              </h4>
              <div className="flex flex-wrap gap-2">
                {analysis.suggestedNextWords.slice(0, 8).map((w, i) => (
                  <div
                    key={i}
                    className="group relative"
                    title={w.reason}
                  >
                    <Badge
                      variant="outline"
                      className="text-sm font-medium border-teal-200 text-teal-800 bg-teal-50 hover:bg-teal-100 cursor-default"
                    >
                      {w.word}
                    </Badge>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">Hover a word to see why it's a good fit</p>
            </div>
          )}

          {/* Words to encourage */}
          {analysis.wordsToEncourage.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Words to celebrate ✓
              </h4>
              <div className="flex flex-wrap gap-2">
                {analysis.wordsToEncourage.map((w, i) => (
                  <Badge
                    key={i}
                    variant="outline"
                    className="text-sm font-medium border-green-200 text-green-800 bg-green-50"
                    title={w.whyItWorks}
                  >
                    {w.word}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* SLP notes (collapsible) */}
          {analysis.slpNotes && (
            <details className="group">
              <summary className="text-xs font-semibold uppercase tracking-wide text-gray-400 cursor-pointer hover:text-gray-600 list-none flex items-center gap-1">
                <ChevronDown className="h-3 w-3 group-open:rotate-180 transition-transform" />
                Clinical notes (for SLP)
              </summary>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed pl-4 border-l-2 border-gray-200">
                {analysis.slpNotes}
              </p>
            </details>
          )}
        </CardContent>
      )}
    </Card>
  );
}

function SoundRow({
  label,
  sounds,
  color,
  dotColor,
}: {
  label: string;
  sounds: string[];
  color: string;
  dotColor: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="flex items-center gap-1.5 min-w-[72px] mt-0.5">
        <div className={`h-2 w-2 rounded-full ${dotColor}`} />
        <span className="text-xs text-gray-500">{label}</span>
      </div>
      <div className="flex flex-wrap gap-1">
        {sounds.map((s, i) => (
          <span key={i} className={`text-xs px-1.5 py-0.5 rounded font-mono font-medium ${color}`}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
