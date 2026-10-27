# New York Dentistry Directory — Source Registry and Review-Only Intake Standard

**Registry status:** finished source registry; **not** a provider roster or an import log.  
**Research verification date:** 27 October 2026.  
**Jurisdiction:** New York State, unless a source explicitly states a narrower area or population.  
**Preparation status:** No individual provider data have been imported, matched, published, or verified through this registry.

## Purpose and non-endorsement boundary

This registry governs how a future New York dentistry directory may preserve source provenance and make limited, dated statements after human review. It is a navigation and evidence-control document, **not medical, dental, insurance, accessibility, or referral advice**. A directory card is never a recommendation, guarantee of clinical fit, endorsement, eligibility finding, insurance determination, or statement that an appointment is available.

> **Reader-facing boundary:** “Directory information is source-dated and may change. It does not confirm current appointment availability, acceptance of new patients, insurance coverage, accessibility, accommodations, sedation capability, hospital privileges, referral requirements, or clinical suitability. Contact the office, plan, and relevant care team to confirm what you need.”

### Registry-wide rules

1. **Evidence is claim-specific.** A source may support only the statement it actually makes, for the exact location, plan, age group, date, and service scope shown.
2. **No inference from silence.** A missing result or omitted field means **“not found/not mentioned as of [date]”** or **“not publicly stated,”** not “no.”
3. **Preserve the source snapshot.** Every reviewed claim needs the exact URL (or official result URL / dated manual record), source title and issuer, capture/verification timestamp with time zone, and the selection/search context that produced it.
4. **Separate source records.** Do not merge FFS Medicaid enrollment, a managed-care network entry, new-patient indicator, practice statement, license record, accessibility statement, sedation statement, or hospital-privilege evidence into one unsupported conclusion.
5. **Use exact source language and safe labels.** Do not convert “listed,” “reported,” “registered,” or “source states” into “accepts,” “is in-network,” “accessible,” “offers sedation,” “has privileges,” or “is appropriate for” without the corresponding evidence.
6. **No automated harvesting or roster creation from restricted sources.** In particular, NYSED license search data are not an import feed, and this registry does not authorize provider enumeration from InsureKidsNow. NYSED terms restrict commercial republication/distribution and aggregation beyond licensing verification.[7]
7. **Human review precedes publication.** A candidate record, source capture, or Firebase intake item remains private and review-only until it completes the staged workflow below.

## Minimum evidence envelope for any future candidate

Store one evidence item per claim, rather than a single unsupported “verified” flag. A reviewer must retain the following before a claim can be considered for a draft:

| Evidence element | Required content |
|---|---|
| Internal candidate ID | A non-public identifier; it is not a statement that a provider has been approved or contacted. |
| Claim and scope | The precise field/value, plus the specific provider or facility, service location, plan/network, age group, route, sedation level, referral condition, or time scope to which it applies. |
| Source identity | Source organization, page/result title, source role, exact URL or official result URL, and issuer. |
| Capture context | Search terms; selected State/market/program/plan; filters; result position only if useful; and displayed source last-updated date when available. |
| Date evidence | `source_checked_at` in ISO 8601 with time zone; any displayed effective, registration-through, last-updated, or review date; and a reviewer-set next-review date. |
| Evidence capture | Permitted dated screenshot/PDF, structured manual record, or approved source reference; retain the exact quoted wording needed to support the field, not a full scraped page. |
| Reviewer decision | `intake_only`, `needs_follow_up`, `substantiated_for_draft`, `not_substantiated`, or `do_not_publish`, with reviewer ID, decision time, and reason. |
| Public wording | The exact dated label proposed for publication, including all limits. |

No record may use bare `verified: true` as a substitute for this envelope. Source capture does not itself establish a current provider relationship, quality, availability, medical suitability, or authorization to republish source content.

## Source-role registry

The rows below describe **what a source class may substantiate after a source-specific review**, not facts about any dentist, clinic, or plan.

