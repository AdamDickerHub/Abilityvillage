# New York Medicaid dental participation sources

**Verified:** 2026-10-27

New York Medicaid evidence should be separated into **fee-for-service (FFS) Medicaid enrollment**, **Medicaid managed-care plan-network participation**, and **current appointment availability**. New York State’s dental member guidance expressly distinguishes FFS from managed care: members in a managed-care plan are directed to contact their plan for help locating a participating dental provider, while the State links to an enrolled-provider listing for Medicaid-enrolled providers.[1] The sources below can support directory records, but they do not by themselves prove that a particular practice is currently accepting new patients or that it has recently submitted or been paid on a claim.

## What each official source can safely establish

### 1. NYS Provider & Health Plan Look-Up Tool: plan participation

The NYS Provider & Health Plan Look-Up covers Medicaid Managed Care and other listed program lines. NYSDOH says the tool lets consumers research provider networks and health plans, and that its data are updated at least every three months or when a health plan reports a significant network change.[2] The live tool displayed **“Last Updated: 06/18/2026”** when checked on 2026-10-27.[3]

A result tied to a named Medicaid managed-care plan can evidence that the provider/practice is represented in that plan’s reported network data as of the tool’s data currency. Retain the plan name, provider/practice name, address, provider type/specialty if shown, result URL, and the tool’s displayed update date. This is payer-network evidence, not proof that an office has an open appointment slot.

The tool’s update cadence means it can be stale between updates. A missing result is **unknown/not mentioned**, not proof of nonparticipation. For a live directory, manually recheck the plan result and confirm with the plan before publishing a strong “participates” statement.

### 2. eMedNY Enrolled Practitioners Search: NYS Medicaid enrollment

The official eMedNY search supports lookup by provider name, NPI, license number, and specialty code.[4] This can evidence that a dentist or other practitioner appears in the State’s Medicaid enrollment search, subject to the search result and its date. It is most appropriate for an FFS Medicaid-enrollment field and for identity matching using NPI/license data.

Enrollment is not the same as participation in every managed-care plan. NYSDOH states that managed-care network providers must enroll with NYS Medicaid, but providers must separately contact each plan to request network-application procedures; the State does not require plans to accept every provider.[5] Therefore, an eMedNY enrollment result should not be converted into “accepts [named managed-care plan]” without plan-specific network evidence.

### 3. NYS Medicaid managed-care member handbook: directory and new-patient evidence

The revised NYS Medicaid Managed Care Model Member Handbook says a plan’s provider network is listed in its provider directory. It also says the directory lists provider address, phone number, and special training, and **will show which doctors and providers are taking new patients**; members are instructed to call the office to confirm that status at the time they choose a provider.[6]

This supports two separate fields when a plan-specific directory is reviewed: `directory_new_patient_indicator` (only if the directory explicitly states it) and `office_confirmation_status` with the date, method, and contact result. The handbook’s instruction to call the office is a material limitation: a directory indicator is not a durable guarantee of availability, and a practice’s verbal statement is a current operational claim rather than independent payer-network evidence.

The model handbook is template language with placeholders for plan name, member-services number, website, and other plan-specific details. Use the actual managed-care plan’s current directory or member-services confirmation for a publishable plan-specific record; do not treat the model handbook itself as proof that an individual dentist participates.[6]

### 4. NYS Medicaid dental clinic list: public referral/resource list

NYSDOH publishes a statewide “Dental Clinics that Accept Medicaid” resource directory with facilities organized by region and county, addresses, phone numbers, and occasional service notes.[7] It is useful as a State-maintained lead or facility-level Medicaid-access resource. It may support that NYSDOH publicly listed a facility in this resource on the date checked, but it does not necessarily identify the individual treating dentist, the member’s managed-care plan, appointment capacity, or the date a facility last verified its information.

Do not use a listing in this resource as proof that every dentist at a facility accepts every Medicaid managed-care plan. Preserve the exact facility name, location, phone, notes, page URL, and verification date. Where the page contains a temporary-closure or call-for-information note, retain that note and require manual confirmation.

## Participation versus practice claims

Official payer directories and eMedNY enrollment searches are administrative/network sources. They can evidence State Medicaid enrollment or a plan’s reported network relationship, depending on the source. They do **not** establish that a practice recently billed Medicaid, that a claim was accepted or paid, that a particular dentist personally treated Medicaid patients, or that the office has an appointment available.

A practice website, social-media post, phone statement, or other practice-supplied claim can evidence what the practice says about accepted insurance or availability on the date captured. It is not a substitute for payer-directory evidence. Record it in separate fields such as `practice_claim_text`, `practice_claim_url_or_contact`, `practice_claim_verified_at`, and `verification_method`. If payer and practice information conflict, preserve both observations, mark the record for manual review, and do not infer a negative conclusion from the conflict.

## Recommended directory fields

- `practice_name`, `location_name`, `address`, `phone`, `website`
- `provider_name` (only when the source identifies an individual), `NPI`, `license_number`, `specialty/provider_type`
- `medicaid_line`: `FFS`, `managed_care`, or `not specified`
- `medicaid_enrollment_source_url`, `medicaid_enrollment_checked_at`, `medicaid_enrollment_result`
- `managed_care_plan_name`, `plan_directory_source_url`, `plan_directory_checked_at`, `plan_directory_result`
- `directory_new_patient_indicator`, `new_patient_indicator_checked_at`
- `office_confirmation_status`, `office_confirmation_date`, `office_confirmation_method`, `office_contact_notes`
- `practice_claim_text`, `practice_claim_source`, `practice_claim_checked_at`
- `source_last_updated_date` (when displayed), `source_capture_date`, `manual_review_status`, `notes`

## Manual-review rules and safe wording

Use “listed in the NYS Medicaid enrolled-provider search as checked on [date]” for State enrollment evidence, and “shown in [plan]’s provider-network directory as checked on [date]” for managed-care participation. Use “directory indicates accepting new patients as of [date]; call the office to confirm” only when the plan directory explicitly provides that indicator. If no source mentions new-patient status, record `unknown/not mentioned`; do not write “not accepting new patients.”

Before publication or referral, manually verify the exact location and plan, because directories can lag network changes and office availability can change daily. For managed-care questions, NYSDOH directs members/providers to the specific managed-care plan; for FFS enrollment questions, eMedNY is the relevant contact.[1] [5]

## References

[1]: https://www.health.ny.gov/health_care/medicaid/program/dental/member/index.htm "Medicaid Member Dental Benefits"
[2]: https://www.health.ny.gov/health_care/pnds/ "NYS Provider & Health Plan Look-Up Tool"
[3]: https://pndslookup.health.ny.gov/providers/search "NYS Provider & Health Plan Look-Up Tool search"
[4]: https://www.emedny.org/info/opra.aspx "eMedNY Enrolled Practitioners Search"
[5]: https://www.health.ny.gov/health_care/managed_care/providers/ "Information for Health Care Providers — Managed Care"
[6]: https://www.health.ny.gov/health_care/managed_care/medicaid/mmc_model_member_handbook.htm "New York State Medicaid Managed Care Model Member Handbook, revised August 19, 2025"
[7]: https://www.health.ny.gov/diseases/aids/general/resources/dental_resource_directory/medicaid_medicare.htm "Dental Clinics that Accept Medicaid"
