/**
 * Ability Village -- Account / Profile Page
 * Shows user profile, saved listings, and account settings
 */
import React, { useEffect, useState } from "react";
import { Link, useSearch } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  User,
  Bookmark,
  Settings,
  LogOut,
  ChevronRight,
  BookOpen,
  Building2,
  Heart,
  Trash2,
  ExternalLink,
  Loader2,
  AlertCircle,
  Shield,
  CheckCircle,
  ArrowRight,
  Pencil,
  MapPin,
} from "lucide-react";
import {
  Calculator,
  GraduationCap,
  Brain,
  Clock,
  Users,
  MessageSquare,
  Mic,
  Image,
  Globe,
  FileText,
  ClipboardList,
  Pill,
  Share2,
  Zap,
} from "lucide-react";
import SEO from "@/components/SEO";

type Tab = "saved" | "settings";

const MY_TOOLS = [
  { href: "/brand", icon: Shield, label: "My Authorized Branding", desc: "Review permissions, agreements and revocable embed codes", color: "oklch(0.48 0.12 192)" },
  { href: "/toolkit", icon: Zap, label: "My Disability Toolkit", desc: "Personalized resource dashboard", color: "oklch(0.72 0.15 55)" },
  { href: "/benefits-calculator", icon: Calculator, label: "Benefits Calculator", desc: "Find benefits you qualify for", color: "oklch(0.55 0.15 140)" },
  { href: "/iep-prep", icon: GraduationCap, label: "IEP Prep Wizard", desc: "Customized meeting checklist", color: "oklch(0.55 0.15 260)" },
  { href: "/iep-analyzer", icon: Brain, label: "Rate My IEP (AI)", desc: "AI-powered IEP analysis", color: "oklch(0.48 0.12 192)" },
  { href: "/transition-timeline", icon: Clock, label: "Transition Timeline", desc: "Age-by-age planning guide", color: "oklch(0.65 0.15 10)" },
  { href: "/compare", icon: FileText, label: "Compare Conditions", desc: "Side-by-side comparison", color: "oklch(0.60 0.15 200)" },
  { href: "/community/ask", icon: MessageSquare, label: "Community Q&A", desc: "Ask questions, get answers", color: "oklch(0.55 0.15 300)" },
  { href: "/tools/speech-progress-tracker", icon: Mic, label: "Speech Tracker", desc: "Track speech therapy progress", color: "oklch(0.48 0.12 192)" },
  { href: "/caregivers#start-here", icon: Heart, label: "My Caregiver Starting Plan", desc: "Revisit your private caregiver choices", color: "oklch(0.48 0.12 192)" },
  { href: "/tools/care-team-question-builder", icon: ClipboardList, label: "Care-Team Questions", desc: "Prepare questions for a support visit", color: "oklch(0.72 0.15 55)" },
  { href: "/tools/medication-change-tracker", icon: Pill, label: "Medication Updates", desc: "Private change history for care visits", color: "oklch(0.60 0.15 30)" },
  { href: "/caregivers/plan/sharing", icon: Share2, label: "Share Caregiver Plan", desc: "Create revocable read-only links", color: "oklch(0.48 0.12 192)" },
  { href: "/es", icon: Globe, label: "Recursos en Español", desc: "Spanish language resources", color: "oklch(0.55 0.15 140)" },
];

