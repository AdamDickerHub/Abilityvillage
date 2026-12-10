/**
 * Future Care Plan — Plan Builder
 * Route: /future-care-plan/start
 *
 * Dashboard showing 8 plan sections with progress, plus navigation to each section.
 * Autosaves on blur/change. Shows overall completion percentage.
 */
import { useState, useEffect, useCallback, useRef } from "react";
import { Link, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import {
  Star, MessageCircle, ClipboardList, Stethoscope, Brain,
  Scale, DollarSign, Home, ChevronRight, CheckCircle,
  Loader2, ArrowLeft, Save, Users, BarChart3, FileText,
  Search, MapPin, Phone, Globe, Printer,
} from "lucide-react";
import type { Listing } from "@/data/listingTypes";
import SEO from "@/components/SEO";

// ─────────────────────────────────────────────────────────────────────────────
// SECTION CONFIG
// ─────────────────────────────────────────────────────────────────────────────

type SectionKey = "identity" | "communication" | "daily_life" | "health" | "sensory_behavioural" | "legal" | "finances" | "housing";

const futureCareDraftKey = (profileId: number, sectionKey: SectionKey) => `av-future-care-draft:v1:${profileId}:${sectionKey}`;

function readFutureCareDraft(profileId: number, sectionKey: SectionKey): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(futureCareDraftKey(profileId, sectionKey));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed as Record<string, string> : {};
  } catch {
    return {};
  }
}

function saveFutureCareDraft(profileId: number, sectionKey: SectionKey, data: Record<string, string>) {
  try {
    window.localStorage.setItem(futureCareDraftKey(profileId, sectionKey), JSON.stringify(data));
  } catch {
    // Account-backed saving remains authoritative when local browser storage is unavailable.
  }
}

function clearFutureCareDraft(profileId: number, sectionKey: SectionKey) {
  try {
    window.localStorage.removeItem(futureCareDraftKey(profileId, sectionKey));
  } catch {
    // Ignore unavailable browser storage.
  }
}

