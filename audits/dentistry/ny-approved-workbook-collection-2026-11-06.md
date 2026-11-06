# Approved New York Dental Workbook Collection — November 6, 2026

## User authorization and separate scope

The user supplied `New_York_Special_Needs_Dental_Providers_By_Condition.xlsx` and requested that its entries become the only New York dental results reached through the Dental Hub, with filters corresponding to the tabs. After being told that this contains 181 practices, locations and programs—not 181 individually verified dentists—and includes 117 directory-listed developmental-disability entries without specific diagnoses confirmed, the user explicitly replied: **“Approve the full workbook collection with those evidence labels and safeguards.”**

This is a separate, exact workbook-inclusion exception. It does not change the existing five-record manual Firebase intake cap, direct-client-deny rules, disabled mediator, no-billing decision, individual evidence-review gate for the old review candidates, or any previously held candidate status. It authorizes publishing only the supplied workbook’s 181 stable source IDs as an unverified-for-clinical-fit, source-disclosed collection. It does not authorize source scraping, roster harvesting, payer enumeration, NYSED bulk data, outreach, a sync, or scheduled collection.

Workbook SHA-256: `6f6ef68bc0bfd722297240167354c89af0e7da466042b5f8cba13becc7881145`.

## Exact approved data

All 181 master records have unique workbook IDs and carry the workbook’s November 2, 2026 review date. The application distinguishes that supplied review date from the November 6 inclusion approval; it does not assert an independent source recheck or a clinical review on either date. Original provider/program identity, location text, phone, ages, specific needs, source URLs, OPWDD directory links, source notes, access/sedation and new-patient statements are retained. Distinct locations sharing a website are not collapsed.

| Workbook category | Matching entries | Evidence ceiling |
| --- | ---: | --- |
| Developmental and intellectual disabilities | 164 | 47 provider-reported; 117 directory-listed; no every-diagnosis inference |
| Physical disabilities | 32 | Provider-reported in supplied workbook |
| Neurological conditions | 14 | Provider-reported in supplied workbook |
| Cognitive conditions | 14 | Provider-reported in supplied workbook |
| Sensory and communication needs | 30 | Provider-reported in supplied workbook |
| Complex medical needs | 29 | Provider-reported in supplied workbook |
| General special needs — category unconfirmed | 8 | Exact General tab membership; no positive category or diagnosis inference |

Category counts overlap and must not be summed as distinct people. The record types are 51 independent practice/program entries, 129 OPWDD dental location/program entries, and one dental-anesthesia support service. A practice/program is not represented as a newly identified individual licensed dentist. The support-service row retains its separate classification.

## Implementation and limits

The public collection is `/dentistry/new-york`, available on the main site and the existing approved Dental hostname. Its API requires an actual public `directory_listings` row plus an exact source ID from the server-only manifest; legacy New York rows and private candidates cannot enter it. The Dental Hub’s menu, hero, New York buttons and category shortcuts lead to this collection. Other-state searches remain the existing general directory; Dental-origin searches retain their scope if New York is selected later.

The additive one-time import uses stable `ny-dental-workbook:2026-11-02:NY-###` source IDs, an explicit CLI publication flag, a database transaction and before/after evidence outside the deployed tree. Existing reviewed listings and private candidates are asserted unchanged. It does not delete unrelated directory rows or write fabricated source-verification history.

Clinical verification and featured flags remain off. Insurance and languages are empty arrays; telehealth and insurance are unknown throughout the workbook. No named insurer can match without data. No new-patient acceptance is inferred: 180 unknown records and one directory-reported negative remain distinct. Unknown never satisfies a yes/no filter. Sedation yes requires an explicit positive directory field; no requires all three listed sedation modes to be explicitly negative. Wheelchair access is described as source-reported and does not certify ADA compliance. No cities, ZIPs or coordinates are invented from a broad service area; original location text remains available for its separate location filter.

The collection supports seven category controls, exact specific-need selection, evidence-level, location text, exact supplied county, ages and access/sedation/new-patient status, unsupported-insurance/telehealth empty states, and 20-entry pagination. Provider/needs search never searches address text. General-directory workbook cards and details carry the same provenance distinction; generic field matching cannot turn the word “telehealth” in an unknown-status marker into a positive claim.

