/**
 * A sponsorship module deliberately renders nothing until an administrator-
 * approved campaign is active for the exact page or filtered directory context.
 */
import { useEffect } from "react";
import { ExternalLink, HeartHandshake, Star } from "lucide-react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";

interface SponsorPlacementProps {
  context?: string;
  targetAudience?: string;
  sponsor?: { name: string; tagline: string; description: string; logoUrl?: string; ctaLabel: string; ctaHref: string };
  targetPath?: string;
  variant?: "inline" | "sidebar" | "banner";
  className?: string;
}

export default function SponsorPlacement({ context, sponsor, targetPath, variant = "inline", className = "" }: SponsorPlacementProps) {
  const [location] = useLocation();
  const placementType = variant === "sidebar" ? "sidebar" : variant === "banner" ? "presented_by" : "supporting_partner";
  const activeQuery = trpc.sponsorship.publicPlacements.useQuery({ targetPath: targetPath ?? location, placementType }, { staleTime: 60_000 });
  const recordMetric = trpc.sponsorship.recordMetric.useMutation();
  const active = activeQuery.data?.[0];
  const partner = sponsor ?? (active ? {
    name: String(active.organization_name),
    tagline: context ? `Supporting ${context}` : "AbilityVillage Partner",
    description: String(active.short_description ?? active.headline ?? "A sponsor supporting this AbilityVillage resource."),
    logoUrl: active.creative_url ? String(active.creative_url) : active.logo_url ? String(active.logo_url) : undefined,
    ctaLabel: String(active.cta_label ?? "Learn more"),
    ctaHref: String(active.destination_url ?? "#"),
  } : null);

  useEffect(() => {
    if (!active?.id || typeof window === "undefined") return;
    const key = `abilityvillage-sponsor-impression-${active.id}-${targetPath ?? location}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    recordMetric.mutate({ placementId: Number(active.id), action: "impression" });
  }, [active?.id, location, targetPath]);

  // Unused inventory deliberately leaves no placeholder, border, or layout gap.
  if (!partner) return null;
  const isSidebar = variant === "sidebar";
  const isPaidPlacement = Boolean(active);
  return (
    <aside className={`rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-5 ${isSidebar ? "text-center" : ""} ${className}`} aria-label="Supporting partner">
      <div className={`mb-3 flex items-center gap-2 ${isSidebar ? "justify-center" : ""}`}>
        {variant === "banner" ? <HeartHandshake className="h-4 w-4 text-teal-700" /> : <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />}
        <span className="text-xs font-bold uppercase tracking-wide text-teal-800">{isPaidPlacement ? "Sponsored placement" : variant === "banner" ? "Presented with support from" : "Supporting partner"}{context ? ` · ${context}` : ""}</span>
      </div>
      <div className={`flex gap-4 ${isSidebar ? "flex-col items-center" : "items-start"}`}>
        {partner.logoUrl && <img src={partner.logoUrl} alt={`${partner.name} logo`} className="h-14 w-14 shrink-0 rounded-xl border border-teal-100 bg-white object-contain p-1" />}
        <div className={isSidebar ? "" : "min-w-0 flex-1"}>
          <h3 className="font-bold text-slate-900">{partner.name}</h3>
          <p className="mt-1 text-xs font-semibold text-teal-800">{partner.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{partner.description}</p>
          <a href={partner.ctaHref} onClick={() => { if (active?.id) recordMetric.mutate({ placementId: Number(active.id), action: "click" }); }} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-teal-800">
            {partner.ctaLabel}<ExternalLink className="h-3 w-3" />
          </a>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">{isPaidPlacement ? <>Disclosure: this is a paid sponsorship placement. Payment does not determine Ability Village’s editorial recommendations or resource selection. </> : <>Partner information is distinct from Ability Village’s editorial recommendations. </>}<Link href="/resource-standards#sponsorship-disclosure" className="font-bold text-teal-800 underline underline-offset-2">Read the disclosure standard</Link>.</p>
        </div>
      </div>
    </aside>
  );
}
