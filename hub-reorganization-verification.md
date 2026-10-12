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

Verified on **October 12, 2026** after checkpoint deployment propagation:

| Public route | Verified outcome |
|---|---|
| `https://abilityvillage.com/hubs` | Loads the five-group Support Hubs directory and Family & Everyday Support group. |
| `https://abilityvillage.com/community-participation` | Loads the Community & Participation landing page and the Volunteer and contribute path. |
| `https://abilityvillage.com/parents` | Retains the Parents Resource Hub and its practical next-step pathway. |
| `https://abilityvillage.com/gardening` | Remains available by direct URL and retains its Gardens4Us content, with no Home/header/footer promotion. |
| `https://abilityvillage.com/` | Exposes the deployed Support Hubs and Community & Participation discovery labels. |

All five routes returned HTTP 200 and rendered their expected public content in a live browser session. Anonymous-account 401 telemetry messages were excluded from this route-render check because they originate from the existing signed-in-only account overlay and do not affect the public hubs’ rendering.

### Canonical and alias behavior

The reorganization did not replace or redirect any established hub roots. Direct canonical paths remain the content homes. Production checks confirmed that tracking-parameter variants return HTTP 200 and publish the canonical, parameter-free URL rather than creating a duplicate indexed route:

| Requested URL | Published canonical URL |
|---|---|
| `/hubs?utm_source=hub-reorg` | `https://abilityvillage.com/hubs` |
| `/community-participation?utm_source=hub-reorg` | `https://abilityvillage.com/community-participation` |
| `/gardening?utm_source=hub-reorg` | `https://abilityvillage.com/gardening` |

Focused metadata coverage exercises the same query-parameter canonicalization for Support Hubs and Community & Participation before client application delivery.

Explicit live HTTP checks confirmed the intended request behavior:

- Apex canonical paths for `/hubs`, `/community-participation`, and the retained `/gardening` route return **HTTP 200** without a redirect.
- Their UTM variants also return **HTTP 200** without a redirect while emitting the parameter-free canonical tags listed above; this preserves campaign attribution without creating duplicate canonical URLs.
- The tolerated trailing-slash form `/hubs/` returns **HTTP 200** rather than breaking the route.
- `https://www.abilityvillage.com/hubs` returns a **301** redirect to `https://abilityvillage.com/hubs`, then returns **HTTP 200**. This confirms the existing host canonicalization remains intact.