const SECTIONS: {
  key: SectionKey;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  color: string;
  fields: { key: string; label: string; type: "text" | "textarea" | "select"; placeholder?: string; options?: string[] }[];
}[] = [
  {
    key: "identity",
    icon: Star,
    title: "Identity & Voice",
    subtitle: "Who your loved one is — their strengths, interests, and how they want to be known.",
    color: "oklch(0.72 0.15 55)",
    fields: [
      { key: "preferredName", label: "Preferred name / nickname", type: "text", placeholder: "What do they like to be called?" },
      { key: "dateOfBirth", label: "Date of birth", type: "text", placeholder: "e.g. March 15, 2005" },
      { key: "pronouns", label: "Pronouns", type: "text", placeholder: "e.g. she/her, he/him, they/them" },
      { key: "strengths", label: "Strengths and abilities", type: "textarea", placeholder: "What are they good at? What do others admire about them?" },
      { key: "interests", label: "Interests and passions", type: "textarea", placeholder: "What do they love? Hobbies, topics, activities..." },
      { key: "goals", label: "Goals and dreams", type: "textarea", placeholder: "What do they want for their future? What matters most to them?" },
      { key: "importantPeople", label: "Most important people in their life", type: "textarea", placeholder: "Who do they love and trust most?" },
      { key: "culturalIdentity", label: "Cultural, religious, or community identity", type: "textarea", placeholder: "Any cultural, spiritual, or community aspects that are important to honour..." },
    ],
  },
  {
    key: "communication",
    icon: MessageCircle,
    title: "Communication",
    subtitle: "How they communicate, what yes/no looks like, and what new caregivers must know.",
    color: "oklch(0.48 0.12 192)",
    fields: [
      { key: "primaryMethod", label: "Primary communication method", type: "select", options: ["Verbal speech", "AAC device", "Sign language (ASL/BSL)", "Picture exchange (PECS)", "Letterboard / Spelling", "Gestures and body language", "Eye gaze technology", "Written communication", "Multiple methods", "Other"] },
      { key: "aacDevice", label: "AAC device or app details (if applicable)", type: "text", placeholder: "e.g. Proloquo2Go on iPad, Tobii Dynavox..." },
      { key: "yesNoMethod", label: "How they indicate yes and no", type: "textarea", placeholder: "Describe how they say yes and no — verbally, gestures, eye gaze, etc." },
      { key: "distressSignals", label: "Signs of distress or discomfort", type: "textarea", placeholder: "How do you know when they're upset, in pain, or overwhelmed?" },
      { key: "processingTime", label: "Processing time needed", type: "textarea", placeholder: "How long should a caregiver wait for a response? Any tips for communication?" },
      { key: "doNotDo", label: "Communication — what NOT to do", type: "textarea", placeholder: "Common mistakes that frustrate or confuse them..." },
      { key: "emergencyPhrase", label: "Emergency communication phrase or signal", type: "text", placeholder: "What do they say or do to indicate an emergency?" },
    ],
  },
  {
    key: "daily_life",
    icon: ClipboardList,
    title: "Daily Life & Routines",
    subtitle: "Morning routines, meals, sensory needs, bedtime, and what makes a good day.",
    color: "oklch(0.55 0.15 260)",
    fields: [
      { key: "morningRoutine", label: "Morning routine", type: "textarea", placeholder: "Step by step — wake up time, hygiene, getting dressed, breakfast..." },
      { key: "weekdayRoutine", label: "Typical weekday schedule", type: "textarea", placeholder: "School/day program, therapy, activities, meals, downtime..." },
      { key: "weekendRoutine", label: "Weekend routine", type: "textarea", placeholder: "How weekends differ from weekdays..." },
      { key: "bedtimeRoutine", label: "Bedtime routine", type: "textarea", placeholder: "Wind-down activities, sleep time, any sleep supports needed..." },
      { key: "eating", label: "Eating and diet", type: "textarea", placeholder: "Food preferences, restrictions, allergies, textures, mealtime support needed..." },
      { key: "personalCare", label: "Personal care and hygiene", type: "textarea", placeholder: "Level of support needed for bathing, grooming, toileting..." },
      { key: "goodDay", label: "What makes a good day", type: "textarea", placeholder: "Signs that it's going well — activities, environment, interactions..." },
      { key: "hardDay", label: "What makes a hard day", type: "textarea", placeholder: "Common triggers, warning signs, what to do when things are difficult..." },
    ],
  },
  {
    key: "health",
    icon: Stethoscope,
    title: "Health & Medical",
    subtitle: "Medications, allergies, physicians, and emergency protocols.",
    color: "oklch(0.60 0.15 10)",
    fields: [
      { key: "primaryDiagnoses", label: "Primary diagnoses", type: "textarea", placeholder: "List all diagnoses and when they were made..." },
      { key: "medications", label: "Current medications", type: "textarea", placeholder: "Name, dose, frequency, purpose, prescribing doctor for each medication..." },
      { key: "allergies", label: "Allergies and adverse reactions", type: "textarea", placeholder: "Food, medication, environmental allergies and what happens..." },
      { key: "physicians", label: "Physicians and specialists", type: "textarea", placeholder: "Name, specialty, clinic, phone for each doctor..." },
      { key: "pharmacy", label: "Pharmacy details", type: "text", placeholder: "Pharmacy name, address, phone, account number..." },
      { key: "emergencyInstructions", label: "Emergency medical instructions", type: "textarea", placeholder: "What to do in a medical emergency — seizure protocol, epi-pen use, etc." },
      { key: "healthInsurance", label: "Health insurance details", type: "textarea", placeholder: "Provider, policy number, group number, coverage notes..." },
      { key: "medicalEquipment", label: "Medical equipment and supplies", type: "textarea", placeholder: "Any equipment used — feeding tube, oxygen, wheelchair, etc." },
    ],
  },
  {
    key: "sensory_behavioural",
    icon: Brain,
    title: "Sensory & Behavioural",
    subtitle: "Known triggers, calming strategies, and positive behaviour support.",
    color: "oklch(0.55 0.15 140)",
    fields: [
      { key: "sensoryPreferences", label: "Sensory preferences", type: "textarea", placeholder: "What sensory input do they seek or enjoy? (sounds, textures, movement, light...)" },
      { key: "sensorySensitivities", label: "Sensory sensitivities", type: "textarea", placeholder: "What sensory input is overwhelming or painful? (loud sounds, bright lights, certain textures...)" },
      { key: "knownTriggers", label: "Known behavioural triggers", type: "textarea", placeholder: "Situations, environments, or interactions that commonly lead to distress..." },
      { key: "earlyWarning", label: "Early warning signs", type: "textarea", placeholder: "How do you know when they're starting to become overwhelmed before it escalates?" },
      { key: "calmingStrategies", label: "Calming strategies that work", type: "textarea", placeholder: "What helps them regulate — specific items, activities, environments, people..." },
      { key: "positiveStrategies", label: "Positive behaviour support strategies", type: "textarea", placeholder: "What approaches work well? What motivates them?" },
      { key: "doNotDoSensory", label: "What NOT to do during distress", type: "textarea", placeholder: "Approaches that make things worse — restraint, certain phrases, etc." },
    ],
  },
  {
    key: "legal",
    icon: Scale,
    title: "Legal & Decision-Making",
    subtitle: "Guardianship, supported decision-making, will status, and document locations.",
    color: "oklch(0.45 0.12 260)",
    fields: [
      { key: "decisionMakingArrangement", label: "Current decision-making arrangement", type: "select", options: ["No formal arrangement (self-directed)", "Supported decision-making agreement", "Guardianship / Conservatorship", "Power of Attorney", "Trusteeship", "Other formal arrangement", "Not yet determined"] },
      { key: "guardianDetails", label: "Guardian / decision-maker details", type: "textarea", placeholder: "Name, relationship, contact details, scope of authority..." },
      { key: "willStatus", label: "Will status", type: "select", options: ["Will in place", "No will yet", "Will in progress", "Not applicable"] },
      { key: "specialNeedsTrust", label: "Special needs trust status", type: "select", options: ["Trust in place", "No trust yet", "Trust in progress", "Not applicable"] },
      { key: "attorney", label: "Attorney details", type: "textarea", placeholder: "Name, firm, phone, email of disability-specialist attorney..." },
      { key: "documentLocations", label: "Where important documents are stored", type: "textarea", placeholder: "Location of will, trust documents, birth certificate, SSN card, guardianship papers..." },
      { key: "letterOfIntent", label: "Letter of intent status", type: "select", options: ["Letter of intent in place", "No letter of intent yet", "In progress", "Not applicable"] },
      { key: "legalNotes", label: "Other legal notes", type: "textarea", placeholder: "Any other legal matters relevant to future care..." },
    ],
  },
  {
    key: "finances",
    icon: DollarSign,
    title: "Finances & Benefits",
    subtitle: "Income, disability benefits, special needs trust, and financial contacts.",
    color: "oklch(0.60 0.15 140)",
    fields: [
      { key: "incomeAndBenefits", label: "Current income and benefits", type: "textarea", placeholder: "SSI, SSDI, DLA, PIP, ODSP, other benefits — amounts and renewal dates..." },
      { key: "bankAccounts", label: "Bank accounts and financial accounts", type: "textarea", placeholder: "Banks, account types, who has access — do NOT include account numbers here..." },
      { key: "trustInfo", label: "Special needs trust details", type: "textarea", placeholder: "Trustee name, trust purpose, how to access funds, trustee contact..." },
      { key: "financialContact", label: "Primary financial contact", type: "textarea", placeholder: "Who manages finances? Name, relationship, contact details..." },
      { key: "financialAdvisor", label: "Financial advisor / planner", type: "textarea", placeholder: "Name, firm, phone, email of advisor familiar with disability planning..." },
      { key: "lifeInsurance", label: "Life insurance policies", type: "textarea", placeholder: "Policies that benefit your loved one — insurer, policy number, beneficiary details..." },
      { key: "governmentPrograms", label: "Government programs and waitlists", type: "textarea", placeholder: "Medicaid waiver, NDIS, housing waitlists, day program funding — status and dates..." },
    ],
  },
  {
    key: "housing",
    icon: Home,
    title: "Housing & Living",
    subtitle: "Current living situation, future preferences, and accessibility needs.",
    color: "oklch(0.48 0.12 192)",
    fields: [
      { key: "currentLiving", label: "Current living situation", type: "textarea", placeholder: "Who they live with, type of home, ownership/rental, location..." },
      { key: "accessibilityNeeds", label: "Accessibility and home modification needs", type: "textarea", placeholder: "Ramps, grab bars, wide doorways, sensory modifications, etc." },
      { key: "preferredFutureLiving", label: "Preferred future living situation", type: "textarea", placeholder: "What does your loved one want? What would work best for them?" },
      { key: "housingOptions", label: "Housing options being considered", type: "textarea", placeholder: "Group home, supported independent living, family home, intentional community, etc." },
      { key: "waitlists", label: "Housing waitlists", type: "textarea", placeholder: "Any waitlists applied for — provider, date applied, estimated wait..." },
      { key: "housingFunding", label: "Housing funding and support", type: "textarea", placeholder: "Medicaid waiver housing, Section 8, housing benefit, NDIS housing — status..." },
      { key: "housingContact", label: "Housing coordinator or case manager", type: "textarea", placeholder: "Name, organisation, phone, email of housing support contact..." },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function FutureCareStart() {
  const [location, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [profileId, setProfileId] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<SectionKey | null>(null);
  const [sectionData, setSectionData] = useState<Record<string, string>>({});
  const [savingSection, setSavingSection] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [localDraftSavedAt, setLocalDraftSavedAt] = useState<Date | null>(null);
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: profiles = [], isLoading: profilesLoading } = trpc.fcp.getProfiles.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: planData, refetch: refetchPlan } = trpc.fcp.getPlan.useQuery(
    { familyProfileId: profileId! },
    { enabled: !!profileId }
  );

  const savePlanSection = trpc.fcp.savePlanSection.useMutation({
    onSuccess: (_result, variables) => {
      clearFutureCareDraft(variables.familyProfileId, variables.sectionKey as SectionKey);
      setLocalDraftSavedAt(null);
      setSavedAt(new Date());
      setSavingSection(false);
      refetchPlan();
    },
    onError: () => setSavingSection(false),
  });

  // Select an explicitly linked profile when valid; otherwise use the first profile.
  useEffect(() => {
    if (!profilesLoading && profiles.length > 0 && !profileId) {
      const linkedProfileId = Number(new URLSearchParams(location.split("?")[1] ?? "").get("profile"));
      const linkedProfile = profiles.find((profile: any) => profile.id === linkedProfileId) as any;
      setProfileId(linkedProfile?.id ?? (profiles[0] as any).id);
    }
  }, [profiles, profilesLoading, profileId, location]);

  // Load section data when switching sections
  useEffect(() => {
    if (!activeSection || !planData) return;
    const section = planData.sections.find((s: any) => s.sectionKey === activeSection);
    const localDraft = profileId ? readFutureCareDraft(profileId, activeSection) : {};
    if (section) {
      try {
        setSectionData({ ...(JSON.parse(section.data) as Record<string, string>), ...localDraft });
      } catch {
        setSectionData(localDraft);
      }
    } else {
      setSectionData(localDraft);
    }
  }, [activeSection, planData, profileId]);

  // Autosave on change
  const handleFieldChange = useCallback((fieldKey: string, value: string) => {
    const nextData = { ...sectionData, [fieldKey]: value };
    setSectionData(nextData);
    if (profileId && activeSection) {
      saveFutureCareDraft(profileId, activeSection, nextData);
      setLocalDraftSavedAt(new Date());
    }

    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(() => {
      if (!profileId || !activeSection) return;
      setSavingSection(true);
      savePlanSection.mutate({
        familyProfileId: profileId,
        sectionKey: activeSection,
        data: nextData,
      });
    }, 1500);
  }, [profileId, activeSection, sectionData, savePlanSection]);

  const handleSaveNow = () => {
    if (!profileId || !activeSection) return;
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    setSavingSection(true);
    savePlanSection.mutate({
      familyProfileId: profileId,
      sectionKey: activeSection,
      data: sectionData,
    });
  };

  const handleClearLocalDraft = () => {
    if (!profileId || !activeSection) return;
    clearFutureCareDraft(profileId, activeSection);
    setLocalDraftSavedAt(null);
    const remoteSection = planData?.sections?.find((section: any) => section.sectionKey === activeSection);
    try {
      setSectionData(remoteSection?.data ? JSON.parse(remoteSection.data) as Record<string, string> : {});
    } catch {
      setSectionData({});
    }
  };

  // Not authenticated
  if (!isAuthenticated) {
    return (
    <>
    <SEO title="Start Future Care Planning — Ability Village" description="Begin your family's future care planning journey." url="/future-care/start" />
<div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
              <FileText className="h-8 w-8" style={{ color: "oklch(0.48 0.12 192)" }} />
            </div>
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Sign in to build your plan
            </h2>
            <p className="text-gray-500 mb-6">Your Future Care Plan is saved securely to your account. Sign in to start or continue building.</p>
            <button
              onClick={() => startLogin()}
              className="px-8 py-3 rounded-xl text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Sign In to Continue
            </button>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
  }

  // Loading
  if (profilesLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </main>
        <Footer />
      </div>
    );
  }

  // No profiles yet — redirect to assessment to create one
  if (profiles.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Start with the Readiness Assessment
            </h2>
            <p className="text-gray-500 mb-6">The assessment creates your profile and shows you exactly where to focus first.</p>
            <Link
              href="/future-care-plan/assessment"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Take the Assessment <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const currentProfile = profiles.find((p: any) => p.id === profileId) as any;
  const overallPct = planData?.plan?.completionPct ?? 0;

  const getSectionPct = (key: SectionKey) => {
    const s = planData?.sections?.find((s: any) => s.sectionKey === key);
    return s?.completionPct ?? 0;
  };

  // Section editor view
  if (activeSection) {
    const sectionConfig = SECTIONS.find((s) => s.key === activeSection)!;
    const Icon = sectionConfig.icon;

    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px]">
          <div className="container max-w-3xl py-8">
            {/* Back button */}
            <button
              onClick={() => { handleSaveNow(); setActiveSection(null); }}
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Plan Overview
            </button>

            {/* Section header */}
            <div className="flex items-start gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `color-mix(in oklch, ${sectionConfig.color} 15%, white)` }}>
                <Icon className="h-6 w-6" style={{ color: sectionConfig.color }} />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  {sectionConfig.title}
                </h1>
                <p className="text-gray-500 text-sm mt-1">{sectionConfig.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                {savingSection
                  ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving...</>
                  : savedAt
                  ? <><CheckCircle className="h-3.5 w-3.5 text-green-500" /> Saved</>
                  : null
                }
              </div>
            </div>

            {/* Fields */}
            <div className="space-y-6">
              {sectionConfig.fields.map((field) => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea
                      value={sectionData[field.key] ?? ""}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-y"
                    />
                  ) : field.type === "select" && field.options ? (
                    <select
                      value={sectionData[field.key] ?? ""}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                    >
                      <option value="">Select an option...</option>
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={sectionData[field.key] ?? ""}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Save button */}
            <div className="mt-8 flex items-center justify-between gap-3">
              <div className="text-xs text-gray-400">
                {savingSection ? "Saving securely to your account…" : localDraftSavedAt ? "A recovery copy is saved on this device while your plan syncs." : "Changes save automatically to your account."}
              </div>
              <div className="flex items-center gap-3">
              {localDraftSavedAt && (
                <button
                  type="button"
                  onClick={handleClearLocalDraft}
                  className="rounded-xl px-3 py-2 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
                >
                  Clear device draft
                </button>
              )}
              <button
                onClick={() => { handleSaveNow(); setActiveSection(null); }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                <Save className="h-4 w-4" />
                Save & Return to Overview
              </button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Plan overview dashboard
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 pt-[88px]">
        <div className="container max-w-5xl py-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Future Care Plan
              </h1>
              {currentProfile && (
                <p className="text-gray-500 text-sm mt-1">Planning for: <strong>{currentProfile.personName}</strong></p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/future-care-plan/circle${profileId ? `?profile=${profileId}` : ""}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
                style={{ color: "oklch(0.22 0.06 240)" }}
              >
                <Users className="h-4 w-4" /> Circle of Support
              </Link>
              <Link
                href="#gap-guidance"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
                style={{ color: "oklch(0.22 0.06 240)" }}
              >
                <BarChart3 className="h-4 w-4" /> Gap Analysis
              </Link>
            </div>
          </div>

          {/* Overall progress */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-8 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>Overall Plan Completion</span>
              <span className="text-2xl font-bold" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>{overallPct}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${overallPct}%`, backgroundColor: "oklch(0.48 0.12 192)" }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {overallPct === 0 ? "Start with any section below." : overallPct < 50 ? "Good start — keep going." : overallPct < 80 ? "You're making great progress." : "Almost there — review remaining sections."}
            </p>
          </div>

          {/* Section grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SECTIONS.map(({ key, icon: Icon, title, subtitle, color }) => {
              const pct = getSectionPct(key);
              const isComplete = pct >= 80;
              return (
                <button
                  key={key}
                  onClick={() => setActiveSection(key)}
                  className="group flex items-start gap-4 p-5 rounded-2xl border text-left transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                  style={{
                    borderColor: isComplete ? "oklch(0.80 0.10 145)" : "oklch(0.90 0.01 240)",
                    backgroundColor: isComplete ? "oklch(0.98 0.02 145)" : "white",
                  }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `color-mix(in oklch, ${color} 15%, white)` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{title}</span>
                      {isComplete && <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color: "oklch(0.48 0.15 145)" }} />}
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed mb-3">{subtitle}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${pct}%`, backgroundColor: color }}
                        />
                      </div>
                      <span className="text-xs font-medium flex-shrink-0" style={{ color }}>{pct}%</span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0 mt-1" />
                </button>
              );
            })}
          </div>

          {/* Directory Matching */}
          <DirectoryMatchingSection planData={planData} profile={currentProfile} />

          {/* Bottom actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link
              href="/future-care-plan/navigator"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
              style={{ color: "oklch(0.22 0.06 240)" }}
            >
              Request a Navigator for help
            </Link>
            <Link
              href="/future-care-plan"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
              style={{ color: "oklch(0.22 0.06 240)" }}
            >
              Back to Future Care Plan home
            </Link>
            <button
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-sm no-print"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              <Printer className="h-4 w-4" /> Print / Save as PDF
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DIRECTORY MATCHING COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

const SECTION_TO_CATEGORIES: Record<string, string[]> = {
  communication: ["Speech Therapy", "Autism Support", "Assistive Technology"],
  health: ["Physical Therapy", "Occupational Therapy", "Behavioral Therapy", "Mental Health"],
  sensory_behavioural: ["Occupational Therapy", "Behavioral Therapy", "Autism Support"],
  legal: ["Legal Advocate", "Disability Services"],
  finances: ["Disability Services", "Caregiver Support"],
  housing: ["Disability Services", "Caregiver Support"],
  daily_life: ["Caregiver Support", "Early Intervention"],
  identity: ["Autism Support", "Mental Health", "Disability Services"],
};

// Condition → listing categories/specialties mapping for condition-aware matching
const CONDITION_TO_CATEGORIES: Record<string, string[]> = {
  "Autism Spectrum Disorder": ["Autism Support", "Speech Therapy", "Behavioral Therapy", "Occupational Therapy"],
  "ADHD": ["Behavioral Therapy", "Mental Health", "Education Support"],
  "Down Syndrome": ["Early Intervention", "Speech Therapy", "Occupational Therapy", "Disability Services"],
  "Cerebral Palsy": ["Physical Therapy", "Occupational Therapy", "Speech Therapy", "Assistive Technology"],
  "Dyslexia": ["Education Support", "Speech Therapy"],
  "Epilepsy": ["Neurology", "Disability Services", "Mental Health"],
  "Fragile X Syndrome": ["Behavioral Therapy", "Speech Therapy", "Occupational Therapy"],
  "Hearing Loss": ["Audiology", "Speech Therapy", "Assistive Technology"],
  "Intellectual Disability": ["Disability Services", "Early Intervention", "Behavioral Therapy", "Caregiver Support"],
  "Muscular Dystrophy": ["Physical Therapy", "Assistive Technology", "Disability Services"],
  "Rett Syndrome": ["Occupational Therapy", "Speech Therapy", "Physical Therapy"],
  "Spina Bifida": ["Physical Therapy", "Occupational Therapy", "Disability Services"],
  "Traumatic Brain Injury": ["Physical Therapy", "Occupational Therapy", "Mental Health", "Speech Therapy"],
  "Visual Impairment": ["Assistive Technology", "Disability Services", "Orientation & Mobility"],
  "Anxiety Disorder": ["Mental Health", "Behavioral Therapy"],
  "Bipolar Disorder": ["Mental Health", "Behavioral Therapy"],
  "OCD": ["Mental Health", "Behavioral Therapy"],
  "PTSD": ["Mental Health", "Behavioral Therapy"],
  "Multiple Sclerosis": ["Physical Therapy", "Occupational Therapy", "Disability Services"],
  "Tourette Syndrome": ["Behavioral Therapy", "Mental Health"],
};

function DirectoryMatchingSection({ planData, profile }: { planData: any; profile?: any }) {
  const [showAll, setShowAll] = useState(false);

  // Find sections with low completion — these are the gaps
  const gapSections: string[] = planData?.sections
    ? planData.sections
        .filter((s: any) => (s.completionPct ?? 0) < 30)
        .map((s: any) => s.sectionKey)
    : [];

  // If no gaps yet, suggest based on all sections
  const targetSections = gapSections.length > 0 ? gapSections : Object.keys(SECTION_TO_CATEGORIES);

  // Collect relevant categories from plan gaps
  const relevantCategories = new Set<string>();
  targetSections.forEach((sec) => {
    (SECTION_TO_CATEGORIES[sec] ?? []).forEach((cat) => relevantCategories.add(cat));
  });

  // Add condition-specific categories if a primary condition is set on the profile
  const primaryCondition = profile?.primaryCondition;
  const conditionCategories = primaryCondition ? (CONDITION_TO_CATEGORIES[primaryCondition] ?? []) : [];
  conditionCategories.forEach((cat) => relevantCategories.add(cat));

  // Also consider additional conditions stored as JSON array
  if (profile?.additionalConditions) {
    try {
      const additionals: string[] = JSON.parse(profile.additionalConditions);
      additionals.forEach((cond) => {
        (CONDITION_TO_CATEGORIES[cond] ?? []).forEach((cat) => relevantCategories.add(cat));
      });
    } catch { /* ignore parse errors */ }
  }

  // Location-aware: prefer listings in same country/state
  const profileCountry = profile?.country?.toLowerCase();
  const profileState = profile?.stateProvince?.toLowerCase();

  // Candidates come from the full directory database: matching the primary condition when set.
  const candidates = trpc.directory.search.useQuery(
    { condition: primaryCondition || undefined, limit: 40, offset: 0, type: "all" },
    { staleTime: 10 * 60_000 },
  );
  // Score by plan-gap category, condition match and location.
  const allMatched = ((candidates.data?.results ?? []) as Listing[])
    .map((l) => {
      let score = 0;
      if (relevantCategories.has(l.category)) score += 2;
      if (l.verified) score += 2;
      score += (l.rating ?? 0);
      if (primaryCondition && l.conditions) {
        const conditionsStr = Array.isArray(l.conditions) ? l.conditions.join(" ") : String(l.conditions);
        if (conditionsStr.toLowerCase().includes(primaryCondition.toLowerCase())) score += 5;
      }
      if (profileCountry && l.country?.toLowerCase().includes(profileCountry)) score += 2;
      if (profileState && l.state?.toLowerCase().includes(profileState)) score += 3;
      if (profile?.city && l.city?.toLowerCase().includes(profile.city.toLowerCase())) score += 4;
      return { listing: l, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.listing);

  const matched = allMatched.slice(0, showAll ? 12 : 6);

  if (matched.length === 0) return null;

  return (
    <div id="gap-guidance" className="mt-10 scroll-mt-28">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
            Suggested Professionals &amp; Services
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {gapSections.length > 0
              ? `Based on your plan gaps — these professionals may help fill them.`
              : `Professionals relevant to your care planning needs.`}
          </p>
        </div>
        <Link
          href="/directory"
          className="inline-flex items-center gap-1.5 text-sm font-medium"
          style={{ color: "oklch(0.48 0.12 192)" }}
        >
          <Search className="h-4 w-4" /> Full Directory
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {matched.map((listing: Listing) => (
          <div
            key={listing.id}
            className="flex gap-3 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-white text-sm font-bold"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              {listing.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-sm text-gray-900 leading-tight">{listing.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{listing.category}</p>
                </div>
                {listing.verified && (
                  <span className="text-xs px-2 py-0.5 rounded-full text-white flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>✓ Verified</span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-2">
                {listing.city && (
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <MapPin className="h-3 w-3" /> {listing.city}{listing.state ? `, ${listing.state}` : ""}
                  </span>
                )}
                {listing.phone && (
                  <a href={`tel:${listing.phone}`} className="flex items-center gap-1 text-xs" style={{ color: "oklch(0.48 0.12 192)" }}>
                    <Phone className="h-3 w-3" /> Call
                  </a>
                )}
                {listing.website && (
                  <a href={listing.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs" style={{ color: "oklch(0.48 0.12 192)" }}>
                    <Globe className="h-3 w-3" /> Website
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {allMatched.length > 6 && (
        <button
          onClick={() => setShowAll((p) => !p)}
          className="mt-4 w-full py-2.5 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
          style={{ color: "oklch(0.48 0.12 192)" }}
        >
          {showAll ? "Show fewer" : `Show more professionals`}
        </button>
      )}
    </div>
  );
}
