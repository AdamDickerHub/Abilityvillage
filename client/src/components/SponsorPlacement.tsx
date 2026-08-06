/**
 * SponsorPlacement — A tasteful, premium-looking sponsor spot
 * Appears as a "Featured Partner" card that looks intentional, not empty.
 * When no sponsor is active, shows a subtle "Partner with us" invitation.
 */
import { Link } from "wouter";
import { Star, ExternalLink, ArrowRight } from "lucide-react";
import { useState } from "react";

interface SponsorPlacementProps {
  /** Context label shown above the card, e.g. "Autism Resources" */
  context?: string;
  /** Which audience this spot targets — shown in the invitation copy */
  targetAudience?: string;
  /** Optional active sponsor data — if provided, shows the sponsor instead of the invitation */
  sponsor?: {
    name: string;
    tagline: string;
    description: string;
    logoUrl?: string;
    ctaLabel: string;
    ctaHref: string;
  };
  /** Visual variant */
  variant?: "inline" | "sidebar" | "banner";
  className?: string;
}

export default function SponsorPlacement({
  context,
  targetAudience = "families and professionals",
  sponsor,
  variant = "inline",
  className = "",
}: SponsorPlacementProps) {
  if (sponsor) {
    // Active sponsor — show their content
    return (
      <div className={`rounded-2xl border border-amber-200 bg-amber-50 p-5 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 hover:border-amber-300 ${className}`}>
        <div className="flex items-center gap-2 mb-3">
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
          <span className="text-xs font-bold uppercase tracking-wide text-amber-700">Featured Partner{context ? ` · ${context}` : ""}</span>
        </div>
        <div className="flex items-start gap-4">
          {sponsor.logoUrl && (
            <img src={sponsor.logoUrl} alt={sponsor.name} className="w-16 h-16 rounded-xl object-contain bg-white border border-amber-100 p-1 shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-gray-900 text-sm mb-0.5">{sponsor.name}</h4>
            <p className="text-xs text-amber-700 font-medium mb-1">{sponsor.tagline}</p>
            <p className="text-xs text-gray-600 leading-relaxed mb-3">{sponsor.description}</p>
            <a href={sponsor.ctaHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
              {sponsor.ctaLabel} <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // No active sponsor — show a tasteful "Partner with us" invitation
  if (variant === "banner") {
    return (
      <div className={`rounded-2xl border border-dashed border-gray-200 bg-gradient-to-r from-gray-50 to-white p-5 flex items-center justify-between gap-4 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-amber-200 hover:from-amber-50 hover:to-white cursor-pointer group ${className}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "oklch(0.96 0.04 55)" }}>
            <Star className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" style={{ color: "oklch(0.72 0.15 55)" }} />
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900">Featured Partner Spot{context ? ` · ${context}` : ""}</p>
            <p className="text-xs text-gray-500">Reach {targetAudience} who visit this page every month</p>
          </div>
        </div>
        <Link href="/sponsors" className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl text-white transition-all duration-150 hover:-translate-y-0.5 active:scale-95 group-hover:shadow-md" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
          Learn More <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className={`rounded-2xl border border-dashed border-gray-200 bg-white p-5 text-center transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-amber-200 hover:bg-amber-50/30 group ${className}`}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform duration-200 group-hover:scale-110" style={{ backgroundColor: "oklch(0.96 0.04 55)" }}>
          <Star className="h-5 w-5" style={{ color: "oklch(0.72 0.15 55)" }} />
        </div>
        <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-1">Featured Partner</p>
        {context && <p className="text-xs text-gray-500 mb-2">{context}</p>}
        <p className="text-xs text-gray-400 mb-3 leading-relaxed">This space is reserved for a trusted partner serving {targetAudience}.</p>
        <Link href="/sponsors" className="inline-flex items-center gap-1 text-xs font-semibold hover:underline transition-all duration-150 hover:gap-2" style={{ color: "oklch(0.72 0.15 55)" }}>
          Become a Partner <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    );
  }

  // Default: inline card
  return (
    <div className={`rounded-2xl border border-dashed border-gray-200 bg-gradient-to-br from-white to-gray-50 p-5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-amber-200 hover:from-amber-50/40 hover:to-white group ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        <Star className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" style={{ color: "oklch(0.72 0.15 55)" }} />
        <span className="text-xs font-bold uppercase tracking-wide text-gray-400">Featured Partner{context ? ` · ${context}` : ""}</span>
      </div>
      <p className="text-sm text-gray-500 mb-3 leading-relaxed">
        This premium space is available for a trusted organization serving {targetAudience}. Reach thousands of engaged visitors every month.
      </p>
      <Link href="/sponsors" className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-150 hover:gap-2.5" style={{ color: "oklch(0.72 0.15 55)" }}>
        Learn about sponsorship <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