| Source role | What it may substantiate | Required retained evidence and date | Public-label rule | Unknown without separate evidence |
|---|---|---|---|---|
| **1. InsureKidsNow.gov New York dentist finder — child Medicaid/CHIP discovery filter** | The public finder offers New York selection, an “Accepts New Patients” control, and a special-health-care-needs criterion. For a documented selected benefit plan and time, it can support that the finder displayed a result or filter state. The finder’s purpose is Medicaid/CHIP dental navigation, not a comprehensive New York adult-dental directory.[1][2][3] | Finder URL; selected State = New York; displayed benefit-plan name; selected new-patient value; special-health-care-needs filter value; result URL or dated manual record if available; `source_checked_at`; and the finder’s warning/office-confirmation note. Keep privacy/disclaimer context with the research record.[4][5] | “The InsureKidsNow finder **displayed** [filter/result] for [selected plan] on [date].” Describe special-health-care-needs as a **finder search criterion only**. “Accepts new patients” must be attributed to the selected plan and date. | Current acceptance; referral policy; individual accommodations, communication supports, accessibility, expertise, age scope, appointment capacity, and coverage under another plan. Do **not** create or publish a provider roster from this source under this registry. |
| **2. NYSED Office of the Professions — individual dental license/registration lookup** | For an individually checked dentist, the official displayed name, profession, license/registration number, NYSED address/location, original New York licensure date, exact registration status/through date, and separately checked discipline-search result. “Registered” is a dated regulatory-status signal, not a practice profile.[6][8][9] | Exact official search/result URL or dated manual record; queried name; profession; displayed license/registration number; exact displayed status; registration-through date; NYSED location labeled as such; separate discipline-result URL/date; `verification_checked_at` with time zone; terms review. | Internal/review wording: “NYSED record displayed [exact status] on [date].” If lawful and approved for public use, retain exact wording and date; never label it “NY approved,” “in good standing” beyond the displayed term, “currently practices at,” or “recommended.” | Current office/employer/affiliation, services, insurance, accepting-new-patient status, availability, accommodations, current practice address, absence of complaints, and overall clean disciplinary history. Do not infer “no discipline” from an unmentioned item. **No scrape, bulk import, aggregation, commercial republication, or public roster based on NYSED lookup data.**[7][8] |
| **3. New York Medicaid participation — FFS enrollment, managed-care network, and office confirmation are three separate tracks** | **eMedNY:** reported NYS Medicaid enrolled-practitioner result, especially FFS-oriented enrollment evidence. **NYS Provider & Health Plan Look-Up / plan directory:** reported plan/network representation for a selected plan and location; some plan directories may show a new-patient indicator. **NYSDOH clinic directory:** facility-level discovery/contact information and only its stated notes/scope.[10][11][12][13][14][15] | Practice/location name, address, phone, provider name only if individually shown, NPI/license/provider type where shown; Medicaid line (`FFS`, `managed_care`, or `not specified`); eMedNY result/URL/date; plan name, exact network/market, result/URL/date; displayed new-patient indicator/date; source displayed update date; office-confirmation status, date, method, notes; and manual-review status. | “eMedNY **listed/reported enrollment** on [date]” only for the exact record. “The [named] plan directory **listed/reported** [practice/location] in [network] on [date].” “Directory new-patient indicator: [exact indicator], [date]; **requires office confirmation**.” State clinic lists must say “NYSDOH directory listed this facility,” not “each dentist accepts Medicaid.” | Participation in a different managed-care plan; recent claims/payment; covered service; individual-dentist treatment; current capacity or acceptance; appointment availability; every plan at a facility; and any fact absent from a directory. A directory omission is not nonparticipation or closed-to-new-patients proof. |
| **4. Special-care referral/navigation sources — state directory plus source-stated programs** | A source-published facility/program name, contact/location, geography, population wording, explicit service category, age scope, referral pathway, and stated complex-care/special-needs association. NYSDOH is a discovery lead and payer/referral navigator; NYU Langone, UR Medicine Eastman, and Mount Sinai may support only their own stated program/page scope.[15][10][16][17][18] The Ninth District Dental Association/ADA Commons article is context for review questions, not provider proof.[19] | Organization/page title/issuer; exact URL; verification date; verbatim population and age wording; stated geography; program/facility name, phone, address if shown; exact service/sedation/hospital wording; stated payer/referral route; and a limitations note for every unmentioned operational detail. | “The organization’s page states [quoted, scoped service/population statement], checked [date].” “Source-listed; confirm current availability and accommodations.” Never call a source-listed program “special-needs qualified,” “accessible,” “accepting referrals,” or “appropriate” beyond its exact statement. | Individual clinician expertise; location-by-location eligibility, accessibility, communication supports, sedation availability, payer participation, new-patient status, wait time/capacity, referral requirement, and clinical suitability. A diagnosis label alone never establishes fit. |
| **5. Accessibility, sedation, and hospital-privilege evidence — separate clinical-attribute tracks** | Direct, current evidence may support only the particular facility feature, policy accommodation, sedation terminology/level/route/age/location, NYSED sedation certificate category, or hospital privilege statement shown. DOJ ADA material identifies feature-level accessibility questions; ASA defines sedation terminology; NYSED identifies certificate categories; institutional credentialing evidence is needed for privileges.[20][21][22][23][24][25][26][27] | For **each** attribute: source title/issuer/URL; `source_checked_on`; exact claim; claim scope; exact quote; date; review/expiry date if present; and `next_review_due`. Accessibility records need individual feature fields. Sedation records need level, route/age scope, provider type, location, and rescue/emergency statement if stated. Privilege records need institution, privilege scope, direct source type/reference, effective/review date, and verifier notes. | Accessibility: “The facility states [specific feature] as of [date]”; otherwise **“Accessibility: not publicly stated.”** Sedation: “Source states [exact level/route/age/location] as of [date]”; a NYSED certificate may be labeled only as an authorization category. Privileges: “Not confirmed as of [date]” unless direct current institutional/credentialing evidence supports the exact privilege. | A broad accessibility phrase does not prove accessible treatment room, chair/transfer assistance, imaging, restroom, or communication accommodations. A sedation certificate does not prove office operation/capacity. Hospital affiliation, employment, specialty, or sedation certification does not prove hospital privileges. |
| **6. Payer / insurer directory validation — selected plan/network report** | What the selected payer or state look-up directory displayed: payer/administrator, exact product/network and market/state/program, listed provider/practice/location/phone/specialty/digital contact, displayed new-patient indicator, and displayed update date. New York law identifies directory fields and directory-update obligations, but a directory is still a dated report rather than real-time proof.[28][29][30][11] | Payer/administrator; exact dental product/network; State/market/program selection; displayed provider/practice/location data; exact service address and specialty; new-patient indicator; search URL and selections; access/capture date; source last-updated date; benefit-document/member-services route; and any insurer response/reference number. Preserve conflicting records rather than overwriting them. | “The [plan] directory **listed/reported** [provider/practice] in [network] on [date]; **requires confirmation**.” Use evidence labels exactly: `listed`, `reported`, `confirmed by insurer`, `requires confirmation`, or `not found/not mentioned as of [date]`. Do not say “is in-network,” “covered,” “accepts this insurance,” or “available” unless the exact current evidence expressly supports that statement. | Eligibility, covered procedures, prior authorization, fees/cost share, negotiated rate, credentialing, current network status, office acceptance, appointments, or facts for a different product/network. A stale/conflicting/missing record requires confirmation, not a negative conclusion. Payer disclaimers remain applicable.[31][32] |

