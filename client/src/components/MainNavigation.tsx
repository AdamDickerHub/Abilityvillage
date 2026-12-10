import { lazy, Suspense, useEffect, useRef, useState, type AnchorHTMLAttributes } from "react";
import { Link, useLocation } from "wouter";
import {
  Accessibility,
  ArrowRight,
  Bookmark,
  ChevronDown,
  CircleHelp,
  Compass,
  HeartHandshake,
  LifeBuoy,
  LogOut,
  Menu,
  Search,
  User,
  X,
} from "lucide-react";
import CountrySelector from "./CountrySelector";
const SavedResourcesPanel = lazy(() => import("./SavedResourcesPanel"));
import HubVisualMark from "./HubVisualMark";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import {
  getPrioritizedHubGroups,
  LEADING_HUB_KEY,
} from "@shared/hubNavigation";

type OpenPanel = "hubs" | "about" | null;

const hubGroups = getPrioritizedHubGroups();
const totalHubCount = hubGroups.reduce(
  (total, group) => total + group.hubs.length,
  0
);
// The leading hub appears first, once; New Roots is an ordinary grouped entry.
const groupedMenuHubs = hubGroups.map(group => ({
  ...group,
  hubs: group.hubs.filter(hub => hub.id !== LEADING_HUB_KEY),
}));

const aboutLinks = [
  { label: "About Ability Village", href: "/about" },
  { label: "Our fact sheet", href: "/about/fact-sheet" },
  { label: "Resource standards", href: "/resource-standards" },
  { label: "Accessibility & policies", href: "/about#legal" },
  { label: "Contact", href: "/contact" },
];

const primaryLinks = [
  { label: "Start Here", href: "/start-with-your-situation", emphasized: true },
  { label: "Conditions A–Z", href: "/conditions", emphasized: false },
  { label: "Resources & Tools", href: "/resources", emphasized: false },
  { label: "Magazine", href: "/magazine", emphasized: false },
  { label: "Get Involved", href: "/get-involved", emphasized: false },
] as const;

