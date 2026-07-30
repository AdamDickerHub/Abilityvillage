/**
 * Speech Progress Tracker — Public Landing Page
 * Route: /tools/speech-progress-tracker
 *
 * Tone: warm, grounded, dignity-first. No clinical jargon.
 * Audience: caregivers of adults with profound autism or complex communication needs.
 */

import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  BookOpen, ShieldCheck, Users, BarChart2, ArrowRight,
  CheckCircle, Heart, Lock, Download, Star, MessageCircle
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Track what you hear",
    desc: "Record word attempts in real time during natural interactions — at home, at work programs, or during meals. No special equipment needed.",
  },
  {
    icon: Heart,
    title: "Personally meaningful words",
    desc: "Add the words that matter most to your person — names of family members, favourite foods, activities. The tool centres their life, not a generic word list.",
  },
  {
    icon: BarChart2,
    title: "See patterns over time",
    desc: "A gentle progress dashboard shows which words are emerging, which are becoming more consistent, and how communication is changing across sessions.",
  },
  {
    icon: Users,
    title: "Share with your team",
    desc: "Generate a time-limited, view-only link to share observations with a speech-language pathologist, support worker, or school team — no account required for them.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    desc: "Your records are never indexed, never shared without your permission, and never used for research or advertising. You own your data.",
  },
  {
    icon: Download,
    title: "Export at any time",
    desc: "Download a plain-language summary of all observations — clearly labelled as family-reported, non-clinical notes — to bring to appointments.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Create a profile",
    desc: "Add the person you support. Include their communication methods, any AAC devices they use, and words that are personally meaningful to them.",
  },
  {
    step: "2",
    title: "Track a session",
    desc: "During a natural interaction, open the tracker and record what you hear. For each word attempt, note whether it was spontaneous or imitated, and how close it sounded.",
  },
  {
    step: "3",
    title: "Review and confirm",
    desc: "After the session, review your notes while the moment is fresh. Confirm, edit, or flag attempts you were unsure about. Only confirmed observations update the profile.",
  },
  {
    step: "4",
    title: "Practise and re-track",
    desc: "The tool suggests words to practise based on what's emerging. After practice, track again to see if the word is becoming more consistent.",
  },
];

const values = [
  "Every attempt counts — including 'not yet' and 'no attempt'",
  "Caregivers are the experts on the people they support",
  "Progress is not linear, and that is always OK",
  "This tool supports your observations — it does not replace a speech-language pathologist",
  "Adults with disabilities deserve the same dignity and privacy as anyone else",
];

