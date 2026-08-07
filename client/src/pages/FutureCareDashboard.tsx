/**
 * Future Care Plan — My Plans Dashboard
 * Route: /future-care-plan/dashboard
 *
 * Logged-in landing page showing all family profiles, each plan's completion %,
 * last-updated date, and quick-access buttons to each section.
 * Redirects unauthenticated users to the public landing page.
 */
import { useState } from "react";
import { Link, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import {
  Star, MessageCircle, ClipboardList, Stethoscope, Brain,
  Scale, DollarSign, Home, Plus, ChevronRight, CheckCircle,
  Loader2, Users, BarChart3, FileText, Calendar, MapPin,
  Edit3, Trash2, AlertCircle, Clock, TrendingUp, Heart,
} from "lucide-react";
import { toast } from "sonner";
import SEO from "@/components/SEO";

// ─────────────────────────────────────────────────────────────────────────────
// SECTION CONFIG
// ─────────────────────────────────────────────────────────────────────────────

const SECTIONS = [
  { key: "identity", icon: Star, label: "Identity & Voice", color: "oklch(0.72 0.15 55)" },
  { key: "communication", icon: MessageCircle, label: "Communication", color: "oklch(0.48 0.12 192)" },
  { key: "daily_life", icon: ClipboardList, label: "Daily Life", color: "oklch(0.55 0.15 260)" },
  { key: "health", icon: Stethoscope, label: "Health & Medical", color: "oklch(0.60 0.15 10)" },
  { key: "sensory_behavioural", icon: Brain, label: "Sensory & Behavioural", color: "oklch(0.55 0.15 300)" },
  { key: "legal", icon: Scale, label: "Legal & Guardianship", color: "oklch(0.48 0.12 192)" },
  { key: "finances", icon: DollarSign, label: "Finances & Benefits", color: "oklch(0.55 0.15 140)" },
  { key: "housing", icon: Home, label: "Housing & Living", color: "oklch(0.72 0.15 55)" },
];

const CONDITIONS = [
  "Autism Spectrum Disorder", "ADHD", "Down Syndrome", "Cerebral Palsy",
  "Dyslexia", "Epilepsy", "Fragile X Syndrome", "Hearing Loss",
  "Intellectual Disability", "Muscular Dystrophy", "Rett Syndrome",
  "Spina Bifida", "Traumatic Brain Injury", "Visual Impairment",
  "Anxiety Disorder", "Bipolar Disorder", "OCD", "PTSD",
  "Multiple Sclerosis", "Tourette Syndrome", "Prader-Willi Syndrome",
  "Angelman Syndrome", "Williams Syndrome", "22q11.2 Deletion",
  "Phelan-McDermid Syndrome", "Other",
];

// ─────────────────────────────────────────────────────────────────────────────
// CREATE PROFILE MODAL
// ─────────────────────────────────────────────────────────────────────────────

function CreateProfileModal({ onClose, onCreated }: { onClose: () => void; onCreated: (id: number) => void }) {
  const [form, setForm] = useState({
    personName: "",
    personDob: "",
    personPronouns: "",
    country: "",
    stateProvince: "",
    city: "",
    primaryCondition: "",
    planTitle: "",
  });

  const utils = trpc.useUtils();
  const createProfile = trpc.fcp.createProfile.useMutation({
    onSuccess: (data) => {
      utils.fcp.getProfiles.invalidate();
      toast.success("Profile created!");
      onCreated(data.profileId);
    },
    onError: (err) => toast.error(err.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.personName.trim()) return;
    createProfile.mutate(form);
  };

  return (
    <>
    <SEO title="Future Care Dashboard — Ability Village" description="Manage your family's future care planning." url="/future-care/dashboard" />
<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Create a New Profile
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Who are you planning for?</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors text-xl font-light">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Person's name <span className="text-red-400">*</span></label>
            <input
              type="text"
              required
              value={form.personName}
              onChange={(e) => setForm((p) => ({ ...p, personName: e.target.value }))}
              placeholder="e.g. Jamie"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ "--tw-ring-color": "oklch(0.48 0.12 192)" } as any}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of birth</label>
              <input
                type="text"
                value={form.personDob}
                onChange={(e) => setForm((p) => ({ ...p, personDob: e.target.value }))}
                placeholder="e.g. March 15, 2005"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pronouns</label>
              <input
                type="text"
                value={form.personPronouns}
                onChange={(e) => setForm((p) => ({ ...p, personPronouns: e.target.value }))}
                placeholder="e.g. she/her"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Primary condition</label>
            <select
              value={form.primaryCondition}
              onChange={(e) => setForm((p) => ({ ...p, primaryCondition: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 bg-white"
            >
              <option value="">Select a condition (optional)</option>
              {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <input
                type="text"
                value={form.country}
                onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                placeholder="USA"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State / Province</label>
              <input
                type="text"
                value={form.stateProvince}
                onChange={(e) => setForm((p) => ({ ...p, stateProvince: e.target.value }))}
                placeholder="California"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                placeholder="Los Angeles"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Plan title</label>
            <input
              type="text"
              value={form.planTitle}
              onChange={(e) => setForm((p) => ({ ...p, planTitle: e.target.value }))}
              placeholder="My Future Care Plan"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
            />
          </div>

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createProfile.isPending || !form.personName.trim()}
              className="flex-1 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              {createProfile.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              Create Profile
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PLAN CARD
// ─────────────────────────────────────────────────────────────────────────────

function PlanCard({ profile }: { profile: any }) {
  const [, navigate] = useLocation();
  const { data: planData, isLoading } = trpc.fcp.getPlan.useQuery(
    { familyProfileId: profile.id },
    { enabled: !!profile.id }
  );

  const overallPct = planData?.plan?.completionPct ?? 0;
  const sections = planData?.sections ?? [];

  const completedSections = sections.filter((s: any) => (s.completionPct ?? 0) >= 80).length;
  const inProgressSections = sections.filter((s: any) => (s.completionPct ?? 0) > 0 && (s.completionPct ?? 0) < 80).length;

  const lastUpdated = planData?.plan?.updatedAt
    ? new Date(planData.plan.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : null;

  const tierColor = overallPct >= 75 ? "oklch(0.48 0.15 145)" : overallPct >= 50 ? "oklch(0.72 0.15 55)" : overallPct >= 25 ? "oklch(0.60 0.15 30)" : "oklch(0.55 0.15 10)";
  const tierLabel = overallPct >= 75 ? "Well Developed" : overallPct >= 50 ? "Building Strong" : overallPct >= 25 ? "Important Gaps" : overallPct === 0 ? "Not Started" : "Needs Attention";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
      {/* Top accent bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: tierColor }} />

      <div className="p-6">
        {/* Profile header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              {profile.personName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                {profile.personName}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                {profile.primaryCondition && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 font-medium">
                    {profile.primaryCondition}
                  </span>
                )}
                {profile.city && (
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <MapPin className="h-3 w-3" />
                    {profile.city}{profile.stateProvince ? `, ${profile.stateProvince}` : ""}
                  </span>
                )}
              </div>
            </div>
          </div>
          <span
            className="text-xs px-2.5 py-1 rounded-full font-semibold flex-shrink-0"
            style={{ backgroundColor: `color-mix(in oklch, ${tierColor} 15%, white)`, color: tierColor }}
          >
            {tierLabel}
          </span>
        </div>

        {/* Plan title */}
        <p className="text-sm text-gray-500 mb-4 italic">
          {profile.planTitle || "My Future Care Plan"}
        </p>

        {/* Overall progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-gray-600">Overall Completion</span>
            <span className="text-sm font-bold" style={{ color: tierColor }}>{overallPct}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${overallPct}%`, backgroundColor: tierColor }}
            />
          </div>
        </div>

        {/* Section mini-grid */}
        {isLoading ? (
          <div className="grid grid-cols-8 gap-1 mb-4">
            {SECTIONS.map((s) => (
              <div key={s.key} className="h-2 rounded-full bg-gray-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-8 gap-1 mb-4" title="Section progress">
            {SECTIONS.map((s) => {
              const section = sections.find((sec: any) => sec.sectionKey === s.key);
              const pct = section?.completionPct ?? 0;
              return (
                <div
                  key={s.key}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: pct >= 80 ? s.color : pct > 0 ? `color-mix(in oklch, ${s.color} 40%, #e5e7eb)` : "#e5e7eb",
                  }}
                  title={`${s.label}: ${pct}%`}
                />
              );
            })}
          </div>
        )}

        {/* Stats row */}
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-5">
          <span className="flex items-center gap-1">
            <CheckCircle className="h-3.5 w-3.5 text-green-500" />
            {completedSections} sections complete
          </span>
          {inProgressSections > 0 && (
            <span className="flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5 text-amber-500" />
              {inProgressSections} in progress
            </span>
          )}
          {lastUpdated && (
            <span className="flex items-center gap-1 ml-auto">
              <Clock className="h-3.5 w-3.5" />
              Updated {lastUpdated}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/future-care-plan/start?profile=${profile.id}`)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            <Edit3 className="h-3.5 w-3.5" />
            {overallPct === 0 ? "Start Plan" : "Continue"}
          </button>
          <Link
            href={`/future-care-plan/circle?profile=${profile.id}`}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
            style={{ color: "oklch(0.22 0.06 240)" }}
            title="Circle of Support"
          >
            <Users className="h-4 w-4" />
          </Link>
          <Link
            href={`/future-care-plan/assessment?profile=${profile.id}`}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
            style={{ color: "oklch(0.22 0.06 240)" }}
            title="Readiness Assessment"
          >
            <BarChart3 className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────

export default function FutureCareDashboard() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const { data: profiles = [], isLoading: profilesLoading } = trpc.fcp.getProfiles.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Auth loading
  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-gray-300" />
        </main>
        <Footer />
      </div>
    );
  }

  // Not authenticated — redirect to public landing
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
              <Heart className="h-8 w-8" style={{ color: "oklch(0.48 0.12 192)" }} />
            </div>
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Sign in to view your plans
            </h2>
            <p className="text-gray-500 mb-6">Your Future Care Plans are saved securely to your account.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => startLogin()}
                className="px-8 py-3 rounded-xl text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                Sign In
              </button>
              <Link
                href="/future-care-plan"
                className="px-8 py-3 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
                style={{ color: "oklch(0.22 0.06 240)" }}
              >
                Learn More
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 pt-[88px]">
        <div className="container max-w-5xl py-10">

          {/* Page header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Link href="/future-care-plan" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">Future Care Plan</Link>
                <span className="text-gray-300">/</span>
                <span className="text-sm font-medium" style={{ color: "oklch(0.48 0.12 192)" }}>My Plans</span>
              </div>
              <h1 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                My Future Care Plans
              </h1>
              <p className="text-gray-500 mt-1">
                {profiles.length === 0
                  ? "Create your first profile to get started."
                  : `${profiles.length} profile${profiles.length !== 1 ? "s" : ""} — each with its own plan, circle of support, and assessments.`}
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-sm flex-shrink-0"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              <Plus className="h-4 w-4" /> New Profile
            </button>
          </div>

          {/* Loading state */}
          {profilesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 h-64 animate-pulse" />
              ))}
            </div>
          ) : profiles.length === 0 ? (
            /* Empty state */
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.08)" }}>
                <FileText className="h-10 w-10" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                No plans yet
              </h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Create a profile for each person you're planning for. You can have multiple profiles — for example, one for each child.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  <Plus className="h-4 w-4" /> Create First Profile
                </button>
                <Link
                  href="/future-care-plan/assessment"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
                  style={{ color: "oklch(0.22 0.06 240)" }}
                >
                  <BarChart3 className="h-4 w-4" /> Take Readiness Assessment
                </Link>
              </div>
            </div>
          ) : (
            /* Plans grid */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(profiles as any[]).map((profile) => (
                <PlanCard key={profile.id} profile={profile} />
              ))}

              {/* Add another profile card */}
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed border-gray-200 hover:border-teal-300 hover:bg-teal-50/30 transition-all duration-200 group text-gray-400 hover:text-teal-600"
              >
                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-current flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Plus className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium">Add another person</span>
              </button>
            </div>
          )}

          {/* Quick links */}
          {profiles.length > 0 && (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/future-care-plan/navigator"
                className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.12)" }}>
                  <AlertCircle className="h-4 w-4" style={{ color: "oklch(0.72 0.15 55)" }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Request a Navigator</p>
                  <p className="text-xs text-gray-400">Get expert guidance</p>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-300 ml-auto" />
              </Link>

              <Link
                href="/directory"
                className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.12)" }}>
                  <Users className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Find Professionals</p>
                  <p className="text-xs text-gray-400">29,000+ listings</p>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-300 ml-auto" />
              </Link>

              <Link
                href="/resources"
                className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.12)" }}>
                  <Calendar className="h-4 w-4" style={{ color: "oklch(0.55 0.15 140)" }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Resources & Guides</p>
                  <p className="text-xs text-gray-400">Playbooks, legal, financial</p>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-300 ml-auto" />
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />

      {/* Create profile modal */}
      {showCreateModal && (
        <CreateProfileModal
          onClose={() => setShowCreateModal(false)}
          onCreated={(id) => {
            setShowCreateModal(false);
            navigate(`/future-care-plan/start?profile=${id}`);
          }}
        />
      )}
    </div>
  );
}