## Field-level source map and unknown-value convention

Use one of the following values for a field with insufficient evidence: **`not publicly stated`**, **`not found/not mentioned as of YYYY-MM-DD`**, **`requires confirmation`**, or **`not confirmed as of YYYY-MM-DD`**. Never use `no`, `not accessible`, `does not offer`, `out of network`, `not accepting`, or `no privileges` merely because a source is silent.

| Directory field group | Minimum acceptable evidence | Do not populate from |
|---|---|---|
| Identity and professional status | Direct source-published provider/facility identity; a lawful, case-specific NYSED check for regulatory status | A similarly named provider, a facility list treated as an individual clinician roster, or an unlinked address |
| Public location/contact | A current direct provider/facility or authorized directory source showing the exact service location, retained with source URL and date | NYSED address alone as proof of office/practice site; a search snippet; an old social profile |
| Specialty/services/age scope | Exact source-published wording tied to the named site/program and date | A license type, title, hospital affiliation, diagnosis label, or generalized organization page |
| Medicaid FFS / managed care / payer network | The corresponding separate eMedNY, selected plan directory, or payer-source record | A different plan, a practice website claim, or a FFS listing treated as managed-care evidence |
| Accepts new patients/referrals | Current directory indicator plus date, and preferably dated office/plan confirmation with the exact plan/location | A stale listing, a general website claim, or absence from a directory |
| Accessibility/accommodations | Specific direct facility statement or documented office confirmation that identifies the actual feature/policy | “Wheelchair accessible” expanded into room, transfer, imaging, restroom, sensory, interpretation, or communication claims |
| Sedation/anesthesia | Exact, current source statement with level, age/route, location, and provider scope; certificate only as certificate evidence | Specialty, affiliation, or certificate as proof the office currently offers a service |
| Hospital privileges | Direct current institutional/credentialing statement with hospital and privilege scope | Hospital employment/affiliation, specialty, or anesthesia/sedation credential |
| Clinical suitability | A treating/referring/reviewing team’s case-specific process, outside a public directory claim | The directory, diagnosis, service name, or source listing |

