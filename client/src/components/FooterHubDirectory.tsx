import { Link } from "wouter";
import { FOOTER_HUBS } from "@shared/footerHubs";
import { getHubWebsiteHomeHref, type HubWebsiteKey } from "./HubWebsiteHeader";

type FooterHubDirectoryProps = {
  websiteKey?: HubWebsiteKey;
  linkClassName: string;
  headingClassName: string;
};

/** Every published hub stays visible, in the same compact directory on every site. */
export default function FooterHubDirectory({
  websiteKey,
  linkClassName,
  headingClassName,
}: FooterHubDirectoryProps) {
  const hubLinkClass = `flex min-h-11 items-center whitespace-normal break-words py-2 text-base leading-6 ${linkClassName}`;

  return (
    <nav
      aria-label="All Ability Village hubs"
      data-testid="footer-hub-navigation"
      className="w-full min-w-0"
    >
      <h2 className={headingClassName}>All hubs</h2>
      <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 xl:gap-x-6">
        {FOOTER_HUBS.map(hub => (
          <li key={hub.key} className="min-w-0">
            {hub.key === websiteKey ? (
              <Link
                href={getHubWebsiteHomeHref(websiteKey)}
                className={hubLinkClass}
              >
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
    </nav>
  );
}
