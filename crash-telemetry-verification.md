# Crash Telemetry, Recovery UI, and Protected-Route Stability — Verification

## Privacy model

Ability Village now records **aggregate client crash events** for production diagnosis. Each event contains a deterministic fingerprint, event source, a short sanitized message, the pathname without query parameters, an occurrence count, and first/last-seen timestamps. It intentionally excludes stack traces, visitor identifiers, account identifiers, email addresses, IP addresses, form values, full URLs, and query-string values. Administrators may acknowledge an event, but the acknowledgement stores no user identity.

## Recovery experience

The global error boundary now presents a plain-language recovery view rather than a technical stack trace. It tells visitors that their information has not been submitted or changed, provides **Try again**, **Go to homepage**, and **Contact Ability Village support** options, and states the privacy limits of the anonymous technical alert.

## Monitoring workflow

A new administrator-only Crash Monitoring workspace displays unique event count, open events, total occurrences, events seen in the last 24 hours, redacted route and source, timestamps, recurrence count, and an acknowledgement action. The route is covered by the existing private-administration no-index behavior.

## Validation

On September 22, 2026:

| Check | Result |
|---|---|
| TypeScript | `pnpm check` passed with no errors. |
| Privacy, recovery, and telemetry contracts | 3 focused tests passed. |
| Existing Account repair regression | 2 focused tests passed. |
| Account client-navigation browser test | Passed. |
| Protected-route client smoke test | Passed across Account, Admin, nested Admin, Editors, CMS, and Person Hub route patterns. |
| Database migration | `0055_amusing_lord_tyger.sql` created the event table; `0056_strong_shatterstar.sql` removed the unused acknowledgement identifier. Both were applied after review. |

Production verification remains the final release step after the new client bundle propagates.

## Visual review

The administrator crash-monitoring workspace was reviewed in the authenticated preview at desktop and **390 × 844** mobile widths. The desktop workspace presents a concise dark monitoring header, four readable status cards, and a clear empty state. On the phone layout, the metrics stack vertically without horizontal overflow and the event list retains its accessible refresh and acknowledgement affordances.

## Production verification

On September 22, 2026, the production client bundle was confirmed to contain the new Crash Monitoring workspace, stack-free recovery interface, and unhandled-promise telemetry handler. A Chromium client-navigation smoke check traversed Account, Administrator, nested Administrator, Editors, CMS, and Person Hub route patterns without rendering either the legacy or new error boundary. A follow-up live console inspection returned **no console errors** and no React #300 hook-order failure. The test did not deliberately trigger a production crash or create telemetry records.
