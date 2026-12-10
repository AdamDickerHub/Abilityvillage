import { Suspense } from "react";
import { lazyWithPreload } from "@/lib/lazyWithPreload";
import { Link, useLocation } from "wouter";
import { ArrowRight, ChevronDown, Heart, LifeBuoy, Mail } from "lucide-react";
import NewsletterSignup from "./NewsletterSignup";
import { getHubWebsite } from "@shared/hubWebsite";
import {
  getHubWebsiteSummaryForPath as getHubWebsiteContentForPath,
  HUB_WEBSITE_INDEX as hubWebsiteContent,
} from "@shared/hubWebsiteIndex";
import type { HubWebsiteKey } from "./HubWebsiteHeader";
// Hub-website footer (with its hub content) loads only on hub pages.
export const HubWebsiteFooter = lazyWithPreload(() => import("./HubWebsiteFooter"));
import AbilityVillageLogo from "./AbilityVillageLogo";
import FooterHubDirectory from "./FooterHubDirectory";
import { OllieMascotFooter } from "./OllieMascotFooter";

const linkClass =
  "rounded-sm text-base leading-6 text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

const disclosureClass =
  "flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 text-base font-semibold leading-6 text-white transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 [&::-webkit-details-marker]:hidden";

const footerGroups = [
  {
    title: "Resources & Tools",
    links: [
      ["Resources & Tools", "/resources"],
      ["Conditions A–Z", "/conditions"],
      ["Articles & Stories", "/blog"],
      ["Podcasts", "/podcasts"],
      ["Printables", "/flyer"],
      ["Find Local Support", "/find-help"],
    ],
  },
  {
    title: "Magazine",
    links: [
      ["Ability Village Magazine", "/magazine"],
      ["Magazine updates", "/magazine#updates"],
      ["Free website resources", "/resources"],
    ],
  },
  {
    title: "Get Involved",
    links: [
      ["Get Involved", "/get-involved"],
      ["Volunteer with Ability Village", "/volunteers#volunteer-application"],
      ["Share your story", "/share-your-story"],
      ["Partnerships", "/contact"],
      ["Sponsorship information", "/sponsors"],
      ["Brand resource center", "/brand"],
      ["Browse merchandise", "/shop"],
    ],
  },
  {
    title: "About",
    links: [
      ["About Ability Village", "/about"],
      ["Fact sheet", "/about/fact-sheet"],
      ["Resource standards", "/resource-standards"],
      ["Brand usage guidelines", "/brand/guidelines"],
      ["Accessibility & policies", "/about#legal"],
      ["Contact", "/contact"],
      ["Site map", "/sitemap.xml"],
    ],
  },
] as const;

export default function Footer({
  hubWebsiteKey,
}: { hubWebsiteKey?: HubWebsiteKey } = {}) {
  const [location] = useLocation();
  const websiteKey =
    hubWebsiteKey ??
    (typeof window === "undefined"
      ? undefined
      : getHubWebsite(window.location.hostname)?.key) ??
    getHubWebsiteContentForPath(location)?.key;
  return websiteKey && hubWebsiteContent[websiteKey] ? (
    <Suspense fallback={null}><HubWebsiteFooter websiteKey={websiteKey} /></Suspense>
  ) : (
    <MainFooter />
  );
}

function MainFooter() {
  return (
    <footer className="bg-[oklch(0.22_0.06_240)] text-white">
      <div className="border-b border-red-300/25 bg-red-800 py-3">
        <div className="container flex flex-col items-start justify-between gap-2 text-base leading-6 sm:flex-row sm:items-center">
          <span className="font-semibold">
            Need urgent help? Use the emergency number where you are or open
            crisis resources for location-aware options.
          </span>
          <Link
            href="/crisis-support"
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 font-bold underline ${linkClass}`}
          >
            <LifeBuoy aria-hidden="true" className="h-4 w-4" /> Urgent support
          </Link>
        </div>
      </div>

      <div className="container py-3">
        <FooterHubDirectory
          linkClassName={linkClass}
          headingClassName="text-sm font-bold uppercase tracking-[0.14em] text-amber-300"
        />
        <Link
          href="/hubs"
          className={`mt-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-teal-200 underline decoration-teal-700 ${linkClass}`}
        >
          Explore all hubs <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>

        <div className="mt-4 grid items-start gap-4 border-t border-slate-700 py-2 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <section
            aria-label="About Ability Village"
            className="min-w-0 max-w-sm"
          >
            <div className="flex items-start gap-3">
              <Link
                href="/"
                aria-label="Ability Village home"
                className="block min-h-11 min-w-0 max-w-[200px] flex-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900"
              >
                <AbilityVillageLogo
                  className="block w-full max-w-[200px]"
                  sizes="200px"
                />
              </Link>
              <OllieMascotFooter href="/about#meet-ollie" />
            </div>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Practical resources for people with disabilities, families, and
              communities.
            </p>
            <a
              href="mailto:info@abilityvillage.com"
              className={`mt-3 flex min-h-11 w-fit max-w-full items-center gap-2 font-semibold ${linkClass}`}
            >
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="min-w-0 break-words">
                info@abilityvillage.com
              </span>
            </a>
            <details className="group mt-4 rounded-lg border border-white/15 bg-white/[0.03]">
              <summary className={disclosureClass}>
                <span>Newsletter signup</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-amber-300 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <div className="border-t border-white/10 p-4">
                <NewsletterSignup variant="sidebar" />
              </div>
            </details>
          </section>

          <nav aria-labelledby="footer-helpful-links" className="min-w-0">
            <h2
              id="footer-helpful-links"
              className="mb-4 text-lg font-bold leading-7"
            >
              Helpful links
            </h2>
            <div className="grid grid-cols-2 items-start gap-3">
              {footerGroups.map(group => (
                <details
                  key={group.title}
                  className="group min-w-0 rounded-lg border border-white/15 bg-white/[0.03]"
                >
                  <summary className={disclosureClass}>
                    <span>{group.title}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-amber-300 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <ul className="border-t border-white/10 px-4 py-2">
                    {group.links.map(([label, href]) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className={`flex min-h-11 items-center py-2 ${linkClass}`}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </nav>
        </div>
      </div>

      <div className="border-t border-slate-700 py-3">
        <div className="container flex flex-col items-start justify-between gap-3 text-base leading-6 text-slate-300 md:flex-row md:items-center">
          <p>
            © 2026 Ability Village. Made with{" "}
            <Heart aria-hidden="true" className="inline h-4 w-4 text-red-300" />{" "}
            for the disability community.
          </p>
          <nav
            aria-label="Ability Village policies"
            className="flex flex-wrap gap-x-5 md:justify-end"
          >
            <Link
              href="/about#legal"
              className={`inline-flex min-h-11 items-center ${linkClass}`}
            >
              Privacy
            </Link>
            <Link
              href="/about#legal"
              className={`inline-flex min-h-11 items-center ${linkClass}`}
            >
              Terms
            </Link>
            <Link
              href="/about#legal"
              className={`inline-flex min-h-11 items-center ${linkClass}`}
            >
              Accessibility
            </Link>
            <Link
              href="/sitemap.xml"
              className={`inline-flex min-h-11 items-center ${linkClass}`}
            >
              Sitemap
            </Link>
          </nav>
        </div>
        <p className="container mt-3 text-base leading-6 text-slate-300">
          Ability Village provides general information and directory discovery,
          not individualized medical, legal, or financial advice. Listings and
          resources are not endorsements or availability guarantees.
        </p>
      </div>
    </footer>
  );
}
