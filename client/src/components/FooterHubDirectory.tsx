import { Link } from "wouter";
import { FOOTER_TOPIC_GROUPS } from "@shared/footerHubs";
import type { HubWebsiteKey } from "./HubWebsiteHeader";
import { getHubWebsiteHomeHref } from "@shared/hubWebsite";

type FooterHubDirectoryProps = {
  websiteKey?: HubWebsiteKey;
  linkClassName: string;
  headingClassName: string;
};

/** All published hubs stay visible; topic headings provide a clear reading order. */
export default function FooterHubDirectory({
  websiteKey,
  linkClassName,
  headingClassName,
}: FooterHubDirectoryProps) {
  const hubLinkClass = `flex min-h-11 items-center whitespace-normal break-words py-1 text-base leading-6 ${linkClassName}`;

  return (
    <nav
      aria-label="All Ability Village hubs"
      data-testid="footer-hub-navigation"
      className="w-full min-w-0"
    >
      <h2 className={headingClassName}>Explore our hubs</h2>
      <div
        data-testid="footer-hub-groups"
        className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4 md:grid-cols-3 xl:grid-cols-6 xl:gap-x-6"
      >
        {FOOTER_TOPIC_GROUPS.map(group => (
          <section key={group.id} aria-labelledby={`footer-topic-${group.id}`} className="min-w-0">
            <h3
              id={`footer-topic-${group.id}`}
              className="min-h-12 border-b border-white/15 pb-2 font-sans text-base font-bold leading-6 text-white"
            >
              {group.title}
            </h3>
            <ul className="mt-2">
              {group.hubs.map(hub => (
                <li key={hub.key} className="min-w-0">
                  {hub.key === websiteKey ? (
                    <Link href={getHubWebsiteHomeHref(websiteKey)} className={hubLinkClass}>
                      {hub.name}
                    </Link>
                  ) : (
                    <a href={hub.href} className={hubLinkClass}>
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
  );
}
