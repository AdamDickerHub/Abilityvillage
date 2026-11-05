import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Compass, HeartHandshake, LifeBuoy, Menu, X } from "lucide-react";
import { getHubWebsite, getHubWebsiteCrisisHref, type HubWebsite } from "@shared/hubWebsite";

export type HubWebsiteKey = HubWebsite["key"];

export const hubWebsiteContent = {
  veterans: {
    name: "Veterans & Military Families",
    rootPath: "/veterans",
    domain: "veterans.abilityvillage.com",
    description: "Practical starting points for life after service, benefits, work, and family wellbeing.",
    navigation: [
      { label: "Start here", href: "/veterans/before-discharge" },
      { label: "AI & careers", href: "/veterans/ai-transition" },
      { label: "Benefits", href: "/veterans/benefits" },
      { label: "Family", href: "/veterans/family-reintegration" },
    ],
  },
  caregivers: {
    name: "Caregivers",
    rootPath: "/caregivers",
    domain: "caregivers.abilityvillage.com",
    description: "Practical guidance for caring for someone else—and making room for your own needs.",
    navigation: [
      { label: "Start here", href: "/caregivers/family" },
      { label: "Respite", href: "/caregivers/respite" },
      { label: "Caregiver pay", href: "/caregivers/paid-programs" },
      { label: "Wellbeing", href: "/caregivers/burnout" },
    ],
  },
} as const;

export function getHubWebsiteHomeHref(websiteKey: HubWebsiteKey) {
  const hostWebsite = typeof window === "undefined" ? null : getHubWebsite(window.location.hostname);
  return hostWebsite?.key === websiteKey ? "/" : hubWebsiteContent[websiteKey].rootPath;
}

export default function HubWebsiteHeader({ websiteKey }: { websiteKey: HubWebsiteKey }) {
  const website = hubWebsiteContent[websiteKey];
  const isVeterans = websiteKey === "veterans";
  const IdentityIcon = isVeterans ? Compass : HeartHandshake;
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [location] = useLocation();
  const menuId = `hub-website-${websiteKey}-navigation`;
  const crisisHref = getHubWebsiteCrisisHref(websiteKey);
  const focusClass = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377] focus-visible:ring-offset-2";
  const navColor = isVeterans
    ? "text-[#1a2b4a] hover:bg-[#edf1f6]"
    : "text-[#0d5558] hover:bg-[#eaf5f2]";
  const activeColor = isVeterans
    ? "bg-[#edf1f6] text-[#1a2b4a]"
    : "bg-[#eaf5f2] text-[#0d5558]";

  useEffect(() => {
    setMobileOpen(false);
  }, [location, websiteKey]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [mobileOpen]);

  return (
    <header
      data-testid="hub-website-header"
      data-hub-website={websiteKey}
      className="fixed inset-x-0 top-0 z-[220] h-[88px] border-b border-[#dbe3e7] bg-white text-[#1a2b4a] shadow-[0_2px_14px_rgba(26,43,74,0.06)]"
    >
      <div className={`h-6 text-white ${isVeterans ? "bg-[#1a2b4a]" : "bg-[#0d5558]"}`}>
        <div className="container flex h-full items-center justify-between gap-2">
          <a
            href="https://abilityvillage.com/hubs"
            aria-label="All Ability Village hubs"
            className="inline-flex items-center gap-1 text-base leading-5 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          >
            <span className="hidden sm:inline">All Ability Village hubs</span>
            <span className="sm:hidden">All hubs</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          </a>
          <Link
            href={crisisHref}
            className="inline-flex shrink-0 items-center gap-1.5 text-base font-semibold leading-5 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          >
            <LifeBuoy aria-hidden="true" className="h-4 w-4" /> Urgent support
          </Link>
        </div>
      </div>

      <div className="container flex h-16 items-center justify-between gap-3">
        <Link
          href={getHubWebsiteHomeHref(websiteKey)}
          aria-label={`${website.name} home — Ability Village`}
          className={`flex min-w-0 items-center gap-3 rounded-md ${focusClass}`}
        >
          <span className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:flex ${isVeterans ? "bg-[#edf1f6] text-[#1a2b4a]" : "bg-[#eaf5f2] text-[#0d5558]"}`}>
            <IdentityIcon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
          </span>
          <span className="min-w-0">
            <span className="block text-[14px] font-bold leading-[18px]" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-[#0d7377]">Ability</span><span className="text-[#ad4e20]"> Village</span>
            </span>
            <span className={`block text-base font-bold leading-[18px] sm:text-xl sm:leading-6 lg:text-[22px] ${isVeterans ? "text-[#1a2b4a]" : "text-[#0d5558]"}`} style={{ fontFamily: "'Playfair Display', serif" }}>
              {website.name}
            </span>
          </span>
        </Link>

        <nav aria-label={`${website.name} primary navigation`} className="hidden shrink-0 items-center gap-1 lg:flex">
          {website.navigation.map((item) => {
            const active = location === item.href || location.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-2.5 text-base font-semibold whitespace-nowrap ${focusClass} ${active ? activeColor : navColor}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label={`${mobileOpen ? "Close" : "Open"} ${website.name} navigation`}
          onClick={() => setMobileOpen((open) => !open)}
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg lg:hidden ${focusClass} ${navColor}`}
        >
          {mobileOpen ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
        </button>
      </div>

      <div
        id={menuId}
        data-testid="hub-website-menu"
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-88px)] overflow-y-auto border-b border-[#dbe3e7] bg-white shadow-lg lg:hidden"
      >
        <nav aria-label={`${website.name} mobile navigation`} className="container space-y-1 py-4">
          <Link
            href={getHubWebsiteHomeHref(websiteKey)}
            onClick={() => setMobileOpen(false)}
            className={`block rounded-lg px-3 py-3 text-base font-semibold ${focusClass} ${navColor}`}
          >
            {website.name} home
          </Link>
          {website.navigation.map((item) => {
            const active = location === item.href || location.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`block rounded-lg px-3 py-3 text-base font-semibold ${focusClass} ${active ? activeColor : navColor}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={crisisHref}
            onClick={() => setMobileOpen(false)}
            className={`mt-2 flex items-center gap-2 rounded-lg border-t border-[#dbe3e7] px-3 py-3 text-base font-semibold ${focusClass} ${navColor}`}
          >
            <LifeBuoy aria-hidden="true" className="h-4 w-4" /> Urgent support
          </Link>
        </nav>
      </div>
    </header>
  );
}
