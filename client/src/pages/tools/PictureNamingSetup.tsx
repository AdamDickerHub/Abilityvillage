/**
 * PictureNamingSetup
 *
 * Caregiver selects categories, difficulty, and number of cards
 * to generate a shuffled picture naming practice set.
 */

import { useState, useMemo } from "react";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { ArrowLeft, Play, Shuffle, Info } from "lucide-react";
import {
  PICTURE_LIBRARY,
  PICTURE_CATEGORIES,
  getPictureWords,
  type PictureCategory,
} from "@/data/pictureLibrary";
import { cn } from "@/lib/utils";
import SEO from "@/components/SEO";

const DIFFICULTY_LABELS = {
  easy: { label: "Easy", desc: "Solid sounds (p, b, t, d, m, n, w, h, f, s)", color: "bg-green-100 text-green-700 border-green-200" },
  medium: { label: "Medium", desc: "Emerging sounds (g, v, ch)", color: "bg-amber-100 text-amber-700 border-amber-200" },
  hard: { label: "Challenging", desc: "Not-yet sounds (k, l, z, th, clusters)", color: "bg-red-50 text-red-600 border-red-100" },
};

const SYLLABLE_OPTIONS = [
  { value: 1 as const, label: "1 syllable", desc: "cat, dog, ball" },
  { value: 2 as const, label: "1–2 syllables", desc: "bunny, apple, mama" },
  { value: 3 as const, label: "Any length", desc: "includes banana, butterfly" },
];

