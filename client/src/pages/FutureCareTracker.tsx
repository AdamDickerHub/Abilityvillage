/*
 * Future Care Plan — Navigator Request Status Tracker
 * Route: /future-care-plan/track
 *
 * Public page — no login required. Families enter their Request ID to see
 * the current status of their Navigator request, with a visual timeline.
 */
import { useState, useEffect } from "react";
import { Link, useSearch } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import {
  Search, ChevronLeft, ClipboardCheck, UserCheck, CalendarCheck,
  PlayCircle, PartyPopper, CheckCircle, Clock, AlertCircle,
  MapPin, HeartHandshake, RefreshCw, ExternalLink,
} from "lucide-react";
import SEO from "@/components/SEO";

// ─────────────────────────────────────────────────────────────────────────────
// TIMELINE DATA (matches FutureCareNavigator.tsx)
// ─────────────────────────────────────────────────────────────────────────────

const TIMELINE_STEPS = [
  {
    key: "new",
    label: "Request Submitted",
    desc: "Your request has been received and is in our queue.",
    icon: ClipboardCheck,
    color: "oklch(0.48 0.12 192)",
  },
  {
    key: "contact_attempted",
    label: "Contact Attempted",
    desc: "A Navigator has reached out via your preferred contact method.",
    icon: UserCheck,
    color: "oklch(0.55 0.15 260)",
  },
  {
    key: "appointment_scheduled",
    label: "Appointment Scheduled",
    desc: "Your first session with a Navigator is booked.",
    icon: CalendarCheck,
    color: "oklch(0.72 0.15 55)",
  },
  {
    key: "in_progress",
    label: "In Progress",
    desc: "You are actively working with your Navigator on your plan.",
    icon: PlayCircle,
    color: "oklch(0.60 0.18 145)",
  },
  {
    key: "completed",
    label: "Completed",
    desc: "Your Navigator sessions are complete. Your plan is ready.",
    icon: PartyPopper,
    color: "oklch(0.55 0.18 30)",
  },
];

const STATUS_TO_STEP: Record<string, number> = {
  new: 0,
  contact_attempted: 1,
  appointment_scheduled: 2,
  in_progress: 3,
  waiting_for_family: 3,
  referred: 3,
  completed: 4,
  closed: 4,
};

const STATUS_LABELS: Record<string, string> = {
  new: "Submitted — Awaiting Review",
  contact_attempted: "Contact Attempted",
  appointment_scheduled: "Appointment Scheduled",
  in_progress: "In Progress",
  waiting_for_family: "Waiting for Family Response",
  referred: "Referred to Specialist",
  completed: "Completed",
  closed: "Closed",
};

const HELP_TYPE_LABELS: Record<string, string> = {
  assessment: "Readiness Assessment",
  plan_building: "Plan Building",
  legal: "Legal & Rights",
  financial: "Financial Planning",
  housing: "Housing & Living",
  crisis: "Crisis Support",
  general: "General Guidance",
  other: "Other",
};

// ─────────────────────────────────────────────────────────────────────────────
// TIMELINE COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

