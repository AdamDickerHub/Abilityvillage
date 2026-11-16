import { type CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight, LifeBuoy } from "lucide-react";
import { getHubWebsiteHomeHref, type HubWebsiteKey } from "./HubWebsiteHeader";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import { getHubWebsiteCrisisHref } from "@shared/hubWebsite";
import AbilityVillageLogo from "./AbilityVillageLogo";
import FooterHubDirectory from "./FooterHubDirectory";

const mainSiteLinks = [
  {
    label: "All Ability Village hubs",
    href: "https://abilityvillage.com/hubs",
  },
  { label: "About Ability Village", href: "https://abilityvillage.com/about" },
  { label: "Contact", href: "https://abilityvillage.com/contact" },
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
    "rounded-sm text-base leading-6 text-[#dae6e9] underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a261] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hub-accent)]";

  if (!website) return null;

  return (
    <footer
      data-testid="hub-website-footer"
      data-hub-website={websiteKey}
      style={{ "--hub-accent": website.accentColor } as CSSProperties}
      className="bg-[var(--hub-accent)] text-white"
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

        <div className="mt-5 grid gap-6 border-t border-white/15 pt-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.8fr)]">
          <section aria-label={`About ${website.name}`} className="max-w-md">
            <Link
              href={getHubWebsiteHomeHref(websiteKey)}
              aria-label={`${website.name} website home`}
              className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a261] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--hub-accent)]"
            >
              <AbilityVillageLogo
                className="block w-full max-w-[240px]"
                sizes="240px"
              />
              <span
                className="mt-3 block text-2xl font-bold leading-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {website.name}
              </span>
            </Link>
            <p className="mt-2 text-base leading-6 text-[#dae6e9]">
              An Ability Village hub, with shared resources and account
              services.
            </p>
          </section>

          <div className="grid grid-cols-2 gap-x-5 gap-y-5 md:gap-x-8">
            <nav aria-label={`${website.name} guide links`}>
              <details>
                <summary
                  className={`min-h-11 cursor-pointer py-2 font-bold ${linkClass}`}
                >
                  Explore this website
                </summary>
                <ul className="mt-2">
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
              <details>
                <summary
                  className={`min-h-11 cursor-pointer py-2 font-bold ${linkClass}`}
                >
                  Ability Village
                </summary>
                <ul className="mt-2">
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
          <p className="mt-2 max-w-5xl text-base leading-6 text-[#c2d4d9]">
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
