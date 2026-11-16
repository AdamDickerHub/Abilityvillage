# Ability Village emblem, hero thumbnail and current footer hubs — November 16, 2026

The user requested the supplied AbilityVillageEmblemwithWebsitePlaquelogo.png as the new site logo, explicitly excluding the menu bar. Two later instructions added the same image as the homepage hero video's thumbnail and requested current hubs in the footer.

## Supplied artwork and site branding

The original attachment is retained unchanged. Two optimized WebP derivatives preserve the complete 3:2 artwork: 1200×800 and 600×400. Both are uploaded to managed storage outside the repository, with no crop, recoloring, new text or changes to supplied symbols. A reusable picture component provides responsive source choices, descriptive alt text, intrinsic dimensions and uncropped rendering.

The emblem appears in central/all-seventeen-hub footers, the homepage's Why Ability Village works section, About's mission visual, general overview and all three audience-overview variants. About's existing Always Free card is below rather than over the image. Organization JSON-LD and the School Options guide's Ability Village publisher-logo field reference the emblem without changing the guide's Supportive Minds authorship.

Initial release 22f3de45 was publicly verified: both actual image sizes decode correctly via normal trusted HTTPS and all fourteen live desktop/390px logo/body/footer/menu-exclusion/own-host/urgent-route journeys passed. These results do not imply the subsequent thumbnail/footer additions were published at that checkpoint.

## Homepage video thumbnail

The hero video uses the new shared emblem as its native poster. Object-contain preserves the whole artwork inside the existing video stage. The actual MP4 source, native controls, metadata preload, playsInline behavior, visible summary, duration and no-autoplay behavior remain unchanged. Desktop/390px tests decode the actual poster, verify layout and controls, start playback with the keyboard, observe advancing playback, then pause with the keyboard. Both preview journeys pass and actual thumbnail screenshots were reviewed.

## Complete current footer hub lists

A footer-only registry derives the seventeen published names and root paths from hubWebsiteContent and existing five hub groups. New Roots is included under Family & Everyday Support without modifying global menu architecture. Both footer variants contain one explicitly labeled current-hubs navigation with exactly seventeen root links. The central footer removes the stale New Roots Resources & Tools duplicate; standalone hub footers replace obsolete two-website shortcuts with a separate responsive grouped list.

All links use safe canonical main-site destinations rather than unprovisioned aliases. Each standalone hub's own entry retains getHubWebsiteHomeHref and its same-host root. Existing logo/name/guide/urgent/policy/shared-services/newsletter content is retained. Link text is at least 16px with visible keyboard focus. Legal Rights & Resources remains within existing advocacy, not an invented eighteenth hub; hidden Gardening is not added.

## Explicit non-changes

Header.tsx, HubWebsiteHeader.tsx and DashboardLayout.tsx remain byte-identical to pre-task SHA-256 baselines. No menu-bar branding, labels, colors, icons, links or responsive-menu behavior changed. Home hero background and actual video file, hub illustrations, mission/team portraits, program/partner marks, petition social images, other page-specific share cards, favicons, existing downloadable PDF/video files, forms/provider records, Firebase, held Magazine intake, disabled scheduler, DNS, billing and credentials remain unchanged.

## Combined validation before publication

TypeScript and a fresh production build pass. Seven scoped source/render/metadata/mission suites pass all 204 tests, including 28 current-footer and 22 logo tests. All sixteen combined preview journeys pass: fourteen desktop/390px body/footer/current-seventeen-hub/size/alt/menu/own-host/urgent cases plus two poster/keyboard-playback cases. All seventeen footer labels, destinations and minimum 16px link sizes are checked on every logo journey. Two representative cases passed again after test-only screenshot capture was corrected to real viewports; desktop and phone footer layouts were visually reviewed.

A separately attempted legacy hub-reorganization test has a pre-existing EducationHub.tsx/HubSecondaryNavigation source-location mismatch. It was not modified and is not represented as passing. No failure was introduced in the scoped suites. Initial development watcher errors during dependency-file creation are historical; current complete-file compilation and rendering pass without infrastructure changes.

## Confirmed combined production release

Combined release a081574d is published. A bounded public browser check confirmed the actual new hero poster and seventeen current footer links before the full run. All sixteen real production desktop/390px journeys passed under normal trusted HTTPS: fourteen body/footer journeys on main pages, Veterans alias root/nested guide and Dental alias directory, plus two actual poster-decode and keyboard playback/pause journeys. Every tested footer has all seventeen exact current names once, the intended canonical or own-host destinations, at least 16px link text, the full loaded emblem, unchanged menu branding and retained urgent/navigation behavior. There is no horizontal overflow. The public run ended November 16 at approximately 14:31 UTC; its two suites report sixteen passing tests.

Published desktop hero and phone current-hubs screenshots were reviewed. Menu-file hashes still match all three pre-task baselines. Both public logo images had already been decoded and size-verified in the initial release. No TLS bypass or new user data/analytics writes were used. The implementation scope is complete; the final verification-only checkpoint records these results without further runtime changes. The unrelated legacy source-test mismatch and existing held workflows remain separate.
