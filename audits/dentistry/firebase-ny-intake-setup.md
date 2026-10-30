# Firebase New York Dentistry Intake — Private Setup Record

**Setup status:** Private governance foundation created. Candidate intake is disabled.  
**Approved scope:** New York dentistry source-evidence intake and human review only.  
**Approval date:** 30 October 2026.  
**Data owner:** Ability Village Directory Administrator.

## Firebase configuration

The isolated Firebase project is `ability-village-dental-review`. It uses the default Cloud Firestore database in `nam5` (United States multi-region), Standard edition, on the no-cost Spark plan. Google Analytics and Gemini in Firebase were not enabled. Scheduled backups were not configured and no billing-plan upgrade was made.

Firestore was created in production mode. Its current rules deny every direct client read and write:

```text
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

The only created Firestore path is `dentistry_source_registry/ny_intake_policy_v1`. It stores the approved governance policy as metadata. It contains no provider, practice, facility, patient, evidence, or source-result record.

## Approved scope and retention

The policy is limited to New York dentists, practices, facilities, and claim-specific source evidence. It permits only the following future private collection roots after source-by-source authorization:

- `dentistry_source_registry`
- `dentistry_review_intake`
- `dentistry_review_evidence`
- `dentistry_publication_events`

No Firebase path may be treated as a public directory, search index, or automatic feed into `directory_listings`. Each public record remains subject to the existing explicit Ability Village final-approval workflow and audit trail.

Reviewed source evidence and publication audit history are to be retained for 24 months. Candidate records marked `do_not_publish` or `not_substantiated` are to be deleted after 90 days. This is a policy commitment, not an automated deletion job; no candidate documents exist yet, so no retention timer has been configured.

The Firebase intake must never contain patient or caregiver data, clinical records, appointments, insurance or member identifiers, raw-source harvesting, or credentials. It is limited to the minimum public-business information and dated, claim-specific evidence that a reviewer is authorized to retain.

## Current hold before any provider intake

No app credential, Firebase client configuration, service account key, source-authorized collection, candidate record, evidence record, or public listing has been created. The project’s browser-console owner access does not make a source authorized for collection or publication.

Before a first New York candidate can be written, the Directory Administrator must approve a source matrix for the exact source, collection method, permissible fields, retention, terms review, and public-reuse limits. The matrix must continue to exclude bulk or aggregate NYSED provider data and InsureKidsNow provider enumeration. The source registry and review rules are described in [the New York dental source registry](ny-dental-source-registry.md).

The proposed manual-only decisions are in the [New York dentistry source authorization matrix draft](ny-dental-source-authorization-matrix-draft.md). It is a review artifact only; it does not activate a source, permit an intake write, or authorize publication.

A future application connection must use a named non-human principal with least-privilege access, no Owner or Editor role, and no long-lived shared key. It must be a server-side, path-allowlisted mediator that enforces New York state scope, source URL and timestamp requirements, allowed workflow transitions, the ZIP-level deduplication rule, and the separate final-publication gate. Direct browser/client Firebase access remains disabled.
