# Firebase New York Dentistry Intake — Private Setup Record

**Setup status:** Private governance foundation created. A narrow manual administrator-console intake exception is active; all application-mediated intake remains disabled.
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

The governance path `dentistry_source_registry/ny_intake_policy_v1` stores the approved policy metadata. The private `dentistry_review_intake` collection also now contains five manually entered, `intake_only` candidate bundles: four facility candidates—NYU Dentistry Oral Health Center for People with Disabilities (10010), Columbia University Pediatric Dentistry Clinic (10032), Staten Island University Hospital — Dental Medicine (10305), and Northwell Health Dental Clinic (11040)—plus the separately source-backed Ron Kosinski, DMD provider-to-facility candidate at NYU (10010). Each bundle is source-scoped and listed in [the manual intake record](ny-special-needs-manual-intake-2026-10-30.md). Their reviewed field statuses and source limits are recorded in [the field review record](ny-special-needs-field-review-2026-10-30.md). They contain no patient, caregiver, appointment, insurance-member, or credential data and are not public listings.

## Approved scope and retention

The policy is limited to New York dentists, practices, facilities, and claim-specific source evidence. It permits only the following future private collection roots after source-by-source authorization:

- `dentistry_source_registry`
- `dentistry_review_intake`
- `dentistry_review_evidence`
- `dentistry_publication_events`

No Firebase path may be treated as a public directory, search index, or automatic feed into `directory_listings`. Each public record remains subject to the existing explicit Ability Village final-approval workflow and audit trail.

Reviewed source evidence and publication audit history are to be retained for 24 months. Candidate records marked `do_not_publish` or `not_substantiated` are to be deleted after 90 days. This is a policy commitment, not an automated deletion job; the five current `intake_only` candidate bundles retain their next-review dates but no retention timer or automatic public workflow has been configured.

The Firebase intake must never contain patient or caregiver data, clinical records, appointments, insurance or member identifiers, raw-source harvesting, or credentials. It is limited to the minimum public-business information and dated, claim-specific evidence that a reviewer is authorized to retain.

## Application connection hold

No app credential, Firebase client configuration, service account key, application-mediated Firebase connection, or public listing has been created. The project’s browser-console owner access does not make a source authorized for collection or publication. The five console-created private candidate bundles are authorized only under the separate manual administrator-console exception below.

The Directory Administrator approved the manual-only source matrix on 30 October 2026. It permits only the exact, bounded uses recorded there and continues to exclude bulk or aggregate NYSED provider data, InsureKidsNow provider enumeration, and all outreach. The source registry and review rules are described in [the New York dental source registry](ny-dental-source-registry.md).

The approved manual-only decisions are in the [New York dentistry source authorization matrix](ny-dental-source-authorization-matrix.md). The later manual exception authorizes only the five documented console-created candidate bundles; it does not activate an application write, a Firestore-to-directory sync, or publication.

A future application connection must use a named non-human principal with least-privilege access, no Owner or Editor role, and no long-lived shared key. It must be a server-side, path-allowlisted mediator that enforces New York state scope, source URL and timestamp requirements, allowed workflow transitions, the ZIP-level deduplication rule, and the separate final-publication gate. Direct browser/client Firebase access remains disabled.

## Mediator readiness

The web project currently exposes no Google Cloud workload-identity environment or managed Firebase service principal. It also has no Firebase client SDK, Admin SDK, API key, service-account key, or application Firebase configuration. A fail-closed server mediator contract now names only the four approved private collection roots and reports `workload_identity_required`; it makes no Firestore call until a named, short-lived non-human workload identity can be bound to a custom path-limited Google Cloud role. This preserves direct-client denial and prevents a personal account or downloadable credential from becoming an improvised integration.

On 30 October 2026, the project enabled the Workload Identity Federation console prerequisite and created the dedicated service account `ability-village-dentistry-medi@ability-village-dental-review.iam.gserviceaccount.com`. It has **no keys**, **no project role**, no pool/provider binding, and no ability to read or write Firestore. No workload identity pool was created because the current managed web host does not expose a trustworthy OIDC issuer to bind. No billing account was enabled or connected.

The remaining implementation choice is a billing-gated runtime that can issue a verifiable OIDC token for this exact service account, followed by a narrowly scoped role and server mediator deployment. Before enabling or attaching a billing account, confirm the expected Google Cloud billing notice and runtime cost with the Directory Administrator. Do not create a Firebase key as an alternative.

**Directory Administrator decision — 30 October 2026:** Do not open or attach Google Cloud billing. Keep the mediator disabled and Firebase locked. The dedicated identity remains intentionally unprivileged for possible future use; it must not receive a key, role, workload-identity pool/provider binding, or Firestore access unless this decision is explicitly revisited.

## Manual administrator-console exception — 30 October 2026

The Directory Administrator subsequently authorized reopening Firebase **only** to add a small number of manually reviewed, New York source-evidence candidate bundles through the Firebase Console. This exception does not enable the server mediator, direct browser/client access, a service-account key, an API key, an application SDK, billing, bulk collection, or public publication.

Each console-created document must be a private, `intake_only` candidate or field-specific evidence bundle within the existing allowlisted review roots. It must retain the exact source URL, source-check timestamp, source role, scope, source wording, and the explicit `not mentioned`, `not verified`, or `requires confirmation` status where evidence is absent or applies only at a broader institutional level. The reviewer must create one candidate at a time and must not use InsureKidsNow provider results, NYSED bulk lookup, payer-directory enumeration, or outreach.

The existing Firestore rules continue to deny all direct application client reads and writes. No Firestore document may create or update `directory_listings`, become public search data, or be treated as a recommendation, insurance guarantee, availability statement, or clinical-fit finding. The server mediator remains fail-closed and unprivileged.

## Cost and intake freeze — 30 October 2026

The Directory Administrator directed that this Firebase work must not build a large bill to populate a broad dentist roster. The project remains on the no-cost Spark plan: no billing account, paid Firebase feature, server mediator, bulk import, scraper, scheduled collection, or additional candidate intake is authorized.

The current private intake is capped at five records: four facility candidates and one separately sourced provider-to-facility candidate. The partially opened review-metadata form was cancelled without saving. Future Firebase writes require a new explicit Directory Administrator authorization; this freeze does not prevent source review of the existing five records in the project audit trail.
