# November 20: Ollie replacements, stacked hub menus and broad homepage hero

## Authorized scope

Replace the Veteran Entrepreneurship program mascot with the supplied business-plan Ollie. Replace the general Home/About/main-footer mascot with the supplied waving Ollie carrying the Ability Village emblem. Put the existing main Ability Village menu above each existing hub menu. Broaden the homepage hero to represent health, education, everyday living, work, veterans, accessibility and belonging.

## Implemented behavior

The new general mascot uses proportional transparent lossless 800×966 and 320×386 managed WebPs. The business program uses 800×960 and 320×384 WebPs. Originals are preserved outside the project, with original and output hashes in the asset preparation manifest. The user-supplied originals were not reopened for viewing. Derived output and actual browser display were inspected. Browser display confirms proper transparency and complete poses.

Kinship Care and Assistive Technology explicitly retain the earlier user-approved red-scarf standard Ollie through a separate `HUB_STANDARD_OLLIE` constant. All 28 themed hub mascots and the Veterans AI program artwork remain unchanged; only the entrepreneurship program changes. Existing logo, badges, program tools and homepage video/poster remain intact.

The extracted original main navigation now appears as a compact 56px row above the original 88px hub header. Its original icon/wordmark, main destinations, grouped 30-hub directory and Neurodiversity-first ordering remain. Main-menu links from hubs use real central-site destinations, including Home and Explore Our Hubs. Hub-owned navigation and urgent support retain their established same-host paths. Content padding is 144px; scoped 200px anchor clearance overrides legacy inline margins and includes the existing sticky section bar. The additional-hub measurement now uses the lower hub header bottom (144px), not the first main header (56px). Print hides the stack and removes its padding. Normal main-site pages retain the original navigation layout.

The main mobile drawer has Tab containment, Escape/close refocus, scrolling cleanup and desktop-resize cleanup. Opening either hub or main navigation closes the competing menu. Desktop dropdowns support Escape/refocus. Explicit hub Home clicks return to the top even when Wouter changes only a fragment. Main compact-menu targets meet a minimum 44px height.

Exact homepage H1: **One community. Many needs. A clearer path forward.**

Exact eyebrow: **Practical resources for every stage of life.**

Exact introduction: Ability Village helps individuals, families, caregivers, and communities find, understand, and use practical resources for real life. Explore guidance for health, education, everyday living, and work, alongside resources for veterans, accessibility, and belonging.

## Validation record

- 166 focused source/render safeguards passed, including shared stacked-header output for every existing hub, normal Home/About output, branding, hub identities, canonical/route modules, footer links, artwork and exact broad hero/media/CTA behavior.
- Five actual preview mascot replacement journeys passed: Home desktop/phone, About phone, business desktop and documented Veterans-alias phone. Actual assets decoded; other themed and approved-standard variants were checked.
- Measured 1280/1100/1024/768/320px preview geometry shows a 56px main row, no horizontal overflow and title clearance.
- Final-version TypeScript, production build and whitespace checks passed, including all final measured-header, anchor, mobile-resize and own-Home corrections.
- All seven complete final stacked-menu browser cases passed, including four central/alias navigation journeys,320px phone/768px tablet geometry and direct Communication library fragment/reload focus below both menus and sticky navigation. All eight retained compact-footer breakpoints passed with their unchanged limits. All five focused replacement journeys passed again on the final runtime.
- Release81b5bb92 publicly serves exact entry `/assets/index-B15542ey.js`. All nine trusted canonical cards, four exact WebP byte/signature/SHA-256 checks and private/missing-page noindex/404 protections passed at14:27:58 UTC. All54 real production browser cases passed: five replacement, seven stacked-menu,34 root and eight retained footer journeys. No production proxy or TLS bypass was used.

## Precise test reconciliation

Existing source-location assertions now inspect `MainNavigation.tsx` rather than the intentionally extracted `Header.tsx`. Frozen pre-change baselines remain pinned. A test-only helper reverses exactly four approved homepage text changes for strict comparisons; all other markup/media/path content remains strict. The original main icon and wordmark have dedicated AST-based preservation checks. The pre-existing `editorAccessNavigation.test.ts` expects Editor Workspace links absent from the prior published Header as well (zero matches at `45f51ed1`). It was not changed, and no editor privileges were added to satisfy that stale assertion. Focused passing counts exclude this unrelated pre-existing expectation.