export default function PictureNamingSetup() {
  const { personId } = useParams<{ personId: string }>();
  const [, navigate] = useLocation();

  const [selectedCategories, setSelectedCategories] = useState<PictureCategory[]>(
    Object.keys(PICTURE_CATEGORIES) as PictureCategory[]
  );
  const [selectedDifficulties, setSelectedDifficulties] = useState<Array<"easy" | "medium" | "hard">>(["easy", "medium"]);
  const [maxSyllables, setMaxSyllables] = useState<1 | 2 | 3>(2);
  const [cardCount, setCardCount] = useState(10);
  const [sessionLabel, setSessionLabel] = useState("Picture Naming Practice");

  const toggleCategory = (cat: PictureCategory) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleDifficulty = (d: "easy" | "medium" | "hard") => {
    setSelectedDifficulties(prev =>
      prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
    );
  };

  // Preview: how many words match the current filters
  const matchingWords = useMemo(() => {
    return PICTURE_LIBRARY.filter(w =>
      (selectedCategories.length === 0 || selectedCategories.includes(w.category)) &&
      (selectedDifficulties.length === 0 || selectedDifficulties.includes(w.difficulty)) &&
      w.syllables <= maxSyllables
    );
  }, [selectedCategories, selectedDifficulties, maxSyllables]);

  const actualCount = Math.min(cardCount, matchingWords.length);

  const startSession = () => {
    if (matchingWords.length === 0) return;
    const words = getPictureWords({
      categories: selectedCategories.length > 0 ? selectedCategories : undefined,
      difficulties: selectedDifficulties.length > 0 ? selectedDifficulties : undefined,
      maxSyllables,
      limit: cardCount,
    });
    const wordIds = words.map(w => w.id).join(",");
    navigate(
      `/tools/speech-progress-tracker/person/${personId}/picture-naming/session?words=${encodeURIComponent(wordIds)}&label=${encodeURIComponent(sessionLabel)}`
    );
  };

  return (
    <>
    <SEO title="Picture Naming Setup — Speech Tracker" description="Set up a picture naming practice session." url="/tools/picture-naming" />
<div className="min-h-screen bg-gradient-to-br from-teal-50 to-amber-50">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-white border-b sticky top-0 z-10">
        <Button variant="ghost" size="icon" onClick={() => navigate(`/tools/speech-progress-tracker/person/${personId}`)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <div className="font-semibold text-gray-800">Picture Naming Practice</div>
          <div className="text-xs text-gray-400">Choose what to practise</div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4 pb-24 space-y-5">

        {/* Session label */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <label className="text-sm font-medium text-gray-700 block mb-2">Session name (optional)</label>
            <input
              type="text"
              value={sessionLabel}
              onChange={e => setSessionLabel(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="e.g. Animals practice, Food words..."
            />
          </CardContent>
        </Card>

        {/* Difficulty */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              Difficulty
              <span className="text-xs font-normal text-gray-400">(select one or more)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-2">
            {(Object.entries(DIFFICULTY_LABELS) as [keyof typeof DIFFICULTY_LABELS, typeof DIFFICULTY_LABELS[keyof typeof DIFFICULTY_LABELS]][]).map(([key, info]) => (
              <button
                key={key}
                onClick={() => toggleDifficulty(key)}
                className={cn(
                  "w-full flex items-start gap-3 p-3 rounded-xl border-2 transition-all text-left",
                  selectedDifficulties.includes(key)
                    ? `${info.color} border-current`
                    : "bg-gray-50 border-gray-100 text-gray-500"
                )}
              >
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center",
                  selectedDifficulties.includes(key) ? "border-current bg-current" : "border-gray-300"
                )}>
                  {selectedDifficulties.includes(key) && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-sm">{info.label}</div>
                  <div className="text-xs opacity-75 mt-0.5">{info.desc}</div>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Word length */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm font-semibold text-gray-700">Word length</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-2">
            {SYLLABLE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => setMaxSyllables(opt.value)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left",
                  maxSyllables === opt.value
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-100 bg-gray-50 text-gray-500"
                )}
              >
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center",
                  maxSyllables === opt.value ? "border-teal-500 bg-teal-500" : "border-gray-300"
                )}>
                  {maxSyllables === opt.value && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
                <div>
                  <div className="font-semibold text-sm">{opt.label}</div>
                  <div className="text-xs opacity-75">{opt.desc}</div>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Categories */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2 pt-4 px-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-gray-700">Categories</CardTitle>
              <button
                className="text-xs text-teal-600 font-medium"
                onClick={() => setSelectedCategories(
                  selectedCategories.length === Object.keys(PICTURE_CATEGORIES).length
                    ? []
                    : Object.keys(PICTURE_CATEGORIES) as PictureCategory[]
                )}
              >
                {selectedCategories.length === Object.keys(PICTURE_CATEGORIES).length ? "Deselect all" : "Select all"}
              </button>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="flex flex-wrap gap-2">
              {(Object.entries(PICTURE_CATEGORIES) as [PictureCategory, string][]).map(([key, label]) => {
                const count = PICTURE_LIBRARY.filter(w => w.category === key).length;
                const isSelected = selectedCategories.includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => toggleCategory(key)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-sm font-medium border transition-all",
                      isSelected
                        ? "bg-teal-600 text-white border-teal-600"
                        : "bg-white text-gray-500 border-gray-200 hover:border-teal-300"
                    )}
                  >
                    {label}
                    <span className={cn("ml-1.5 text-xs", isSelected ? "text-teal-100" : "text-gray-400")}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Number of cards */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm font-semibold text-gray-700">
              Number of pictures
              <span className="ml-2 text-teal-600 font-bold">{actualCount}</span>
              {actualCount < cardCount && (
                <span className="ml-1 text-xs text-gray-400">(only {matchingWords.length} match your filters)</span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <Slider
              min={3}
              max={Math.min(20, matchingWords.length || 20)}
              step={1}
              value={[cardCount]}
              onValueChange={([v]) => setCardCount(v)}
              className="mt-2"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>3</span>
              <span>20</span>
            </div>
          </CardContent>
        </Card>

        {/* Preview strip */}
        {matchingWords.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {matchingWords.slice(0, 6).map(w => (
              <div key={w.id} className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 border-white shadow-sm relative">
                <img
                  src={w.imageUrl}
                  alt={w.altText}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/64x64/e2e8f0/64748b?text=${encodeURIComponent(w.word[0].toUpperCase())}`;
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-black/50 text-white text-center text-xs py-0.5 capitalize">
                  {w.word}
                </div>
              </div>
            ))}
            {matchingWords.length > 6 && (
              <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gray-100 border-2 border-white shadow-sm flex items-center justify-center text-xs text-gray-500 font-medium">
                +{matchingWords.length - 6}
              </div>
            )}
          </div>
        )}

        {matchingWords.length === 0 && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm">
            <Info className="h-4 w-4 flex-shrink-0" />
            No words match your current filters. Try selecting more categories or difficulty levels.
          </div>
        )}
      </div>

      {/* Sticky start button */}
      <div className="fixed bottom-0 inset-x-0 p-4 bg-white border-t shadow-lg">
        <div className="max-w-lg mx-auto flex gap-3">
          <Button
            variant="outline"
            className="flex-shrink-0"
            onClick={() => {
              // Re-shuffle by re-generating
              const words = getPictureWords({
                categories: selectedCategories.length > 0 ? selectedCategories : undefined,
                difficulties: selectedDifficulties.length > 0 ? selectedDifficulties : undefined,
                maxSyllables,
                limit: cardCount,
              });
              const wordIds = words.map(w => w.id).join(",");
              navigate(
                `/tools/speech-progress-tracker/person/${personId}/picture-naming/session?words=${encodeURIComponent(wordIds)}&label=${encodeURIComponent(sessionLabel)}`
              );
            }}
            disabled={matchingWords.length === 0}
          >
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button
            className="flex-1 text-white font-semibold"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            onClick={startSession}
            disabled={matchingWords.length === 0}
          >
            <Play className="h-4 w-4 mr-2" />
            Start {actualCount} picture{actualCount !== 1 ? "s" : ""}
          </Button>
        </div>
      </div>
    </div>
    </>
  );
}
