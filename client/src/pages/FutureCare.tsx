/**
 * Future Care Plan — Public Landing Page
 * Route: /future-care-plan
 *
 * Sections:
 *  1. Hero — headline, sub-copy, dual CTAs
 *  2. How It Works — 4 steps
 *  3. What's Inside — 8 plan sections preview
 *  4. Who It's For — 4 audience cards
 *  5. Testimonial strip
 *  6. Sponsor section
 *  7. FAQ accordion
 *  8. Final CTA
 */
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  ChevronDown, ChevronUp, Shield, Users, ClipboardList, FileText,
  HeartHandshake, Scale, Home, DollarSign, Stethoscope, MessageCircle,
  Brain, Star, ArrowRight, CheckCircle, Sparkles, Phone, Building2,
  BookOpen, AlertTriangle,
} from "lucide-react";
import SEO from "@/components/SEO";

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const steps = [
  {
    num: "01",
    icon: ClipboardList,
    title: "Take the Readiness Assessment",
    desc: "Answer 20 questions about your current planning across 8 key areas. Takes about 10 minutes. You'll receive an instant score and personalised gap report.",
    color: "oklch(0.48 0.12 192)",
  },
  {
    num: "02",
    icon: FileText,
    title: "Build Your Care Plan",
    desc: "Work through 8 guided sections — from daily routines and communication to legal documents and housing. Autosaved as you go. No deadline, no pressure.",
    color: "oklch(0.55 0.15 260)",
  },
  {
    num: "03",
    icon: Users,
    title: "Build Your Circle of Support",
    desc: "Invite family members, friends, and professionals to specific roles. Each person sees only what they need to. You stay in control.",
    color: "oklch(0.60 0.15 140)",
  },
  {
    num: "04",
    icon: Shield,
    title: "Review, Update, and Share",
    desc: "Download a printable PDF summary. Set annual review reminders. Request a Navigator if you need human support to fill gaps.",
    color: "oklch(0.72 0.15 55)",
  },
];

const planSections = [
  { icon: Star, key: "identity", title: "Identity & Voice", desc: "Who your loved one is — their strengths, interests, preferences, and how they want to be known.", color: "oklch(0.72 0.15 55)" },
  { icon: MessageCircle, key: "communication", title: "Communication", desc: "How they communicate, what yes/no looks like, signs of distress, and what new caregivers must know.", color: "oklch(0.48 0.12 192)" },
  { icon: ClipboardList, key: "daily_life", title: "Daily Life & Routines", desc: "Morning routines, meals, sensory needs, bedtime, and what makes a good day vs a hard day.", color: "oklch(0.55 0.15 260)" },
  { icon: Stethoscope, key: "health", title: "Health & Medical", desc: "Medications, allergies, physicians, emergency protocols, and health insurance details.", color: "oklch(0.60 0.15 10)" },
  { icon: Brain, key: "sensory", title: "Sensory & Behavioural", desc: "Known triggers, calming strategies, positive behaviour support, and environmental needs.", color: "oklch(0.55 0.15 140)" },
  { icon: Scale, key: "legal", title: "Legal & Decision-Making", desc: "Guardianship, supported decision-making, will status, and where important documents are stored.", color: "oklch(0.45 0.12 260)" },
  { icon: DollarSign, key: "finances", title: "Finances & Benefits", desc: "Income, disability benefits, special needs trust, and who manages finances if you cannot.", color: "oklch(0.60 0.15 140)" },
  { icon: Home, key: "housing", title: "Housing & Living", desc: "Current living situation, future housing preferences, accessibility needs, and waitlists.", color: "oklch(0.48 0.12 192)" },
];

const audiences = [
  {
    icon: HeartHandshake,
    title: "Parents & Family Caregivers",
    desc: "You've been the expert on your loved one for years. Now it's time to write it all down so others can step in when needed.",
    cta: "Start your plan",
    href: "/future-care-plan/start",
  },
  {
    icon: Users,
    title: "Siblings & Extended Family",
    desc: "You may become a primary caregiver one day. Understanding the plan now means you're ready when it matters most.",
    cta: "Join a circle",
    href: "/future-care-plan/start",
  },
  {
    icon: Building2,
    title: "Support Workers & Case Managers",
    desc: "Help the families you support create a plan that survives staff turnover and ensures continuity of care.",
    cta: "Support a family",
    href: "/future-care-plan/navigator",
  },
  {
    icon: BookOpen,
    title: "Organisations & Sponsors",
    desc: "Partner with Ability Village to make Future Care Planning accessible to every family, regardless of income.",
    cta: "Become a sponsor",
    href: "/future-care-plan/sponsor",
  },
];

