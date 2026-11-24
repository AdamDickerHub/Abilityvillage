/**
 * Future Care Plan — Navigator Request
 * Route: /future-care-plan/navigator
 *
 * Families can request a trained Navigator to help them work through their plan.
 */
import { useId, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import {
  HeartHandshake, CheckCircle, ChevronLeft, Loader2,
  Clock, Shield, Users, Star, Search,
  ClipboardCheck, UserCheck, CalendarCheck, PlayCircle, PartyPopper,
} from "lucide-react";
import SEO from "@/components/SEO";
import FormSuccessNotice from "@/components/forms/FormSuccessNotice";
import HoneypotField from "@/components/forms/HoneypotField";

// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATOR STATUS TIMELINE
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

// Map all 8 DB statuses to a timeline step index (0–4)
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

function NavigatorTimeline({ currentStatus = "new", requestId }: { currentStatus?: string; requestId?: number }) {
  const currentStep = STATUS_TO_STEP[currentStatus] ?? 0;

  return (
    <>
    <SEO title="Future Care Navigator — Ability Village" description="Navigate future care planning steps for your child with a disability." url="/future-care/navigator" />
<div className="mt-8 p-6 rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-sm" style={{ color: "oklch(0.22 0.06 240)", fontFamily: "'Playfair Display', serif" }}>
            Your Request Journey
          </h3>
          {requestId && (
            <p className="text-xs text-gray-400 mt-0.5">Request ID: <span className="font-mono font-semibold text-gray-600">#{requestId}</span></p>
          )}
        </div>
        <a
          href="/future-care-plan/track"
          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors hover:bg-gray-50"
          style={{ color: "oklch(0.48 0.12 192)", borderColor: "oklch(0.48 0.12 192 / 0.3)" }}
        >
          <Search className="h-3 w-3" /> Track anytime
        </a>
      </div>

      {/* Desktop: horizontal stepper */}
      <div className="hidden sm:block">
        <div className="relative">
          {/* Connector line */}
          <div className="absolute top-5 left-5 right-5 h-0.5 bg-gray-100" />
          <div
            className="absolute top-5 left-5 h-0.5 transition-all duration-700 ease-out"
            style={{
              width: currentStep === 0 ? "0%" : `${(currentStep / (TIMELINE_STEPS.length - 1)) * 100}%`,
              backgroundColor: TIMELINE_STEPS[currentStep].color,
            }}
          />
          {/* Steps */}
          <div className="relative flex justify-between">
            {TIMELINE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const done = idx < currentStep;
              const active = idx === currentStep;
              const future = idx > currentStep;
              return (
                <div key={step.key} className="flex flex-col items-center" style={{ width: `${100 / TIMELINE_STEPS.length}%` }}>
                  {/* Circle */}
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
                  {/* Label */}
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

      {/* Mobile: vertical stepper */}
      <div className="sm:hidden space-y-0">
        {TIMELINE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const done = idx < currentStep;
          const active = idx === currentStep;
          const future = idx > currentStep;
          const isLast = idx === TIMELINE_STEPS.length - 1;
          return (
            <div key={step.key} className="flex gap-3">
              {/* Left: circle + connector */}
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
              {/* Right: text */}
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
          style={{ backgroundColor: `${TIMELINE_STEPS[currentStep + 1].color}10`, border: `1px solid ${TIMELINE_STEPS[currentStep + 1].color}30` }}
        >
          <span className="font-semibold" style={{ color: TIMELINE_STEPS[currentStep + 1].color }}>Next: </span>
          <span className="text-gray-600">{TIMELINE_STEPS[currentStep + 1].desc}</span>
        </div>
      )}
    </div>
    </>
  );
}

export default function FutureCareNavigator() {
  const countrySelectId = useId();
  const helpTypeSelectId = useId();
  const { isAuthenticated, user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [submittedRequestId, setSubmittedRequestId] = useState<number | undefined>();
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "usa",
    helpType: "general" as "assessment" | "plan_building" | "legal" | "financial" | "housing" | "crisis" | "general" | "other",
    preferredContact: "email" as "email" | "phone" | "either",
    bestTime: "",
    message: "",
    agreeToTerms: false,
  });

  const requestNavigator = trpc.fcp.submitNavigatorRequest.useMutation({
    onSuccess: (data) => {
      setSubmittedRequestId(data.requestId);
      setSubmitted(true);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.agreeToTerms) return;
    requestNavigator.mutate({
      name: form.name,
      email: form.email,
      phone: form.phone,
      location: form.location,
      helpType: form.helpType,
      preferredContact: form.preferredContact,
      bestTime: form.bestTime,
      message: form.message,
      consentToContact: true,
      websiteConfirm,
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px]">
          <div className="container max-w-2xl py-12">
            {/* Success header */}
            <div className="mb-2">
              <FormSuccessNotice title="Your Navigator request is received" message="Thank you. A Navigator will be in touch within three to five business days with the next steps." />
              <p className="text-xs text-gray-400">
                We'll reach out via {form.preferredContact === "email" ? "email" : form.preferredContact === "phone" ? "phone" : "email or phone"} to {form.email || form.phone}.
              </p>
              {submittedRequestId && (
                <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium" style={{ backgroundColor: "oklch(0.96 0.03 192)", color: "oklch(0.48 0.12 192)" }}>
                  <ClipboardCheck className="h-4 w-4" />
                  Save your Request ID: <span className="font-mono font-bold">#{submittedRequestId}</span>
                </div>
              )}
            </div>

            {/* Live timeline showing current status */}
            <NavigatorTimeline currentStatus="new" requestId={submittedRequestId} />

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <Link
                href="/future-care-plan/start"
                className="flex-1 px-6 py-3 rounded-xl text-white font-semibold text-sm text-center transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                Continue Building Your Plan
              </Link>
              <a
                href={`/future-care-plan/track${submittedRequestId ? `?id=${submittedRequestId}` : ""}`}
                className="flex-1 px-6 py-3 rounded-xl border border-gray-200 text-sm font-medium text-center hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                style={{ color: "oklch(0.22 0.06 240)" }}
              >
                <Search className="h-4 w-4" /> Track Request Status
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 pt-[88px]">
        <div className="container max-w-4xl py-10">

          <Link href="/future-care-plan" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
            <ChevronLeft className="h-4 w-4" /> Back to Future Care Plan
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left: Info */}
            <div className="lg:col-span-1">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                <HeartHandshake className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <h1 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Request a Navigator
              </h1>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                A Navigator is a trained volunteer or professional who will guide you through the Future Care Planning process — at no cost to you.
              </p>

              <div className="space-y-4 mb-6">
                {[
                  { icon: Users, title: "Trained volunteers", desc: "Navigators are trained in disability planning and the Ability Village platform." },
                  { icon: Shield, title: "Completely confidential", desc: "Your conversation with a Navigator is private. They do not share your information." },
                  { icon: Clock, title: "3–5 business days", desc: "We'll match you with a Navigator and be in touch within 3–5 business days." },
                  { icon: Star, title: "Free of charge", desc: "The Navigator service is free for all families using Ability Village." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                      <Icon className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                    </div>
                    <div>
                      <div className="font-semibold text-xs mb-0.5" style={{ color: "oklch(0.22 0.06 240)" }}>{title}</div>
                      <div className="text-xs text-gray-500">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl text-sm" style={{ backgroundColor: "oklch(0.97 0.02 55)", border: "1px solid oklch(0.90 0.05 55)" }}>
                <p className="font-semibold text-xs mb-1" style={{ color: "oklch(0.55 0.12 55)" }}>Not ready for a Navigator?</p>
                <p className="text-xs text-gray-500">You can start building your plan independently at any time.</p>
                <Link href="/future-care-plan/start" className="text-xs font-medium mt-2 inline-block" style={{ color: "oklch(0.55 0.12 55)" }}>
                  Start your plan →
                </Link>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="relative space-y-5 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
                <h2 className="font-bold text-base" style={{ color: "oklch(0.22 0.06 240)" }}>Your Contact Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Your name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                    />
                  </div>
                  <div>
                    <label htmlFor={countrySelectId} className="block text-xs font-medium text-gray-600 mb-1">Country *</label>
                    <select
                      id={countrySelectId}
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                    >
                      <option value="usa">United States</option>
                      <option value="canada">Canada</option>
                      <option value="uk">United Kingdom</option>
                      <option value="europe">Europe</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Email address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Phone number (optional)</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 555 000 0000"
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={helpTypeSelectId} className="block text-xs font-medium text-gray-600 mb-1">What do you need help with? *</label>
                  <select
                    id={helpTypeSelectId}
                    required
                    value={form.helpType}
                    onChange={(e) => setForm({ ...form, helpType: e.target.value as typeof form.helpType })}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                  >
                    <option value="general">General guidance — not sure where to start</option>
                    <option value="assessment">Understanding my readiness assessment results</option>
                    <option value="plan_building">Working through the plan sections</option>
                    <option value="legal">Legal planning (guardianship, will, trust)</option>
                    <option value="financial">Financial planning (benefits, trust, funding)</option>
                    <option value="housing">Housing and living arrangements</option>
                    <option value="crisis">Crisis planning — urgent need</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Preferred contact method *</label>
                  <div className="flex gap-3">
                    {(["email", "phone", "either"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setForm({ ...form, preferredContact: method })}
                        className="flex-1 py-2.5 rounded-lg border text-xs font-medium transition-all duration-150"
                        style={{
                          borderColor: form.preferredContact === method ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)",
                          backgroundColor: form.preferredContact === method ? "oklch(0.96 0.03 192)" : "white",
                          color: form.preferredContact === method ? "oklch(0.48 0.12 192)" : "oklch(0.40 0.05 240)",
                        }}
                      >
                        {method === "email" ? "Email" : method === "phone" ? "Phone" : "Either"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Best time to reach you (optional)</label>
                  <input
                    type="text"
                    value={form.bestTime}
                    onChange={(e) => setForm({ ...form, bestTime: e.target.value })}
                    placeholder="e.g. Weekday mornings, after 6pm EST..."
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Anything else you'd like us to know? (optional)</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Any other context that would help us match you with the right Navigator..."
                    rows={3}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none"
                  />
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3 p-4 rounded-xl" style={{ backgroundColor: "oklch(0.97 0.01 240)" }}>
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    checked={form.agreeToTerms}
                    onChange={(e) => setForm({ ...form, agreeToTerms: e.target.checked })}
                    className="mt-0.5 flex-shrink-0"
                  />
                  <label htmlFor="agreeTerms" className="text-xs text-gray-600 cursor-pointer">
                    I understand that the Navigator service is a support and guidance service only. Navigators do not provide legal, medical, or financial advice. I agree to Ability Village's{" "}
                    <Link href="/privacy" className="underline" style={{ color: "oklch(0.48 0.12 192)" }}>Privacy Policy</Link>{" "}
                    and{" "}
                    <Link href="/terms" className="underline" style={{ color: "oklch(0.48 0.12 192)" }}>Terms of Service</Link>. *
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!form.name.trim() || !form.email.trim() || !form.agreeToTerms || requestNavigator.isPending}
                  className="w-full py-3.5 rounded-xl text-white font-semibold text-sm disabled:opacity-50 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  {requestNavigator.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <HeartHandshake className="h-4 w-4" />}
                  Submit Navigator Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
