/**
 * Speech Progress Tracker — Meaningful Words
 * Route: /tools/speech-progress-tracker/person/:personId/words
 *
 * Manage personally meaningful vocabulary — names, foods, activities, etc.
 * These words are flagged in the inventory and prioritised in practice suggestions.
 */

import { useState } from "react";
import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft, Loader2, Plus, Star, Heart, Coffee,
  MapPin, Package, Shield, Briefcase, Users, HelpCircle
} from "lucide-react";
import { toast } from "sonner";
import { PlayWordButton } from "@/components/speech/PlayWordButton";
import SEO from "@/components/SEO";

const CATEGORIES = [
  { value: "person", label: "Person", icon: Users, desc: "Names of family, friends, carers" },
  { value: "food", label: "Food & drink", icon: Coffee, desc: "Favourite foods, drinks" },
  { value: "activity", label: "Activity", icon: Heart, desc: "Favourite activities, hobbies" },
  { value: "place", label: "Place", icon: MapPin, desc: "Meaningful locations" },
  { value: "item", label: "Item", icon: Package, desc: "Favourite objects, toys, devices" },
  { value: "safety", label: "Safety", icon: Shield, desc: "Words for expressing needs, discomfort" },
  { value: "requesting", label: "Requesting", icon: Star, desc: "Words for asking for things" },
  { value: "work_program", label: "Work / program", icon: Briefcase, desc: "Day program, school, work words" },
  { value: "other", label: "Other", icon: HelpCircle, desc: "Anything else" },
] as const;

type Category = typeof CATEGORIES[number]["value"];

const CATEGORY_ICONS: Record<string, React.ElementType> = Object.fromEntries(
  CATEGORIES.map((c) => [c.value, c.icon])
);

export default function SpeechTrackerWords() {
  const { personId } = useParams<{ personId: string }>();
  const id = parseInt(personId ?? "0", 10);
  const { isAuthenticated } = useAuth();

  const [adding, setAdding] = useState(false);
  const [word, setWord] = useState("");
  const [category, setCategory] = useState<Category>("other");
  const [notes, setNotes] = useState("");

  const { data: person } = trpc.speech.getPerson.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const { data: words, isLoading, refetch } = trpc.speech.getPersonalWords.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const addMutation = trpc.speech.addPersonalWord.useMutation({
    onSuccess: () => {
      setAdding(false);
      setWord("");
      setNotes("");
      setCategory("other");
      refetch();
      toast.success("Word added to meaningful vocabulary");
    },
    onError: (err) => toast.error("Could not add word: " + err.message),
  });

  const handleAdd = () => {
    if (!word.trim()) return;
    addMutation.mutate({ personId: id, word: word.trim(), category, notes: notes.trim() || undefined });
  };

  const grouped = CATEGORIES.map((cat) => ({
    ...cat,
    words: (words ?? []).filter((w: any) => w.category === cat.value),
  })).filter((cat) => cat.words.length > 0);

  return (
    <>
    <SEO title="Word Management — Speech Tracker" description="Manage target words for speech practice." url="/tools/speech-progress-tracker/words" />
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
            <span style={{ color: "oklch(0.48 0.12 192)" }}>Meaningful words</span>
          </div>

          <div className="flex items-center justify-between mb-2 flex-wrap gap-4">
            <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Meaningful words
            </h1>
            <Button
              onClick={() => setAdding(true)}
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              className="text-white flex items-center gap-2"
            >
              <Plus className="h-4 w-4" /> Add word
            </Button>
          </div>

          <p className="text-gray-600 text-sm mb-8">
            Words that are personally important to {person?.name ?? "this person"} — names, favourite foods, activities, and more. These are flagged in the word inventory and prioritised in practice suggestions.
          </p>

          {/* Add form */}
          {adding && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
              <h2 className="font-semibold mb-4" style={{ color: "oklch(0.22 0.06 240)" }}>Add a meaningful word</h2>

              <div className="mb-4">
                <Label htmlFor="word-input">Word</Label>
                <Input
                  id="word-input"
                  value={word}
                  onChange={(e) => setWord(e.target.value)}
                  placeholder="e.g. mum, pizza, swimming"
                  className="mt-1"
                />
              </div>

              <div className="mb-4">
                <Label className="mb-2 block">Category</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.value}
                        onClick={() => setCategory(cat.value)}
                        className="rounded-xl px-3 py-2.5 text-left border-2 transition-all duration-150"
                        style={{
                          borderColor: category === cat.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.02 240)",
                          backgroundColor: category === cat.value ? "oklch(0.92 0.06 192)" : "white",
                        }}
                      >
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <Icon className="h-3.5 w-3.5" style={{ color: category === cat.value ? "oklch(0.35 0.10 192)" : "oklch(0.55 0.05 240)" }} />
                          <span className="text-xs font-semibold" style={{ color: category === cat.value ? "oklch(0.35 0.10 192)" : "oklch(0.35 0.05 240)" }}>
                            {cat.label}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400 leading-tight">{cat.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mb-4">
                <Label htmlFor="word-notes">Notes (optional)</Label>
                <Textarea
                  id="word-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Their mum's name. They sometimes say 'muh' when she enters the room."
                  className="mt-1 resize-none"
                  rows={2}
                />
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setAdding(false)}>Cancel</Button>
                <Button
                  onClick={handleAdd}
                  disabled={!word.trim() || addMutation.isPending}
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                  className="text-white"
                >
                  {addMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add word"}
                </Button>
              </div>
            </div>
          )}

          {/* Loading */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>
          )}

          {/* Empty state */}
          {!isLoading && (!words || words.length === 0) && !adding && (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "oklch(0.94 0.08 55)" }}>
                <Star className="h-8 w-8" style={{ color: "oklch(0.72 0.15 55)" }} />
              </div>
              <h2 className="text-lg font-bold mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>
                No meaningful words yet
              </h2>
              <p className="text-gray-600 text-sm mb-6 max-w-sm mx-auto">
                Add words that are personally important — names of family members, favourite foods, activities. These will be highlighted in the word inventory.
              </p>
              <Button
                onClick={() => setAdding(true)}
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                className="text-white flex items-center gap-2 mx-auto"
              >
                <Plus className="h-4 w-4" /> Add first word
              </Button>
            </div>
          )}

          {/* Word groups */}
          {!isLoading && grouped.length > 0 && (
            <div className="space-y-6">
              {grouped.map(({ value, label, icon: Icon, words: catWords }) => (
                <div key={value} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
                    <Icon className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <span className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{label}</span>
                    <span className="ml-auto text-xs text-gray-400">{catWords.length}</span>
                  </div>
                  <div className="p-4 flex flex-wrap gap-2">
                    {catWords.map((w: any) => (
                      <div key={w.id} className="group relative">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
                          style={{ backgroundColor: "oklch(0.94 0.08 55)", color: "oklch(0.45 0.12 55)" }}
                          title={w.notes || undefined}
                        >
                          <Star className="h-3 w-3 fill-current opacity-70" />
                          {w.word}
                          <PlayWordButton word={w.word} size="sm" className="opacity-70 hover:opacity-100" />
                        </span>
                        {w.notes && (
                          <div className="absolute bottom-full left-0 mb-1 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {w.notes}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
