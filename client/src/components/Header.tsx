/* Ability Village Header — Mega-menu navigation
 * Design: Deep teal nav, orange CTAs, Playfair Display logo, DM Sans nav items
 * Mega-menu panels: Conditions | Find Help | Community | Dentistry | Technology | Resources | About
 */
import React, { useState, useEffect, useRef } from "react";
import { COMMUNITY_HUBS } from "@/data/communityHubs";
import { Link, useLocation } from "wouter";
import {
  Brain, Dna, Zap, Eye, HeartPulse, Shield, Activity, Stethoscope,
  Users, Heart, HandHeart, Baby, UserCheck, Star, Medal, Cpu, AlertTriangle,
  BookOpen, Calendar, LifeBuoy, Info, Mail, Globe, ChevronDown, Headphones,
  Menu, X, Phone, Search, Smile, Home, Building2, Accessibility, Bookmark, DollarSign, ClipboardList, FileText, MessageCircle,
  User, LogOut, Edit2, Sparkles, ShoppingBag, Compass, HeartHandshake
} from "lucide-react";
import { GraduationCap, MessageSquare, ArrowLeftRight, Wrench, ArrowRight } from "lucide-react";
import { Scale } from "lucide-react";
import CountrySelector from "./CountrySelector";
import MiddleEastMarker from "./MiddleEastMarker";
import SavedResourcesPanel from "./SavedResourcesPanel";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import HubVisualMark from "@/components/HubVisualMark";
import { getGroupedPublishedHubs } from "@shared/hubArchitecture";

type MegaPanel = "conditions" | "findHelp" | "community" | "supportHubs" | "dentistry" | "technology" | "resources" | "futureCare" | "about" | null;

const supportHubGroups = getGroupedPublishedHubs();

