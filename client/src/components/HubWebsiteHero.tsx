import { ArrowRight, ShieldAlert } from "lucide-react";
import { Link } from "wouter";
import HubBadge from "./HubBadge";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import type { ReactNode } from "react";
import { getHubOllie } from "@shared/hubOllies";
import HubOllieImage from "./HubOllieImage";

export type HubWebsiteHeroAction = { label: string; href: string };

interface HubWebsiteHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  eyebrow?: string;
  intro?: string;
  accentColor: string;
  crisisHref: string;
  actions?: readonly HubWebsiteHeroAction[];
  visual?: ReactNode;
  visualCaption?: string;
}

/** Live text stays on a solid surface; the image is an illustration, not a service endorsement. */
export default function HubWebsiteHero({
  title, subtitle, image, imageAlt, eyebrow, intro, accentColor, crisisHref, actions = [], visual, visualCaption,
}: HubWebsiteHeroProps) {
  const matchingHub = Object.values(hubWebsiteContent).find(hub => (hub.name === title || hub.landingTitle === title) && hub.image === image);
  const hubOllie = matchingHub ? getHubOllie(matchingHub.key) : undefined;
  const effectiveVisual = visual ?? (hubOllie ? <HubOllieImage asset={hubOllie} /> : undefined);
  const effectiveCaption = visualCaption ?? (hubOllie ? `Ollie the Otter · Ability Village’s mascot in ${matchingHub!.name}.` : undefined);
  return (
    <section data-testid="hub-image-header" className="overflow-hidden border-b border-stone-200 bg-[#f8f5ef] text-slate-950">
      <div className="container py-8 sm:py-10 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0">
            <Link href={crisisHref} className="mb-7 inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-base font-semibold text-red-900 underline decoration-red-300 underline-offset-4 hover:text-red-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-800 focus-visible:ring-offset-2">
              <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
              Need urgent support? Go straight to help
            </Link>
            {eyebrow && <p className="mb-4 text-base font-bold uppercase tracking-[0.13em]" style={{ color: accentColor }}>{eyebrow}</p>}
            <h1 className="text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h1>
            {intro && <p className="mt-4 text-2xl font-medium leading-snug sm:text-3xl" style={{ color: accentColor, fontFamily: "'Playfair Display', serif" }}>{intro}</p>}
            {subtitle && <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">{subtitle}</p>}
            {actions.length > 0 && <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {actions.map((action, index) => <Link key={action.href} href={action.href} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border px-5 py-3 text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${index === 0 ? "border-transparent text-white hover:brightness-110 focus-visible:ring-slate-800" : "border-slate-300 bg-white text-slate-900 hover:bg-stone-100 focus-visible:ring-slate-700"}`} style={index === 0 ? { backgroundColor: accentColor } : undefined}>
                {action.label}<ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </Link>)}
            </div>}
            <p className="mt-5 text-base leading-6 text-slate-600">Explore freely. No account is needed to read the guides.</p>
          </div>
          {(effectiveVisual || image) && <figure className="min-w-0">
            <div className={effectiveVisual ? "flex min-w-0 items-center justify-center rounded-3xl bg-teal-50/50 p-4 sm:p-6" : "overflow-hidden rounded-t-[3rem] rounded-b-xl bg-stone-200 shadow-sm lg:rounded-t-[5rem]"}>
              {effectiveVisual ?? <img data-testid="hub-header-image" src={image} alt={imageAlt ?? ""} width={1536} height={1024} loading="eager" fetchPriority="high" decoding="async" className="block h-auto w-full" />}
            </div>
            <figcaption className="mt-3 flex items-center gap-4 text-base leading-6 text-slate-600">
              {matchingHub && <HubBadge hubId={matchingHub.key} className="w-24 shrink-0" loading="eager" />}
              <span>{effectiveCaption ?? "Illustrative image · A welcoming space to take your next step."}</span>
            </figcaption>
          </figure>}
        </div>
      </div>
    </section>
  );
}
