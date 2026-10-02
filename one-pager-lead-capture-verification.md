# Tailored Overview Lead Capture — Verification

## Release scope

The three tailored Ability Village overview pages now end with an **audience-aware connection form**:

| Overview | Form focus |
|---|---|
| Families | A practical next step for school, care, family, or support questions |
| Veterans & military families | Benefits, transition, housing, care, family, or military-community support |
| Professionals & community partners | Referrals, resource contributions, and partnership conversations |

Each form collects only a name, email address, optional organization/role, optional message, and explicit follow-up consent. It says clearly that the request is **not public**, does **not** subscribe the visitor to a newsletter, and will not be sold.

## Privacy and safety controls

- Required, specific follow-up consent; no default consent.
- An inaccessible-to-users honeypot field silently accepts and discards bot submissions.
- Lead records intentionally exclude IP addresses, browser fingerprints, account identifiers, sessions, and referral history.
- Public requests are stored in the private `one_pager_leads` table.
- Only administrators can list leads or change their status and private notes.
- A private owner notification is sent on a saved lead; the visitor receives a receipt when the transactional mail service is available.

## Administrator workflow

`/admin/one-pager-leads` provides a protected private queue with audience, contact details, submitted message, recorded-consent timestamp, internal notes, and **New / Contacted / Closed** status controls. It is linked from the administrator dashboard as **Overview Leads**.

## Validation

- `pnpm check` passed.
- Five focused Vitest suites passed: **11 tests** covering lead privacy, consent, honeypot behavior, administrator protection, audience-specific form rendering, responsive form behavior, existing audience overview behavior, and protected-route smoke coverage.
- Full-page desktop review of the Family overview confirmed the form is visually separated from navigation, has a legible two-column layout, and remains at the bottom of the page.
- Full-page 390 px review of the Veterans overview confirmed the form reflows into a single readable column without horizontal overflow.
- The database migration `0059_broken_reaper.sql` was reviewed and applied. It only creates the private lead table and two status/audience indexes.

## Production verification

On October 2, 2026, a live 390 px Chromium check verified all three public tailored overview routes on `abilityvillage.com`:

- **Family**, **Veterans & military family**, and **Professional & community partner** pages each render one **Send request** action, the private-request/no-newsletter disclosure, and a mobile layout without horizontal overflow.
- `/admin/one-pager-leads` correctly renders the administrator-access boundary for an unauthenticated browser and does not render either error boundary.
- No fabricated contact was submitted to production merely for testing, so no test lead or unexpected owner notification was created.

The private queue UI, role gate, status actions, and notes flow are covered in the local contract and protected-route suites. A real production administrator session was not available in this workspace, so the first genuine lead should be reviewed through the private **Overview Leads** queue as an operational check.