function StatusTimeline({ status }: { status: string }) {
  const currentStep = STATUS_TO_STEP[status] ?? 0;

  return (
    <>
    <SEO title="Future Care Tracker — Ability Village" description="Track your future care planning progress." url="/future-care/tracker" />
<div className="mt-6">
      {/* Desktop: horizontal */}
      <div className="hidden sm:block">
        <div className="relative">
          <div className="absolute top-5 left-5 right-5 h-0.5 bg-gray-100" />
          <div
            className="absolute top-5 left-5 h-0.5 transition-all duration-700 ease-out"
            style={{
              width: currentStep === 0 ? "0%" : `${(currentStep / (TIMELINE_STEPS.length - 1)) * 100}%`,
              backgroundColor: TIMELINE_STEPS[currentStep].color,
            }}
          />
          <div className="relative flex justify-between">
            {TIMELINE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const done = idx < currentStep;
              const active = idx === currentStep;
              const future = idx > currentStep;
              return (
                <div key={step.key} className="flex flex-col items-center" style={{ width: `${100 / TIMELINE_STEPS.length}%` }}>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 z-10"
                    style={{
                      backgroundColor: done ? step.color : active ? step.color : "oklch(0.95 0.01 240)",
                      boxShadow: active ? `0 0 0 4px ${step.color}30` : "none",
                      border: future ? "2px solid oklch(0.88 0.01 240)" : "none",
                    }}
                  >
                    {done ? (
                      <CheckCircle className="h-5 w-5 text-white" />
                    ) : (
                      <Icon className="h-5 w-5" style={{ color: active ? "white" : "oklch(0.65 0.03 240)" }} />
                    )}
                  </div>
                  <div className="mt-3 text-center px-1">
                    <p
                      className="text-xs font-semibold leading-tight"
                      style={{ color: future ? "oklch(0.70 0.03 240)" : active ? step.color : "oklch(0.40 0.05 240)" }}
                    >
                      {step.label}
                    </p>
                    {active && (
                      <p className="text-xs text-gray-400 mt-0.5 leading-tight">{step.desc}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile: vertical */}
      <div className="sm:hidden space-y-0">
        {TIMELINE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const done = idx < currentStep;
          const active = idx === currentStep;
          const future = idx > currentStep;
          const isLast = idx === TIMELINE_STEPS.length - 1;
          return (
            <div key={step.key} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{
                    backgroundColor: done ? step.color : active ? step.color : "oklch(0.95 0.01 240)",
                    boxShadow: active ? `0 0 0 3px ${step.color}30` : "none",
                    border: future ? "2px solid oklch(0.88 0.01 240)" : "none",
                  }}
                >
                  {done ? (
                    <CheckCircle className="h-4 w-4 text-white" />
                  ) : (
                    <Icon className="h-4 w-4" style={{ color: active ? "white" : "oklch(0.65 0.03 240)" }} />
                  )}
                </div>
                {!isLast && (
                  <div
                    className="w-0.5 flex-1 mt-1 mb-1 min-h-[20px]"
                    style={{ backgroundColor: done ? step.color : "oklch(0.90 0.01 240)" }}
                  />
                )}
              </div>
              <div className="pb-4">
                <p
                  className="text-xs font-semibold"
                  style={{ color: future ? "oklch(0.70 0.03 240)" : active ? step.color : "oklch(0.40 0.05 240)" }}
                >
                  {step.label}
                </p>
                {active && (
                  <p className="text-xs text-gray-400 mt-0.5">{step.desc}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Next step callout */}
      {currentStep < TIMELINE_STEPS.length - 1 && (
        <div
          className="mt-5 p-3 rounded-xl text-xs"
          style={{
            backgroundColor: `${TIMELINE_STEPS[currentStep + 1].color}10`,
            border: `1px solid ${TIMELINE_STEPS[currentStep + 1].color}30`,
          }}
        >
          <span className="font-semibold" style={{ color: TIMELINE_STEPS[currentStep + 1].color }}>Next: </span>
          <span className="text-gray-600">{TIMELINE_STEPS[currentStep + 1].desc}</span>
        </div>
      )}
    </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function FutureCareTracker() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const prefilledId = params.get("id");

  const [inputId, setInputId] = useState(prefilledId || "");
  const [lookupId, setLookupId] = useState<number | null>(prefilledId ? parseInt(prefilledId, 10) : null);
  const [inputError, setInputError] = useState("");

  const { data: request, isLoading, error, refetch } = trpc.fcp.getNavigatorRequestStatus.useQuery(
    { requestId: lookupId! },
    { enabled: lookupId !== null && !isNaN(lookupId) }
  );

  // Auto-lookup if prefilled from URL
  useEffect(() => {
    if (prefilledId) {
      const parsed = parseInt(prefilledId, 10);
      if (!isNaN(parsed) && parsed > 0) setLookupId(parsed);
    }
  }, [prefilledId]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setInputError("");
    const parsed = parseInt(inputId.replace(/[^0-9]/g, ""), 10);
    if (!inputId.trim()) {
      setInputError("Please enter your Request ID.");
      return;
    }
    if (isNaN(parsed) || parsed <= 0) {
      setInputError("Request ID must be a positive number (e.g. 42).");
      return;
    }
    setLookupId(parsed);
  };

  const currentStep = request ? (STATUS_TO_STEP[request.status] ?? 0) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 pt-[88px]">

        {/* ── PAGE HEADER ── */}
        <div style={{ backgroundColor: "oklch(0.97 0.02 192)" }} className="border-b border-gray-100 py-10">
          <div className="container max-w-3xl">
            <Link href="/future-care-plan" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-5 transition-colors">
              <ChevronLeft className="h-4 w-4" /> Back to Future Care Plan
            </Link>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.12)" }}>
                <Search className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Track Your Navigator Request
                </h1>
                <p className="text-gray-500 text-sm mt-0.5">Enter your Request ID to see the current status and next steps.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="container max-w-3xl py-10">

          {/* ── LOOKUP FORM ── */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
            <h2 className="font-bold text-sm mb-1" style={{ color: "oklch(0.22 0.06 240)" }}>Enter Your Request ID</h2>
            <p className="text-xs text-gray-500 mb-4">
              Your Request ID was shown on the confirmation screen after you submitted your Navigator request. It looks like <span className="font-mono font-semibold text-gray-700">#42</span>.
            </p>
            <form onSubmit={handleLookup} className="flex gap-3">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-mono">#</span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter Request ID..."
                  value={inputId}
                  onChange={(e) => { setInputId(e.target.value); setInputError(""); }}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                  style={{ "--tw-ring-color": "oklch(0.48 0.12 192 / 0.3)" } as React.CSSProperties}
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-60 flex items-center gap-2"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                {isLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                Look Up
              </button>
            </form>
            {inputError && (
              <p className="mt-2 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {inputError}
              </p>
            )}
          </div>

          {/* ── LOADING ── */}
          {isLoading && (
            <div className="text-center py-12">
              <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-3" style={{ color: "oklch(0.48 0.12 192)" }} />
              <p className="text-sm text-gray-500">Looking up your request…</p>
            </div>
          )}

          {/* ── ERROR ── */}
          {error && !isLoading && (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
              <AlertCircle className="h-8 w-8 mx-auto mb-3 text-red-400" />
              <h3 className="font-bold text-sm text-red-700 mb-1">Request Not Found</h3>
              <p className="text-xs text-red-600 mb-4">
                {error.message || "We couldn't find a request with that ID. Please double-check the number and try again."}
              </p>
              <p className="text-xs text-gray-500">
                If you believe this is an error, please{" "}
                <Link href="/contact" className="underline hover:no-underline" style={{ color: "oklch(0.48 0.12 192)" }}>
                  contact us
                </Link>.
              </p>
            </div>
          )}

          {/* ── RESULT ── */}
          {request && !isLoading && (
            <div className="space-y-6">

              {/* Status card */}
              <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                {/* Header bar */}
                <div
                  className="px-6 py-4 flex items-center justify-between"
                  style={{ backgroundColor: `${TIMELINE_STEPS[currentStep].color}12`, borderBottom: `2px solid ${TIMELINE_STEPS[currentStep].color}30` }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: TIMELINE_STEPS[currentStep].color }}
                    >
                      {(() => {
                        const Icon = TIMELINE_STEPS[currentStep].icon;
                        return <Icon className="h-4 w-4 text-white" />;
                      })()}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Request #{request.id}</p>
                      <p className="font-bold text-sm" style={{ color: TIMELINE_STEPS[currentStep].color }}>
                        {STATUS_LABELS[request.status] || request.status}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => refetch()}
                    className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors"
                  >
                    <RefreshCw className="h-3 w-3" /> Refresh
                  </button>
                </div>

                {/* Details grid */}
                <div className="px-6 py-5">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Help Type</p>
                      <p className="text-sm font-medium text-gray-700">{HELP_TYPE_LABELS[request.helpType] || request.helpType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Location</p>
                      <p className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        {request.location?.toUpperCase() || "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Submitted</p>
                      <p className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <Clock className="h-3 w-3 text-gray-400" />
                        {request.createdAt ? new Date(request.createdAt).toLocaleDateString() : "—"}
                      </p>
                    </div>
                    {request.assignedTo && (
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">Assigned Navigator</p>
                        <p className="text-sm font-medium text-gray-700">{request.assignedTo}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Last Updated</p>
                      <p className="text-sm font-medium text-gray-700">
                        {request.updatedAt ? new Date(request.updatedAt).toLocaleDateString() : "—"}
                      </p>
                    </div>
                  </div>

                  {/* Admin notes (public-safe) */}
                  {request.adminNotes && (
                    <div
                      className="p-3 rounded-xl text-xs mb-5"
                      style={{ backgroundColor: "oklch(0.97 0.02 55)", border: "1px solid oklch(0.88 0.06 55 / 0.4)" }}
                    >
                      <p className="font-semibold mb-1" style={{ color: "oklch(0.55 0.12 55)" }}>Note from your Navigator team:</p>
                      <p className="text-gray-700 leading-relaxed">{request.adminNotes}</p>
                    </div>
                  )}

                  {/* Timeline */}
                  <StatusTimeline status={request.status} />
                </div>
              </div>

              {/* Completed state */}
              {(request.status === "completed" || request.status === "closed") && (
                <div
                  className="rounded-2xl p-6 text-center"
                  style={{ backgroundColor: "oklch(0.96 0.04 145)", border: "1px solid oklch(0.80 0.10 145 / 0.3)" }}
                >
                  <PartyPopper className="h-8 w-8 mx-auto mb-3" style={{ color: "oklch(0.48 0.15 145)" }} />
                  <h3 className="font-bold text-sm mb-1" style={{ color: "oklch(0.30 0.10 145)" }}>Your Navigator sessions are complete!</h3>
                  <p className="text-xs text-gray-600 mb-4">We hope your Future Care Plan is in great shape. Continue building or reviewing your plan anytime.</p>
                  <Link
                    href="/future-care-plan/start"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:-translate-y-0.5"
                    style={{ backgroundColor: "oklch(0.48 0.15 145)" }}
                  >
                    <ExternalLink className="h-4 w-4" /> Continue My Plan
                  </Link>
                </div>
              )}

              {/* Still waiting state */}
              {request.status === "new" && (
                <div
                  className="rounded-2xl p-5 flex items-start gap-4"
                  style={{ backgroundColor: "oklch(0.97 0.02 192)", border: "1px solid oklch(0.85 0.05 192 / 0.4)" }}
                >
                  <Clock className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }} />
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: "oklch(0.30 0.10 192)" }}>Your request is in the queue</p>
                    <p className="text-xs text-gray-600">
                      We typically respond within 3–5 business days. While you wait, you can continue{" "}
                      <Link href="/future-care-plan/start" className="underline hover:no-underline" style={{ color: "oklch(0.48 0.12 192)" }}>
                        building your plan
                      </Link>{" "}
                      or explore the{" "}
                      <Link href="/directory" className="underline hover:no-underline" style={{ color: "oklch(0.48 0.12 192)" }}>
                        professional directory
                      </Link>.
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/future-care-plan/start"
                  className="flex-1 px-5 py-3 rounded-xl text-white text-sm font-semibold text-center transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  Continue Building My Plan
                </Link>
                <Link
                  href="/future-care-plan/navigator"
                  className="flex-1 px-5 py-3 rounded-xl border border-gray-200 text-sm font-medium text-center hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  style={{ color: "oklch(0.22 0.06 240)" }}
                >
                  <HeartHandshake className="h-4 w-4" /> Submit Another Request
                </Link>
              </div>
            </div>
          )}

          {/* ── HELP SECTION (shown when no result yet) ── */}
          {!request && !isLoading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-sm mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>Where is my Request ID?</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Your Request ID was displayed on the confirmation screen immediately after you submitted your Navigator request. It's a short number like <span className="font-mono font-semibold text-gray-700">#42</span>. We recommend saving it in a safe place.
                </p>
              </div>
              <div className="rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-sm mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>Haven't submitted yet?</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">
                  Request a trained Navigator to guide you through your Future Care Plan — completely free.
                </p>
                <Link
                  href="/future-care-plan/navigator"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)", color: "oklch(0.48 0.12 192)" }}
                >
                  <HeartHandshake className="h-3.5 w-3.5" /> Request a Navigator
                </Link>
              </div>
              <div className="rounded-xl border border-gray-100 p-5 sm:col-span-2">
                <h3 className="font-bold text-sm mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>Need help?</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  If you're having trouble finding your Request ID or have questions about your Navigator request, please{" "}
                  <Link href="/contact" className="underline hover:no-underline" style={{ color: "oklch(0.48 0.12 192)" }}>
                    contact our support team
                  </Link>. We're happy to help.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
