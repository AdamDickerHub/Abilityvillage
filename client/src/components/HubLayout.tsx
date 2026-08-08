/**
 * HubLayout — shared layout for the four major hub sections
 * (Veterans, Foster Care, Parents, Caregivers)
 * Provides a sticky side-nav on desktop and a collapsible top-nav on mobile.
 */
import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import Header from "./Header";
import Footer from "./Footer";
import { ChevronRight, ChevronDown, Menu, X, Printer, Home } from "lucide-react";

export interface HubNavItem {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface HubLayoutProps {
  /** Hub identity */
  hubTitle: string;
  hubTagline: string;
  hubColor: string;       // oklch color string
  hubBg: string;          // oklch background color
  hubIcon: React.ComponentType<{ className?: string }>;
  /** Navigation items for the sidebar */
  navItems: HubNavItem[];
  /** Breadcrumb label for the hub root */
  rootLabel: string;
  rootHref: string;
  /** Page content */
  children: React.ReactNode;
  /** Optional hero content override */
  heroContent?: React.ReactNode;
}

export default function HubLayout({
  hubTitle, hubTagline, hubColor, hubBg, hubIcon: HubIcon,
  navItems, rootLabel, rootHref, children, heroContent,
}: HubLayoutProps) {
  const [location] = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hub hero banner */}
        <section className="py-10 px-4" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-sm mb-4">
              <Link href="/" className="flex items-center gap-1 transition-colors hover:text-white" style={{ color: "oklch(0.65 0.06 192)" }}>
                <Home className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="sr-only">Home</span>
              </Link>
              <ChevronRight className="w-3 h-3 flex-shrink-0" style={{ color: "oklch(0.50 0.04 192)" }} />
              <Link href={rootHref} className="transition-colors hover:text-white truncate max-w-[160px]" style={{ color: "oklch(0.65 0.06 192)" }}>{rootLabel}</Link>
              {location !== rootHref && (
                <>
                  <ChevronRight className="w-3 h-3 flex-shrink-0" style={{ color: "oklch(0.50 0.04 192)" }} />
                  <span className="text-white font-medium truncate max-w-[200px]" aria-current="page">
                    {navItems.find(n => n.href === location)?.label ?? "Guide"}
                  </span>
                </>
              )}
            </nav>
            {heroContent ?? (
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl shrink-0"
                  style={{ backgroundColor: `${hubColor.replace(")", " / 0.2)")}` }}>
                  <div style={{ color: hubColor } as React.CSSProperties}><HubIcon className="h-7 w-7" /></div>
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {hubTitle}
                  </h1>
                  <p className="text-gray-300 mt-1 text-sm md:text-base">{hubTagline}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Mobile nav toggle */}
        <div className="lg:hidden border-b border-gray-200 bg-white px-4 py-3 sticky top-[88px] z-10">
          <button onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            {mobileNavOpen ? "Close Menu" : "Navigate This Hub"}
            <ChevronDown className={`h-4 w-4 transition-transform ${mobileNavOpen ? "rotate-180" : ""}`} />
          </button>
          {mobileNavOpen && (
            <nav className="mt-3 grid grid-cols-2 gap-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const active = location === item.href;
                return (
                  <Link key={item.href} href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${active ? "text-white" : "text-gray-700 hover:bg-gray-50"}`}
                    style={active ? { backgroundColor: hubColor } as React.CSSProperties : {}}>
                    {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>

        {/* Content area with sidebar */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex gap-8">
            {/* Sidebar nav — desktop only */}
            <aside className="hidden lg:block w-56 shrink-0">
              <div className="sticky top-[108px]">
                <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100" style={{ backgroundColor: hubBg }}>
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: hubColor } as React.CSSProperties}>
                      {rootLabel}
                    </span>
                  </div>
                  <nav className="p-2">
                    {navItems.map(item => {
                      const Icon = item.icon;
                      const active = location === item.href;
                      return (
                        <Link key={item.href} href={item.href}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 mb-0.5 ${active ? "text-white shadow-sm" : "text-gray-700 hover:bg-gray-50"}`}
                          style={active ? { backgroundColor: hubColor } as React.CSSProperties : {}}>
                          {Icon && <Icon className="h-4 w-4 shrink-0" />}
                          <span className="flex-1">{item.label}</span>
                          {item.badge && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                              style={active ? { backgroundColor: "rgba(255,255,255,0.25)", color: "white" } : { backgroundColor: hubBg, color: hubColor } as React.CSSProperties}>
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0">
              {/* Print button */}
              <div className="flex justify-end mb-4 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
                >
                  <Printer className="h-3.5 w-3.5" /> Print / Save as PDF
                </button>
              </div>
              {children}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
