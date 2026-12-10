import { type CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight, ChevronDown, LifeBuoy, Mail } from "lucide-react";
import { getHubWebsiteHomeHref, type HubWebsiteKey } from "./HubWebsiteHeader";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import { getHubWebsiteCrisisHref } from "@shared/hubWebsite";
import AbilityVillageLogo from "./AbilityVillageLogo";
import FooterHubDirectory from "./FooterHubDirectory";
import { OllieMascotFooter } from "./OllieMascotFooter";
import { getHubOllie } from "@shared/hubOllies";

const mainSiteLinks = [
  {
    label: "All Ability Village hubs",
    href: "https://abilityvillage.com/hubs",
  },
  { label: "About Ability Village", href: "https://abilityvillage.com/about" },
  { label: "Contact", href: "https://abilityvillage.com/contact" },
  { label: "Brand resource center", href: "https://abilityvillage.com/brand" },
  { label: "Brand usage guidelines", href: "https://abilityvillage.com/brand/guidelines" },
  {
    label: "Resource standards",
    href: "https://abilityvillage.com/resource-standards",
  },
  {
    label: "Account & saved resources",
    href: "https://abilityvillage.com/account",
  },
] as const;

export default function HubWebsiteFooter({
  websiteKey,
}: {
  websiteKey: HubWebsiteKey;
}) {
  const website = hubWebsiteContent[websiteKey];
  const crisisHref = getHubWebsiteCrisisHref(websiteKey);
  const linkClass =
    "rounded-sm text-base leading-6 text-[#dae6e9] underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a261] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";
  const disclosureClass =
    "flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 text-base font-semibold leading-6 text-white transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a261] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 [&::-webkit-details-marker]:hidden";

  if (!website) return null;

  return (
    <footer
      data-testid="hub-website-footer"
      data-hub-website={websiteKey}
      style={{ "--hub-accent": website.accentColor } as CSSProperties}
      className="border-t-4 border-t-[var(--hub-accent)] bg-[oklch(0.22_0.06_240)] text-white"
    >
      <div className="border-b border-white/15 bg-black/10">
        <div className="container flex flex-col items-start justify-between gap-2 py-3 md:flex-row md:items-center">
          <p className="max-w-3xl text-base leading-6 text-[#f0f5f6]">
            Need urgent help? Use the emergency number where you are, or find
            crisis support options for your location.
          </p>
          <Link
            href={crisisHref}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold ${linkClass}`}
          >
            <LifeBuoy aria-hidden="true" className="h-5 w-5" /> Urgent support
          </Link>
        </div>
      </div>

      <div className="container py-6">
        <FooterHubDirectory
          websiteKey={websiteKey}
          linkClassName={linkClass}
          headingClassName="text-sm font-bold uppercase tracking-[0.14em] text-[#f4a261]"
        />

        <div className="mt-6 grid items-start gap-8 border-t border-white/15 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <section
            aria-label={`About ${website.name}`}
            className="min-w-0 max-w-sm"
          >
            <div className="flex items-start gap-3">
              <Link
                href={getHubWebsiteHomeHref(websiteKey)}
                aria-label={`${website.name} website home`}
                className="block min-h-11 min-w-0 max-w-[200px] flex-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a261] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900"
              >
                <AbilityVillageLogo
                  className="block w-full max-w-[200px]"
                  sizes="200px"
                />
              </Link>
              <OllieMascotFooter href="https://abilityvillage.com/about#meet-ollie" asset={getHubOllie(websiteKey)} />
            </div>
            <h2 className="mt-4 text-xl font-bold leading-7">{website.name}</h2>
            <p className="mt-2 text-base leading-7 text-[#dae6e9]">
              An Ability Village hub, with shared resources and account
              services.
            </p>
            <a
              href="https://abilityvillage.com/contact"
              className={`mt-3 inline-flex min-h-11 items-center gap-2 font-semibold ${linkClass}`}
            >
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
              Contact Ability Village
            </a>
          </section>

          <section
            aria-labelledby="hub-footer-helpful-links"
            className="min-w-0"
          >
            <h2
              id="hub-footer-helpful-links"
              className="mb-4 text-lg font-bold leading-7"
            >
              Helpful links
            </h2>
            <div className="grid items-start gap-3 sm:grid-cols-2">
              <nav aria-label={`${website.name} guide links`}>
                <details className="group min-w-0 rounded-lg border border-white/15 bg-white/[0.03]">
                  <summary className={disclosureClass}>
                    <span>Explore this website</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-[#f4a261] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <ul className="border-t border-white/10 px-4 py-2">
                    <li>
                      <Link
                        href={getHubWebsiteHomeHref(websiteKey)}
                        className={`flex min-h-11 items-center py-2 ${linkClass}`}
                      >
                        Website home
                      </Link>
                    </li>
                    {website.navigation.map(item => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex min-h-11 items-center py-2 ${linkClass}`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </nav>

              <nav aria-label="Shared Ability Village services">
                <details className="group min-w-0 rounded-lg border border-white/15 bg-white/[0.03]">
                  <summary className={disclosureClass}>
                    <span>Ability Village</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-[#f4a261] transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <ul className="border-t border-white/10 px-4 py-2">
                    {mainSiteLinks.map(item => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className={`flex min-h-11 items-center gap-1.5 py-2 ${linkClass}`}
                        >
                          {item.label}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              </nav>
            </div>
          </section>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container py-4">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
            <p className="text-base leading-6 text-[#dae6e9]">
              © {new Date().getFullYear()} Ability Village.
            </p>
            <nav
              aria-label="Ability Village policies"
              className="flex flex-wrap gap-x-5"
            >
              <a
                href="https://abilityvillage.com/about#legal"
                className={`inline-flex min-h-11 items-center ${linkClass}`}
              >
                Privacy
              </a>
              <a
                href="https://abilityvillage.com/about#legal"
                className={`inline-flex min-h-11 items-center ${linkClass}`}
              >
                Terms
              </a>
              <a
                href="https://abilityvillage.com/about#legal"
                className={`inline-flex min-h-11 items-center ${linkClass}`}
              >
                Accessibility
              </a>
            </nav>
          </div>
          <p className="mt-3 max-w-5xl text-base leading-7 text-[#dae6e9]">
            Ability Village provides general information and directory
            discovery, not individualized medical, legal, or financial advice.
            Listings and resources are not endorsements or availability
            guarantees. This website is not an emergency service.
          </p>
        </div>
      </div>
    </footer>
  );
}
