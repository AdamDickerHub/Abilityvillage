/* Ability Village Header — Mega-menu navigation
 * Design: Deep teal nav, orange CTAs, Playfair Display logo, DM Sans nav items
 * Mega-menu panels: Conditions | Find Help | Community | Dentistry | Technology | Resources | About
 */
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import {
  Brain, Dna, Zap, Eye, HeartPulse, Shield, Activity, Stethoscope,
  Users, Heart, HandHeart, Baby, UserCheck, Star, Medal, Cpu,
  BookOpen, Calendar, LifeBuoy, Info, Mail, Globe, ChevronDown,
  Menu, X, Phone, Search, Smile, Home, Building2, Accessibility, Bookmark, DollarSign, ClipboardList, FileText, MessageCircle,
  User, LogOut
} from "lucide-react";
import { GraduationCap, MessageSquare, ArrowLeftRight, Wrench, ArrowRight } from "lucide-react";
import { Scale } from "lucide-react";
import CountrySelector from "./CountrySelector";
import SavedResourcesPanel from "./SavedResourcesPanel";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import LegacyLoginModal from "./LegacyLoginModal";

type MegaPanel = "conditions" | "findHelp" | "community" | "dentistry" | "technology" | "resources" | "futureCare" | "about" | null;

const conditionCategories = [
  { title: "Neurodevelopmental", icon: Brain, items: [
    ["Autism Spectrum Disorder", "/conditions/autism-spectrum-disorder"],
    ["ADHD", "/conditions/adhd"],
    ["Intellectual Disability", "/conditions/intellectual-disability"],
    ["Dyslexia", "/conditions/dyslexia"],
    ["Speech & Language Disorder", "/conditions/speech-language-disorders"],
  ]},
  { title: "Genetic & Chromosomal", icon: Dna, items: [
    ["Down Syndrome", "/conditions/down-syndrome"],
    ["Fragile X Syndrome", "/conditions/fragile-x-syndrome"],
    ["Rett Syndrome", "/conditions/rett-syndrome"],
    ["Prader-Willi Syndrome", "/conditions/prader-willi-syndrome"],
    ["Angelman Syndrome", "/conditions/angelman-syndrome"],
  ]},
  { title: "Neurological & Physical", icon: Zap, items: [
    ["Cerebral Palsy", "/conditions/cerebral-palsy"],
    ["Epilepsy", "/conditions/epilepsy"],
    ["Spina Bifida", "/conditions/spina-bifida"],
    ["Muscular Dystrophy", "/conditions/muscular-dystrophy"],
    ["Traumatic Brain Injury", "/conditions/traumatic-brain-injury"],
  ]},
  { title: "Sensory Impairments", icon: Eye, items: [
    ["Hearing Loss", "/conditions/hearing-loss"],
    ["Visual Impairment", "/conditions/visual-impairment"],
    ["Sensory Processing Disorder", "/conditions/sensory-processing-disorder"],
    ["Deafblindness", "/conditions/deafblindness"],
    ["Cerebral Visual Impairment", "/conditions/cerebral-visual-impairment"],
  ]},
  { title: "Mental & Behavioral Health", icon: HeartPulse, items: [
    ["Anxiety Disorder", "/conditions/anxiety-disorders"],
    ["OCD", "/conditions/ocd"],
    ["PTSD", "/conditions/ptsd"],
    ["Bipolar Disorder", "/conditions/bipolar-disorder"],
    ["Schizophrenia", "/conditions/schizophrenia"],
  ]},
  { title: "Chronic & Rare", icon: Shield, items: [
    ["Spinal Muscular Atrophy", "/conditions/spinal-muscular-atrophy"],
    ["Neurofibromatosis", "/conditions/neurofibromatosis"],
    ["Ehlers-Danlos Syndrome", "/conditions/ehlers-danlos-syndrome"],
    ["Rett Syndrome", "/conditions/rett-syndrome"],
    ["Tuberous Sclerosis", "/conditions/tuberous-sclerosis"],
  ]},
];

