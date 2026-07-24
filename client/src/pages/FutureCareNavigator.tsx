/**
 * Future Care Plan — Navigator Request
 * Route: /future-care-plan/navigator
 *
 * Families can request a trained Navigator to help them work through their plan.
 */
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import {
  HeartHandshake, CheckCircle, ChevronLeft, Loader2,
  Phone, Mail, Clock, Shield, Users, Star,
} from "lucide-react";

export default function FutureCareNavigator() {
  const { isAuthenticated, user } = useAuth();
  const [submitted, setSubmitted] = useState(false);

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
    onSuccess: () => setSubmitted(true),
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
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "oklch(0.96 0.03 145)" }}>
              <CheckCircle className="h-10 w-10" style={{ color: "oklch(0.48 0.15 145)" }} />
            </div>
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Request Received
            </h2>
            <p className="text-gray-600 mb-2">Thank you. A member of our Navigator team will be in touch within 3–5 business days.</p>
                  <p className="text-sm text-gray-400 mb-8">We'll reach out via {form.preferredContact === "email" ? "email" : form.preferredContact === "phone" ? "phone" : "email or phone"} to {form.email || form.phone}.</p>
            <div className="flex flex-col gap-3">
              <Link href="/future-care-plan/start" className="px-6 py-3 rounded-xl text-white font-semibold text-sm text-center transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                Continue Building Your Plan
              </Link>
              <Link href="/future-care-plan" className="px-6 py-3 rounded-xl border border-gray-200 text-sm font-medium text-center hover:bg-gray-50 transition-colors" style={{ color: "oklch(0.22 0.06 240)" }}>
                Back to Future Care Plan
              </Link>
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
                  { icon: Users, title: "Trained volunteers", desc: "Navigators are trained in disability planning and the AbilityHub platform." },
                  { icon: Shield, title: "Completely confidential", desc: "Your conversation with a Navigator is private. They do not share your information." },
                  { icon: Clock, title: "3–5 business days", desc: "We'll match you with a Navigator and be in touch within 3–5 business days." },
                  { icon: Star, title: "Free of charge", desc: "The Navigator service is free for all families using AbilityHub." },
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
              <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-5">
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
                    <label className="block text-xs font-medium text-gray-600 mb-1">Country *</label>
                    <select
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
                  <label className="block text-xs font-medium text-gray-600 mb-1">What do you need help with? *</label>
                  <select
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
                    I understand that the Navigator service is a support and guidance service only. Navigators do not provide legal, medical, or financial advice. I agree to AbilityHub's{" "}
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