const faqs = [
  {
    q: "Is this a legal document?",
    a: "No. The Future Care Plan is a practical planning tool, not a legal document. It does not replace a will, guardianship order, special needs trust, or other legal instruments. We strongly encourage you to work with a disability-specialist attorney for legal matters. The plan is designed to complement your legal documents, not replace them.",
  },
  {
    q: "Who can see my plan?",
    a: "Only you and the people you explicitly invite. You control exactly which sections each person can view. Ability Village staff cannot access the content of your plan. Your data is encrypted at rest and in transit.",
  },
  {
    q: "What if I don't finish it all at once?",
    a: "That's completely fine — and expected. The plan autosaves as you go. You can start with one section, come back next week, and continue where you left off. There's no deadline and no pressure.",
  },
  {
    q: "What is a Navigator?",
    a: "A Navigator is a trained volunteer or professional who can help you work through the plan if you feel stuck, overwhelmed, or unsure where to start. You can request a Navigator through the platform. Navigators do not make decisions for you — they guide and support the process.",
  },
  {
    q: "Is there a cost?",
    a: "The core Future Care Plan — assessment, plan builder, and circle of support — is free. Premium features such as document storage and PDF export may require a subscription in future. Families in financial hardship can apply for a sponsored account.",
  },
  {
    q: "What countries is this available in?",
    a: "The platform is available to families in the USA, Canada, the United Kingdom, and across Europe. Legal and financial sections include country-specific guidance for each region.",
  },
  {
    q: "Can I use this for an adult with a disability, not just a child?",
    a: "Absolutely. The platform is designed for people of all ages. Whether you're planning for a child, a young adult transitioning out of school, or an ageing parent with a disability, the framework applies.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function FutureCare() {
  const { isAuthenticated } = useAuth();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleStart = () => {
    if (isAuthenticated) {
      window.location.href = "/future-care-plan/start";
    } else {
      startLogin();
    }
  };

  return (
    <>
    <SEO title="Future Care Planning — Ability Village" description="Plan for your child's future care with guides on special needs trusts, guardianship, ABLE accounts, and Letter of Intent." url="/future-care" />
<div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 pt-[88px]">

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          className="relative overflow-hidden py-20 lg:py-28"
          style={{ background: "linear-gradient(135deg, oklch(0.16 0.06 240) 0%, oklch(0.22 0.08 220) 50%, oklch(0.18 0.07 260) 100%)" }}
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: "oklch(0.48 0.12 192)", transform: "translate(30%, -30%)" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10" style={{ background: "oklch(0.72 0.15 55)", transform: "translate(-30%, 30%)" }} />

          <div className="relative container max-w-5xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.5)", border: "1px solid oklch(0.48 0.12 192)" }}>
                Free Planning Tool
              </span>
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.3)", border: "1px solid oklch(0.72 0.15 55 / 0.5)" }}>
                USA · Canada · UK · Europe
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              What happens to your loved one{" "}
              <span style={{ color: "oklch(0.88 0.12 55)" }}>if something happens to you?</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-3xl leading-relaxed">
              The Future Care Plan helps families with disabled loved ones document everything a new caregiver would need to know — and identify the gaps before a crisis forces the issue.
            </p>
            <p className="text-base text-gray-400 mb-10 max-w-2xl">
              Free. Private. Guided. Built by and for the disability community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleStart}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                <Sparkles className="h-5 w-5" />
                Start Your Free Plan
              </button>
              <Link
                href="/future-care-plan/assessment"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "oklch(1 0 0 / 0.1)", color: "white", border: "1px solid oklch(1 0 0 / 0.3)" }}
              >
                <ClipboardList className="h-5 w-5" />
                Take the Readiness Assessment
              </Link>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-6 mt-10 text-sm text-gray-400">
              {["No credit card required", "Your data is private", "Takes 10 minutes to start", "Available in 4 countries"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4" style={{ color: "oklch(0.72 0.15 55)" }} />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── URGENCY BANNER ───────────────────────────────────────────────── */}
        <div style={{ backgroundColor: "oklch(0.95 0.04 55)" }} className="py-5 border-b border-orange-200">
          <div className="container max-w-5xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.65 0.15 55)" }} />
              <p className="text-sm" style={{ color: "oklch(0.35 0.08 55)" }}>
                <strong>Did you know?</strong> 72% of families with a disabled loved one have no written emergency plan. If you became unavailable today, would someone else know your loved one's communication method, medications, daily routine, and who to call?
              </p>
            </div>
          </div>
        </div>

        {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
          <div className="container max-w-5xl">
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px w-12 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.48 0.12 192)" }}>How It Works</span>
                <div className="h-px w-12 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Four steps to a complete plan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="text-5xl font-bold mb-4 leading-none" style={{ color: "oklch(0.93 0.02 240)", fontFamily: "'Playfair Display', serif" }}>
                      {step.num}
                    </div>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${step.color} / 0.12` }}>
                      <Icon className="h-5 w-5" style={{ color: step.color }} />
                    </div>
                    <h3 className="font-bold text-base mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>{step.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── WHAT'S INSIDE ────────────────────────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                  <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>What's Inside</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Eight sections. One complete picture.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Each section is guided with prompts and examples. You don't need to know what to write — we ask the right questions and you fill in what you know. Incomplete sections are flagged so you know exactly where the gaps are.
                </p>
                <button
                  onClick={handleStart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  Start building your plan <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {planSections.map(({ icon: Icon, title, desc, color }) => (
                  <div
                    key={title}
                    className="group p-4 rounded-xl border border-gray-100 hover:border-teal-200 hover:shadow-sm transition-all duration-200 cursor-default"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: `color-mix(in oklch, ${color} 15%, white)` }}>
                      <Icon className="h-4 w-4" style={{ color }} />
                    </div>
                    <h4 className="font-semibold text-sm mb-1" style={{ color: "oklch(0.22 0.06 240)" }}>{title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── WHO IT'S FOR ─────────────────────────────────────────────────── */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
          <div className="container max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Who is this for?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {audiences.map(({ icon: Icon, title, desc, cta, href }) => (
                <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-teal-100 flex flex-col">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                    <Icon className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed flex-1 mb-4">{desc}</p>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-150"
                    style={{ color: "oklch(0.48 0.12 192)" }}
                  >
                    {cta} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIAL STRIP ────────────────────────────────────────────── */}
        <section className="py-16" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container max-w-4xl text-center">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" style={{ color: "oklch(0.88 0.12 55)" }} />
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              "I've been meaning to write this all down for 12 years. The assessment showed me exactly what I was missing. I finished the health section in one evening and felt like I could breathe again."
            </blockquote>
            <p className="text-gray-400 text-sm">— Parent of a 19-year-old with autism and epilepsy, California</p>
          </div>
        </section>

        {/* ── SPONSOR SECTION ──────────────────────────────────────────────── */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="container max-w-5xl">
            <div className="flex flex-col md:flex-row items-center gap-8 p-8 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 55)" }}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="h-5 w-5" style={{ color: "oklch(0.65 0.15 55)" }} />
                  <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.65 0.15 55)" }}>For Organisations</span>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "oklch(0.22 0.06 240)", fontFamily: "'Playfair Display', serif" }}>
                  Sponsor access for families who need it most
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Partner with Ability Village to fund free premium accounts for families in financial hardship. Sponsors receive recognition, impact reports, and a direct connection to the community they serve. Your brand never appears in family plans.
                </p>
              </div>
              <div className="flex-shrink-0">
                <Link
                  href="/future-care-plan/sponsor"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 text-white"
                  style={{ backgroundColor: "oklch(0.65 0.15 55)" }}
                >
                  Become a Sponsor <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
          <div className="container max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-gray-100 overflow-hidden"
                >
                  <button
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left transition-colors duration-150 hover:bg-gray-50"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{faq.q}</span>
                    {openFaq === i
                      ? <ChevronUp className="h-4 w-4 flex-shrink-0 text-gray-400" />
                      : <ChevronDown className="h-4 w-4 flex-shrink-0 text-gray-400" />
                    }
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5">
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
        <section
          className="py-20"
          style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.38 0.12 220) 100%)" }}
        >
          <div className="container max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              The best time to start was yesterday.<br />The second best time is now.
            </h2>
            <p className="text-teal-100 mb-8 text-lg">
              It takes 10 minutes to start. It could take years off your worry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleStart}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
                style={{ backgroundColor: "oklch(0.88 0.12 55)", color: "oklch(0.22 0.06 240)" }}
              >
                <Sparkles className="h-5 w-5" />
                Start Your Free Plan
              </button>
              <Link
                href="/future-care-plan/navigator"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "oklch(1 0 0 / 0.15)", color: "white", border: "1px solid oklch(1 0 0 / 0.3)" }}
              >
                <Phone className="h-5 w-5" />
                Request a Navigator
              </Link>
            </div>
            <p className="text-teal-200 text-xs mt-6">
              Free to use · Private & secure · No credit card required
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </div>
    </>
  );
}
