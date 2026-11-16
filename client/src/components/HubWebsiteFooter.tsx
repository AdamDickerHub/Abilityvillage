import { type CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight, LifeBuoy } from "lucide-react";
import { getHubWebsiteHomeHref, type HubWebsiteKey } from "./HubWebsiteHeader";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import { getHubWebsiteCrisisHref } from "@shared/hubWebsite";
import { FOOTER_HUB_GROUPS } from "@shared/footerHubs";
import AbilityVillageLogo from "./AbilityVillageLogo";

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
    "rounded-sm text-base leading-7 text-[#dae6e9] underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a261] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hub-accent)]";

  if (!website) return null;

  return (
    <footer
      data-testid="hub-website-footer"
      data-hub-website={websiteKey}
      style={{ "--hub-accent": website.accentColor } as CSSProperties}
      className="bg-[var(--hub-accent)] text-white"
    >
      <div className="border-b border-white/15 bg-black/10">
        <div className="container flex flex-col items-start justify-between gap-3 py-5 md:flex-row md:items-center">
          <p className="max-w-3xl text-base leading-6 text-[#f0f5f6]">
            Need urgent help? Use the emergency number where you are, or find
            crisis support options for your location.
          </p>
          <Link
            href={crisisHref}
            className={`inline-flex shrink-0 items-center gap-2 font-semibold ${linkClass}`}
          >
            <LifeBuoy aria-hidden="true" className="h-5 w-5" /> Urgent support
          </Link>
        </div>
      </div>

      <div className="container grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-14">
        <section aria-label={`About ${website.name}`} className="max-w-md">
          <Link
            href={getHubWebsiteHomeHref(websiteKey)}
            aria-label={`${website.name} website home`}
            className="block max-w-sm rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a261] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--hub-accent)]"
          >
            <AbilityVillageLogo sizes="(max-width: 640px) calc(100vw - 48px), 384px" />
            <span
              className="mt-4 block text-2xl font-bold leading-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {website.name}
            </span>
          </Link>
          <p className="mt-5 text-base leading-7 text-[#dae6e9]">
            {website.description}
          </p>
          <p className="mt-3 text-base leading-7 text-[#dae6e9]">
            An Ability Village hub, with shared resources and account services.
          </p>
        </section>

        <nav aria-label={`${website.name} guide links`}>
          <h2
            className="text-[14px] font-bold uppercase tracking-[0.14em] text-[#f4a261]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Explore this website
          </h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link
                href={getHubWebsiteHomeHref(websiteKey)}
                className={linkClass}
              >
                Website home
              </Link>
            </li>
            {website.navigation.map(item => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Shared Ability Village services">
          <h2
            className="text-[14px] font-bold uppercase tracking-[0.14em] text-[#f4a261]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Ability Village
          </h2>
          <ul className="mt-5 space-y-3">
            {mainSiteLinks.map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 ${linkClass}`}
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
        </nav>
      </div>

      <div className="border-t border-white/15">
        <nav
          aria-label="All Ability Village hubs"
          data-testid="footer-hub-navigation"
          className="container py-10"
        >
          <h2
            className="text-[14px] font-bold uppercase tracking-[0.14em] text-[#f4a261]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Current hubs
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {FOOTER_HUB_GROUPS.map(group => (
              <section
                key={group.id}
                aria-labelledby={`hub-footer-group-${group.id}`}
              >
                <h3
                  id={`hub-footer-group-${group.id}`}
                  className="text-base font-bold leading-6 text-white"
                >
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {group.hubs.map(hub => (
                    <li key={hub.key}>
                      {hub.key === websiteKey ? (
                        <Link
                          href={getHubWebsiteHomeHref(websiteKey)}
                          className={linkClass}
                        >
                          {hub.name}
                        </Link>
                      ) : (
                        <a href={hub.href} className={linkClass}>
                          {hub.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <div className="container py-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="text-base leading-7 text-[#dae6e9]">
              © {new Date().getFullYear()} Ability Village.
            </p>
            <nav
              aria-label="Ability Village policies"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              <a
                href="https://abilityvillage.com/about#legal"
                className={linkClass}
              >
                Privacy
              </a>
              <a
                href="https://abilityvillage.com/about#legal"
                className={linkClass}
              >
                Terms
              </a>
              <a
                href="https://abilityvillage.com/about#legal"
                className={linkClass}
              >
                Accessibility
              </a>
            </nav>
          </div>
          <p className="mt-5 max-w-5xl text-base leading-7 text-[#c2d4d9]">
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