function MainSiteLink({
  href = "/",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const target = href.startsWith("/")
    ? `https://abilityvillage.com${href}`
    : href;
  return <a {...props} href={target} />;
}

export default function MainNavigation({
  hubMode = false,
}: { hubMode?: boolean } = {}) {
  const NavLink = hubMode ? MainSiteLink : Link;
  const drawer = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [savedPanelOpen, setSavedPanelOpen] = useState(false);
  const [savedPanelLoaded, setSavedPanelLoaded] = useState(false);
  useEffect(() => { if (savedPanelOpen) setSavedPanelLoaded(true); }, [savedPanelOpen]);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [location] = useLocation();
  const { bookmarks } = useBookmarksContext();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenPanel(null);
    setMobileOpen(false);
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, [location]);

  useEffect(() => {
    if (!openPanel) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpenPanel(null);
      document.querySelector<HTMLButtonElement>(`button[aria-controls="header-${openPanel}-panel"]`)?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [openPanel]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        menuToggle.current?.focus();
      }
      if (event.key === "Tab") {
        const controls = Array.from(
          drawer.current?.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled]), summary"
          ) ?? []
        ).filter(el => el.getClientRects().length > 0);
        const first = controls[0],
          last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [mobileOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    []
  );

  useEffect(() => {
    if (hubMode && (mobileOpen || openPanel))
      window.dispatchEvent(new Event("ability-main-menu-open"));
  }, [hubMode, mobileOpen, openPanel]);
  useEffect(() => {
    const close = () => {
      setMobileOpen(false);
      setOpenPanel(null);
    };
    window.addEventListener("ability-hub-menu-open", close);
    return () => window.removeEventListener("ability-hub-menu-open", close);
  }, []);

  const openMenuPanel = (panel: Exclude<OpenPanel, null>) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenPanel(panel);
  };

  const schedulePanelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenPanel(null), 140);
  };

  const cancelPanelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    menuToggle.current?.focus();
  };

  return (
    <>
      <header
        data-testid={hubMode ? "ability-main-menu" : "ability-main-header"}
        className={`fixed inset-x-0 top-0 ${hubMode ? "z-[225]" : "z-[220]"} transition-all duration-300 ${scrolled ? "bg-white/95 shadow-md backdrop-blur-xl" : "bg-white shadow-sm"}`}
      >
        {!hubMode && (
          <div className="bg-[oklch(0.48_0.12_192)] py-1.5 text-xs text-white">
            <div className="container flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="hidden font-medium sm:inline">
                  AbilityVillage.com
                </span>
                <CountrySelector />
              </div>
              <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                <NavLink
                  href="/crisis-support"
                  className="inline-flex items-center gap-1 font-semibold transition-colors hover:text-orange-100"
                >
                  <LifeBuoy className="h-3.5 w-3.5" /> Urgent support
                </NavLink>
                <NavLink
                  href="/contact"
                  className="transition-colors hover:text-orange-100"
                >
                  Contact
                </NavLink>
              </div>
            </div>
          </div>
        )}
        <div className="container 2xl:max-w-[1440px]">
          <div
            className={`relative flex ${hubMode ? "h-14" : "h-16"} items-center justify-between gap-2`}
          >
            <NavLink
              href="/"
              className="flex min-w-0 items-center gap-2.5 pr-2 lg:flex-none lg:gap-3"
              data-testid="main-logo-link"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,oklch(0.48_0.12_192),oklch(0.40_0.12_192))] text-white">
                <Accessibility aria-hidden="true" className="h-6 w-6" />
              </span>
              <span className="min-w-0">
                <span
                  className="block truncate font-bold text-base leading-tight sm:text-lg"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <span className="text-[oklch(0.48_0.12_192)]">Ability</span>
                  <span className="text-[#a94d00]">Village</span>
                </span>
                <span
                  className={
                    hubMode
                      ? "hidden"
                      : "hidden text-xs leading-none text-slate-600 sm:block"
                  }
                >
                  Answers, resources & support
                </span>
              </span>
              <span className="sr-only"> — Home</span>
            </NavLink>

            <nav
              aria-label="Primary navigation"
              className="hidden shrink-0 items-center gap-0.5 xl:flex"
            >
              {hubMode && (
                <NavLink
                  href="/"
                  className="inline-flex min-h-11 items-center rounded-lg px-2 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50"
                >
                  Home
                </NavLink>
              )}
              <NavLink
                href="/start-with-your-situation"
                className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-50 hover:text-teal-950"
              >
                Start Here
              </NavLink>
              <div
                className="inline-flex items-center"
                onMouseEnter={() => openMenuPanel("hubs")}
                onMouseLeave={schedulePanelClose}
              >
                <button
                  type="button"
                  aria-expanded={openPanel === "hubs"}
                  aria-controls="header-hubs-panel"
                  onClick={() => openMenuPanel("hubs")}
                  className={`inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 ${openPanel === "hubs" ? "bg-teal-50 text-teal-900" : "text-slate-700 hover:bg-slate-50 hover:text-teal-900"}`}
                >
                  Hubs
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 transition-transform ${openPanel === "hubs" ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
              {primaryLinks.slice(1).map(item => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-teal-900"
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                aria-expanded={openPanel === "about"}
                aria-controls="header-about-panel"
                onMouseEnter={() => openMenuPanel("about")}
                onMouseLeave={schedulePanelClose}
                onClick={() => openMenuPanel("about")}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium transition-colors ${openPanel === "about" ? "bg-teal-50 text-teal-900" : "text-slate-700 hover:bg-slate-50 hover:text-teal-900"}`}
              >
                About{" "}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${openPanel === "about" ? "rotate-180" : ""}`}
                />
              </button>
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
              <NavLink
                href="/directory"
                className="hidden min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-50 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 xl:inline-flex"
              >
                <Search aria-hidden="true" className="h-4 w-4" />
                <span>Directory</span>
              </NavLink>
              <button
                type="button"
                onClick={() => setSavedPanelOpen(true)}
                className="relative hidden rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-teal-900 sm:inline-flex"
                aria-label="Open saved resources"
                title="Saved Resources"
              >
                <Bookmark className="h-5 w-5" />
                {bookmarks.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[oklch(0.72_0.15_55)] px-1 text-[10px] font-bold text-white">
                    {bookmarks.length > 9 ? "9+" : bookmarks.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                ref={menuToggle}
                onClick={() => setMobileOpen(true)}
                className="inline-flex rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-teal-900 xl:hidden"
                aria-expanded={mobileOpen}
                aria-controls="mobile-primary-navigation"
                aria-label="Open main menu"
                data-testid="mobile-menu-toggle"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {openPanel && (
          <div
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-88px)] overflow-y-auto border-t border-slate-100 bg-white shadow-2xl"
            onMouseEnter={cancelPanelClose}
            onMouseLeave={schedulePanelClose}
          >
            <div className="container py-6">
              {openPanel === "hubs" ? (
                <section id="header-hubs-panel" aria-label="Explore Our Hubs">
                  <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">
                        Explore Our Hubs
                      </p>
                      <h2
                        className="mt-1 text-xl font-bold text-slate-950"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        Choose a life area, then explore at your own pace.
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      <NavLink
                        href="/hubs"
                        className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"
                      >
                        Browse all {totalHubCount} hubs{" "}
                        <ArrowRight className="h-4 w-4" />
                      </NavLink>
                    </div>
                  </div>
                  <NavLink
                    href="/self-advocates"
                    data-testid="header-neurodiversity-feature"
                    aria-label="Neurodivergent Adults & Self-Advocacy"
                    className="mt-5 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-[linear-gradient(105deg,#fffbeb,#ecfdf5)] px-5 py-4 text-left shadow-sm transition-colors hover:border-teal-300 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-teal-800">
                        Neurodivergent Adults &amp; Self-Advocacy
                      </span>
                      <span className="mt-1 block text-base font-bold text-slate-950">
                        Your voice. Your needs. Your next step.
                      </span>
                      <span className="mt-1 block text-sm leading-5 text-slate-600">
                        Self-advocacy, accommodations, independent living, and
                        peer connection.
                      </span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">
                      Explore Neurodiversity <ArrowRight className="h-4 w-4" />
                    </span>
                  </NavLink>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                    {groupedMenuHubs.map(group => (
                      <section
                        key={group.id}
                        aria-label={group.title}
                        className="rounded-xl bg-slate-50 p-4"
                      >
                        <h3 className="text-sm font-bold text-slate-900">
                          {group.title}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {group.hubs.map(hub => (
                            <li key={hub.id}>
                              <NavLink
                                href={hub.rootPath}
                                className="flex items-center gap-2 text-sm font-semibold text-teal-800 underline decoration-teal-200 underline-offset-4 hover:text-teal-950"
                              >
                                <HubVisualMark hubId={hub.id} size="sm" />
                                {hub.title}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </section>
              ) : (
                <section
                  id="header-about-panel"
                  aria-label="About Ability Village"
                  className="max-w-3xl"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">
                    About Ability Village
                  </p>
                  <h2
                    className="mt-1 text-xl font-bold text-slate-950"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    How we share trustworthy, practical information.
                  </h2>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {aboutLinks.map(item => (
                      <NavLink
                        key={item.href}
                        href={item.href}
                        className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-950"
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    {isAuthenticated ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <NavLink
                          href="/account"
                          className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"
                        >
                          <User className="h-4 w-4" />{" "}
                          {user?.name ? `Account: ${user.name}` : "My account"}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => logout()}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950"
                        >
                          <LogOut className="h-4 w-4" /> Sign out
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-3">
                        <NavLink
                          href="/signup"
                          className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"
                        >
                          <User className="h-4 w-4" /> Join Ability Village
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => startLogin()}
                          className="text-sm font-semibold text-slate-600 hover:text-slate-950"
                        >
                          Sign in to saved resources
                        </button>
                      </div>
                    )}
                  </div>
                </section>
              )}
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div
          id="mobile-primary-navigation"
          className="fixed inset-0 z-[230] bg-slate-950/40 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          onClick={closeMobileMenu}
        >
          <aside
            ref={drawer}
            className="ml-auto flex h-full w-full max-w-md flex-col overflow-y-auto bg-white shadow-2xl"
            onClick={event => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <span
                className="font-bold text-slate-950"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Ability Village
              </span>
              <button
                type="button"
                onClick={closeMobileMenu}
                className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
                aria-label="Close main menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav
              className="space-y-1 px-5 py-5"
              aria-label="Mobile primary navigation"
            >
              {hubMode && (
                <NavLink
                  href="/"
                  onClick={closeMobileMenu}
                  className="block min-h-11 rounded-xl px-4 py-3 text-base font-bold text-teal-800"
                >
                  Home
                </NavLink>
              )}
              {primaryLinks.map(item => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={`block rounded-xl px-4 py-3 text-base font-bold ${item.emphasized ? "bg-teal-700 text-white" : "text-slate-800 hover:bg-slate-50"}`}
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                href="/hubs"
                onClick={closeMobileMenu}
                className="block rounded-xl px-4 py-3 text-base font-bold text-slate-800 hover:bg-slate-50"
              >
                Hubs
              </NavLink>
              <NavLink
                href="/directory"
                onClick={closeMobileMenu}
                className="flex min-h-11 items-center gap-3 rounded-xl bg-teal-50 px-4 py-3 text-base font-bold text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                <Search aria-hidden="true" className="h-4 w-4 shrink-0" /> Directory
              </NavLink>
              <NavLink
                href="/self-advocates"
                onClick={closeMobileMenu}
                data-testid="mobile-neurodiversity-feature"
                aria-label="Neurodivergent Adults & Self-Advocacy"
                className="block rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-slate-950 transition-colors hover:border-teal-300 hover:bg-teal-50"
              >
                <span className="block text-base font-bold">
                  Neurodivergent Adults &amp; Self-Advocacy
                </span>
                <span className="mt-1 block text-sm leading-5 text-slate-600">
                  Self-advocacy, accommodations, and everyday support
                </span>
              </NavLink>
              <details className="rounded-xl border border-slate-200 px-4 py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between text-base font-bold text-slate-800">
                  Browse hubs by life area <ChevronDown className="h-4 w-4" />
                </summary>
                <div className="mt-4 space-y-4">
                  {groupedMenuHubs.map(group => (
                    <section key={group.id}>
                      <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                        {group.title}
                      </h2>
                      <ul className="mt-2 space-y-2">
                        {group.hubs.map(hub => (
                          <li key={hub.id}>
                            <NavLink
                              href={hub.rootPath}
                              onClick={closeMobileMenu}
                              className="flex items-center gap-2 text-sm font-semibold text-teal-800"
                            >
                              <HubVisualMark hubId={hub.id} size="sm" />
                              {hub.title}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                  <NavLink
                    href="/hubs"
                    onClick={closeMobileMenu}
                    className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4"
                  >
                    Browse all {totalHubCount} hubs{" "}
                    <ArrowRight className="h-4 w-4" />
                  </NavLink>
                </div>
              </details>
              <details className="rounded-xl border border-slate-200 px-4 py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between text-base font-bold text-slate-800">
                  About <ChevronDown className="h-4 w-4" />
                </summary>
                <div className="mt-3 space-y-1">
                  {aboutLinks.map(item => (
                    <NavLink
                      key={item.href}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="block rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </details>
            </nav>
            <div className="mt-auto space-y-3 border-t border-slate-200 px-5 py-5">
              <NavLink
                href="/find-help"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800"
              >
                <Compass className="h-4 w-4" /> Find Local Support
              </NavLink>
              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  setSavedPanelOpen(true);
                }}
                className="flex w-full items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-left text-sm font-bold text-slate-800"
              >
                <Bookmark className="h-4 w-4" /> Saved Resources
              </button>
              <NavLink
                href="/crisis-support"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-900"
              >
                <LifeBuoy className="h-4 w-4" /> Urgent support
              </NavLink>
              {isAuthenticated ? (
                <div className="flex gap-3">
                  <NavLink
                    href="/account"
                    onClick={closeMobileMenu}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-800"
                  >
                    <User className="h-4 w-4" /> Account
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      logout();
                    }}
                    className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <NavLink
                    href="/signup"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white"
                  >
                    <User className="h-4 w-4" /> Join
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      startLogin();
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-800"
                  >
                    <User className="h-4 w-4" /> Sign in
                  </button>
                </div>
              )}
              <p className="flex items-start gap-2 px-1 text-xs leading-5 text-slate-500">
                <CircleHelp className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Country
                and region help scope Directory results. Guides may have their
                own applicability labels.
              </p>
            </div>
          </aside>
        </div>
      )}

      {(savedPanelOpen || savedPanelLoaded) && (
        <Suspense fallback={null}>
          <SavedResourcesPanel
            open={savedPanelOpen}
            onClose={() => setSavedPanelOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}
