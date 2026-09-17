# Dental Petition Supporter List — Verification

## Privacy and access design

The Dental Access for Every Ability signer records already persist privately in the campaign database with explicit petition consent, duplicate protection by email hash, a supporter category, optional location, and signed timestamp. This release provides a **dedicated administrator-only** presentation of those records at `/admin/petition-supporters`; it does not create a second copy of signer data.

The new administrator interface includes a total count, case-insensitive name/email/location search, 25-record pagination, signed timestamp, supporter type, optional location, and a mail link for follow-up. The API returns only fields necessary for this task and deliberately excludes the stored email hash. Non-administrators receive an access-required state and cannot invoke the full list API; editors remain unable to call the new admin list procedure. Public campaign and partner-widget paths continue to expose only the aggregate supporter count.

## Interface review

Desktop review confirmed the dedicated supporter page displays its privacy boundary, total, searchable table, and navigational return to the Admin Dashboard. The Admin Dashboard now has an immediately visible **Dental Petition Supporters** action button and a persistent desktop workspace-navigation link.

At 390 × 844, the page retains a clear administrator-only heading, readable count card, supporter-list context, and touch-sized search controls without horizontal page overflow. The complete table remains horizontally scrollable within its own container on narrow screens rather than extending the page layout.

## Automated validation

TypeScript passed. Focused tests passed: 18 assertions across the supporter-list route/interface contract, server-side authorization boundary, signed-out mobile browser state, existing petition router safeguards, and server-rendered crawler metadata. The server now supplies `noindex, nofollow` metadata to both `/admin/*` and `/editors/*` routes before the client application loads.

## Editor access correction

A follow-up privacy check found the legacy Dental Access editor page also rendered signer names, email addresses, and locations. That duplicate access was removed before release. The editor workspace now exposes only the aggregate signature count and makes clear that supporter details are administrator-only. Its former signer-list tRPC procedure was removed entirely; focused coverage verifies that neither the UI nor server router retains an editor signer-list path. Administrators continue to access the dedicated list at `/admin/petition-supporters`.

## Production verification

On September 17, 2026, the live custom-domain route `https://abilityvillage.com/admin/petition-supporters` was verified after deployment propagation. Server-delivered metadata now marks the private route `noindex, nofollow` with its canonical private route URL before the client loads. A production 390 × 844 unauthenticated-browser check received the administrator-access-required state, exposed no supporter contact links in the page main content, and had no horizontal overflow.

The verified access boundary means petition signer details remain available only after an administrator authenticates. The dedicated production route, Admin Dashboard navigation, and mobile privacy behavior are live.
