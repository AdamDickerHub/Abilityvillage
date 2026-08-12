/**
 * Speech Progress Tracker — Dashboard
 * Route: /tools/speech-progress-tracker/dashboard
 *
 * Shows all persons the caregiver is tracking.
 * Entry point to create a new person or open an existing one.
 */

import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Plus, User, BarChart2, BookOpen, ArrowRight,
  Loader2, AlertCircle, Lock, PlayCircle, Image, Mic, Share2, ChevronRight, X
} from "lucide-react";
import { toast } from "sonner";
import SEO from "@/components/SEO";

function PersonCard({ person, role }: { person: any; role?: string }) {
  return (
    <>
    <SEO title="Speech Tracker Dashboard — Ability Village" description="Manage speech progress tracking for your family." url="/tools/speech-progress-tracker" />
<Link href={`/tools/speech-progress-tracker/person/${person.id}`}>
      <Card className="group cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 border border-gray-100">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
              <User className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-lg" style={{ color: "oklch(0.22 0.06 240)" }}>
                  {person.name}
                </h3>
                {person.pronouns && (
                  <span className="text-xs text-gray-500">({person.pronouns})</span>
                )}
                {role && role !== "primary" && (
                  <span className="text-xs px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: "oklch(0.94 0.04 55)", color: "oklch(0.55 0.12 55)" }}>
                    {role === "caregiver" ? "Co-caregiver" : role === "professional" ? "Professional" : "View only"}
                  </span>
                )}
              </div>
              {person.primaryCondition && (
                <p className="text-sm text-gray-500 mt-0.5">{person.primaryCondition}</p>
              )}
              {person.communicationMethods?.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {person.communicationMethods.slice(0, 3).map((m: string) => (
                    <span key={m} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {m.replace(/_/g, " ")}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0 mt-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
    </>
  );
}

function CreatePersonDialog({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: (id: number) => void }) {
  const [name, setName] = useState("");
  const [pronouns, setPronouns] = useState("");
  const [primaryCondition, setPrimaryCondition] = useState("");
  const [notes, setNotes] = useState("");

  const createMutation = trpc.speech.createPerson.useMutation({
    onSuccess: (data) => {
      toast.success(`Profile created for ${name}`);
      onCreated(data.id);
    },
    onError: (err) => {
      toast.error("Could not create profile: " + err.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createMutation.mutate({ name: name.trim(), pronouns: pronouns.trim() || undefined, primaryCondition: primaryCondition.trim() || undefined, notes: notes.trim() || undefined });
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle style={{ color: "oklch(0.22 0.06 240)" }}>Create a new profile</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Name <span className="text-red-500">*</span></Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex"
              className="mt-1"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Use the name you and your team use for this person.</p>
          </div>
          <div>
            <Label htmlFor="pronouns">Pronouns</Label>
            <Input
              id="pronouns"
              value={pronouns}
              onChange={(e) => setPronouns(e.target.value)}
              placeholder="e.g. he/him, she/her, they/them"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="condition">Primary condition or diagnosis</Label>
            <Input
              id="condition"
              value={primaryCondition}
              onChange={(e) => setPrimaryCondition(e.target.value)}
              placeholder="e.g. Autism Spectrum Disorder"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="notes">Notes about communication</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Uses a speech generating device for most communication. Occasionally produces single spoken words, especially when excited."
              className="mt-1 resize-none"
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button
              type="submit"
              disabled={!name.trim() || createMutation.isPending}
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              className="text-white"
            >
              {createMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create profile"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function SpeechTrackerDashboard() {
  const { isAuthenticated, loading: authLoading, user } = useAuth();
  const [, navigate] = useLocation();
  const [createOpen, setCreateOpen] = useState(false);
  const [firstTrackerPromptOpen, setFirstTrackerPromptOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(() => {
    try { return localStorage.getItem("spt-guide-dismissed") !== "1"; } catch { return true; }
  });

  useEffect(() => {
    if (!isAuthenticated || !user?.id) {
      setFirstTrackerPromptOpen(false);
      return;
    }
    try {
      setFirstTrackerPromptOpen(localStorage.getItem(`av-first-tracker-visit:${user.id}`) !== "dismissed");
    } catch {
      setFirstTrackerPromptOpen(true);
    }
  }, [isAuthenticated, user?.id]);

  const dismissFirstTrackerPrompt = () => {
    setFirstTrackerPromptOpen(false);
    try {
      if (user?.id) localStorage.setItem(`av-first-tracker-visit:${user.id}`, "dismissed");
    } catch {
      // Browser storage is optional; dismissal still applies for this visit.
    }
  };

  const { data, isLoading, refetch } = trpc.speech.getPersons.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <Lock className="h-12 w-12 mx-auto mb-4" style={{ color: "oklch(0.48 0.12 192)" }} />
            <h2 className="text-2xl font-bold mb-3" style={{ color: "oklch(0.22 0.06 240)" }}>Sign in to access your tracker</h2>
            <p className="text-gray-600 mb-6">Your speech tracking records are private and require an account.</p>
            <Button onClick={() => startLogin()} style={{ backgroundColor: "oklch(0.48 0.12 192)" }} className="text-white">
              Sign in or create a free account
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const allPersons = [
    ...(data?.owned ?? []).map((p: any) => ({ ...p, accessRole: "primary" })),
    ...(data?.invited ?? []),
  ];

  const dismissGuide = () => {
    setGuideOpen(false);
    try { localStorage.setItem("spt-guide-dismissed", "1"); } catch { /* noop */ }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">
        <div className="container py-12 max-w-3xl mx-auto">

          {/* ── FIRST TRACKER VISIT ── */}
          {firstTrackerPromptOpen && (
            <section data-testid="tracker-first-visit-prompt" aria-labelledby="first-tracker-visit-heading" className="mb-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white">
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-800">Your first tracker visit</p>
                  <h1 id="first-tracker-visit-heading" className="mt-1 text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Begin with one private profile</h1>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">Add the person you support, describe how they communicate, and use the tracker only when it is helpful. Speech, AAC, signs, pictures, and gestures all count.</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button onClick={() => { dismissFirstTrackerPrompt(); setCreateOpen(true); }} className="bg-teal-700 text-white hover:bg-teal-800">
                      <Plus className="mr-1.5 h-4 w-4" /> Create first profile
                    </Button>
                    <button type="button" onClick={() => { dismissFirstTrackerPrompt(); setGuideOpen(true); }} className="text-sm font-semibold text-teal-800 underline underline-offset-2">See the detailed guide</button>
                    <button type="button" onClick={dismissFirstTrackerPrompt} className="text-sm text-gray-600 underline underline-offset-2 hover:text-gray-800">Dismiss</button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ── START HERE GUIDE ── */}
          {guideOpen && !firstTrackerPromptOpen && (
            <div data-testid="tracker-detailed-guide" className="mb-8 rounded-2xl border-2 overflow-hidden" style={{ borderColor: "oklch(0.88 0.08 55)" }}>
              <div className="flex items-center justify-between gap-4 px-5 py-4" style={{ backgroundColor: "oklch(0.96 0.05 55)" }}>
                <div className="flex items-center gap-3">
                  <PlayCircle className="h-5 w-5 flex-shrink-0" style={{ color: "oklch(0.55 0.18 55)" }} />
                  <span className="font-bold text-base" style={{ color: "oklch(0.30 0.12 55)" }}>Start Here — How to use the Speech Progress Tracker</span>
                </div>
                <button
                  onClick={dismissGuide}
                  className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 p-1"
                  aria-label="Dismiss guide"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-white px-5 py-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {[
                    { num: "1", icon: User, color: "oklch(0.48 0.12 192)", bg: "oklch(0.94 0.04 192)", title: "Create a profile", desc: "Click \"New profile\" above to add the person you support." },
                    { num: "2", icon: BookOpen, color: "oklch(0.45 0.14 145)", bg: "oklch(0.94 0.06 145)", title: "Track a session", desc: "Open a profile and tap \"Start a session\" to record word attempts in real time." },
                    { num: "3", icon: Image, color: "oklch(0.60 0.18 55)", bg: "oklch(0.96 0.06 55)", title: "Picture Naming Practice", desc: "Show pictures, record attempts — AI analyses what sounds are solid or emerging." },
                    { num: "4", icon: Mic, color: "oklch(0.50 0.14 260)", bg: "oklch(0.94 0.04 260)", title: "Upload audio recordings", desc: "Upload audio from any session. AI transcribes exactly as heard and identifies sound patterns." },
                    { num: "5", icon: BarChart2, color: "oklch(0.48 0.12 200)", bg: "oklch(0.94 0.04 200)", title: "Review the Progress Dashboard", desc: "See word inventory, sound profile, session history, and AI insights in one place." },
                    { num: "6", icon: Share2, color: "oklch(0.55 0.18 10)", bg: "oklch(0.96 0.04 10)", title: "Share with your SLP", desc: "Generate a secure 30-day link. Your SLP sees everything without needing an account." },
                  ].map(({ num, icon: Icon, color, bg, title, desc }) => (
                    <div key={num} className="flex items-start gap-3 p-3 rounded-xl" style={{ backgroundColor: bg }}>
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
                        style={{ backgroundColor: color }}>{num}</div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <Icon className="h-3.5 w-3.5 flex-shrink-0" style={{ color }} />
                          <span className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{title}</span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <a
                    href="/tools/speech-progress-tracker#start-here"
                    className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                    style={{ color: "oklch(0.48 0.12 192)" }}
                  >
                    Read the full guide <ChevronRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    onClick={dismissGuide}
                    className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    Don't show again
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Header */}
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Link href="/tools/speech-progress-tracker" className="text-sm text-gray-500 hover:text-gray-700">
                  Speech Progress Tracker
                </Link>
                <span className="text-gray-300">/</span>
                <span className="text-sm font-medium" style={{ color: "oklch(0.48 0.12 192)" }}>My Profiles</span>
              </div>
              <h1 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                My Tracking Profiles
              </h1>
            </div>
            <Button
              onClick={() => setCreateOpen(true)}
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              className="text-white flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              New profile
            </Button>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>
          )}

          {/* Empty state */}
          {!isLoading && allPersons.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                <User className="h-10 w-10" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <h2 className="text-xl font-bold mb-3" style={{ color: "oklch(0.22 0.06 240)" }}>
                No profiles yet
              </h2>
              <p className="text-gray-600 mb-6 max-w-sm mx-auto">
                Create a profile for the person you support to start tracking their speech progress.
              </p>
              <Button
                onClick={() => setCreateOpen(true)}
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                className="text-white flex items-center gap-2 mx-auto"
              >
                <Plus className="h-4 w-4" />
                Create first profile
              </Button>
            </div>
          )}

          {/* Person list */}
          {!isLoading && allPersons.length > 0 && (
            <div className="space-y-4">
              {allPersons.map((person: any) => (
                <PersonCard key={person.id} person={person} role={person.accessRole} />
              ))}
            </div>
          )}

          {/* Quick links */}
          {!isLoading && allPersons.length > 0 && (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: BookOpen, label: "Track a session", desc: "Record word attempts", href: `/tools/speech-progress-tracker/person/${allPersons[0]?.id}/track` },
                { icon: BarChart2, label: "View progress", desc: "See patterns over time", href: `/tools/speech-progress-tracker/person/${allPersons[0]?.id}/progress` },
                { icon: Plus, label: "Add a word", desc: "Meaningful vocabulary", href: `/tools/speech-progress-tracker/person/${allPersons[0]?.id}/words` },
              ].map(({ icon: Icon, label, desc, href }) => (
                <Link key={label} href={href}>
                  <div className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer">
                    <Icon className="h-5 w-5 mb-2" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <div className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{label}</div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />

      <CreatePersonDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={(id) => {
          setCreateOpen(false);
          refetch();
          navigate(`/tools/speech-progress-tracker/person/${id}`);
        }}
      />
    </div>
  );
}