## Release and safety boundaries

Production verification must wait for the exact newly built entry, then use real trusted HTTPS hosts without proxying production or bypassing certificate validation. All four new public assets must match exact signatures, sizes and SHA-256 hashes. Public canonical cards, private noindex and real missing-page 404 protection must remain valid.

No database, directory listing/filter/workbook, DNS, email, billing, credentials, Firebase, scheduler, live AI, editorial intake or held approval changes are included. Existing 30 hubs, 17 exact aliases, badges, source guidance, urgent support and private indexing protections remain.

### Findings corrected before the candidate checkpoint

The first compact-footer run passed seven cases but measured2457.48px at320px, above its unchanged2450px expanded-layout cap. Main-footer small-screen row gap was reduced by8px, preserving the110px-wide Ollie and all44px link targets. All eight retained breakpoint checks then passed.

Stacked-menu acceptance detected the additional-hub old56px measured padding; the actual lower-header measurement was corrected to144px. The legacy library inline anchor margin is now overridden only on actual stacked hubs with200px clearance; direct-load/reload focus below both menus and the sticky bar passed. A subsequent full Communication navigation journey detected a real old Wouter fragment-only Home issue: URL returned to the root but scrolling stayed at Start here. Explicit own-Home links now scroll top, without changing their same-host destinations or library content. Final complete seven-case acceptance subsequently passed before publication.

All34 current root-browser checks passed across30 hub roots, both standard variants at desktop/phone and two existing veteran programs. This supplements the five focused mascot journeys, not a claim of exhaustive browser/device coverage.

### Candidate release gate completed

Final166 source/render checks, TypeScript/build/diff, five replacement journeys, seven stacked-menu journeys and eight retained compact-footer journeys passed. All34 root checks also passed, covering the shared integration across all hubs and existing veteran programs. Preview desktop/phone main menus and broadened hero, new general introduction, original themed variants and direct fragment screenshots were reviewed. The validated combined candidate was saved as81b5bb92 and subsequently publicly verified below.

## Final public completion record

All three November20 scopes are complete and publicly verified together. Release81b5bb92 serves fresh `index-B15542ey.js`, after bounded checking initially observed the former entry and correctly waited for the new build. Trusted checks passed all nine public/canonical cards, all four exact asset sizes/signatures/hashes, the real missing-page404/noindex and private account noindex.

All five real replacement journeys passed (Home1280/390, About390, central business1280 and actual Veterans HTTPS alias390). All seven stacked-menu journeys passed, including real central/Veterans/Caregivers transitions, complete30-hub directory destinations, keyboard/Tab/Escape/close/refocus behavior, own-Home fragment reset,320px phone/768px tablet, and direct Communication library load/reload focus below fixed and sticky menus. All34 hub/program root journeys passed, followed by all eight retained main/Veterans compact-footer breakpoints with unchanged limits. Final totals are54 distinct preview and54 real-production browser cases, plus166 focused source/render safeguards and final TypeScript/build/diff checks. These are defined acceptance cases, not a claim of exhaustive every-browser or device certification.

Actual public desktop/narrow-phone stacked menus, new regular and business artwork and full-pose transparency were reviewed. Early Home captures were loading frames; a final trusted live capture explicitly awaited actual existing hero-background and original video-poster decode, then confirmed both visibly rendered with the broad heading and original CTAs. No image/video repair or additional runtime change was necessary. The decoded screenshot is `/home/ubuntu/reports/november20-combined-release/live-home-1280-decoded-hero.png`.

After the validated/public runtime checkpoint, changes are only this completion audit and the scoped tracker. The final verification-only save does not change runtime, art, branding, menus, routes, SEO/privacy, data, services or prior approval holds. No unrelated editor privileges, Firebase, disabled scheduler, DNS, email, billing, credentials or held intake actions were activated.

Completion recorded at 2026-11-20T14:35:44Z.