const mobileQuickPaths = [
  { href: "/start-with-your-situation", label: "Start here", icon: Sparkles },
  { href: "/directory?type=Professional", label: "Find support", icon: Search },
  { href: "/education/evaluations-assessments", label: "School & IEP", icon: GraduationCap },
  { href: "/benefits-guide", label: "Benefits", icon: DollarSign },
  { href: "/give", label: "Give", icon: Heart },
  { href: "/crisis", label: "Crisis support", icon: LifeBuoy },
  { href: "/magazine", label: "Magazine", icon: BookOpen },
];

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
              <>
                <Link href="/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-[oklch(0.97_0.02_192)] hover:text-[oklch(0.48_0.12_192)] transition-colors"><Shield className="h-4 w-4 flex-shrink-0" />Admin Dashboard</Link>
                <Link href="/admin/podcasts" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-[oklch(0.97_0.02_192)] hover:text-[oklch(0.48_0.12_192)] transition-colors"><Headphones className="h-4 w-4 flex-shrink-0" />Podcast Workspace</Link>
              </>
            )}
            {(user?.role === "admin" || user?.role === "editor") && (
              <Link
                href="/editors"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-[oklch(0.97_0.02_192)] hover:text-[oklch(0.48_0.12_192)] transition-colors"
              >
                <Edit2 className="h-4 w-4 flex-shrink-0" />
                Editor Workspace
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
  const [mobilePanelVisible, setMobilePanelVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [savedPanelOpen, setSavedPanelOpen] = useState(false);
  const [location] = useLocation();
  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { bookmarks } = useBookmarksContext();
  const { user, isAuthenticated, logout } = useAuth();
  const { data: cmsMainNavigation = [] } = trpc.cms.navigation.listPublic.useQuery({ menu: "main" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActivePanel(null);
    setMobileOpen(false);
    setMobilePanelVisible(false);
    if (mobileCloseTimer.current) clearTimeout(mobileCloseTimer.current);
  }, [location]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobileOpen]);

  useEffect(() => () => {
    if (mobileCloseTimer.current) clearTimeout(mobileCloseTimer.current);
  }, []);

  const openMobileMenu = () => {
    if (mobileCloseTimer.current) clearTimeout(mobileCloseTimer.current);
    setMobileOpen(true);
    setMobilePanelVisible(true);
  };

  const closeMobileMenu = () => {
    setMobilePanelVisible(false);
    if (mobileCloseTimer.current) clearTimeout(mobileCloseTimer.current);
    mobileCloseTimer.current = setTimeout(() => setMobileOpen(false), 220);
  };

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
        className={`fixed top-0 left-0 right-0 z-[220] transition-all duration-300 ${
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
          <div className="relative flex h-16 items-center justify-between gap-2">
            {/* Logo */}
            <Link href="/" className="flex min-w-0 flex-1 items-center gap-2.5 pr-14 lg:flex-none lg:gap-3 lg:pr-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192), oklch(0.40 0.12 192))" }}
              >
                <Accessibility className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <span className="block truncate font-bold text-base leading-tight sm:text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <span style={{ color: "oklch(0.48 0.12 192)" }}>Ability</span>
                  <span style={{ color: "oklch(0.72 0.15 55)" }}>Village</span>
                </span>
                <div className="hidden text-xs leading-none -mt-0.5 text-gray-500 sm:block">Your trusted source for answers &amp; support</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link href="/start-with-your-situation" className="px-3 py-2 text-sm font-bold text-[oklch(0.48_0.12_192)] transition hover:text-[oklch(0.34_0.11_192)] hover:underline">Start Here</Link>
              {[
                { key: "supportHubs", label: "Explore Our Hubs" },
                { key: "magazine", label: "Magazine", href: "/magazine" },
                { key: "getInvolved", label: "Get Involved", href: "/get-involved" },
                { key: "about", label: "About" },
              ].map(({ key, label, href }) => href ? (
                <Link key={key} href={href} className="px-3 py-2 text-sm font-medium text-gray-700 transition hover:text-[oklch(0.48_0.12_192)] hover:underline">{label}</Link>
              ) : (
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
              {cmsMainNavigation.map(item => (
                item.external ? (
                  <a key={`cms-${item.id}`} href={item.href} target="_blank" rel="noreferrer" className="px-3 py-2 text-sm font-medium text-gray-700 transition hover:text-[oklch(0.48_0.12_192)]">{item.label}</a>
                ) : (
                  <Link key={`cms-${item.id}`} href={item.href} className="px-3 py-2 text-sm font-medium text-gray-700 transition hover:text-[oklch(0.48_0.12_192)]">{item.label}</Link>
                )
              ))}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-3">
              <Link
                href="/directory"
                className="hidden lg:flex items-center gap-1.5 text-sm font-bold px-3 py-2 rounded-lg text-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.96_0.02_192)] transition-all duration-150"
              >
                <Search className="h-4 w-4" />
                Search
              </Link>
              <Link
              href="/give"
              className="hidden md:flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              <Heart className="h-4 w-4" />
              Support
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
                    aria-label="Sign in securely to Ability Village"
                    title="Sign in securely — Ability Village does not use a separate site password"
                  >
                    <Users className="h-4 w-4" />
                    Sign In
                  </button>
                  <a
                    href="https://manus.im/"
                    target="_blank"
                    rel="noreferrer"
                    className="hidden xl:inline-flex items-center px-2 py-2 text-xs font-semibold text-[oklch(0.48_0.12_192)] underline underline-offset-4 hover:text-[oklch(0.34_0.11_192)]"
                  >
                    New? Create account
                  </a>

                </div>
              )}
              {isAuthenticated ? (
                <Link
                  href="/account"
                  className="mr-14 inline-flex items-center gap-1.5 rounded-xl border border-teal-100 bg-teal-50 px-3 py-2 text-sm font-bold text-teal-800 shadow-sm transition-colors hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 lg:hidden"
                  aria-label="Open my account"
                >
                  <User className="h-4 w-4" />
                  <span>Account</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => startLogin()}
                  className="mr-14 inline-flex items-center gap-1.5 rounded-xl border border-teal-100 bg-teal-50 px-3 py-2 text-sm font-bold text-teal-800 shadow-sm transition-colors hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 lg:hidden"
                  aria-label="Sign in securely to Ability Village"
                  title="Sign in securely — Ability Village does not use a separate site password"
                >
                  <User className="h-4 w-4" />
                  <span>Sign In</span>
                </button>
              )}
              {/* Bookmarks button */}
              <button
                onClick={() => setSavedPanelOpen(true)}
                className="relative hidden rounded-lg p-2 text-gray-700 transition-all duration-150 hover:bg-[oklch(0.96_0.02_192)] hover:text-[oklch(0.48_0.12_192)] sm:inline-flex"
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
                    <span className="ml-2 text-xs px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>120+ Conditions</span>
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
                      View all 120+ conditions →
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
                      {[["Healthcare Professionals", "/directory?type=healthcare"], ["Therapists & Counselors", "/directory?type=therapy"], ["Educators & Tutors", "/directory?type=education"], ["Advocates & Legal", "/directory?type=advocates"], ["Caregivers", "/directory?type=caregivers"], ["Social Workers", "/directory?type=social-work"], ["Coaches & Life Coaches", "/professionals#coaches"]].map(([label, href]) => (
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
                      {[["🇺🇸 United States", "/directory?region=usa"], ["🇨🇦 Canada", "/directory?region=canada"], ["🇬🇧 United Kingdom", "/directory?region=uk"], ["🇪🇺 Europe", "/directory?region=europe"], ["🌍 Africa", "/directory?region=africa"], ["🌎 South America", "/directory?region=south-america"], ["🌎 Central America", "/directory?region=central-america"], ["🏝️ Caribbean", "/directory?region=caribbean"], ["Middle East", "/directory?region=middle-east", true], ["🌏 Asia-Pacific", "/directory?region=asia-pacific"], ["All Regions", "/directory"]].map(([label, href, usesCrescentStarMarker]) => (
                        <li key={String(label)}><Link href={String(href)} className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors">{usesCrescentStarMarker === true && <MiddleEastMarker className="h-4 w-4" />}{String(label)}</Link></li>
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
                        {[["💰 Funding & Grants Resource Hub", "/funding"], ["🎓 Education Resource Hub", "/education"], ["🏠 Housing Resource Hub", "/housing"], ["📋 All Professionals", "/professionals"]].map(([label, href]) => (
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
                  {/* Hub Grid — 4 columns × 3 rows = 12 hub cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-5">
                    {COMMUNITY_HUBS.map(({ icon: Icon, label, href, color, bg, links }) => (
                      <div key={label} className="rounded-xl border border-gray-100 bg-white p-3 hover:shadow-md transition-all duration-150 group">
                        <Link href={href} className="flex items-center gap-2 mb-2">
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: bg }}>
                            <Icon className="h-4 w-4" style={{ color }} />
                          </div>
                          <span className="text-sm font-bold text-gray-900 group-hover:underline leading-tight" style={{ color: "oklch(0.22 0.06 240)" }}>{label}</span>
                        </Link>
                        <ul className="space-y-1 pl-9">
                          {links.map(([lbl, lhref]) => (
                            <li key={lbl}><Link href={lhref} className="text-xs text-gray-500 hover:text-[oklch(0.48_0.12_192)] transition-colors leading-tight">{lbl}</Link></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  {/* Bottom quick links */}
                  <div className="border-t border-gray-100 pt-3 flex flex-wrap gap-4">
                    <Link href="/community/ask" className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><MessageSquare className="h-3.5 w-3.5" />Ask a Question</Link>
                    <Link href="/support-groups" className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Users className="h-3.5 w-3.5" />Support Groups</Link>
                    <Link href="/events" className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><Calendar className="h-3.5 w-3.5" />Events</Link>
                    <Link href="/compare" className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><ArrowLeftRight className="h-3.5 w-3.5" />Compare Conditions</Link>
                    <Link href="/resources/parent-library" className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"><BookOpen className="h-3.5 w-3.5" />Resource Library</Link>
                    <Link href="/benefits-guide" className="flex items-center gap-1.5 text-xs font-semibold transition-colors" style={{ color: "oklch(0.45 0.18 260)" }}><DollarSign className="h-3.5 w-3.5" />Benefits Guide</Link>
                  </div>
                </div>
              )}

              {/* SUPPORT HUBS PANEL */}
              {activePanel === "supportHubs" && (
                <div>
                  <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Organized around the next thing you need to do</p>
                      <h3 className="mt-1 text-xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Explore our hubs by life area</h3>
                      <p className="mt-1 max-w-2xl text-sm text-slate-600">Choose a broad life area, then start with a practical task. Existing guides and tools stay in their current public homes.</p>
                    </div>
                    <Link href="/hubs" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">
                      Open the Support Hubs directory <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                    {supportHubGroups.map((group) => (
                      <section key={group.id} aria-label={group.title} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                        <h4 className="text-sm font-bold text-slate-900">{group.title}</h4>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{group.description}</p>
                        <ul className="mt-3 space-y-2">
                          {group.hubs.map((hub) => (
                            <li key={hub.id}>
                                <Link href={hub.rootPath} className="flex items-center gap-2 text-sm font-semibold text-teal-800 underline decoration-teal-200 underline-offset-4 transition-colors hover:text-teal-950">
                                <HubVisualMark hubId={hub.id} size="sm" />{hub.title}
                                </Link>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-100 pt-4 text-sm font-semibold">
                    <Link href="/directory" className="inline-flex items-center gap-2 text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"><Search className="h-4 w-4" /> Search the directory</Link>
                    <Link href="/resources" className="inline-flex items-center gap-2 text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"><BookOpen className="h-4 w-4" /> Browse resources &amp; tools</Link>
                    <Link href="/start-with-your-situation" className="inline-flex items-center gap-2 text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"><Sparkles className="h-4 w-4" /> Start with my situation</Link>
                  </div>
                </div>
              )}

                            {/* RESOURCES PANEL */}
              {activePanel === "resources" && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      { icon: LifeBuoy, label: "Hub Crisis Support Guides", desc: "Hub-specific warning signs, safety plans, emergency contacts, and printable plans", href: "/crisis-support", color: "oklch(0.577 0.245 27.325)" },
                      { icon: Headphones, label: "Podcast Library", desc: "Source-linked disability, family, caregiving, and access conversations", href: "/podcasts", color: "oklch(0.48 0.12 192)" },
                      { icon: BookOpen, label: "Getting Started", desc: "A calm first path after a new diagnosis or change in support needs", href: "/guides/getting-started", color: "oklch(0.48 0.12 192)" },
                    { icon: Calendar, label: "Events & Conferences", desc: "Disability events, conferences, and webinars", href: "/events", color: "oklch(0.55 0.15 140)" },
                    { icon: DollarSign, label: "Funding & Grants Resource Hub", desc: "SSI, SSDI, Medicaid waivers, state-by-state, ABLE accounts, grants database", href: "/funding", color: "oklch(0.45 0.18 260)" },
                    { icon: GraduationCap, label: "Education Resource Hub", desc: "Early intervention, IEP, 504 plans, college, vocational training, homeschooling", href: "/education", color: "oklch(0.48 0.18 260)" },
                    { icon: DollarSign, label: "Grants & Financial Aid", desc: "National grants and financial assistance for autism families", href: "/grants", color: "oklch(0.55 0.15 140)" },
                    { icon: Heart, label: "Planning Ahead for Your Child", desc: "Legal protection, financial security, housing, and what to do when a parent can no longer provide care", href: "/planning-ahead", color: "oklch(0.55 0.15 10)" },
                    { icon: ClipboardList, label: "Future Planning Guide", desc: "SNT, Letter of Intent, guardianship, ABLE accounts, housing waitlists", href: "/future-planning", color: "oklch(0.48 0.12 260)" },
                    { icon: FileText, label: "Letter of Intent Builder", desc: "Step-by-step tool to create a printable Letter of Intent for your child's future caregivers", href: "/letter-of-intent", color: "oklch(0.55 0.15 192)" },
                    { icon: MessageCircle, label: "Speech Progress Tracker", desc: "Track word attempts and celebrate communication milestones for adults with profound autism", href: "/tools/speech-progress-tracker", color: "oklch(0.48 0.12 192)" },
                    { icon: Shield, label: "Legal & Rights", desc: "ADA, IDEA, Section 504, advocacy preparation, and official contact tools", href: "/advocates/legal-navigator", color: "oklch(0.45 0.12 260)" },
                    { icon: Heart, label: "Communication Choices", desc: "AAC, access, independent expression, and spelling-method questions", href: "/guides/communication-choices", color: "oklch(0.60 0.15 30)" },
                    { icon: Globe, label: "Benefits by Country", desc: "Government benefits and programs by region", href: "/resources#benefits", color: "oklch(0.48 0.12 192)" },
                    { icon: Users, label: "Support Groups", desc: "Find local and online support communities", href: "/resources#support-groups", color: "oklch(0.72 0.15 55)" },
                    { icon: Info, label: "Printable Resources", desc: "Flyers, guides, and printable reference sheets", href: "/resources#printables", color: "oklch(0.65 0.15 10)" },
                    { icon: ShoppingBag, label: "Ability Village Shirts", desc: "Wear an inclusion message and support community-centered work", href: "/shop", color: "oklch(0.72 0.15 55)" },
                    { icon: Globe, label: "Medical Tourism Resource Hub", desc: "Plan specialty care travel, access needs, records, costs, and aftercare", href: "/medical-tourism", color: "oklch(0.48 0.12 192)" },
                    { icon: Heart, label: "Men’s Health Resource Hub", desc: "Accessible care, wellbeing, life transitions, and safety-support pathways", href: "/mens-health", color: "oklch(0.46 0.13 235)" },
                    { icon: Heart, label: "Women’s Health Resource Hub", desc: "Accessible care, preventive health, autonomy, and safety-support pathways", href: "/womens-health", color: "oklch(0.58 0.15 345)" },
                    { icon: Globe, label: "Canada & UK Rights and Benefits", desc: "Country-specific official starting points for rights, benefits, tax, and support", href: "/guides/international-rights", color: "oklch(0.48 0.12 192)" },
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
        <button
          type="button"
          data-testid="mobile-menu-toggle"
          className="fixed z-[230] flex h-12 w-12 touch-manipulation items-center justify-center rounded-xl border border-teal-100 bg-teal-50 p-2 text-teal-800 shadow-lg transition-all duration-150 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 lg:hidden pointer-events-auto"
          style={{ top: "calc(env(safe-area-inset-top, 0px) + 0.75rem)", right: "max(0.75rem, env(safe-area-inset-right, 0px))" }}
          onClick={() => (mobileOpen ? closeMobileMenu() : openMobileMenu())}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          title={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`fixed inset-0 z-[200] overflow-y-auto bg-white px-4 pb-8 pt-[calc(env(safe-area-inset-top,0px)+4.75rem)] transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none lg:hidden ${mobilePanelVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
        >
          <nav className="space-y-2">
            <section aria-label="Account access" className="rounded-2xl border border-teal-100 bg-white p-3 shadow-sm">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="rounded-xl bg-teal-50 px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Signed in</p>
                    <p className="mt-1 truncate text-sm font-bold text-slate-900">{user?.name ?? user?.email ?? "My Account"}</p>
                  </div>
                  <Link href="/account" onClick={closeMobileMenu} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800">
                    <User className="h-4 w-4" /> My Account
                  </Link>
                  {user?.role === "admin" && (
                    <Link href="/admin" onClick={closeMobileMenu} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-bold text-teal-900 transition hover:bg-teal-100">
                      <Shield className="h-4 w-4" /> Admin Dashboard
                    </Link>
                  )}
                  {(user?.role === "admin" || user?.role === "editor") && (
                    <Link href="/editors" onClick={closeMobileMenu} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-bold text-teal-900 transition hover:bg-teal-100">
                      <Edit2 className="h-4 w-4" /> Editor Workspace
                    </Link>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Account</p>
                  <button type="button" onClick={() => { closeMobileMenu(); startLogin(); }} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800" aria-label="Sign in securely to Ability Village">
                    <User className="h-4 w-4" /> Sign In
                  </button>
                  <a href="https://manus.im/" target="_blank" rel="noreferrer" className="mt-3 block text-center text-sm font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950">New? Create a secure account</a>
                  <p className="px-1 text-xs leading-5 text-slate-500">Create a free account or sign in through our secure account service. Ability Village does not issue a separate site password. Signed-in visitors can save searches, favorite providers, and see distance from a ZIP or postal code.</p>
                </div>
              )}
            </section>
            <section aria-label="Popular support paths" className="rounded-2xl border border-teal-100 bg-teal-50 p-3">
              <p className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Popular paths</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {mobileQuickPaths.map(({ href, label, icon: Icon }) => (
                  <Link key={href} href={href} onClick={closeMobileMenu} className="flex min-h-12 items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-800 shadow-sm ring-1 ring-teal-100 transition hover:bg-teal-100">
                    <Icon className="h-4 w-4 text-teal-700" />{label}
                  </Link>
                ))}
              </div>
            </section>
            <details className="group rounded-2xl border border-slate-200 bg-white p-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-3 font-bold text-slate-800 hover:bg-slate-50">
                <span>Explore Our Hubs</span><ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-2 space-y-4 border-t border-slate-100 px-3 pb-3 pt-4">
                <Link href="/hubs" onClick={closeMobileMenu} className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">
                  Browse all Support Hubs <ArrowRight className="h-4 w-4" />
                </Link>
                {supportHubGroups.map((group) => (
                  <section key={group.id} aria-label={group.title}>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{group.title}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.hubs.map((hub) => (
                        <Link key={hub.id} href={hub.rootPath} onClick={closeMobileMenu} className="inline-flex items-center gap-1.5 rounded-full border border-teal-100 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-100">
                          <HubVisualMark hubId={hub.id} size="sm" />{hub.title}
                        </Link>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </details>
            <details className="group rounded-2xl border border-slate-200 bg-white p-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-3 font-bold text-slate-800 hover:bg-slate-50"><span>Browse all topics &amp; hubs</span><ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" /></summary>
              <div className="mt-2 space-y-1 border-t border-slate-100 pt-2">
              {[
                { href: "/", label: "Home", icon: Home },
                { href: "/start-with-your-situation", label: "Start Here", icon: Sparkles },
                { href: "/hubs", label: "Explore Our Hubs", icon: Compass },
                { href: "/magazine", label: "Magazine", icon: BookOpen },
                { href: "/get-involved", label: "Get Involved", icon: HeartHandshake },
                { href: "/conditions", label: "Conditions", icon: Brain },
                { href: "/directory", label: "Find Help / Directory", icon: Search },
                ...cmsMainNavigation.filter(item => !item.external).map(item => ({ href: item.href, label: item.label, icon: FileText })),
              { href: "/parents", label: "Parents & Families", icon: Baby },
              { href: "/caregivers", label: "Caregivers", icon: HandHeart },
              { href: "/volunteers", label: "Volunteers", icon: Star },
              { href: "/veterans", label: "Veterans", icon: Medal },
              { href: "/veterans/crisis-situations", label: "  → Crisis Situations", icon: AlertTriangle },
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
              { href: "/crisis-support", label: "Hub Crisis Support Guides", icon: AlertTriangle },
              { href: "/medical-tourism", label: "Medical Tourism Resource Hub", icon: Globe },
              { href: "/mens-health", label: "Men’s Health Resource Hub", icon: Heart },
              { href: "/mens-health/crisis-support", label: "  → Men’s Health Crisis Support", icon: AlertTriangle },
              { href: "/womens-health", label: "Women’s Health Resource Hub", icon: Heart },
              { href: "/womens-health/crisis-support", label: "  → Women’s Health Crisis Support", icon: AlertTriangle },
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
              { href: "/technology/vision", label: "  → Vision Technology", icon: Cpu },
              { href: "/technology/mobility", label: "  → Mobility & Daily Living", icon: Cpu },
              { href: "/technology/apps", label: "  → Apps & Software", icon: Cpu },
              { href: "/technology/funding", label: "  → Funding AT", icon: Cpu },
              { href: "/technology/schools", label: "  → AT in Schools", icon: Cpu },
              { href: "/resources", label: "Resources", icon: BookOpen },
              { href: "/guides/getting-started", label: "Getting Started", icon: Heart },
              { href: "/advocates/legal-navigator", label: "Legal & Advocacy Navigator", icon: Shield },
              { href: "/guides/taxes-credits-records", label: "Taxes, Credits & Records", icon: DollarSign },
              { href: "/guides/communication-choices", label: "Communication Choices", icon: MessageCircle },
              { href: "/medical-tourism", label: "Medical Tourism Resource Hub", icon: Globe },
              { href: "/guides/international-rights", label: "Canada & UK Rights and Benefits", icon: Globe },
              { href: "/guides/canada-benefits", label: "Canada Benefits by Province", icon: Globe },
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
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-[oklch(0.94_0.04_192)] hover:text-[oklch(0.48_0.12_192)] transition-colors font-medium"
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            ))}
              </div>
            </details>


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


    </>
  );
}
