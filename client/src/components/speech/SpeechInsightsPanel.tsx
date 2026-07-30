/**
 * SpeechInsightsPanel
 *
 * Displays aggregate AI analysis results across all audio recordings for a person.
 * Shows: solid/emerging/not-yet sounds, active phonological patterns,
 * suggested next words, words to celebrate, and the latest encouragement message.
 *
 * Uses the speechAudio.getPersonInsights procedure.
 */

import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Mic, TrendingUp, Star, ArrowRight, ChevronDown, ChevronUp,
  Lightbulb, Volume2, AlertCircle
} from "lucide-react";
import { useState } from "react";

interface SpeechInsightsPanelProps {
  personId: number;
}

export default function SpeechInsightsPanel({ personId }: SpeechInsightsPanelProps) {
  const [showPatterns, setShowPatterns] = useState(false);
  const [showSlpNotes, setShowSlpNotes] = useState(false);

  const { data, isLoading, error } = trpc.speechAudio.getPersonInsights.useQuery({
    personId,
    limit: 10,
  });

  if (isLoading) {
    return (
      <Card className="border-teal-100">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Mic className="h-5 w-5 text-teal-600" />
            <CardTitle className="text-base text-teal-900">Audio Analysis Insights</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-16 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (error || !data) {
    return (
      <Card className="border-red-100">
        <CardContent className="pt-4">
          <div className="flex items-center gap-2 text-red-600">
            <AlertCircle className="h-4 w-4" />
            <p className="text-sm">Could not load audio insights.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data.aggregateSummary || data.recordings.length === 0) {
    return (
      <Card className="border-dashed border-teal-200 bg-teal-50/30">
        <CardContent className="pt-6 pb-6 text-center">
          <Mic className="h-10 w-10 text-teal-300 mx-auto mb-3" />
          <p className="text-sm font-medium text-teal-800 mb-1">No audio recordings yet</p>
          <p className="text-xs text-teal-600 max-w-xs mx-auto">
            Upload audio recordings during sessions to get AI-powered insights on sounds,
            patterns, and suggested next words.
          </p>
        </CardContent>
      </Card>
    );
  }

  const s = data.aggregateSummary;

  return (
    <Card className="border-teal-200 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mic className="h-5 w-5 text-teal-600" />
            <CardTitle className="text-base text-teal-900">Audio Analysis Insights</CardTitle>
          </div>
          <span className="text-xs text-gray-400">{s.recordingCount} recording{s.recordingCount !== 1 ? "s" : ""} analysed</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* Encouragement message */}
        {s.latestEncouragement && (
          <div className="p-3 rounded-lg bg-teal-50 border border-teal-100 flex gap-2">
            <Lightbulb className="h-4 w-4 text-teal-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-teal-900 leading-relaxed">{s.latestEncouragement}</p>
          </div>
        )}

        {/* Sound inventory */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3 flex items-center gap-1.5">
            <Volume2 className="h-3.5 w-3.5" />
            Sound Inventory
          </h4>
          <div className="space-y-2.5">
            {s.solidSounds.length > 0 && (
              <SoundCategory
                label="Solid"
                description="Consistently produced"
                sounds={s.solidSounds}
                dotColor="bg-green-500"
                badgeClass="bg-green-100 text-green-800 border-green-200"
              />
            )}
            {s.emergingSounds.length > 0 && (
              <SoundCategory
                label="Emerging"
                description="Best practice targets"
                sounds={s.emergingSounds}
                dotColor="bg-amber-500"
                badgeClass="bg-amber-100 text-amber-800 border-amber-200"
              />
            )}
            {s.notYetSounds.length > 0 && (
              <SoundCategory
                label="Not yet"
                description="Developmental patterns"
                sounds={s.notYetSounds}
                dotColor="bg-gray-400"
                badgeClass="bg-gray-100 text-gray-600 border-gray-200"
              />
            )}
          </div>
        </div>

        {/* Suggested next words */}
        {s.suggestedNextWords.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 flex items-center gap-1.5">
              <ArrowRight className="h-3.5 w-3.5" />
              Words to Try Next
            </h4>
            <div className="flex flex-wrap gap-2">
              {s.suggestedNextWords.map((w, i) => (
                <div key={i} title={w.reason} className="cursor-default">
                  <Badge
                    variant="outline"
                    className="text-sm font-medium border-teal-200 text-teal-800 bg-teal-50 hover:bg-teal-100"
                  >
                    {w.word}
                  </Badge>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1.5">Hover a word to see why it's a good fit</p>
          </div>
        )}

        {/* Words to celebrate */}
        {s.wordsToEncourage.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5" />
              Words to Celebrate
            </h4>
            <div className="flex flex-wrap gap-2">
              {s.wordsToEncourage.map((w, i) => (
                <div key={i} title={w.whyItWorks} className="cursor-default">
                  <Badge
                    variant="outline"
                    className="text-sm font-medium border-green-200 text-green-800 bg-green-50"
                  >
                    {w.word}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active patterns (collapsible) */}
        {s.activePatterns.length > 0 && (
          <div>
            <button
              onClick={() => setShowPatterns((v) => !v)}
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400 hover:text-gray-600 transition-colors"
            >
              <TrendingUp className="h-3.5 w-3.5" />
              Active Patterns ({s.activePatterns.length})
              {showPatterns ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>
            {showPatterns && (
              <div className="mt-2 space-y-1.5 pl-4 border-l-2 border-gray-100">
                {s.activePatterns.map((p, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="font-medium text-gray-700 min-w-[160px]">{p.pattern}</span>
                    <span className="text-gray-500 text-xs">{p.description}</span>
                    <span className="text-gray-400 text-xs ml-auto">×{p.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SLP notes (collapsible) */}
        {s.latestSlpNotes && (
          <div>
            <button
              onClick={() => setShowSlpNotes((v) => !v)}
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ChevronDown className={`h-3 w-3 transition-transform ${showSlpNotes ? "rotate-180" : ""}`} />
              Clinical notes (for SLP)
            </button>
            {showSlpNotes && (
              <p className="mt-2 text-xs text-gray-600 leading-relaxed pl-4 border-l-2 border-gray-200">
                {s.latestSlpNotes}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Sound category row ───────────────────────────────────────────────────────

function SoundCategory({
  label,
  description,
  sounds,
  dotColor,
  badgeClass,
}: {
  label: string;
  description: string;
  sounds: string[];
  dotColor: string;
  badgeClass: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex items-center gap-1.5 min-w-[80px] mt-1">
        <div className={`h-2 w-2 rounded-full flex-shrink-0 ${dotColor}`} />
        <div>
          <div className="text-xs font-medium text-gray-700">{label}</div>
          <div className="text-[10px] text-gray-400 leading-tight">{description}</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {sounds.map((s, i) => (
          <span key={i} className={`text-xs px-1.5 py-0.5 rounded font-mono font-medium border ${badgeClass}`}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
