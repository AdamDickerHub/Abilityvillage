/**
 * Get Involved — /get-involved
 * Ways to contribute to Ability Village: volunteer, donate, sponsor, partner, submit content.
 */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import {
  Heart, Users, Globe, BookOpen, Building2,
  ChevronRight, ExternalLink, Lightbulb, Shield, ShoppingBag, Sparkles
} from "lucide-react";
import SEO from "@/components/SEO";

const WAYS = [
  { icon: Users, title: "Volunteer", color: "oklch(0.48 0.12 192)", bg: "oklch(0.97 0.02 192)",
    desc: "Apply to share your time, lived experience, skills, or community connections. Every application is private and reviewed before the team follows up.",
    cta: "Apply to Volunteer", href: "/volunteers#volunteer-application" },
  { icon: BookOpen, title: "Submit Content", color: "oklch(0.55 0.15 140)", bg: "oklch(0.97 0.02 140)",
    desc: "Write a guide, share a resource, or suggest a condition page. Your expertise helps thousands of families navigate disability.",
    cta: "Submit Content", href: "/feature-requests" },
  { icon: Building2, title: "Submit an Organization", color: "oklch(0.72 0.15 55)", bg: "oklch(0.97 0.04 55)",
    desc: "Know an organization that should be listed? Submit it to our directory and help families in your region find the support they need.",
    cta: "Submit Organization", href: "/directory" },
  { icon: Lightbulb, title: "Request a Feature", color: "oklch(0.55 0.15 260)", bg: "oklch(0.97 0.02 260)",
    desc: "Have an idea that would make Ability Village more useful? Submit a feature request and help shape the platform.",
    cta: "Submit Feature Request", href: "/feature-requests" },
  { icon: Globe, title: "Translate", color: "oklch(0.60 0.15 200)", bg: "oklch(0.97 0.02 200)",
    desc: "Help translate Ability Village into Spanish, French, Portuguese, Arabic, or other languages to reach more families globally.",
    cta: "Contact Us to Translate", href: "mailto:translate@abilityvillage.com" },
  { icon: Shield, title: "Partner with Us", color: "oklch(0.65 0.15 10)", bg: "oklch(0.97 0.03 10)",
    desc: "Are you a disability organization, healthcare provider, or advocacy group? Partner with Ability Village to reach more families.",
    cta: "Explore Partnership", href: "mailto:partners@abilityvillage.com" },
];

export default function GetInvolvedPage() {
  return (
    <>
    <SEO title="Get Involved — Ability Village" description="Volunteer, donate, and get involved with disability advocacy and support." url="/get-involved" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-14" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <Heart className="h-5 w-5 text-red-400" />
                <span className="text-red-300 text-sm font-semibold uppercase tracking-widest">Get Involved</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Help Build a Better World for People with Disabilities
              </h1>
              <p className="text-gray-300 text-lg">
                Ability Village is a community-driven platform. Every contribution — from submitting an organization to translating a page — helps a family somewhere in the world find the support they need.
              </p>
            </div>
          </div>
        </section>

        <div className="container py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {WAYS.map(way => {
              const Icon = way.icon;
              const isExternal = way.href.startsWith("mailto:");
              return (
                <div key={way.title} className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 flex flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl mb-4" style={{ backgroundColor: way.bg }}>
                    <Icon className="h-6 w-6" style={{ color: way.color }} />
                  </div>
                  <h2 className="font-bold text-gray-900 text-lg mb-2">{way.title}</h2>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{way.desc}</p>
                  {isExternal ? (
                    <a href={way.href} className="inline-flex items-center gap-2 text-sm font-semibold transition-colors" style={{ color: way.color }}>
                      {way.cta} <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link href={way.href} className="inline-flex items-center gap-2 text-sm font-semibold transition-colors group-hover:gap-3" style={{ color: way.color }}>
                      {way.cta} <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          <section className="mb-12 overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm" aria-labelledby="merchandise-support-heading">
            <div className="grid gap-0 lg:grid-cols-[1fr_1.15fr]">
              <div className="flex min-h-[260px] flex-col justify-center bg-[linear-gradient(135deg,oklch(0.22_0.06_240),oklch(0.42_0.13_192))] p-8 text-white">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-200">Support through merchandise</p>
                <h2 id="merchandise-support-heading" className="mt-2 text-3xl font-bold leading-tight md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Wear the message and help fund free support.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  Shirt purchases happen on Polar Magic Designs, so Ability Village does not collect payment, size, shipping, or order information.
                </p>
              </div>

              <div className="p-8">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-orange-50 p-4">
                    <Sparkles className="mb-3 h-5 w-5 text-orange-600" aria-hidden="true" />
                    <h3 className="font-bold text-gray-900">What is donated</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">The Ability Village shirt listing states that <strong>$2.00 from every shirt sold</strong> is donated to Ability Village.</p>
                  </div>
                  <div className="rounded-2xl bg-teal-50 p-4">
                    <BookOpen className="mb-3 h-5 w-5 text-teal-700" aria-hidden="true" />
                    <h3 className="font-bold text-gray-900">What it supports</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">Those contributions help keep free guides, tools, hub resources, and directory-improvement work available to families and self-advocates.</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <Shield className="mb-3 h-5 w-5 text-slate-700" aria-hidden="true" />
                    <h3 className="font-bold text-gray-900">What to expect</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">Review the external store page for current colors, sizes, shipping, and return details before ordering.</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link href="/shop" className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    View Ability Village shirts <ChevronRight className="h-4 w-4" />
                  </Link>
                  <p className="text-xs leading-relaxed text-gray-500">Merchandise support is optional and never affects access to free Ability Village resources.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Mission statement */}
          <div className="rounded-2xl border border-teal-100 bg-teal-50 p-8 text-center max-w-3xl mx-auto">
            <Heart className="h-10 w-10 text-teal-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ability Village exists to ensure that every family navigating disability — regardless of where they live, what language they speak, or how much money they have — can find the professionals, organizations, and resources they need.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We cover the USA, Canada, UK, Europe, Central America, the Caribbean, the Middle East, Africa, Asia-Pacific, and South America — and we're growing every day with the help of contributors like you.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