## Required record structure for review-only intake

The following fields consolidate the source-recommended evidence fields. Blank values are not negative evidence; use the unknown-value convention above.

### A. Provenance and review controls

`candidate_id`, `record_status`, `source_role`, `source_organization`, `source_title`, `source_url_or_reference`, `source_capture_url`, `source_checked_at`, `source_last_updated_date`, `search_or_selection_context`, `claim_scope`, `verbatim_source_text`, `evidence_capture_reference`, `reviewer_id`, `reviewed_at`, `review_decision`, `review_notes`, `next_review_due`, `public_label`, `public_label_checked_by`, `public_label_checked_at`.

### B. Identity and location

`practice_name`, `location_name`, `provider_name` (only if individually identified), `profession`, `license_or_registration_number`, `npi`, `provider_type_or_specialty`, `address`, `phone`, `digital_contact`, `ny_license_location_displayed`, `date_of_original_licensure`, `registration_status_exact`, `registered_through`, `disciplinary_result_checked`, `disciplinary_result_url`, `disciplinary_checked_at`.

### C. Coverage, enrollment, and new-patient evidence

`medicaid_line`, `medicaid_enrollment_result`, `medicaid_source_url`, `medicaid_checked_at`, `managed_care_plan_name`, `plan_network_name`, `plan_directory_result`, `plan_directory_source_url`, `plan_directory_checked_at`, `directory_new_patient_indicator`, `new_patient_indicator_checked_at`, `payer_evidence_label`, `payer_displayed_updated_date`, `office_confirmation_status`, `office_confirmation_date`, `office_confirmation_method`, `office_confirmation_notes`, `insurer_confirmation_reference`.

### D. Special-care, access, sedation, and privileges

`population_scope_exact`, `explicit_age_scope`, `service_categories_exact`, `referral_pathway_exact`, `facility_accessibility_statement`, `accessible_route_confirmed`, `step_free_entry`, `accessible_exam_or_treatment_room`, `accessible_dental_chair_or_transfer_support`, `accessible_imaging_or_scale`, `accessible_restroom`, `communication_or_policy_accommodations`, `accessibility_source_url`, `accessibility_verification_date`, `sedation_level_claimed`, `route_or_age_scope`, `sedation_provider_type`, `sedation_location`, `rescue_or_emergency_capability_statement`, `sedation_source_url`, `sedation_verification_date`, `hospital_privileges_status`, `hospital_name`, `privilege_scope`, `privilege_effective_or_review_date`, `privilege_verification_date`, `privilege_source_type`, `privilege_source_url_or_reference`, `privilege_notes`.

