# Hub share cards — November 5, 2026

## Requested outcome

Each approved Ability Village hub subdomain should expose a relevant title, description and distinct image to social-link crawlers without JavaScript. Hub homepages must remain direct same-host websites, with their existing menus, guides, urgent support, canonical main-site hub URLs and privacy safeguards.

## Issues found and resolution

1. **Wrong Dentistry hostname.** `dentistry.abilityvillage.com` did not resolve in the live November 5 check and is not in the user's seventeen-alias map. The approved `dental.abilityvillage.com` accepts trusted HTTPS and renders the Accessible Dental Care hub directly. No additional alias, DNS record or certificate was invented or changed.
2. **Generic share cards at alias roots.** Raw public HTML on Dental, Parents and Veterans roots contained the generic main-site title, description, image and canonical, even though their browser-rendered hub pages were correct. The same Dental alias's `/dentistry` path contained correct metadata. The existing server injector was working but receiving the proxy's internal origin hostname.
3. **Gateway-host identity missing from metadata selection.** Temporary classification-only checkpoint `50b51e7e` showed that the gateway sends matching `X-Original-Host` and `X-Forwarded-Host` values for the requested alias. Live controls on central and Dental URLs, with one and both values forged, showed that the gateway overwrites caller-supplied copies with the actual requested hostname. The check exposed only approved hub keys or absent/multiple/unapproved classifications, never raw header values, cookies, tokens or private records.
4. **Generic social-card branding.** Hub cards now use `Ability Village · <hub name>` as their OG site identity, consistently in server HTML and client metadata. The exact user-approved SEO titles are unchanged.

The narrow resolver is in `server/hubShareMetadataHost.ts` and is used only at the existing two HTML response injection sites. Direct approved Host values remain authoritative; direct central Host values cannot be overridden. Gateway fallback requires two single, exact-allowlist host values that identify the same hub. It does not select from duplicate arrays or comma-separated proxy chains. All temporary diagnostics were removed in release `96d0b650`.

## Relevant images and crawler fields

All seventeen existing distinct managed hub images are reused; no new generic or cross-hub image is substituted. Raw HTML exposes the hub's title, audience-specific description, absolute image URL, meaningful alternative text, 1440 × 960 dimensions, `website` type, branded site name and Twitter large-image card. Canonical and OG URL remain the matching `https://abilityvillage.com/<hub-root>` as previously approved.

## Validation

TypeScript, production build and diff validation pass. All 479 focused metadata/source/routing assertions pass, including every hub's complete card and malformed/duplicate/conflicting/unapproved host inputs. Four Dental/Veterans desktop/390px browser journeys pass with initial raw HTML card checks before JavaScript, direct root identity, image load, reload, same-host starting links and no overflow.

The bounded live crawler/image verifier is `scripts/verify-hub-share-cards.ts`. It checks seventeen main-site hub URLs and seventeen exact aliases without disabling certificate validation, and checks the share images are publicly retrievable. Production results are recorded below once the release is available.

## Deliberate non-changes

No page redesign, new hostname alias, redirect, interstitial, global Express proxy trust, authentication behavior, request hostname mutation, DNS, nameservers, main/www domain settings, MX/email, billing, credentials, database/provider publication, Firebase policy, private Magazine intake or disabled scheduled-task behavior was changed. There is no new public data API or collection form. The existing external custom-domain/certificate blockers remain separate from application metadata readiness.

## Production results

Published release `96d0b650` passed its complete live raw-HTML verification at **2026-11-05 19:31:12 UTC**. The verifier recorded **25 verified URLs**: all seventeen canonical main-site hubs and the eight HTTPS-ready alias roots (Parents, Caregivers, Neurodiversity, Fostering, Veterans, Education, Advocacy and Dental). Every checked card has its correct exact title, audience description, distinct absolute hub image, image alternative text/dimensions, branded site name, Twitter large-image metadata and canonical main-site hub URL, with no duplicate tags or unexpected noindex. All seventeen share images are publicly retrievable as image responses. No JavaScript execution was used to establish crawler correctness.

Five further live checks passed: forged paired headers cannot turn the central homepage into a Dental card; forged paired headers cannot turn Dental into Parents; a nested school-safety guide on the Dental host retains its guide-specific metadata; the private Dental-candidate workspace remains noindexed with private-workspace metadata; and the opt-in diagnostic query no longer returns diagnostic headers or body tags.

**Still externally blocked:** `benefits`, `womenshealth`, `menshealth`, `travel`, `housing`, `assistivetech`, `volunteer`, `stories` and `newcomers`, each under `.abilityvillage.com`, failed normal TLS handshakes. The verifier did not ignore certificates. Their canonical main-site hub cards are verified and their application alias mapping/card metadata is implemented, but these nine subdomains are not publicly live. Their previously verified CNAMEs point to Manus; the exact names remain absent from the current hosting-domain notification and need connection/certificate provisioning in project custom-domain settings.

The separately requested `dentistry.abilityvillage.com` remains unconfigured and has no DNS record; the working requested Dental alias is `dental.abilityvillage.com`. No replacement alias was added without authorization.

Social platforms may retain previously cached previews. This verification confirms the current crawler response and accessible artwork, not that Facebook, LinkedIn, X or messaging platforms have already refreshed a cached card. If an existing shared post still shows the old card, refresh that platform's link preview or re-scrape the link using its sharing debugger.

Machine-readable supporting evidence is saved outside the deployed project at `/home/ubuntu/reports/hub-websites/hub-share-cards-production.json`. The scoped card implementation and production reporting are complete; unrelated Firebase, Magazine and scheduler gates remain unchanged.