export default function Account() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const search = useSearch();
  const [activeTab, setActiveTab] = useState<Tab>(() => new URLSearchParams(search).get("tab") === "settings" ? "settings" : "saved");
  const [showFirstSignInPrompt, setShowFirstSignInPrompt] = useState(false);
  const [countryCode, setCountryCode] = useState("US");
  const [postalCode, setPostalCode] = useState("");
  const [preferredRadiusKm, setPreferredRadiusKm] = useState(80);
  const [distanceUnit, setDistanceUnit] = useState<"miles" | "kilometers">("miles");
  const [locationError, setLocationError] = useState<string | null>(null);

  const accountLocationQuery = trpc.accountLocation.get.useQuery(undefined, { enabled: isAuthenticated });
  const caregiverPlanQuery = trpc.caregiverToolkit.getStartingPlan.useQuery(undefined, { enabled: isAuthenticated });
  const medicationChangesQuery = trpc.caregiverToolkit.listMedicationChanges.useQuery(undefined, { enabled: isAuthenticated });
  const saveAccountLocation = trpc.accountLocation.save.useMutation({
    onSuccess: async () => {
      setLocationError(null);
      await accountLocationQuery.refetch();
    },
    onError: error => setLocationError(error.message),
  });

  useEffect(() => {
    if (!isAuthenticated || !user?.id) return;
    try {
      setShowFirstSignInPrompt(localStorage.getItem(`av-first-sign-in-onboarding:${user.id}`) !== "dismissed");
    } catch {
      setShowFirstSignInPrompt(true);
    }
  }, [isAuthenticated, user?.id]);

  useEffect(() => {
    const params = new URLSearchParams(search);
    if (params.get("tab") === "settings") {
      setActiveTab("settings");
      window.requestAnimationFrame(() => {
        document.getElementById("location-preferences")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [search]);

  useEffect(() => {
    const preference = accountLocationQuery.data;
    if (!preference) return;
    setCountryCode(preference.countryCode || "US");
    setPostalCode(preference.postalCode || "");
    setPreferredRadiusKm(preference.preferredRadiusKm ?? 80);
    setDistanceUnit(preference.distanceUnit === "kilometers" ? "kilometers" : "miles");
  }, [accountLocationQuery.data?.countryCode, accountLocationQuery.data?.postalCode, accountLocationQuery.data?.preferredRadiusKm, accountLocationQuery.data?.distanceUnit]);

  const dismissFirstSignInPrompt = () => {
    setShowFirstSignInPrompt(false);
    try {
      if (user?.id) localStorage.setItem(`av-first-sign-in-onboarding:${user.id}`, "dismissed");
    } catch {
      // Browser storage is optional; the prompt remains dismissible for this visit.
    }
  };

  const {
    data: savedItems,
    isLoading: savedLoading,
    refetch: refetchSaved,
  } = trpc.savedListings.getAll.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const removeMutation = trpc.savedListings.remove.useMutation({
    onSuccess: () => refetchSaved(),
  });

  // Check if this user has an approved claim (to show the Manage My Listing card)
  const { data: myClaim } = trpc.profile.getMyClaim.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  if (loading) {
    return (
    <>
    <SEO title="My Account — Ability Village" description="Manage your Ability Village account, saved resources, toolkit, and professional listing." url="/account" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
        </main>
        <Footer />
      </div>
    </>
  );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
              <User className="w-10 h-10" style={{ color: "oklch(0.48 0.12 192)" }} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Sign In to Saved Resources
            </h1>
            <p className="text-gray-600 mb-8">
              Sign in to access saved resources, bookmarked organizations, and professional distance results based on the ZIP or postal code you add after sign-in.
            </p>
            <button
              onClick={() => startLogin()}
              className="px-8 py-4 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-md"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Sign In
            </button>
            <Link href="/signup" className="mt-4 inline-flex text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">Send a simple signup request instead</Link>
            <section className="mt-8 rounded-xl border border-orange-100 bg-orange-50 p-4 text-left">
              <div className="flex gap-3">
                <Heart className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
                <div>
                  <h2 className="font-bold text-gray-900">Want another way to support the village?</h2>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">Optional: explore Ability Village shirts while you are here. This never affects your free account sign-in or registration.</p>
                  <Link href="/shop" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-teal-800 hover:text-teal-950">View shirts <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!accountLocationQuery.isLoading && !accountLocationQuery.data) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center px-4 py-10">
          <section className="w-full max-w-lg rounded-2xl border border-teal-100 bg-white p-6 shadow-sm" aria-labelledby="account-location-heading">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-wider" style={{ color: "oklch(0.48 0.12 192)" }}>Complete your account</p>
            <h1 id="account-location-heading" className="mt-1 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Add your ZIP or postal code</h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">A country and ZIP or postal code are required when you create or complete an Ability Village account. We use this private account location to show approximate distance and nearby professional results. Visitors who do not sign in can still browse, but they will not receive account-based distance labels.</p>
            <form
              className="mt-6 space-y-4"
              onSubmit={event => {
                event.preventDefault();
                setLocationError(null);
                saveAccountLocation.mutate({ countryCode, postalCode, preferredRadiusKm, distanceUnit });
              }}
            >
              <div>
                <label htmlFor="account-country-code" className="text-sm font-semibold text-gray-800">Country code</label>
                <input id="account-country-code" value={countryCode} onChange={event => setCountryCode(event.target.value.toUpperCase().slice(0, 2))} required minLength={2} maxLength={2} placeholder="US" className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm uppercase focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100" aria-describedby="account-country-help" />
                <p id="account-country-help" className="mt-1.5 text-xs text-gray-500">Use a two-letter code, such as US, CA, GB, or AU.</p>
              </div>
              <div>
                <label htmlFor="account-postal-code" className="text-sm font-semibold text-gray-800">ZIP or postal code</label>
                <input id="account-postal-code" value={postalCode} onChange={event => setPostalCode(event.target.value.toUpperCase())} required minLength={2} maxLength={20} autoComplete="postal-code" placeholder="e.g., 10001 or M5V 3A8" className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100" />
              </div>
              <div>
                <label htmlFor="account-preferred-radius" className="text-sm font-semibold text-gray-800">Preferred search radius</label>
                <select id="account-preferred-radius" value={preferredRadiusKm} onChange={event => setPreferredRadiusKm(Number(event.target.value))} className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100">
                  <option value={25}>Within 15 miles / 25 km</option>
                  <option value={50}>Within 30 miles / 50 km</option>
                  <option value={80}>Within 50 miles / 80 km</option>
                  <option value={160}>Within 100 miles / 160 km</option>
                  <option value={320}>Within 200 miles / 320 km</option>
                  <option value={500}>Any distance</option>
                </select>
                <p className="mt-1.5 text-xs text-gray-500">You can change this later in Account Settings.</p>
              </div>
              <div>
                <label htmlFor="account-distance-unit" className="text-sm font-semibold text-gray-800">Preferred distance units</label>
                <select id="account-distance-unit" value={distanceUnit} onChange={event => setDistanceUnit(event.target.value === "kilometers" ? "kilometers" : "miles")} className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100">
                  <option value="miles">Miles</option>
                  <option value="kilometers">Kilometers</option>
                </select>
                <p className="mt-1.5 text-xs text-gray-500">Distance labels and directory radius controls will use this unit.</p>
              </div>
              {locationError && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{locationError}</p>}
              <button type="submit" disabled={saveAccountLocation.isPending} className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                {saveAccountLocation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />} Save location preference
              </button>
            </form>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  const dirSaved = savedItems?.filter(i => i.listingType === "directory") ?? [];
  const blogSaved = savedItems?.filter(i => i.listingType === "blog") ?? [];
  const orgSaved = savedItems?.filter(i => i.listingType === "organization") ?? [];
  const hasCaregiverPlan = Boolean(caregiverPlanQuery.data);
  const medicationChangeCount = medicationChangesQuery.data?.length ?? 0;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">

        {/* -- HERO -- */}
        <section className="py-12 px-4" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-sm mb-6" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">My Account</span>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                {(user.name ?? user.email ?? "U")[0].toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {user.name ?? "My Account"}
                </h1>
                <p className="text-sm mt-1" style={{ color: "oklch(0.72 0.04 240)" }}>{user.email}</p>
                {(user.role === "admin" || user.role === "editor") && (
                  <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: user.role === "admin" ? "oklch(0.72 0.15 55)" : "oklch(0.48 0.12 192)" }}>
                    {user.role === "admin" ? <Shield className="w-3 h-3" /> : <Pencil className="w-3 h-3" />} {user.role === "admin" ? "Admin" : "Editor"}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* -- TABS -- */}
        <div className="bg-white border-b border-gray-200 sticky top-[88px] z-10">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex gap-1 py-2">
              {([
                { id: "saved", label: "Saved Resources", icon: Bookmark, count: savedItems?.length },
                { id: "settings", label: "Settings", icon: Settings },
              ]).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
                  style={{
                    backgroundColor: activeTab === tab.id ? "oklch(0.48 0.12 192 / 0.1)" : "transparent",
                    color: activeTab === tab.id ? "oklch(0.48 0.12 192)" : "oklch(0.45 0.02 240)",
                  }}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                  {tab.count !== undefined && tab.count > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
              {user.role === "admin" && (
                <Link href="/admin"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ml-auto"
                  style={{ color: "oklch(0.72 0.15 55)" }}>
                  <Shield className="w-4 h-4" /> Admin Dashboard
                </Link>
              )}
              {(user.role === "admin" || user.role === "editor") && (
                <Link href="/editors"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
                  style={{ color: "oklch(0.48 0.12 192)" }}>
                  <Pencil className="w-4 h-4" /> Editor Workspace
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* -- CONTENT -- */}
        <div className="max-w-4xl mx-auto px-4 py-10">

          {/* MANAGE MY LISTING CARD — only shown to users with an approved claim */}
          {showFirstSignInPrompt && activeTab === "saved" && (
            <section aria-labelledby="first-sign-in-heading" className="mb-8 rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  <CheckCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "oklch(0.48 0.12 192)" }}>First visit</p>
                  <h2 id="first-sign-in-heading" className="mt-1 text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Welcome — choose one helpful place to begin</h2>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">Your account keeps saved resources in one place. If you are supporting someone with speech or communication goals, create a private tracker profile to record meaningful observations at your own pace.</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link href="/tools/speech-progress-tracker/dashboard" onClick={dismissFirstSignInPrompt} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      Start Speech Progress Tracker <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="/toolkit" onClick={dismissFirstSignInPrompt} className="text-sm font-semibold underline underline-offset-2" style={{ color: "oklch(0.48 0.12 192)" }}>Explore My Disability Toolkit</Link>
                    <button type="button" onClick={dismissFirstSignInPrompt} className="text-sm text-gray-500 underline underline-offset-2 hover:text-gray-700">Dismiss</button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* WELCOME BANNER — shown when user has no saved items */}
          {!savedLoading && (!savedItems || savedItems.length === 0) && activeTab === "saved" && (
            <div className="mb-8 p-6 rounded-2xl border border-teal-100" style={{ background: "linear-gradient(135deg, oklch(0.97 0.03 192) 0%, oklch(0.98 0.02 80) 100%)" }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Welcome to Ability Village, {user.name?.split(" ")[0] ?? "there"}!
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Your account is ready. Bookmark organizations, articles, and guides across the site — they'll appear here for quick access. Try one of our free tools below to get started.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link href="/toolkit" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      <Zap className="w-3 h-3" /> Start My Toolkit
                    </Link>
                    <Link href="/directory" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all">
                      Browse Directory
                    </Link>
                    <Link href="/conditions" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all">
                      Explore Conditions
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {myClaim && (
            <div
              className="mb-8 rounded-2xl overflow-hidden shadow-sm border border-teal-100"
              style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.35 0.10 210) 100%)" }}
            >
              <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  <Shield className="w-7 h-7 text-white" />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: "oklch(0.55 0.14 140 / 0.6)" }}
                    >
                      <CheckCircle className="w-3 h-3" /> Verified Professional
                    </span>
                  </div>
                  <h3
                    className="text-lg font-bold text-white mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {myClaim.listingName}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Your listing claim is approved. Edit your bio, upload a photo, and manage your professional profile.
                  </p>
                </div>

                {/* CTA */}
                <Link
                  href="/my-listing"
                  className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5 shadow-md whitespace-nowrap"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                >
                  <Pencil className="w-4 h-4" /> Manage My Listing <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* SAVED RESOURCES TAB */}
          {activeTab === "saved" && (
            <div>
              {(hasCaregiverPlan || medicationChangeCount > 0) && (
                <section aria-labelledby="resume-private-planning" className="mb-8 border-y border-teal-100 bg-teal-50 px-5 py-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-800">Private planning</p>
                      <h2 id="resume-private-planning" className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Resume where you left off</h2>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">Your caregiver choices and medication entries stay private to this account. Choose one place to continue.</p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      {hasCaregiverPlan && <Link href="/caregivers#start-here" className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-sm font-bold text-white hover:bg-teal-800"><Heart className="h-4 w-4" /> Resume plan</Link>}
                      {medicationChangeCount > 0 && <Link href="/tools/medication-change-tracker" className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm font-bold text-teal-800 hover:bg-teal-50"><Pill className="h-4 w-4" /> Medication updates ({medicationChangeCount})</Link>}
                      <Link href="/tools/care-team-question-builder" className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm font-bold text-teal-800 hover:bg-teal-50"><ClipboardList className="h-4 w-4" /> Care-team questions</Link>
                    </div>
                  </div>
                </section>
              )}
              {savedLoading && (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
              )}

              {!savedLoading && (!savedItems || savedItems.length === 0) && (
                <div className="text-center py-20">
                  <Heart className="w-12 h-12 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-gray-500 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    No Saved Resources Yet
                  </h3>
                  <p className="text-gray-400 text-sm mb-8 max-w-sm mx-auto">
                    Use the bookmark buttons on organization cards and guide sections to save resources here for easy access.
                  </p>
                  <Link href="/directory">
                    <button className="px-6 py-3 rounded-xl text-white font-medium text-sm"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      Browse Directory
                    </button>
                  </Link>
                </div>
              )}

              {!savedLoading && savedItems && savedItems.length > 0 && (
                <div className="space-y-8">
                  {/* Directory Listings */}
                  {dirSaved.length > 0 && (
                    <section>
                      <div className="flex items-center gap-3 mb-4">
                        <Building2 className="w-5 h-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                        <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                          Saved Practices ({dirSaved.length})
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {dirSaved.map(item => (
                          <div key={item.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 text-sm truncate">{item.listingName}</h3>
                              {item.listingUrl && (
                                <a href={item.listingUrl} target="_blank" rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs mt-1 hover:underline"
                                  style={{ color: "oklch(0.48 0.12 192)" }}>
                                  View listing <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              <p className="text-xs text-gray-400 mt-1">
                                Saved {new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              </p>
                            </div>
                            <button
                              onClick={() => removeMutation.mutate({ listingId: item.listingId, listingType: item.listingType })}
                              disabled={removeMutation.isPending}
                              className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors flex-shrink-0"
                              title="Remove"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Blog Articles */}
                  {blogSaved.length > 0 && (
                    <section>
                      <div className="flex items-center gap-3 mb-4">
                        <BookOpen className="w-5 h-5" style={{ color: "oklch(0.55 0.15 260)" }} />
                        <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                          Saved Articles ({blogSaved.length})
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {blogSaved.map(item => (
                          <div key={item.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{item.listingName}</h3>
                              {item.listingUrl && (
                                <Link href={item.listingUrl}
                                  className="inline-flex items-center gap-1 text-xs mt-1 hover:underline"
                                  style={{ color: "oklch(0.55 0.15 260)" }}>
                                  Read article <ExternalLink className="w-3 h-3" />
                                </Link>
                              )}
                              <p className="text-xs text-gray-400 mt-1">
                                Saved {new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              </p>
                            </div>
                            <button
                              onClick={() => removeMutation.mutate({ listingId: item.listingId, listingType: item.listingType })}
                              disabled={removeMutation.isPending}
                              className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors flex-shrink-0"
                              title="Remove"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Organizations */}
                  {orgSaved.length > 0 && (
                    <section>
                      <div className="flex items-center gap-3 mb-4">
                        <Heart className="w-5 h-5" style={{ color: "oklch(0.65 0.15 10)" }} />
                        <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                          Saved Organizations ({orgSaved.length})
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {orgSaved.map(item => (
                          <div key={item.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 text-sm truncate">{item.listingName}</h3>
                              {item.listingUrl && (
                                <a href={item.listingUrl} target="_blank" rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs mt-1 hover:underline"
                                  style={{ color: "oklch(0.65 0.15 10)" }}>
                                  Visit website <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              <p className="text-xs text-gray-400 mt-1">
                                Saved {new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              </p>
                            </div>
                            <button
                              onClick={() => removeMutation.mutate({ listingId: item.listingId, listingType: item.listingType })}
                              disabled={removeMutation.isPending}
                              className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors flex-shrink-0"
                              title="Remove"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              )}
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === "settings" && (
            <div className="max-w-xl">
              <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Account Settings
              </h2>

              {/* Profile info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">Profile Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Name</label>
                    <p className="text-sm text-gray-900 mt-1">{user.name ?? "—"}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Email</label>
                    <p className="text-sm text-gray-900 mt-1">{user.email ?? "—"}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Account Type</label>
                    <p className="text-sm text-gray-900 mt-1 capitalize">{user.role ?? "user"}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Private discovery location</label>
                    <p className="text-sm text-gray-900 mt-1">{accountLocationQuery.data?.postalCode}, {accountLocationQuery.data?.countryCode}</p>
                    <p className="mt-1 text-xs text-gray-500">Used only to show approximate professional and organization distance. It is not displayed publicly.</p>
                  </div>
                  <form
                    id="location-preferences"
                    className="rounded-xl border border-teal-100 bg-teal-50 p-4"
                    onSubmit={event => {
                      event.preventDefault();
                      setLocationError(null);
                      saveAccountLocation.mutate({ countryCode, postalCode, preferredRadiusKm, distanceUnit });
                    }}
                  >
                    <label htmlFor="settings-preferred-radius" className="text-xs font-medium text-gray-500 uppercase tracking-wide">Preferred search radius</label>
                    <select id="settings-preferred-radius" value={preferredRadiusKm} onChange={event => setPreferredRadiusKm(Number(event.target.value))} className="mt-2 w-full rounded-xl border border-teal-200 bg-white px-3 py-3 text-sm font-semibold text-gray-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100">
                      <option value={25}>Within 15 miles / 25 km</option>
                      <option value={50}>Within 30 miles / 50 km</option>
                      <option value={80}>Within 50 miles / 80 km</option>
                      <option value={160}>Within 100 miles / 160 km</option>
                      <option value={320}>Within 200 miles / 320 km</option>
                      <option value={500}>Any distance</option>
                    </select>
                    <label htmlFor="settings-distance-unit" className="mt-4 block text-xs font-medium text-gray-500 uppercase tracking-wide">Preferred distance units</label>
                    <select id="settings-distance-unit" value={distanceUnit} onChange={event => setDistanceUnit(event.target.value === "kilometers" ? "kilometers" : "miles")} className="mt-2 w-full rounded-xl border border-teal-200 bg-white px-3 py-3 text-sm font-semibold text-gray-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100">
                      <option value="miles">Miles</option>
                      <option value="kilometers">Kilometers</option>
                    </select>
	                    <p className="mt-2 text-xs text-teal-900">The directory applies these settings automatically when it calculates distance from your saved ZIP or postal code.</p>
	                    {locationError && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{locationError}</p>}
	                    <button type="submit" disabled={saveAccountLocation.isPending} className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
	                      {saveAccountLocation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />} Save distance settings
	                    </button>
                  </form>
                </div>
                <p className="text-xs text-gray-400 mt-4">You can change your password from the sign-in page with "Forgot password".</p>
              </div>

              {/* Danger zone */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-100">
                <h3 className="font-semibold text-red-700 mb-2">Sign Out</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Sign out of your account on this device. Your saved resources will remain intact.
                </p>
                <button
                  onClick={() => logout()}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}

          {/* MY TOOLS — always visible at the bottom */}
          <div className="mt-12 pt-10 border-t border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                My Free Tools
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MY_TOOLS.map(({ href, icon: Icon, label, desc, color }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110" style={{ backgroundColor: `${color.replace(')', ' / 0.12)')}` }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900 truncate">{label}</div>
                    <div className="text-xs text-gray-500 truncate">{desc}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