## Staged review-only import workflow

This is a proposed control sequence. It authorizes neither source access nor Firebase access on its own.

### Stage 0 — authorize source use and technical access

1. Obtain written authorization from the directory/data owner for the exact source class, data purpose, review staff, Firebase project/environment, and collection paths.
2. Record a source-use decision for each source: permitted manual lookup, permitted candidate capture, prohibited provider enumeration, prohibited automated collection, and public-republication limits. NYSED and InsureKidsNow are not bulk-import sources under this registry.
3. Confirm an approved privacy/security review and the Firebase controls in the next section **before** any write occurs.
4. Create an audit entry showing who approved the intake, when, source constraints, and expiration/review date.

**Output:** approved source/control plan only. No provider record is imported or publicly visible.

### Stage 1 — source registry and empty schema validation

1. Create only source definitions, field schema, controlled vocabulary, public-label templates, and review queues.
2. Test validation using synthetic records. Do not use real provider results to test mapping.
3. Reject any payload missing source URL/reference, source-check time, source role, evidence scope, and review status.

**Output:** empty, private intake capability; no live directory content.

### Stage 2 — manual candidate intake (private)

1. An authorized reviewer may manually create a single candidate only from a source permitted for that purpose.
2. Capture the minimum evidence envelope, preserving selected plan/location/filters and exact date.
3. Store source-derived claims as discrete evidence items. Mark every candidate `intake_only` by default.
4. Do not scrape, bulk upload, enumerate, or infer missing fields. Do not contact an office merely because an intake record exists.

**Output:** private, non-public candidate with unreviewed evidence.

### Stage 3 — claim-by-claim reviewer validation

1. A reviewer checks identity/location disambiguation and ensures each claim has an appropriate source track.
2. A second reviewer, or a documented independent quality check, evaluates high-risk claims: current new-patient status, payer network, Medicaid line, accommodations, sedation, hospital privileges, and special-care representation.
3. Resolve conflicts by retaining both dated evidence items, setting the claim to `requires confirmation`, or marking it `not_substantiated`; never select the more favorable claim by default.
4. Confirm source terms and publication limits. NYSED-result data cannot become a public replicated roster; InsureKidsNow cannot supply provider enumeration for this work.

**Output:** `substantiated_for_draft`, `needs_follow_up`, `not_substantiated`, or `do_not_publish` for each claim—not a published listing.

### Stage 4 — private editorial draft

1. Generate a draft only from claims marked `substantiated_for_draft` and with a date-bearing safe label.
2. Render all unknown fields as omitted or as the specified unknown-value language. Do not fill gaps with assumptions.
3. Preserve the exact source label, capture date, limitations, and confirmation prompt alongside any sensitive claim.
4. Run a pre-publication checklist: correct person/location, current source date, plan/network matched, scope matched, no unsupported clinical/access claim, source terms respected, and no patient information.

**Output:** private `ready_for_final_approval` draft. A draft is not public and does not signify that a provider has been contacted, approved, endorsed, or verified for care.

### Stage 5 — final publication decision

1. A designated final approver must explicitly approve the individual draft and its public labels.
2. Publish only the approved fields plus source attribution/limitations; maintain a publication event linking the live item to private evidence IDs.
3. Do not translate source presence into a directory-wide certification, ranking, “best” label, or suitability recommendation.

**Output:** an approved, source-dated public card only if all gates pass. If no card passes, publish no provider card.

### Stage 6 — post-publication review and correction

1. Recheck volatile claims before referral/use and according to the reviewer-set next-review date; payer, new-patient, capacity, accessibility, and service claims are especially time-sensitive.
2. On a source change, conflict, office correction, or expiration, unpublish or change the claim to `requires confirmation` pending review.
3. Maintain an immutable audit history of field changes, evidence changes, reviewer decisions, publication/unpublication events, and correction source.