export default function SpeechTrackerLanding() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">

        {/* ── HERO ── */}
        <section className="py-20 lg:py-28" style={{ backgroundColor: "oklch(0.97 0.02 80)" }}>
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                style={{ backgroundColor: "oklch(0.92 0.06 192)", color: "oklch(0.35 0.10 192)" }}>
                <Lock className="h-4 w-4" />
                Free · Private · No clinical training required
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Speech Progress Tracker
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed mb-4 max-w-2xl mx-auto">
                A private, dignity-first tool for caregivers tracking speech development in adults with profound autism or complex communication needs.
              </p>

              <p className="text-base text-gray-500 mb-10 max-w-xl mx-auto">
                Built for the people who know their person best — family caregivers, support workers, and the teams around them.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {isAuthenticated ? (
                  <Link href="/tools/speech-progress-tracker/dashboard"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    Go to My Tracker <ArrowRight className="h-5 w-5" />
                  </Link>
                ) : (
                  <button
                    onClick={() => startLogin()}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    Get started — it's free <ArrowRight className="h-5 w-5" />
                  </button>
                )}
                <a href="#how-it-works"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base border-2 transition-all duration-200 hover:-translate-y-0.5"
                  style={{ borderColor: "oklch(0.48 0.12 192)", color: "oklch(0.48 0.12 192)" }}>
                  See how it works
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHO IT'S FOR ── */}
        <section className="py-16 bg-white">
          <div className="container max-w-4xl mx-auto">
            <div className="rounded-2xl p-8 md:p-10 border"
              style={{ borderColor: "oklch(0.90 0.04 192)", backgroundColor: "oklch(0.97 0.02 192)" }}>
              <div className="flex items-start gap-4">
                <MessageCircle className="h-8 w-8 flex-shrink-0 mt-1" style={{ color: "oklch(0.48 0.12 192)" }} />
                <div>
                  <h2 className="text-xl font-bold mb-3" style={{ color: "oklch(0.22 0.06 240)" }}>
                    Who is this for?
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    This tool is designed for caregivers supporting <strong>adults with profound autism, intellectual disabilities, or complex communication needs</strong> — people who may use a small number of spoken words, AAC devices, sign language, or picture boards alongside or instead of speech.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    It is <strong>not</strong> a clinical tool and is not a replacement for a speech-language pathologist. It is a way for the people who know someone best to document what they observe, notice patterns over time, and share that information with professionals in a structured way.
                  </p>
                  <p className="text-gray-600 text-sm italic">
                    All records are clearly labelled as family-reported, non-clinical observations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
          <div className="container">
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>What it does</span>
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Everything you need to track progress
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                    <Icon className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="how-it-works" className="py-20 bg-white">
          <div className="container">
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>The workflow</span>
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                How it works
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                A simple four-step cycle designed to fit into real caregiving life — not a clinical protocol.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-6">
                {howItWorks.map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      {step}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-bold text-lg mb-1" style={{ color: "oklch(0.22 0.06 240)" }}>{title}</h3>
                      <p className="text-gray-600 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── VALUES ── */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container max-w-3xl mx-auto text-center">
            <Star className="h-10 w-10 mx-auto mb-6" style={{ color: "oklch(0.88 0.12 55)" }} />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our values
            </h2>
            <p className="text-gray-300 mb-10 text-lg">
              This tool was built around a set of principles that we believe matter deeply.
            </p>
            <div className="space-y-4 text-left">
              {values.map((value) => (
                <div key={value} className="flex items-start gap-4 bg-white/10 rounded-xl px-6 py-4">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.88 0.12 55)" }} />
                  <p className="text-white leading-relaxed">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRIVACY SECTION ── */}
        <section className="py-20 bg-white">
          <div className="container max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                <Lock className="h-8 w-8" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Privacy, seriously
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Your data is yours", desc: "Records are never sold, shared with advertisers, or used for research without your explicit consent." },
                { title: "No public indexing", desc: "Speech records are never publicly accessible. They cannot be found by search engines or other users." },
                { title: "You control sharing", desc: "Share links are time-limited, revocable, and require no account for the recipient. You can revoke access at any time." },
                { title: "Export and delete", desc: "You can export all your data at any time, and request full deletion of your records." },
              ].map(({ title, desc }) => (
                <div key={title} className="rounded-xl p-6 border" style={{ borderColor: "oklch(0.90 0.04 192)", backgroundColor: "oklch(0.98 0.02 192)" }}>
                  <h3 className="font-bold mb-2" style={{ color: "oklch(0.22 0.06 240)" }}>{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.97 0.02 80)" }}>
          <div className="container max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Start tracking today
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Free to use. No subscription. No clinical training required. Just a tool to help you notice and document what you already observe every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <Link href="/tools/speech-progress-tracker/dashboard"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  Go to My Tracker <ArrowRight className="h-5 w-5" />
                </Link>
              ) : (
                <button
                  onClick={() => startLogin()}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  Create a free account <ArrowRight className="h-5 w-5" />
                </button>
              )}
            </div>
            <p className="text-gray-400 text-sm mt-6">
              Already tracking?{" "}
              {isAuthenticated ? (
                <Link href="/tools/speech-progress-tracker/dashboard" className="underline" style={{ color: "oklch(0.48 0.12 192)" }}>
                  Go to your dashboard
                </Link>
              ) : (
                <button onClick={() => startLogin()} className="underline" style={{ color: "oklch(0.48 0.12 192)" }}>
                  Sign in
                </button>
              )}
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
