# New York Dentistry Source Authorization Matrix

**Status:** Approved by the Ability Village Directory Administrator on 30 October 2026. It grants only the source uses and limits stated below; the Firebase intake remains disabled until the server-side workload-identity mediator is configured.

**Purpose:** New York dentistry source-evidence intake and human review only. This matrix does not authorize public publication, provider ranking, outreach, advertising, eligibility decisions, clinical-suitability decisions, automated harvesting, bulk imports, or a Firebase-to-public-directory sync.

Every permitted activity is manual, one candidate at a time, and performed only by an authorized reviewer through the future server-side mediator. The Firebase project remains private. No patient, caregiver, appointment, member, clinical, or payment data may be stored.

## Approved source decisions

| Source class | Recommended intake decision | Allowed method and bounded use | Prohibited use | Public-label ceiling |
|---|---|---|---|---|
| A provider, practice, facility, hospital, dental-school, or academic program’s own public page | **Approve for manual, individual capture** | Capture only the named practice/facility and exact publicly stated contact, location, specialty/service, population, access, sedation, referral, or hospital statement. Retain the URL, date, scope, and the minimum supporting excerpt permitted by the page terms. | Scraping, bulk capture, claim expansion, interpreting silence as “no,” or contacting the office because an intake item exists. | “The organization’s page states [exact, scoped statement], checked [date].” |
| New York State Department of Health clinic/resource pages | **Approve for manual, individual discovery and limited facility evidence** | Use only an individually displayed facility/program record or direct program page. Preserve the exact page and date. | Treating a facility list as proof for every dentist, automated extraction, or converting a directory omission into nonparticipation. | “NYSDOH directory listed this facility on [date].” |
| eMedNY enrolled-practitioner search | **Approve only for manual, case-specific enrollment evidence after a candidate exists from an approved primary source** | Record a dated, individual result as FFS-oriented enrollment evidence, with exact matching context. | Candidate enumeration, bulk roster creation, managed-care inference, or a public claim of current acceptance, coverage, capacity, or appointment availability. | “eMedNY reported enrollment for the matched record on [date]; confirm current participation.” |
| New York Provider and Health Plan Look-Up Tool and a named payer or dental-plan directory | **Approve only for manual, individual plan/network evidence after a candidate exists from an approved primary source** | Capture the exact selected plan, network, market, location, displayed new-patient indicator, source URL, and date. Confirm the source’s terms before retaining any excerpt or screenshot. | Scraping, plan-directory enumeration, copying proprietary datasets, cross-plan inference, or calling a listing “in-network,” “covered,” or “accepting” without exact current evidence. | “The [plan] directory listed/reported [provider or facility] in [network] on [date]; requires confirmation.” |
| NYSED Office of the Professions license or registration lookup | **Approve only for manual, case-specific regulatory verification after an approved primary source identifies the candidate** | Record the query, exact displayed status, date, and reviewer decision only to the extent allowed by the NYSED terms. Use a separate discipline search if necessary. | Any bulk lookup, aggregation, provider roster, address reuse as a practice location, commercial republication, or “in good standing/currently practices” inference. | No public label by default. Any exceptional public wording requires a separate terms and legal review. |
| InsureKidsNow New York finder | **Do not approve for candidate capture or provider enumeration** | Store only the source-policy record and, if separately needed, a non-provider description of a finder filter’s availability. | Capturing provider results into Firebase, a provider roster, automated collection, or using a finder result as proof of accommodations, availability, or general insurance coverage. | No provider-level public label. |
| Direct institutional credentialing or hospital privileges source | **Approve only for manual, individual, direct privilege evidence after an approved candidate exists** | Capture the named institution, exact privilege scope, current/effective date, direct source reference, and reviewer evidence decision. | Inferring privileges from employment, affiliation, specialty, or sedation certification. | “Not confirmed as of [date]” unless direct current institutional evidence supports a narrower statement. |
| Office confirmation by phone, email, form, or other outreach | **Not approved in this phase** | None. A separate outreach protocol, contact basis, consent/process, and recording policy would be required before any contact occurs. | Unsolicited verification contact, appointment inquiry, or recording of personal, clinical, insurance-member, or patient information. | No public label. |

## Evidence and storage rules

A permitted manual candidate must be tied to one distinct New York facility ZIP and remain `intake_only`. Each asserted field needs a separate evidence item with a source role, exact URL or reference, source-check timestamp, selection context, claim scope, reviewer decision, and proposed dated public wording. An absent source statement must remain `not publicly stated`, `not found/not mentioned as of YYYY-MM-DD`, `requires confirmation`, or `not confirmed as of YYYY-MM-DD`.

The matrix never permits a direct Firebase client write, a write to `directory_listings`, a source-derived public roster, an unreviewed publication, or an automatic feed from Firestore. Duplicate-provider handling stays at one provider per distinct facility ZIP; distinct facility ZIPs may retain separate private candidates after identity review.

## Required approval record

The Directory Administrator approved these source decisions on 30 October 2026. A reviewer must still confirm applicable source terms at the individual record level. The approval explicitly retains the exclusion of NYSED bulk/republication and InsureKidsNow provider enumeration.

The matrix also requires a named server-side mediator before any write. The mediator must use workload identity federation or another short-lived non-human credential from the authorized hosting environment. It must not use a personal account, shared login, Firebase client configuration, or a downloadable long-lived service-account key.

## Sources

This matrix applies the source limits and evidence rules documented in the [New York dentistry source registry](ny-dental-source-registry.md), especially its source-role registry and Stage 0 authorization requirements. The registry contains the official source URLs, terms, and detailed field-level boundaries.