## Exact Firebase authorization and data-scope prerequisites

### Status of this registry

This document **does not grant Firebase access**, identify an approved Firebase project, provide credentials, or authorize an import. Firebase is permitted only as a **private intake and evidence queue** after every prerequisite below is satisfied. It is not a public directory, a provider-verification system, or a publication mechanism by itself.

### Required written authorization — all items are mandatory

Before the first Firebase read or write, the authorized directory/data owner must approve, in writing:

1. **Named environment:** exact Firebase/Google Cloud project ID, environment (`development`, `staging`, or `production`), Firestore database name, and approved deployment/service account. Production access cannot be inferred from staging approval.
2. **Purpose limitation:** “New York dentistry source-evidence intake and human review only.” The approval must explicitly prohibit automated public publication, provider ranking, outreach, eligibility decisions, clinical-suitability decisions, and use for advertising/audience targeting.
3. **Source authorization matrix:** each allowed source, permitted collection method, terms/privacy assessment, whether manual capture is allowed, and whether any public reuse is allowed. The matrix must expressly exclude NYSED bulk/aggregate/republication use and InsureKidsNow provider enumeration for this registry.[7][1]
4. **Authorized people and roles:** named human intake writers, reviewers, final approvers, security administrator, and data-retention owner; start/end dates; MFA requirement; and offboarding process. A personal or shared account is not adequate authorization.
5. **Exact data boundary:** approved collection paths, field schema, field classifications, retention period, evidence-retention method, and deletion/correction owner. Any new collection, source, field, or purpose requires a new approval.
6. **Security and privacy sign-off:** Firestore security-rules review, server/service-account IAM review, logging/alerting approval, encryption/backup/incident process, and confirmation that patient information/PHI is outside scope.
7. **Publication separation:** written confirmation that an intake record cannot feed `directory_listings` or any public collection/view except through the named final-approval workflow and publication audit event.

### Prescribed Firebase collection scope and access model

The intake implementation must be isolated from public directory data. Use these **allowlisted private paths only** (or documented equivalent paths approved in advance):

| Private path | Permitted contents | Who may access | Prohibited actions |
|---|---|---|---|
| `dentistry_source_registry/{sourceId}` | Source role, permitted-use controls, citation/terms record, schema version; **no provider records** | Reviewers/admins read; designated registry admins write | Public read; provider roster storage; client-side unrestricted write |
| `dentistry_review_intake/{candidateId}` | Minimal public-business candidate fields, source IDs, evidence IDs, workflow status, audit references, reviewer notes | Intake writers create their own permitted submissions; reviewers/admins read/update; final approvers read | Public read/list; direct client publication; unbounded bulk writes; deletion outside approved retention/correction process |
| `dentistry_review_evidence/{evidenceId}` | Claim-specific source capture metadata, permitted limited excerpt, source URL, selection context, timestamps, access classification | Reviewers/admins only | Public read; raw scrape/archive storage; patient data; cross-source inference |
| `dentistry_publication_events/{eventId}` | Final approver, decision, approved field IDs, timestamp, destination record reference | Final approvers/admins write; reviewers read | Intake-writer self-approval; anonymous/public access |
| `directory_listings/**` and every public export/search index | **Out of scope for Firebase intake writers** | Only the existing, separately authorized publication service/workflow after final approval | Any direct import, automatic sync, or client-side write from intake |

Firestore/Google Cloud IAM can be broader than a collection path, and Admin SDK/service-account calls can bypass Firestore Security Rules. Therefore, do **not** treat rules alone as authorization. The implementation must use both (a) least-privilege IAM for a named non-human principal, with no Owner/Editor role and no long-lived shared credential, and (b) a server-side, path-allowlisted intake API that verifies role, workflow transition, source permissions, and field schema on every operation. If direct Firestore access is exceptionally approved, use a custom least-privilege role limited to the needed read/create/update operations, no delete permission unless an approved retention/correction process requires it, and document why server mediation is insufficient. Firebase client API configuration or an API key is **not** evidence of authorization.

