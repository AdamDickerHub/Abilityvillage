# All Hub Homepages — Images, Menus and Exact Titles

**Scope:** The seventeen existing public hub homepages in the user's November 5 naming table. This extends the already verified Veterans and Caregivers image-led design to the fifteen remaining hubs. It does not register any additional domains or turn on new services.

## Implemented

Each hub has a distinct original header image, a focused masthead with four existing local destinations, two starting actions, and a hub-specific footer. The shared typed registry holds the image, alt text, accent color, introduction, actions, menu and urgent-support route. Text remains live HTML on a solid surface rather than being baked into or overlaid on a photograph. The photographs are illustrative, not claims about actual providers, participants or service delivery.

Fifteen independent source-code/menu audits located usable existing destinations and actual anchors. Fifteen original images were generated, reviewed once, resized to 1440 × 960 without losing their compositions, and uploaded to managed storage. The two existing approved hero images were retained. A temporary generation rate limit affected the last five images; that batch subsequently completed successfully. All fifteen uploads succeeded.

Shared PageLayout detects exact registered root paths and applies the image-led presentation automatically to History, Medical Travel, Men's Health, Women's Health and other existing PageLayout homepages. The three custom-layout Education, Funding and Housing pages and the New Roots custom page use the same hero directly. Their body sections, tools, forms, country choices and safety warnings remain intact. Nested guides retain compact presentations with useful hub-specific navigation.

## User-approved naming source

`shared/hubTitles.ts` preserves the exact seventeen menu labels and SEO titles supplied by the user. Shared/global menus and the New Roots featured entries use the requested menu labels. Hub homepage H1s use the corresponding menu labels. Browser document titles, Open Graph titles, Twitter titles and server-delivered HTML use the exact SEO titles without appending a duplicate Ability Village suffix.

The shared SEO preview uses the hub's own header image and appropriate dimensions. Its optional homepage layer preserves page-specific JSON-LD. Individual guides, legal/policy pages, private workspaces, public URLs and route IDs retain their existing metadata and access boundaries. Server metadata recognizes only the two already authorized subdomain roots and preserves the canonical main-site hub URLs.

## Explicit boundaries

- Only `veterans.abilityvillage.com` and `caregivers.abilityvillage.com` are recognized as independent hostname roots. No new DNS, certificates, registrar settings, billing or external accounts are created.
- Main-site root, global directory, OAuth, APIs, form handling, account access and saved-plan services remain unchanged.
- The Dentistry directory keeps its strict profession/condition classification and source-backed publication rules. No provider, insurer, availability or condition data is created or changed.
- New Roots retains its Canada/U.S. separation, browser-only remembered country choice and account-free access.
- The Magazine submission hold and Firebase/mediator safeguards remain untouched.
- Urgent destinations use existing guide paths and anchors; illustrative imagery does not substitute for urgent information.

## Verification

TypeScript and the production build passed after the complete registry assembly and the final New Roots accessible-label correction. Seven focused source/behavior suites passed 157 tests, including exact naming, server metadata, all seventeen configurations, route/anchor validity, accent contrast, deceptive-path rejection, two-hostname restrictions, New Roots source boundaries and dental profession filtering. The build retains the existing large-bundle warning; it is not a compilation failure.

The full browser run passed 43 of 45 journeys. Its two remaining New Roots cases exposed a select whose inherited label included the dropdown options. Adding an explicit `aria-label` matching the existing visible country-specific label fixed that accessibility naming issue without changing its choices or behavior. Both New Roots desktop/phone cases and the original detailed country-plan journey then passed. All 45 distinct journeys are covered across those runs. They exercise loaded images, exact document titles, one live H1, tailored header/footer/menu identities, keyboard starting actions, actual Start destinations/anchors, mobile menu focus and Escape behavior, the two retained alias roots, working urgent routes and the unrelated About page's central header.

A finite visual verifier additionally checked and captured all seventeen headers at 1280px and 390px: 34 layouts passed, each with matching title, H1, own masthead/footer, loaded managed image and zero horizontal overflow. All 34 compositions were reviewed once through internal screenshot contact sheets. Text remains readable on solid surfaces and phone actions stack without clipping.

## Production verification

Checkpoint `80d0c4a2` was published and confirmed live on November 5, 2026. The bounded verifier waited for the actual exact-title/image release, then checked every one of the seventeen canonical hub roots at desktop and phone widths, plus the Veterans and Caregivers subdomain roots at both widths. All **38 live layouts passed** with exact document titles, one requested H1, correct own masthead/footer, loaded managed image, canonical link and zero horizontal overflow. Both aliases kept their root URL and accepted normal browser certificate validation; no certificate bypass, DNS, billing or hostname additions occurred. Verification blocked page-interest recording and API writes.

Two added central-menu browser checks validate all seventeen requested names and unchanged hrefs on desktop and phone. The first run found one test-trigger assumption and a New Roots feature link whose accessible name included its entire description. The test now uses the actual `Open Explore Our Hubs menu` control; both featured New Roots links have the exact visible recommended label as their explicit accessible name. Both main-menu cases then passed, alongside 101 title/registry/New Roots assertions, TypeScript and whitespace validation. This narrow final improvement does not change the already verified hub layouts or URLs.

Checkpoint `57ce499b` reached production, and both exact-name central-menu journeys passed live. A final label-parity pass also aligned the New Roots shortcut in the main footer and the hub-directory hero with **New Roots — Newcomer Support**. The two menu journeys now additionally check these shortcuts and `/hubs` overflow on desktop and phone. Both expanded journeys, the 44 naming/New Roots assertions, TypeScript and whitespace validation passed before the final label-only checkpoint. No URLs, counts, group membership, layouts or guide content were changed by this final parity pass.

**Release status:** The seventeen-hub image/header/title update is live and production-verified. Individual guides, shared services and all previously held intake/service-activation boundaries remain unchanged.
