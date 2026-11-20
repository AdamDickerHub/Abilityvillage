import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  LifeBuoy,
  Menu,
  X,
} from "lucide-react";
import { getHubWebsite, getHubWebsiteCrisisHref } from "@shared/hubWebsite";
import {
  hubWebsiteContent,
  type HubWebsiteContentKey,
} from "@shared/hubWebsiteContent";

export { hubWebsiteContent };
export type HubWebsiteKey = HubWebsiteContentKey;

export function getHubWebsiteHomeHref(websiteKey: HubWebsiteKey) {
  const hostWebsite =
    typeof window === "undefined"
      ? null
      : getHubWebsite(window.location.hostname);
  return hostWebsite?.key === websiteKey
    ? "/"
    : (hubWebsiteContent[websiteKey]?.rootPath ?? "/hubs");
}

export default function HubWebsiteHeader({
  websiteKey,
  stacked = false,
}: {
  websiteKey: HubWebsiteKey;
  stacked?: boolean;
}) {
  const website = hubWebsiteContent[websiteKey];
  const IdentityIcon = websiteKey === "caregivers" ? HeartHandshake : Compass;
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [location] = useLocation();
  const menuId = `hub-website-${websiteKey}-navigation`;
  const crisisHref = getHubWebsiteCrisisHref(websiteKey);
  const homeHref = getHubWebsiteHomeHref(websiteKey);
  const focusClass =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hub-accent)] focus-visible:ring-offset-2";
  const navColor = "text-[var(--hub-accent)] hover:bg-slate-100";
  const activeColor = "bg-slate-100 text-[var(--hub-accent)]";

  const returnToHubHome = () => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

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

  useEffect(() => {
    const close = () => setMobileOpen(false);
    window.addEventListener("ability-main-menu-open", close);
    return () => window.removeEventListener("ability-main-menu-open", close);
  }, []);

  // The shared registry may be populated independently of this component.
  if (!website) return null;

  return (
    <header
      data-testid="hub-website-header"
      data-hub-website={websiteKey}
      style={{ "--hub-accent": website.accentColor } as CSSProperties}
      className={`fixed inset-x-0 ${stacked ? "top-14" : "top-0"} z-[220] h-[88px] border-b border-[#dbe3e7] bg-white text-[var(--hub-accent)] shadow-[0_2px_14px_rgba(26,43,74,0.06)]`}
    >
      <div className="container mt-6 flex h-16 items-center justify-between gap-3">
        <Link
          href={homeHref}
          onClick={returnToHubHome}
          aria-label={`${website.name} home — Ability Village`}
          className={`flex min-w-0 items-center gap-3 rounded-md lg:max-w-[42%] ${focusClass}`}
        >
          <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[var(--hub-accent)] sm:flex">
            <IdentityIcon
              aria-hidden="true"
              className="h-6 w-6"
              strokeWidth={1.7}
            />
          </span>
          <span className="min-w-0">
            <span
              className="block text-[14px] font-bold leading-[18px]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span className="text-[#0d7377]">Ability</span>
              <span className="text-[#ad4e20]"> Village</span>
            </span>
            <span
              className="block break-words text-sm font-bold leading-[18px] sm:text-base sm:leading-5 lg:text-lg xl:text-xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {website.name}
            </span>
          </span>
        </Link>

        <nav
          aria-label={`${website.name} primary navigation`}
          className="hidden shrink-0 items-center gap-0.5 lg:flex"
        >
          {website.navigation.map(item => {
            const active =
              location === item.href || location.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2 py-2.5 text-sm font-semibold xl:px-3 xl:text-base ${focusClass} ${active ? activeColor : navColor}`}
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
          onClick={() => {
            if (!mobileOpen)
              window.dispatchEvent(new Event("ability-hub-menu-open"));
            setMobileOpen(open => !open);
          }}
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg lg:hidden ${focusClass} ${navColor}`}
        >
          {mobileOpen ? (
            <X aria-hidden="true" className="h-6 w-6" />
          ) : (
            <Menu aria-hidden="true" className="h-6 w-6" />
          )}
        </button>
      </div>

      <div
        id={menuId}
        data-testid="hub-website-menu"
        hidden={!mobileOpen}
        className={`absolute inset-x-0 top-full ${stacked ? "max-h-[calc(100dvh-144px)]" : "max-h-[calc(100dvh-88px)]"} overflow-y-auto border-b border-[#dbe3e7] bg-white shadow-lg lg:hidden`}
      >
        <nav
          aria-label={`${website.name} mobile navigation`}
          className="container space-y-1 py-4"
        >
          <Link
            href={homeHref}
            onClick={returnToHubHome}
            className={`block min-h-11 rounded-lg px-3 py-3 text-base font-semibold ${focusClass} ${navColor}`}
          >
            {website.name} home
          </Link>
          {website.navigation.map(item => {
            const active =
              location === item.href || location.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`block min-h-11 rounded-lg px-3 py-3 text-base font-semibold ${focusClass} ${active ? activeColor : navColor}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={crisisHref}
            onClick={() => setMobileOpen(false)}
            className={`mt-2 flex min-h-11 items-center gap-2 rounded-lg border-t border-[#dbe3e7] px-3 py-3 text-base font-semibold ${focusClass} ${navColor}`}
          >
            <LifeBuoy aria-hidden="true" className="h-4 w-4" /> Urgent support
          </Link>
        </nav>
      </div>

      {/* Visually first, but after Home and the guide links in keyboard order. */}
      <div
        data-testid="hub-website-topbar"
        className="absolute inset-x-0 top-0 h-6 bg-[var(--hub-accent)] text-white"
      >
        <div className="container flex h-full items-center justify-between gap-2">
          <nav
            aria-label="Ability Village navigation"
            className="flex shrink-0 items-center gap-3 sm:gap-4"
          >
            <a
              href="https://abilityvillage.com/"
              className="inline-flex items-center text-base font-semibold leading-5 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
            >
              Home
            </a>
            <a
              href="https://abilityvillage.com/hubs"
              aria-label="All Ability Village hubs"
              className="inline-flex items-center gap-1 text-base leading-5 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
            >
              <span className="hidden sm:inline">All Ability Village hubs</span>
              <span className="sm:hidden">All hubs</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
              />
            </a>
          </nav>
          <Link
            href={crisisHref}
            className="inline-flex shrink-0 items-center gap-1.5 text-base font-semibold leading-5 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          >
            <LifeBuoy aria-hidden="true" className="h-4 w-4" /> Urgent support
          </Link>
        </div>
      </div>
    </header>
  );
}