### Required Security Rules and workflow constraints

The reviewed rules must enforce the following outcomes for all client-SDK access:

- unauthenticated users have no read, list, create, update, or delete access to any intake/evidence/event path;
- only authenticated users with a current, server-issued role/custom claim may access their allowed private path;
- intake writers may create a candidate only with `record_status = intake_only` and may not set reviewer, final-approval, public-label, or publication fields;
- reviewers may change an intake item only to `needs_follow_up`, `substantiated_for_draft`, `not_substantiated`, or `do_not_publish`, with reviewer identity/time/note required;
- only designated final approvers may change a draft from `ready_for_final_approval` to a publication decision, and that decision must create an audit event server-side;
- no client role may write to a public directory collection/path or set a public visibility field;
- public Firestore reads/list queries are denied for all intake/evidence/event paths; and
- field validation rejects source-free claims, future dates, malformed URLs, unsupported workflow transitions, and any payload containing patient/clinical free text outside the approved minimal schema.

### Data that may and may not enter Firebase

**Permitted only after the preceding approvals:** limited public business/professional and facility details needed for review; source URL/title/issuer; exact source claim and scope; plan/network/filter selection; dates; reviewer decisions; and access-controlled evidence references. Store only the minimum necessary source excerpt and capture metadata needed for audit. Retain official-source text only where terms and the approved source-use matrix permit it.

**Always out of scope:** patient/caregiver names or contact details; date of birth; insurance/member IDs; appointment details; dental/medical records; diagnosis, behavioral, sensory, mobility, communication, consent, or anesthesia needs of a particular person; referral letters; clinical judgments; payment data; credentials/secrets; raw page harvesting; and unlicensed/copyrighted database exports. Do not use Firebase to circumvent source terms, retain a shadow copy of NYSED lookup data, or mass-store InsureKidsNow results.

## Pre-publication checklist

A final approver should be able to answer **yes** to every applicable item:

- [ ] The source role is allowed for this particular claim and record type.
- [ ] The exact provider/facility and service location are unambiguous.
- [ ] The source URL/result, source wording, filters/selections, and date are retained.
- [ ] The claim is scoped to the correct plan, network, FFS/managed-care line, age group, service, location, and date.
- [ ] All source restrictions and terms have been followed; no source has been turned into a prohibited roster or bulk import.
- [ ] Every public label is dated, attributed, and uses `listed`, `reported`, `source states`, or another scope-accurate term.
- [ ] New-patient, insurance, referral, accommodation, sedation, privilege, and capacity claims have the required separate evidence or are labeled as unknown/requires confirmation.
- [ ] No silence has been converted into a negative statement.
- [ ] Firebase record is private, has passed human review, and has a final-approval event; no public write occurred directly from intake.
- [ ] The card contains the reader-facing confirmation boundary and contains no patient information.

## Source register

The links below are the authoritative sources identified in the completed research summaries. They are retained for provenance and rechecking; their inclusion here does not say that any individual provider is currently listed, available, in-network, accessible, or clinically appropriate.