## Validation and publication

Before publication, TypeScript, production build, 690 focused source/API assertions and five browser journeys passed: main/Dental alias desktop and 390px searches plus the dental-origin/legacy NY routing and unchanged New Jersey/general-NY controls. The four full journeys cover all seven exact category counts, the 117 directory-listed developmental entries, exact-need narrowing, unknown-insurance/telehealth zero states, location search, native keyboard actions, reload, pagination, raw evidence and same-host metadata. Desktop and phone layouts were visually inspected without overflow. Phone filters are collapsible and a keyboard-accessible link jumps directly to the result heading.

Visual review of the rendered 1280 × 900 screenshot confirmed a distinct Dental masthead, readable dark-teal text on a solid cream surface, left-aligned title and provenance, separate 181-entry count panel, all eight category/count controls across two rows, and a clearly divided filter/results layout. Review of the 390 × 844 screenshot confirmed the compact Home/All hubs/urgent-support top bar, wrapped masthead and page title, stacked count panel and readable uncertainty copy within the phone width; no text was clipped or placed over an image. The mobile filters were then collapsed by default and a visible results jump was added to reduce scrolling; both functions passed the updated four-viewport suite.

These preview fixture journeys use only the actual supplied workbook and do not establish live database publication. Code-first checkpoint `cdec275d` deployed the source-aware API and disclosures before the one-time native-directory transaction was run. The importer is hash-locked to the prepared payload SHA-256 `5c989ef71013882a7f6267c0fb0b98613636def7cab2023c3bdce8edcea947d6`; database and previous public/private review snapshots are saved outside the deployed project. Guarded import and real production verification were completed after that checkpoint as recorded below.

Production checks must use trusted HTTPS and real published records only. The public information-only Magazine workflow, Firebase freeze, disabled writer task, main domain, DNS, billing and unrelated workflows remain unchanged.

## Completed production release

At 15:14 UTC on November 6, both main-site and Dental-alias public APIs were confirmed to have the new `allCategoryTotal` and database-availability contract, with zero workbook entries before import. Only then did the hash-locked manual transaction add exactly 181 unique workbook source IDs. It committed with all clinical/featured flags off, insurance/languages empty and coordinates null. The previous individually reviewed public listings and private review-candidate statuses/links were asserted unchanged before commit. No Firestore access or billing occurred. Evidence is saved under `/home/ubuntu/reports/ny-dental-workbook/import-audit/` outside the deployed project.

The trusted-HTTPS verifier passed for `https://abilityvillage.com/dentistry/new-york` and `https://dental.abilityvillage.com/dentistry/new-york`: correct own-host route and canonical, all 181 actual listing IDs across pagination, category counts 164/32/14/14/30/29/8, developmental evidence split 47 provider-reported and 117 directory-listed, zero asserted Medicaid/positive telehealth/negative telehealth/new-patient-acceptance matches, and 181 unknown-insurance records. The declared native `directory.getListing` endpoint also returns the workbook evidence and keeps the clinical verification flag off. An initial supplementary check used an incorrect procedure name and was corrected without changing the application or repeating the import.

All five full real-production browser journeys passed with fixtures prohibited and normal certificate validation: main-site desktop and 390px, Dental-alias desktop and 390px, and dental-origin/legacy NY routing with unchanged New Jersey/general-NY controls. They cover correct public root discovery, seven category counts, source evidence and specific-need narrowing, unsupported-claim empty states, location search, the native keyboard/results jump, collapsed phone filters, reload and 20-entry next/previous pagination. No browser test wrote analytics or submitted user/provider information. Actual 1280px/390px production screenshots were inspected: the live count panels and category buttons remain aligned, the phone title and source copy wrap legibly, the direct results jump is visible, both floating launchers remain separate, and no horizontal text/image clipping was found. The review browser was left at the public Dental collection page.

The scoped request is complete. Workbook inclusion approval is not individual provider verification, diagnosis-specific clinical certification, current insurance participation, ADA certification or current appointment availability. Families must contact the listed office about care fit and current details.
