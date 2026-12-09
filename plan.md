# Ability Village brand authorization

Extend the existing React, Express/tRPC, MySQL and account system. Preserve the Directory, all hubs, original branding, repository history and unrelated security/service holds. Use the existing navy, teal, warm-white and serif-heading design, with a readable editorial introduction and a task-focused administrative workspace. Do not change the menu-bar logo.

## Permission and identity

Each authorization has a random public ID, a named organization, an existing registered holder account, a relationship (hub leader, partner, sponsor or organization), an optional single hub, approved HTTPS origins, a precise public usage scope, selected original assets and an expiry. Administrators create drafts, explicitly approve, suspend, resume, renew and permanently revoke permissions. Existing admin roles are the only issuing authority. The assistant receives no separate account or bypass. Administrative actions have an append-only event history, actor IDs and optimistic concurrency protection. A holder accepts the current version of the usage agreement before approved permissions become active. Holders can request renewal but cannot approve themselves.

## Controlled display and verification

Serve individual HTML iframe embeds under /api/brand/embed/:id/:assetKey. Every request checks current status, expiry, agreement and exact authorized asset. Cache prevention and a 60-second refresh withdraw hosted display from already-open online frames. CSP frame-ancestors restricts third-party display to exact approved HTTPS origins. A mandatory link opens /brand/verify/:id. Verification exposes only relationship, hub, domain, scope, effective status, permitted asset names and dates. Private contact/account/notes/audit information stays protected. Drafts are not public. Unknown IDs and database errors fail closed, never produce an active mark.

Hosted revocation does not erase screenshots, copied files, old offline pages or existing publicly available artwork. Do not offer permanent external logo downloads, monitoring trackers, DNS changes or permissions to edit third-party websites.

## Resource center and agreements

/brand is a public introduction and private account-scoped resource center. Approved holders see only their own permissions, their authorized materials, copyable iframe codes and versioned usage agreement. A separate /brand/guidelines contains usage rules, truthful relationship labels, no alteration/sub-licensing, removal obligations and a clear no-endorsement distinction. Existing logo, hub badges, general Ollie and matching hub Ollies are reused. Seal of Approval permissions remain disabled until the owner supplies official artwork and approves a substantive review standard; sponsorship is never certification. No test or real permission is automatically issued during development.

## Project structure

- shared/brandAuthorization.ts: shared public types, original-art catalog, normalized origin rules, status/lifecycle helpers and agreement version/copy.
- drizzle/brandAuthorizationSchema.ts and drizzle/migrations/: additive authorization and append-only audit tables; finite explicit migration, no startup DDL or unrelated schema changes.
- server/brandAuthorizationStore.ts and server/routers/brandAuthorization.ts: durable queries, transactions, admin and holder access control.
- server/brandAuthorizationHttp.ts: fail-closed, noncacheable iframe display and server-rendered verification route.
- client/src/pages/BrandResourceCenter.tsx, BrandGuidelines.tsx, BrandVerification.tsx, AdminBrandAuthorizations.tsx: accessible public/holder/admin experiences.
- Existing App, router, admin and footer registries: narrow discoverability integration and synchronized source-derived page manifest.

Use existing check-only TypeScript/build tooling, isolated unit/transaction fixtures and anonymous HTTP requests. Managed database is shared with production: create only the approved new empty tables, never test lifecycle mutations against live business data. Browser testing is not requested; do not launch it. A read-only implementation reviewer traces the security and requirements before handoff. Save via an accepted canonical-main push; continuing auto-publish authorization remains as configured.
