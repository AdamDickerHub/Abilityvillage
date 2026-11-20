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
- Trusted fresh-public-release verification remains pending before publication is claimed.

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

Final166 source/render checks, TypeScript/build/diff, five replacement journeys, seven stacked-menu journeys and eight retained compact-footer journeys passed. All34 root checks also passed, covering the shared integration across all hubs and existing veteran programs. Preview desktop/phone main menus and broadened hero, new general introduction, original themed variants and direct fragment screenshots were reviewed. The combined candidate checkpoint is next; real production checks are not yet claimed.
