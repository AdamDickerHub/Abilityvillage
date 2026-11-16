import { Link, useLocation } from "wouter";
import { ArrowRight, Heart, LifeBuoy, Mail } from "lucide-react";
import NewsletterSignup from "./NewsletterSignup";
import { getHubWebsite } from "@shared/hubWebsite";
import {
  getHubWebsiteContentForPath,
  hubWebsiteContent,
} from "@shared/hubWebsiteContent";
import HubWebsiteFooter from "./HubWebsiteFooter";
import { type HubWebsiteKey } from "./HubWebsiteHeader";
import AbilityVillageLogo from "./AbilityVillageLogo";
import FooterHubDirectory from "./FooterHubDirectory";

const linkClass =
  "rounded-sm text-base leading-6 text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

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
      ["Partnerships", "/contact"],
      ["Sponsorship information", "/sponsors"],
      ["Browse merchandise", "/shop"],
    ],
  },
  {
    title: "About",
    links: [
      ["About Ability Village", "/about"],
      ["Fact sheet", "/about/fact-sheet"],
      ["Resource standards", "/resource-standards"],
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
    <HubWebsiteFooter websiteKey={websiteKey} />
  ) : (
    <MainFooter />
  );
}

function MainFooter() {
  return (
    <footer className="bg-[oklch(0.22_0.06_240)] text-white">
      <div className="border-b border-red-300/25 bg-red-800 py-3">
        <div className="container flex flex-col items-start justify-between gap-2 text-sm sm:flex-row sm:items-center">
          <span className="font-semibold">
            Need urgent help? Use the emergency number where you are or open
            crisis resources for location-aware options.
          </span>
          <Link
            href="/crisis-support"
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 font-bold underline ${linkClass}`}
          >
            <LifeBuoy className="h-4 w-4" /> Urgent support
          </Link>
        </div>
      </div>

      <div className="container py-4">
        <FooterHubDirectory
          linkClassName={linkClass}
          headingClassName="text-sm font-bold uppercase tracking-[0.14em] text-amber-300"
        />
        <Link
          href="/hubs"
          className={`mt-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-teal-200 underline decoration-teal-700 ${linkClass}`}
        >
          Explore all hubs <ArrowRight className="h-4 w-4" />
        </Link>

        <div className="mt-4 grid gap-4 border-t border-slate-700 pt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <section aria-label="About Ability Village" className="max-w-sm">
            <Link
              href="/"
              aria-label="Ability Village home"
              className="block max-w-[240px] rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900"
            >
              <AbilityVillageLogo
                className="block w-full max-w-[240px]"
                sizes="240px"
              />
            </Link>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Practical information, tools, and pathways for people with
              disabilities, families, caregivers, educators, Veterans, and
              communities.
            </p>
            <a
              href="mailto:info@abilityvillage.com"
              className={`mt-1 inline-flex min-h-11 items-center gap-2 font-semibold ${linkClass}`}
            >
              <Mail className="h-4 w-4" /> info@abilityvillage.com
            </a>
            <details className="mt-2">
              <summary
                className={`min-h-11 cursor-pointer py-2 font-semibold ${linkClass}`}
              >
                Newsletter signup
              </summary>
              <div className="mt-2">
                <NewsletterSignup variant="sidebar" />
              </div>
            </details>
          </section>

          <div className="grid grid-cols-2 gap-x-5 gap-y-5 md:grid-cols-4">
            {footerGroups.map(group => (
              <section key={group.title}>
                <details>
                  <summary
                    className={`min-h-11 cursor-pointer py-2 font-bold ${linkClass}`}
                  >
                    {group.title}
                  </summary>
                  <ul className="mt-2">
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
              </section>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700 py-3">
        <div className="container flex flex-col items-center justify-between gap-2 text-center text-sm text-slate-400 md:flex-row md:text-left">
          <p className="inline-flex items-center gap-1">
            © 2026 Ability Village. Made with{" "}
            <Heart className="h-3.5 w-3.5 text-red-300" /> for the disability
            community.
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 md:justify-end">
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
          </div>
        </div>
        <p className="container mt-2 text-center text-xs leading-5 text-slate-500">
          Ability Village provides general information and directory discovery,
          not individualized medical, legal, or financial advice. Listings and
          resources are not endorsements or availability guarantees.
        </p>
      </div>
    </footer>
  );
}
