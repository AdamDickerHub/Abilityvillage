# Privacy-Safe Page-Interest Reporting — Production Verification

**Release date:** October 18, 2026  
**Checkpoint:** `cd665c7b`

## What was launched

Ability Village records a daily **aggregate view count** from the canonical production domains only (`abilityvillage.com` and `www.abilityvillage.com`) for three public surfaces:

1. the Home page;
2. Explore Our Hubs (`/hubs`, including its retained `/support-hubs` compatibility alias); and
3. the root of each of the 16 canonical Resource Hubs.

The count is a daily counter by fixed surface and, for a hub root, fixed canonical hub ID. It is not an audience profile, unique-visitor metric, or click path.

The protected **Page Interest** administrator report shows summary cards and ranked visual rows. It is linked from Administrator Dashboard and administrator navigation. Anonymous visitors receive the explicit “Administrator access required” boundary.

## Privacy contract

The public event input accepts only:

- `surface`: `home`, `support_hubs`, or `hub_root`;
- `hubId` only when the surface is `hub_root` and only when it matches a canonical hub.

The reporting path deliberately does **not** collect or retain a name, email, account or user ID, IP address, browser/device identifier, session identifier, cookie value, referrer, query string, full path, visitor history, timestamp, or free-form value. Client-side session storage only prevents duplicate counts for the same approved surface during one browser session; it is never sent.

Views of admin, account, directory/search/detail, article, CMS, submission, embedded, token, and other non-allowlisted routes are ignored.

## Production evidence

A fresh, signed-out production browser context was used after rollout. The test intercepted the tracker request before it could write, preserving the launch dataset for real visitors.

- Home emitted exactly `{ "surface": "home" }`.
- Explore Our Hubs emitted exactly `{ "surface": "support_hubs" }`.
- Education Resource Hub emitted exactly `{ "surface": "hub_root", "hubId": "education" }`.
- An Education child page did not emit a tracker request.
- All 28 routes explicitly retained in the decision record were production-verified without rendering a 404/not-found page. This included urgent aliases, legacy guide aliases, legacy labels, the Foster Care children alias, the singular condition alias, all three declared directory handoffs (with their declared query handoff intact), and the `/support-hubs` compatibility route.
- The `/support-hubs` compatibility alias rendered the public Support Hubs surface. `/crisis` resolved to Crisis & Safety Support and `/critical-incident-report` resolved to the abuse/neglect report route.
- `/admin/page-interest` was denied to a signed-out visitor and had no 390px horizontal overflow.
- The restored optional Education hub checklist was visible at 390px without overflow.

The database table had 18 pre-release browser-test rows (43 aggregate counts) before release. Those test-only aggregate rows were deleted before launch. A subsequent baseline check found four additional local/preview validation rows (23 aggregate counts); these were also deleted rather than treated as visitor activity. The tracker now blocks every non-canonical host before recording, and the browser coverage confirms that local/preview pages make no recording request. The report is therefore intentionally empty until genuine canonical-domain traffic accumulates. See `page-interest-baseline-review-2026-10-18.md`.

## Related editorial and redirect decisions

The approved first guide commissions and the redirect disposition record are stored alongside this verification:

- `selected-hub-guide-commission-briefs.md`
- `commission-and-redirect-decisions-2026-10-18.md`

No speculative redirect was activated. Source-declared aliases remain as-is, and new redirect candidates remain on hold until their documented parity, safety, CMS, analytics, and SEO evidence is complete.

## Validation

- `pnpm check` passed.
- `server/pageInterest.test.ts`: 5 privacy, validation, and access assertions passed.
- `server/pageInterestBrowser.test.ts`: public payload minimization, allowlist, and session de-duplication passed.
- `server/hubProgressAndInsights.test.ts`: 6 assertions passed.
- `server/hubProgressAndInsightsBrowser.test.ts`: all 16 checklist and minimized task-click regression path passed.
- `git diff --check` passed.