[1]: https://www.insurekidsnow.gov/find-a-dentist "InsureKidsNow.gov — Dentist Locator"
[2]: https://www.medicaid.gov/medicaid/benefits/dental-care "Medicaid.gov — Dental Care"
[3]: https://www.health.ny.gov/health_care/medicaid/program/dental/member/index.htm "New York State Department of Health — Medicaid Member Dental Benefits"
[4]: https://www.insurekidsnow.gov/privacy-policy "InsureKidsNow.gov — Privacy Policy"
[5]: https://www.insurekidsnow.gov/disclaimers "InsureKidsNow.gov — Disclaimers"
[6]: https://www.op.nysed.gov/services/verifications/online-verification-searches "NYSED Office of the Professions — Online Verification Searches"
[7]: https://www.op.nysed.gov/services/verifications/terms-and-conditions-of-use "NYSED Office of the Professions — Online Verification Searches: Terms and Conditions of Use"
[8]: https://www.op.nysed.gov/enforcement/frequently-asked-questions "NYSED Office of the Professions — Enforcement Frequently Asked Questions"
[9]: https://www.op.nysed.gov/enforcement/enforcement-actions "NYSED Office of the Professions — Enforcement Actions"
[10]: https://www.health.ny.gov/health_care/medicaid/program/dental/member/index.htm "New York State Department of Health — Medicaid Member Dental Benefits"
[11]: https://www.health.ny.gov/health_care/pnds/ "NYS Provider & Health Plan Look-Up Tool"
[12]: https://pndslookup.health.ny.gov/providers/search "NYS Provider & Health Plan Look-Up Tool — Search"
[13]: https://www.emedny.org/info/opra.aspx "eMedNY — Enrolled Practitioners Search"
[14]: https://www.health.ny.gov/health_care/managed_care/providers/ "New York State Department of Health — Information for Health Care Providers: Managed Care"
[15]: https://www.health.ny.gov/diseases/aids/general/resources/dental_resource_directory/medicaid_medicare.htm "New York State Department of Health — Dental Clinics that Accept Medicaid"
[16]: https://nyulangone.org/care-services/dental-medicine-family-health-centers-at-nyu-langone "NYU Langone — Dental Medicine, Family Health Centers"
[17]: https://www.urmc.rochester.edu/dentistry/patients/services/specialty-care "University of Rochester Medical Center — Eastman Dental, Golisano Specialty Care Clinic"
[18]: https://www.mountsinai.org/care/pediatrics/services/dentistry "Mount Sinai — Pediatric Dentistry"
[19]: https://commons.ada.org/cgi/viewcontent.cgi?article=1099&context=ninthdistrictnybulletin "Ninth District Dental Association Bulletin — Dentistry for Individuals with Special Needs"
[20]: https://www.ada.gov/resources/medical-care-mobility/ "U.S. Department of Justice — Access to Medical Care for Individuals with Mobility Disabilities"
[21]: https://www.ada.gov/law-and-regs/design-standards/2010-stds/ "U.S. Department of Justice — 2010 ADA Standards for Accessible Design"
[22]: https://www.asahq.org/standards-and-practice-parameters/statement-on-continuum-of-depth-of-sedation-definition-of-general-anesthesia-and-levels-of-sedation-analgesia "American Society of Anesthesiologists — Continuum of Depth of Sedation"
[23]: https://www.ada.org/resources/ada-library/oral-health-topics/anesthesia-and-sedation "American Dental Association — Anesthesia and Sedation"
[24]: https://www.asahq.org/standards-and-practice-parameters/statement-on-granting-privileges-for-administration-of-moderate-sedation-to-practitioners-who-are-not-anesthesia-professionals "American Society of Anesthesiologists — Granting Privileges for Moderate Sedation"
[25]: https://www.op.nysed.gov/professions/dentists/dental-anesthesia-sedation-certification "NYSED — Dental Anesthesia/Sedation Certification"
[26]: https://www.op.nysed.gov/professions/dentists/questions-and-answers-dental-anesthesiasedation-certification "NYSED — Dental Anesthesia/Sedation Certification Questions and Answers"
[27]: https://www.jointcommission.org/en-us/knowledge-library/support-center/standards-interpretation/standards-faqs/000001472 "The Joint Commission — Primary Source Verification: Definition"
[28]: https://www.nysenate.gov/legislation/laws/PBH/4406-C "New York Public Health Law § 4406-c"
[29]: https://www.nysenate.gov/legislation/laws/ISC/3217-B "New York Insurance Law § 3217-b"
[30]: https://www.dfs.ny.gov/consumers/health_insurance "New York State Department of Financial Services — Health Insurance Consumer Information"
[31]: https://www.metlife.com/insurance/dental-insurance "MetLife — Dental Insurance and Directory Information"
[32]: https://www.unitedconcordia.com/disclaimers "United Concordia — Disclaimers and Dental Directory Terms"
