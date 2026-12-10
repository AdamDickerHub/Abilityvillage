import { ArrowUpRight, Building2 } from "lucide-react";

const UNETWORKS_URL = "https://unetworks.app/?utm_source=abilityvillage&utm_medium=referral&utm_campaign=organization-page";

/**
 * Invites disability organizations to set up a free page on unetworks, the U-Suite
 * network for charities and nonprofits. Opens in a new tab; no data is shared.
 */
export default function UnetworksCta({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-labelledby="unetworks-cta-heading"
      className={`rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8 ${className}`}
    >
      <div className="flex gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700 shadow-sm" aria-hidden="true">
          <Building2 className="h-6 w-6" />
        </span>
        <div>
          <h2 id="unetworks-cta-heading" className="text-xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>
            Run a charity or nonprofit? Create your free page on unetworks
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-700">
            unetworks is the professional network for charities and businesses, part of U-Suite, the same family of apps as Ability Village.
            Charities and nonprofits get a free page with team profiles and volunteer and job boards.
          </p>
        </div>
      </div>
      <a
        href={UNETWORKS_URL}
        target="_blank"
        rel="noopener"
        className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-800 md:mt-0"
      >
        Create your free page <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">(opens unetworks.app in a new tab)</span>
      </a>
    </aside>
  );
}