// ─── USER AVATAR MENU ────────────────────────────────────────────────────────
function UserAvatarMenu({ user, logout }: { user: { name?: string | null; email?: string | null; role?: string } | null; logout: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const firstName = user?.name?.split(" ")[0] ?? user?.email?.split("@")[0] ?? "Me";
  const initial = firstName[0]?.toUpperCase() ?? "U";

  // Close on outside click
  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-gray-200 hover:border-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.97_0.02_192)] transition-all duration-150 group"
        title={`Signed in as ${user?.name ?? user?.email ?? "you"}`}
      >
        {/* Avatar circle */}
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
        >
          {initial}
        </div>
        <span className="text-sm font-medium text-gray-700 group-hover:text-[oklch(0.48_0.12_192)] max-w-[80px] truncate hidden xl:block">
          {firstName}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-gray-400 group-hover:text-[oklch(0.48_0.12_192)] transition-transform duration-150" style={{ transform: open ? "rotate(180deg)" : "none" }} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden py-1.5">
          {/* User info */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="text-sm font-semibold text-gray-900 truncate">{user?.name ?? "My Account"}</div>
            {user?.email && <div className="text-xs text-gray-400 truncate">{user.email}</div>}
          </div>
          {/* Links */}
          <div className="py-1">
            {[
              { href: "/account", icon: User, label: "My Account" },
              { href: "/account", icon: Bookmark, label: "Saved Resources" },
              { href: "/toolkit", icon: Zap, label: "My Toolkit" },
              { href: "/my-listing", icon: Building2, label: "My Listing" },
            ].map(({ href, icon: Icon, label }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-[oklch(0.97_0.02_192)] hover:text-[oklch(0.48_0.12_192)] transition-colors"
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
              </Link>
            ))}
            {user?.role === "admin" && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-[oklch(0.97_0.02_192)] hover:text-[oklch(0.48_0.12_192)] transition-colors"
              >
                <Shield className="h-4 w-4 flex-shrink-0" />
                Admin Dashboard
              </Link>
            )}
          </div>
          {/* Sign out */}
          <div className="border-t border-gray-100 py-1">
            <button
              onClick={() => { setOpen(false); logout(); }}
              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="h-4 w-4 flex-shrink-0" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [activePanel, setActivePanel] = useState<MegaPanel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [savedPanelOpen, setSavedPanelOpen] = useState(false);
  const [legacyLoginOpen, setLegacyLoginOpen] = useState(false);
  const [location] = useLocation();
  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { bookmarks } = useBookmarksContext();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActivePanel(null);
    setMobileOpen(false);
  }, [location]);

  const openPanel = (panel: MegaPanel) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActivePanel(panel);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActivePanel(null), 150);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-xl shadow-md" : "bg-white shadow-sm"
        }`}
      >
        {/* Top bar — regions */}
        <div style={{ backgroundColor: "oklch(0.48 0.12 192)" }} className="text-white text-xs py-1.5">
          <div className="container flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-medium hidden sm:inline">AbilityVillage.com — Your Trusted Source</span>
              <CountrySelector />
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:988" className="flex items-center gap-1 hover:text-orange-200 transition-colors">
                <Phone className="h-3 w-3" />
                <span>Crisis: 988</span>
              </a>
              <Link href="/contact" className="hover:text-orange-200 transition-colors">Contact Us</Link>
            </div>
          </div>
        </div>

        {/* Main nav */}
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192), oklch(0.40 0.12 192))" }}
              >
                <Accessibility className="h-6 w-6" />
              </div>
              <div>
                <span className="font-bold text-lg leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <span style={{ color: "oklch(0.48 0.12 192)" }}>Ability</span>
                  <span style={{ color: "oklch(0.72 0.15 55)" }}>Village</span>
                </span>
                <div className="text-xs text-gray-500 leading-none -mt-0.5">Your trusted source for answers &amp; support</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {[
                { key: "conditions", label: "Conditions" },
                { key: "findHelp", label: "Find Help" },
                { key: "community", label: "Community" },
                { key: "resources", label: "Resources" },
                { key: "futureCare", label: "Plan Ahead" },
                { key: "about", label: "About" },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onMouseEnter={() => openPanel(key as MegaPanel)}
                  onMouseLeave={scheduleClose}
                  onClick={() => setActivePanel(activePanel === key ? null : key as MegaPanel)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    activePanel === key
                      ? "text-[oklch(0.48_0.12_192)] bg-[oklch(0.94_0.04_192)]"
                      : "text-gray-700 hover:text-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.96_0.02_192)]"
                  }`}
                >
                  {label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${activePanel === key ? "rotate-180" : ""}`} />
                </button>
              ))}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/blog"
                className="hidden lg:flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-lg text-gray-700 hover:text-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.96_0.02_192)] transition-all duration-150"
              >
                <BookOpen className="h-4 w-4" />
                Blog
              </Link>
              <Link
              href="/sponsors"
              className="hidden md:flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              <Star className="h-4 w-4" />
              Sponsors
            </Link>
            {/* Account / Auth buttons */}
              {isAuthenticated ? (
                <div className="hidden lg:flex items-center gap-1">
                  <UserAvatarMenu user={user} logout={logout} />
                </div>
              ) : (
                <div className="hidden lg:flex items-center gap-1">
                  <button
                    onClick={() => startLogin()}
                    className="flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg text-gray-700 hover:text-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.96_0.02_192)] transition-all duration-150"
                  >
                    <Users className="h-4 w-4" />
                    Sign In
                  </button>
                 <button
                   onClick={() => setLegacyLoginOpen(true)}
                   className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg text-[oklch(0.48_0.12_192)] border border-[oklch(0.48_0.12_192)]/30 hover:bg-[oklch(0.96_0.02_192)] transition-all duration-150 whitespace-nowrap"
                   title="Sign in with your specialneeds.help account"
                 >
                   specialneeds.help login
                 </button>
                </div>
              )}
              {/* Bookmarks button */}
              <button
                onClick={() => setSavedPanelOpen(true)}
                className="relative p-2 rounded-lg text-gray-700 hover:text-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.96_0.02_192)] transition-all duration-150"
                title="Saved Resources"
                aria-label="Open saved resources"
              >
                <Bookmark className="h-5 w-5" />
                {bookmarks.length > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-white text-[10px] font-bold flex items-center justify-center"
                    style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                  >
                    {bookmarks.length > 9 ? "9+" : bookmarks.length}
                  </span>
                )}
              </button>
              <button
                className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mega-menu panels */}
        {activePanel && (
          <div
            className="absolute left-0 right-0 top-full bg-white shadow-2xl border-t border-gray-100 z-40"
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="container py-8">
              {/* CONDITIONS PANEL */}
              {activePanel === "conditions" && (
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <Brain className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <h3 className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Browse by Condition</h3>
                    <span className="ml-2 text-xs px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>111+ Conditions</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {conditionCategories.map((cat) => (
                      <div key={cat.title}>
                        <div className="flex items-center gap-2 mb-3">
                          <cat.icon className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                          <span className="text-xs font-bold uppercase tracking-wide text-gray-500">{cat.title}</span>
                        </div>
                        <ul className="space-y-1.5">
                          {cat.items.map(([name, href]) => (
                            <li key={name}>
                              <Link href={href} className="text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{name}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <Link href="/conditions" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                      View all 111+ conditions →
                    </Link>
                  </div>
                </div>
              )}

              {/* FIND HELP PANEL */}
              {activePanel === "findHelp" && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Search className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Find Professionals</span>
                    </div>
                    <ul className="space-y-2">
                      {[["Healthcare Professionals", "/directory?type=healthcare"], ["Therapists & Counselors", "/directory?type=therapy"], ["Educators & Tutors", "/directory?type=education"], ["Advocates & Legal", "/directory?type=advocates"], ["Caregivers", "/directory?type=caregivers"], ["Social Workers", "/directory?type=social-work"]].map(([label, href]) => (
                        <li key={label}><Link href={href} className="text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Building2 className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Organizations</span>
                    </div>
                    <ul className="space-y-2">
                      {[["Non-Profits & Charities", "/directory?org=nonprofit"], ["Government Programs", "/directory?org=government"], ["Schools & Education", "/directory?org=education"], ["Support Groups", "/directory?org=support-groups"], ["Faith-Based Organizations", "/directory?org=faith"], ["Medical Centers", "/directory?org=medical"]].map(([label, href]) => (
                        <li key={label}><Link href={href} className="text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Globe className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <span className="text-xs font-bold uppercase tracking-wide text-gray-500">By Region</span>
                    </div>
                    <ul className="space-y-2">
                      {[["🇺🇸 United States", "/directory?region=usa"], ["🇨🇦 Canada", "/directory?region=canada"], ["🇬🇧 United Kingdom", "/directory?region=uk"], ["🇪🇺 Europe", "/directory?region=europe"], ["🌍 Africa", "/directory?region=africa"], ["🌎 South America", "/directory?region=south-america"], ["🌎 Central America", "/directory?region=central-america"], ["🏝️ Caribbean", "/directory?region=caribbean"], ["🌙 Middle East", "/directory?region=middle-east"], ["🌏 Asia-Pacific", "/directory?region=asia-pacific"], ["All Regions", "/directory"]].map(([label, href]) => (
                        <li key={label}><Link href={href} className="text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[oklch(0.96_0.04_192)] rounded-xl p-5">
                    <Search className="h-8 w-8 mb-3" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <h4 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Search the Directory</h4>
                    <p className="text-sm text-gray-600 mb-4">29,000+ professionals · 10,300+ organizations across 8 regions worldwide</p>
                    <Link href="/directory" className="btn-orange text-sm text-white px-4 py-2 rounded-lg font-semibold inline-block" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                      Search Now →
                    </Link>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Also Explore</p>
                      <ul className="space-y-1.5">
                        {[["💰 Funding & Grants Hub", "/funding"], ["🎓 Education Hub", "/education"], ["🏠 Housing Hub", "/housing"], ["📋 All Professionals", "/professionals"]].map(([label, href]) => (
                          <li key={label}><Link href={href} className="text-xs text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* COMMUNITY PANEL */}
              {activePanel === "community" && (
                <div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                    {/* Veterans Hub */}
                    <div>
                      <Link href="/veterans" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.45 0.12 260 / 0.15)" }}><Medal className="h-4 w-4" style={{ color: "oklch(0.45 0.12 260)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.45_0.12_260)] transition-colors">Veterans Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">
                        <li><Link href="/veterans/benefits-guide" className="text-xs font-semibold flex items-center gap-1" style={{ color: "oklch(0.45 0.12 260)" }}>⭐ Veterans Benefits Guide</Link></li>
                        {[["Mental Health", "/veterans/mental-health"], ["Benefits", "/veterans/benefits"], ["Housing", "/veterans/housing"], ["Transportation", "/veterans/transportation"], ["Employment", "/veterans/employment"], ["Legal", "/veterans/legal"], ["Women Veterans", "/veterans/women"], ["International", "/veterans/international"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.45_0.12_260)] transition-colors">{l}</Link></li>)}
                      </ul>
                    </div>
                    {/* Foster Care Hub */}
                    <div>
                      <Link href="/foster-care" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 30 / 0.15)" }}><Heart className="h-4 w-4" style={{ color: "oklch(0.55 0.15 30)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.55_0.15_30)] transition-colors">Foster Care Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["Becoming a Foster Parent", "/foster-care/parents"], ["Children with Disabilities", "/foster-care/children-disabilities"], ["Financial Support", "/foster-care/financial"], ["Legal Rights", "/foster-care/legal"], ["Aging Out", "/foster-care/transition"], ["Foster-to-Adopt", "/foster-care/adoption"], ["Agencies", "/foster-care/agencies"], ["International", "/foster-care/international"], ["Support & Respite", "/foster-care/support"], ["Trauma-Informed Parenting", "/foster-care/trauma"], ["Child Mental Health", "/foster-care/mental-health"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.55_0.15_30)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                    {/* Parents Hub */}
                    <div>
                      <Link href="/parents" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.15)" }}><Baby className="h-4 w-4" style={{ color: "oklch(0.55 0.15 140)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.55_0.15_140)] transition-colors">Parents Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["Newly Diagnosed", "/parents/newly-diagnosed"], ["School & IEP Rights", "/parents/school-rights"], ["Therapy Guide", "/parents/therapy"], ["Financial Resources", "/parents/financial"], ["Emotional Support", "/parents/emotional"], ["Sibling Support", "/parents/siblings"], ["Single Parents", "/parents/single-parents"], ["International", "/parents/international"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.55_0.15_140)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                    {/* Caregivers Hub */}
                    <div>
                      <Link href="/caregivers" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 200 / 0.15)" }}><HandHeart className="h-4 w-4" style={{ color: "oklch(0.55 0.15 200)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.55_0.15_200)] transition-colors">Caregivers Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["Family Caregiver Guide", "/caregivers/family"], ["Professional Caregivers", "/caregivers/professional"], ["Burnout & Self-Care", "/caregivers/burnout"], ["Respite Care", "/caregivers/respite"], ["Legal & Financial", "/caregivers/legal-financial"], ["Getting Paid", "/caregivers/paid-programs"], ["End of Life Care", "/caregivers/end-of-life"], ["International", "/caregivers/international"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.55_0.15_200)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                    {/* Self-Advocates Hub */}
                    <div>
                      <Link href="/self-advocates" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.15)" }}><UserCheck className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">Self-Advocates Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["Know Your Rights", "/self-advocates/rights"], ["Employment", "/self-advocates/employment"], ["Housing", "/self-advocates/housing"], ["Healthcare Decisions", "/self-advocates/healthcare"], ["Voting", "/self-advocates/voting"], ["College & Higher Ed", "/self-advocates/college"], ["International Rights", "/self-advocates/international"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                    {/* Advocates & Legal Hub */}
                    <div>
                      <Link href="/advocates" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.45 0.14 260 / 0.15)" }}><Scale className="h-4 w-4" style={{ color: "oklch(0.45 0.14 260)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.45_0.14_260)] transition-colors">Advocates & Legal</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["IEP Advocacy", "/advocates/iep"], ["ADA / 504 / IDEA", "/advocates/ada"], ["Employment Rights", "/advocates/employment"], ["Housing Rights", "/advocates/housing"], ["Legal Aid", "/advocates/legal-aid"], ["International Rights", "/advocates/international"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.45_0.14_260)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                    {/* Assistive Technology Hub */}
                    <div>
                      <Link href="/technology" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.50 0.14 192 / 0.15)" }}><Cpu className="h-4 w-4" style={{ color: "oklch(0.50 0.14 192)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.50_0.14_192)] transition-colors">Assistive Tech Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["AAC Devices", "/technology/aac"], ["Hearing Aids & Cochlear", "/technology/hearing"], ["Apps & Software", "/technology/apps"], ["Funding AT", "/technology/funding"], ["AT in Schools", "/technology/schools"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.50_0.14_192)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                   {/* Dentistry Hub */}
                    <div>
                      <Link href="/dentistry" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.60 0.15 200 / 0.15)" }}><Smile className="h-4 w-4" style={{ color: "oklch(0.60 0.15 200)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.60_0.15_200)] transition-colors">Dentistry Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["Sensory-Friendly Dentistry", "/dentistry/sensory-friendly"], ["Sedation Dentistry", "/dentistry/sedation"], ["Autism & Dentistry", "/dentistry/autism"], ["Dental Anxiety", "/dentistry/anxiety"], ["Insurance & Funding", "/dentistry/funding"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.60_0.15_200)] transition-colors">{l}</Link></li>)}</ul>
                      <ul className="space-y-1.5 pl-9">{[["Find a Sensory-Friendly Dentist", "/dentistry/sensory-friendly"], ["Sedation Dentistry", "/dentistry/sedation"], ["Oral Health by Condition", "/dentistry/oral-health"], ["Insurance & Funding", "/dentistry/insurance"], ["International Dental Care", "/dentistry/international"], ["Dentistry Resource Pack", "/dentistry/resource-pack"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.60_0.15_200)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                    {/* Housing Hub */}
                    <div>
                      <Link href="/housing" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.15 145 / 0.15)" }}><Home className="h-4 w-4" style={{ color: "oklch(0.48 0.15 145)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.48_0.15_145)] transition-colors">Housing Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["Section 8 & HUD", "/housing/section-8"], ["Supported Living", "/housing/supported-living"], ["Group Homes", "/housing/group-homes"], ["Aging Out of Foster Care", "/housing/aging-out"], ["Veterans Housing", "/housing/veterans"], ["Senior Housing", "/housing/senior"], ["Home Modifications", "/housing/modifications"], ["International Housing", "/housing/international"], ["✅ Provider Checklist", "/housing/provider-checklist"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.48_0.15_145)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                    {/* Funding Hub */}
                    <div>
                      <Link href="/funding" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.45 0.18 260 / 0.15)" }}><DollarSign className="h-4 w-4" style={{ color: "oklch(0.45 0.18 260)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.45_0.18_260)] transition-colors">Funding & Grants Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">
                        <li><Link href="/benefits-guide" className="text-xs font-semibold flex items-center gap-1" style={{ color: "oklch(0.45 0.18 260)" }}>⭐ Disability Benefits Guide</Link></li>
                        {[["Federal Benefits (SSI/SSDI)", "/funding/federal"], ["State-by-State (USA)", "/funding/states"], ["Medicaid Waivers", "/funding/waivers"], ["ABLE Accounts & Trusts", "/funding/able-trusts"], ["Grants Database", "/funding/grants"], ["Canada — Provinces", "/funding/canada"], ["UK & Europe", "/funding/uk-europe"], ["International", "/funding/international"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.45_0.18_260)] transition-colors">{l}</Link></li>)}
                      </ul>
                    </div>
                    {/* Education Hub */}
                    <div>
                      <Link href="/education" className="flex items-center gap-2 mb-3 group">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.18 260 / 0.15)" }}><GraduationCap className="h-4 w-4" style={{ color: "oklch(0.48 0.18 260)" }} /></div>
                        <span className="text-sm font-bold text-gray-900 group-hover:text-[oklch(0.48_0.18_260)] transition-colors">Education Hub</span>
                      </Link>
                      <ul className="space-y-1.5 pl-9">{[["Early Intervention (0–3)", "/education/early-intervention"], ["IEP Guide", "/education/iep"], ["504 Plans", "/education/504"], ["College & Higher Ed", "/education/college"], ["Vocational Training", "/education/vocational"], ["Homeschooling", "/education/homeschooling"], ["International Education", "/education/international"], ["📋 School Options Guide", "/education/school-options-guide"], ["✅ Questions to Ask a School", "/education/school-questions-checklist"], ["🩺 Questions to Ask a Therapist", "/education/therapist-questions-checklist"]].map(([l, h]) => <li key={l}><Link href={h} className="text-xs text-gray-600 hover:text-[oklch(0.48_0.18_260)] transition-colors">{l}</Link></li>)}</ul>
                    </div>
                  </div>
                  {/* Quick links bar at the bottom */}
                  <div className="border-t border-gray-100 pt-4 flex flex-wrap gap-4">
                    <Link href="/volunteers" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Star className="h-4 w-4" style={{ color: "oklch(0.55 0.15 140)" }} />Volunteers</Link>
                    <Link href="/events" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Calendar className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />Events & Conferences</Link>
                    <Link href="/support-groups" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Users className="h-4 w-4" style={{ color: "oklch(0.55 0.15 30)" }} />Support Groups</Link>
                    <Link href="/resources" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Globe className="h-4 w-4" style={{ color: "oklch(0.72 0.15 55)" }} />Community Resources</Link>
                    <Link href="/housing" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Home className="h-4 w-4" style={{ color: "oklch(0.48 0.15 145)" }} />Housing Hub</Link>
                    <Link href="/funding" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><DollarSign className="h-4 w-4" style={{ color: "oklch(0.45 0.18 260)" }} />Funding Hub</Link>
                    <Link href="/education" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><GraduationCap className="h-4 w-4" style={{ color: "oklch(0.48 0.18 260)" }} />Education Hub</Link>
                    <Link href="/get-involved" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Heart className="h-4 w-4" style={{ color: "oklch(0.65 0.15 10)" }} />Get Involved</Link>
                    <Link href="/community/ask" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><MessageSquare className="h-4 w-4" style={{ color: "oklch(0.55 0.15 260)" }} />Ask a Question</Link>
                    <Link href="/compare" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><ArrowLeftRight className="h-4 w-4" style={{ color: "oklch(0.55 0.15 140)" }} />Compare Conditions</Link>
                    <Link href="/toolkit" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Wrench className="h-4 w-4" style={{ color: "oklch(0.60 0.15 30)" }} />My Toolkit</Link>
                    <Link href="/benefits-calculator" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><DollarSign className="h-4 w-4" style={{ color: "oklch(0.72 0.15 55)" }} />Benefits Calculator</Link>
                    <Link href="/iep-prep" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><GraduationCap className="h-4 w-4" style={{ color: "oklch(0.48 0.18 260)" }} />IEP Prep Wizard</Link>
                    <Link href="/iep-analyzer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Star className="h-4 w-4" style={{ color: "oklch(0.72 0.15 55)" }} />Rate My IEP (AI)</Link>
                    <Link href="/es" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium">🇪🇸 Español</Link>
                    <Link href="/transition-timeline" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><ArrowRight className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />Transition Timeline</Link>
                  </div>
                </div>
              )}

              {/* DENTISTRY PANEL */}
              {activePanel === "dentistry" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Smile className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Inclusive Dentistry</span>
                    </div>
                    <ul className="space-y-2">
                      {[["Find a Special Needs Dentist", "/dentistry#find"], ["Pediatric Special Needs Dentistry", "/dentistry#pediatric"], ["Adult Disability Dentistry", "/dentistry#adult"], ["Sedation Dentistry", "/dentistry#sedation"], ["Sensory-Friendly Practices", "/dentistry#sensory-friendly"]].map(([label, href]) => (
                        <li key={label}><Link href={href as string} className="text-sm text-gray-600 hover:text-[oklch(0.60_0.15_200)] transition-colors">{label}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <BookOpen className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Resources</span>
                    </div>
                    <ul className="space-y-2">
                      {[["Preparing for a Dental Visit", "/dentistry#preparation"], ["Dental Anxiety Tips", "/dentistry#anxiety"], ["Insurance & Funding", "/dentistry#funding"], ["Oral Health Guides", "/dentistry#guides"], ["Dentist Training Programs", "/dentistry#training"]].map(([label, href]) => (
                        <li key={label}><Link href={href as string} className="text-sm text-gray-600 hover:text-[oklch(0.60_0.15_200)] transition-colors">{label}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl overflow-hidden relative" style={{ minHeight: 200 }}>
                    <img src="/manus-storage/section-dentistry_f5baa58d.jpg" alt="Inclusive dentistry" className="w-full h-full object-cover" style={{ minHeight: 200 }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                      <p className="text-white font-semibold text-sm">Every smile deserves expert, compassionate care</p>
                      <Link href="/dentistry" className="mt-2 text-xs text-orange-300 font-semibold">Explore Dentistry →</Link>
                    </div>
                  </div>
                </div>
              )}

              {/* TECHNOLOGY PANEL */}
              {activePanel === "technology" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Cpu className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Assistive Technology</span>
                    </div>
                    <ul className="space-y-2">
                      {[["AAC Devices & Communication", "/technology#aac"], ["Hearing Aids & Cochlear Implants", "/technology#hearing"], ["Vision Aids & Screen Readers", "/technology#vision"], ["Mobility & Adaptive Devices", "/technology#mobility"], ["Smart Home Accessibility", "/technology#smart-home"]].map(([label, href]) => (
                        <li key={label}><Link href={href} className="text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Activity className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Apps & Software</span>
                    </div>
                    <ul className="space-y-2">
                      {[["Communication Apps", "/technology#apps-communication"], ["Learning & Education Apps", "/technology#apps-education"], ["Behavior & Routine Apps", "/technology#apps-behavior"], ["Caregiver Management Tools", "/technology#apps-caregiver"], ["Telehealth Platforms", "/technology#telehealth"]].map(([label, href]) => (
                        <li key={label}><Link href={href} className="text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl overflow-hidden relative" style={{ minHeight: 200 }}>
                    <img src="/manus-storage/section-technology_8c889e01.jpg" alt="Assistive technology" className="w-full h-full object-cover" style={{ minHeight: 200 }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                      <p className="text-white font-semibold text-sm">Technology that empowers independence</p>
                      <Link href="/technology" className="mt-2 text-xs text-orange-300 font-semibold">Explore Technology →</Link>
                    </div>
                  </div>
                </div>
              )}

              {/* RESOURCES PANEL */}
              {activePanel === "resources" && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { icon: LifeBuoy, label: "Crisis Support", desc: "988 Lifeline, crisis resources, emergency contacts", href: "/crisis", color: "oklch(0.577 0.245 27.325)" },
                    { icon: BookOpen, label: "Guides & Playbooks", desc: "Step-by-step guides for navigating the system", href: "/resources#guides", color: "oklch(0.48 0.12 192)" },
                    { icon: Calendar, label: "Events & Conferences", desc: "Disability events, conferences, and webinars", href: "/events", color: "oklch(0.55 0.15 140)" },
                    { icon: DollarSign, label: "Funding & Grants Hub", desc: "SSI, SSDI, Medicaid waivers, state-by-state, ABLE accounts, grants database", href: "/funding", color: "oklch(0.45 0.18 260)" },
                    { icon: GraduationCap, label: "Education Hub", desc: "Early intervention, IEP, 504 plans, college, vocational training, homeschooling", href: "/education", color: "oklch(0.48 0.18 260)" },
                    { icon: DollarSign, label: "Grants & Financial Aid", desc: "National grants and financial assistance for autism families", href: "/grants", color: "oklch(0.55 0.15 140)" },
                    { icon: Heart, label: "Planning Ahead for Your Child", desc: "Legal protection, financial security, housing, and what to do when a parent can no longer provide care", href: "/planning-ahead", color: "oklch(0.55 0.15 10)" },
                    { icon: ClipboardList, label: "Future Planning Guide", desc: "SNT, Letter of Intent, guardianship, ABLE accounts, housing waitlists", href: "/future-planning", color: "oklch(0.48 0.12 260)" },
                    { icon: FileText, label: "Letter of Intent Builder", desc: "Step-by-step tool to create a printable Letter of Intent for your child's future caregivers", href: "/letter-of-intent", color: "oklch(0.55 0.15 192)" },
                    { icon: MessageCircle, label: "Speech Progress Tracker", desc: "Track word attempts and celebrate communication milestones for adults with profound autism", href: "/tools/speech-progress-tracker", color: "oklch(0.48 0.12 192)" },
                    { icon: Shield, label: "Legal & Rights", desc: "ADA, AODA, Equality Act, disability rights by country", href: "/resources#legal", color: "oklch(0.45 0.12 260)" },
                    { icon: Heart, label: "Spelling Communication", desc: "S2C, RPM, and spelling-to-type methods", href: "/resources#spelling", color: "oklch(0.60 0.15 30)" },
                    { icon: Globe, label: "Benefits by Country", desc: "Government benefits and programs by region", href: "/resources#benefits", color: "oklch(0.48 0.12 192)" },
                    { icon: Users, label: "Support Groups", desc: "Find local and online support communities", href: "/resources#support-groups", color: "oklch(0.72 0.15 55)" },
                    { icon: Info, label: "Printable Resources", desc: "Flyers, guides, and printable reference sheets", href: "/resources#printables", color: "oklch(0.65 0.15 10)" },
                  ].map(({ icon: Icon, label, desc, href, color }) => (
                    <Link key={label} href={href} className="group flex gap-3 p-4 rounded-xl hover:bg-gray-50 transition-all duration-200">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                        <Icon className="h-5 w-5" style={{ color }} />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</div>
                        <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* FUTURE CARE PLAN PANEL */}
              {activePanel === "futureCare" && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                      <Heart className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Plan Ahead</h3>
                      <p className="text-xs text-gray-500">Plan for today, tomorrow, and beyond — tools for every stage of the journey</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { icon: Activity, label: "Readiness Assessment", desc: "20-question assessment to gauge where you stand", href: "/future-care-plan/assessment", color: "oklch(0.48 0.12 192)" },
                      { icon: BookOpen, label: "Build Your Plan", desc: "8-section care plan builder with autosave", href: "/future-care-plan/start", color: "oklch(0.55 0.15 140)" },
                      { icon: Users, label: "Circle of Support", desc: "Manage your care team and support network", href: "/future-care-plan/circle", color: "oklch(0.60 0.15 30)" },
                      { icon: UserCheck, label: "Request a Navigator", desc: "Get matched with a care planning expert", href: "/future-care-plan/navigator", color: "oklch(0.72 0.15 55)" },
                      { icon: Search, label: "Track Your Request", desc: "Check the status of your Navigator request", href: "/future-care-plan/track", color: "oklch(0.55 0.12 30)" },
                      { icon: Heart, label: "When I'm Gone", desc: "A complete guide for parents planning for their child's care after their passing", href: "/planning-ahead", color: "oklch(0.65 0.15 10)" },
                      { icon: BookOpen, label: "Letter of Intent", desc: "Write a detailed letter guiding future caregivers about your loved one's needs", href: "/letter-of-intent", color: "oklch(0.55 0.15 260)" },
                      { icon: Activity, label: "Future Planning Guide", desc: "Long-term planning for housing, guardianship, finances, and independence", href: "/future-planning", color: "oklch(0.55 0.15 140)" },
                    ].map(({ icon: Icon, label, desc, href, color }) => (
                      <Link key={label} href={href} className="group flex gap-3 p-4 rounded-xl hover:bg-gray-50 transition-all duration-200">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                          <Icon className="h-5 w-5" style={{ color }} />
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</div>
                          <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <Link href="/future-care-plan" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                      Plan Ahead Hub →
                    </Link>
                    <span className="text-xs text-gray-400">Free for all families</span>
                  </div>
                </div>
              )}

              {/* ABOUT PANEL */}
              {activePanel === "about" && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { icon: Info, label: "About Ability Village", desc: "Our mission, story, and team", href: "/about" },
                    { icon: Globe, label: "Our Coverage", desc: "USA, Canada, UK & Europe regions", href: "/about#coverage" },
                    { icon: UserCheck, label: "Join the Directory", desc: "List your practice or organization", href: "/contact?type=join" },
                    { icon: Mail, label: "Contact Us", desc: "Get in touch with our team", href: "/contact" },
                    { icon: Heart, label: "Donate", desc: "Support our free community resource", href: "/contact?type=donate" },
                    { icon: Users, label: "Partner With Us", desc: "Sponsorship and partnership opportunities", href: "/contact?type=partner" },
                    { icon: BookOpen, label: "Press & Media", desc: "Media kit, press releases, and news", href: "/about#press" },
                    { icon: Shield, label: "Privacy & Terms", desc: "Our privacy policy and terms of use", href: "/about#legal" },
                  ].map(({ icon: Icon, label, desc, href }) => (
                    <Link key={label} href={href} className="group flex gap-3 p-4 rounded-xl hover:bg-gray-50 transition-all duration-200">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-[oklch(0.94_0.04_192)]">
                        <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{label}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white overflow-y-auto pt-32 px-4 pb-8 lg:hidden">
          <nav className="space-y-2">
            {[
              { href: "/", label: "Home", icon: Home },
              { href: "/conditions", label: "Conditions", icon: Brain },
              { href: "/directory", label: "Find Help / Directory", icon: Search },
              { href: "/parents", label: "Parents & Families", icon: Baby },
              { href: "/caregivers", label: "Caregivers", icon: HandHeart },
              { href: "/volunteers", label: "Volunteers", icon: Star },
              { href: "/veterans", label: "Veterans", icon: Medal },
              { href: "/veterans/mental-health", label: "  → Mental Health", icon: Medal },
              { href: "/veterans/benefits", label: "  → Benefits", icon: Medal },
              { href: "/veterans/housing", label: "  → Housing", icon: Medal },
              { href: "/veterans/transportation", label: "  → Transportation", icon: Medal },
              { href: "/veterans/employment", label: "  → Employment", icon: Medal },
              { href: "/veterans/legal", label: "  → Legal", icon: Medal },
              { href: "/veterans/women", label: "  → Women Veterans", icon: Medal },
              { href: "/foster-care", label: "Foster Care", icon: Heart },
              { href: "/foster-care/parents", label: "  → Becoming a Foster Parent", icon: Heart },
              { href: "/foster-care/children-disabilities", label: "  → Children with Disabilities", icon: Heart },
              { href: "/foster-care/financial", label: "  → Financial Support", icon: Heart },
              { href: "/foster-care/legal", label: "  → Legal Rights", icon: Heart },
              { href: "/foster-care/transition", label: "  → Aging Out", icon: Heart },
              { href: "/foster-care/support", label: "  → Support & Respite", icon: Heart },
              { href: "/foster-care/trauma", label: "  → Trauma-Informed Parenting", icon: Heart },
              { href: "/foster-care/mental-health", label: "  → Child Mental Health", icon: Heart },
              { href: "/parents/newly-diagnosed", label: "  → Newly Diagnosed", icon: Baby },
              { href: "/parents/school-rights", label: "  → School & IEP Rights", icon: Baby },
              { href: "/parents/therapy", label: "  → Therapy Guide", icon: Baby },
              { href: "/parents/financial", label: "  → Financial Resources", icon: Baby },
              { href: "/parents/emotional", label: "  → Emotional Support", icon: Baby },
              { href: "/caregivers/family", label: "  → Family Caregiver Guide", icon: HandHeart },
              { href: "/caregivers/burnout", label: "  → Burnout & Self-Care", icon: HandHeart },
              { href: "/caregivers/respite", label: "  → Respite Care", icon: HandHeart },
              { href: "/caregivers/legal-financial", label: "  → Legal & Financial", icon: HandHeart },
              { href: "/caregivers/paid-programs", label: "  → Getting Paid", icon: HandHeart },
              { href: "/self-advocates", label: "Self-Advocates", icon: UserCheck },
              { href: "/self-advocates/rights", label: "  → Know Your Rights", icon: UserCheck },
              { href: "/self-advocates/employment", label: "  → Employment", icon: UserCheck },
              { href: "/self-advocates/housing", label: "  → Housing", icon: UserCheck },
              { href: "/self-advocates/healthcare", label: "  → Healthcare Decisions", icon: UserCheck },
              { href: "/self-advocates/voting", label: "  → Voting", icon: UserCheck },
              { href: "/self-advocates/college", label: "  → College & Higher Ed", icon: UserCheck },
              { href: "/advocates", label: "Advocates & Legal", icon: Users },
              { href: "/advocates/iep", label: "  → IEP Advocacy", icon: Users },
              { href: "/advocates/ada", label: "  → ADA / 504 / IDEA", icon: Users },
              { href: "/advocates/employment", label: "  → Employment Rights", icon: Users },
              { href: "/advocates/housing", label: "  → Housing Rights", icon: Users },
              { href: "/advocates/legal-aid", label: "  → Legal Aid", icon: Users },
              { href: "/dentistry", label: "Dentistry", icon: Smile },
              { href: "/dentistry/sensory-friendly", label: "  → Sensory-Friendly", icon: Smile },
              { href: "/dentistry/sedation", label: "  → Sedation Dentistry", icon: Smile },
              { href: "/dentistry/autism", label: "  → Autism & Dentistry", icon: Smile },
              { href: "/technology", label: "Assistive Technology", icon: Cpu },
              { href: "/technology/aac", label: "  → AAC Devices", icon: Cpu },
              { href: "/technology/hearing", label: "  → Hearing Aids & Cochlear", icon: Cpu },
              { href: "/technology/apps", label: "  → Apps & Software", icon: Cpu },
              { href: "/technology/funding", label: "  → Funding AT", icon: Cpu },
              { href: "/technology/schools", label: "  → AT in Schools", icon: Cpu },
              { href: "/resources", label: "Resources", icon: BookOpen },
              { href: "/events", label: "Events & Conferences", icon: Calendar },
              { href: "/grants", label: "Grants & Financial Aid", icon: DollarSign },
              { href: "/planning-ahead", label: "Planning Ahead for Your Child", icon: ClipboardList },
              { href: "/future-planning", label: "Future Planning Guide", icon: ClipboardList },
              { href: "/letter-of-intent", label: "Letter of Intent Builder", icon: FileText },
              { href: "/tools/speech-progress-tracker", label: "Speech Progress Tracker", icon: MessageCircle },
              { href: "/future-care-plan", label: "Plan Ahead", icon: Heart },
              { href: "/future-care-plan/track", label: "Track Navigator Request", icon: Search },
              { href: "/blog", label: "Blog & News", icon: BookOpen },
              { href: "/crisis", label: "Crisis Support", icon: LifeBuoy },
              { href: "/about", label: "About Us", icon: Info },
              { href: "/contact", label: "Contact Us", icon: Mail },
            ].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-[oklch(0.94_0.04_192)] hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            ))}
           {/* Legacy login for specialneeds.help users */}
           {!isAuthenticated && (
             <button
               onClick={() => { setMobileOpen(false); setLegacyLoginOpen(true); }}
               className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors border border-[oklch(0.48_0.12_192)]/30 text-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.94_0.04_192)]"
             >
               <Users className="h-5 w-5" />
               Sign in with specialneeds.help account
             </button>
           )}

            {/* Saved Resources button in mobile menu */}
            <button
              onClick={() => { setMobileOpen(false); setSavedPanelOpen(true); }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors"
              style={{ color: "oklch(0.48 0.12 192)", backgroundColor: "oklch(0.94 0.04 192)" }}
            >
              <Bookmark className="h-5 w-5" />
              Saved Resources
              {bookmarks.length > 0 && (
                <span
                  className="ml-auto w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                >
                  {bookmarks.length > 9 ? "9+" : bookmarks.length}
                </span>
              )}
            </button>
          </nav>
        </div>
      )}

      {/* Overlay for mega-menu */}
      {activePanel && (
        <div
          className="fixed inset-0 z-30 bg-black/20"
          style={{ top: "calc(var(--header-height, 88px))" }}
          onMouseEnter={scheduleClose}
          onClick={() => setActivePanel(null)}
        />
      )}

      {/* Saved Resources Panel */}
      <SavedResourcesPanel open={savedPanelOpen} onClose={() => setSavedPanelOpen(false)} />

      {/* Legacy login modal for specialneeds.help users */}
      <LegacyLoginModal open={legacyLoginOpen} onOpenChange={setLegacyLoginOpen} />
    </>
  );
}
