# Five-Group Support Hubs Reorganization — Verification Record

## Scope

The requested life-area reorganization adds a navigation and discovery layer around the existing Ability Village Resource Hubs. It does **not** delete existing guide routes, change canonical hub roots, or present incomplete specialty topics as published resources.

## Delivered structure

- A new public **Support Hubs** directory at `/hubs` groups all 16 canonical Resource Hubs into:
  1. Family & Everyday Support
  2. Learning, Rights & Future Planning
  3. Health & Wellbeing
  4. Access & Independent Living
  5. Community & Participation
- Every listed hub has three practical task shortcuts, implemented through shared hub architecture data and a reusable task-pathway component.
- The new `/community-participation` landing page provides source-respectful pathways to existing volunteering, support-group, civic participation, event, history, and directory routes.
- Desktop navigation now contains only: **Start Here**, **Support Hubs**, **Find Help**, **Resources**, **Community & Participation**, and **About**.
- Mobile navigation includes an expandable Support Hubs-by-life-area section plus direct Support Hubs and Community & Participation paths.
- Home and footer now expose the Support Hubs discovery path.
- Existing gardening content remains available by direct URL at `/gardening`, but its homepage/header/footer promotion was removed as requested.

## Content and URL safeguards

- All 16 original canonical roots remain in `shared/hubArchitecture.ts`.
- Hub task paths point to existing published routes; legacy placeholder topic fragments are removed from rendered shortcut links when no stable section anchor exists.
- Incomplete or source-sensitive specialty areas remain described as editorial-review work rather than being represented as live service content.
- The full route/content mapping and migration rules are documented in `hub-reorg-reports/hub-migration-manifest.md`.

## Local validation

Commands completed successfully:

```sh
pnpm check
pnpm vitest run --maxWorkers=1 --no-file-parallelism \
  server/hubReorganization.test.ts \
  server/hubReorganizationBrowser.test.ts \
  server/pagePreviewMetadata.test.ts \
  server/gardening.test.ts \
  server/gardeningBrowser.test.ts
git diff --check
```

Result: **23 focused tests passed across 5 files**, plus a clean TypeScript check and clean diff validation.

The browser journey explicitly verifies keyboard activation of the desktop **Support Hubs** menu, the direct **Community & Participation** navigation link, and a Support Hubs group chip. It also verifies mobile Support Hubs discovery, task links, existing Parent hub pathways, and no phone-width horizontal overflow on the new Community & Participation page.

## Responsive visual review

Reviewed in the running project preview:

| View | Result |
|---|---|
| `/hubs` desktop and phone | Five-group directory is readable; cards wrap cleanly; no horizontal overflow observed. |
| `/community-participation` desktop and phone | Hero, task cards, learning paths, and accessibility-conscious callout remain readable and usable. |
| `/parents` desktop and phone | Existing Parents Resource Hub retains its content and adds the shared task-pathway layer without a route change. |
| Desktop header | Top-level navigation now matches the requested six-path structure. |
| Mobile menu | Support Hubs and Community & Participation remain reachable from the menu. |

## Production verification

Pending the post-checkpoint deployment propagation check on `https://abilityvillage.com`.
