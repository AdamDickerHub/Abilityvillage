# New York Special-Needs Dentistry — Manual Firebase Intake Record

**Purpose:** A small, human-reviewed private candidate set for the Ability Village New York dentistry workflow.

**Checked:** 2026-10-30 (UTC)

**Private workflow status:** `intake_only`. These records are not public directory listings, referrals, endorsements, availability guarantees, insurance guarantees, or clinical-fit determinations. Each must remain private until an authorized reviewer substantiates field-level evidence and separately approves a conversion to the public directory.

**Intake method:** The Directory Administrator authorized individual, manual Firebase Console entry only. No Firestore client access, service-account key, billing, bulk import, scraper, payer-directory enumeration, or automatic public synchronization is enabled.

## Candidate summary

| Private candidate ID | Facility | Location | Source-backed special-needs signal | Medicaid / insurance signal | Other source-backed signals | Deliberately not claimed |
| --- | --- | --- | --- | --- | --- | --- |
| `nyu-oral-health-center-10010-2026-10-30` | NYU Dentistry Oral Health Center for People with Disabilities | 345 E. 24th Street, 8th floor, New York, NY 10010 | The center says it serves people whose disabilities prevent treatment in a conventional setting. | NYU Dentistry’s patient-care page says the college accepts New York State Medicaid and participates in NY Medicaid Managed Care. This is broader than the named center, so **requires confirmation** before any center-specific coverage claim. | Multisensory room, wheelchair tilt, bariatric chairs, private treatment rooms, and sedation are specifically described. | New-patient availability, waitlist, hygienist count, hospital privileges, individual provider roster, condition-specific capability, center-specific Medicaid acceptance. |
| `columbia-pediatric-dentistry-10032-2026-10-30` | Columbia University Pediatric Dentistry Clinic | 722 West 168th Street (entrance on Haven Ave), New York, NY 10032 | The official clinic page states care is for children 8 and under and adolescents with special healthcare needs; its services list includes “Special Needs.” | The official clinic page states payment includes New York State Medicaid Managed Care and New York State Medicaid with a valid card. | The page describes sedation and general anesthesia for children; it gives the appointment phone and clinic address. | New-patient availability, waitlist, hygienist count, accessibility detail, hospital privileges, named provider, condition-specific capability. |
| `siuh-dental-medicine-10305-2026-10-30` | Staten Island University Hospital — Dental Medicine | 475 Seaview Avenue, Staten Island, NY 10305 | The official program page identifies eligible patients as including individuals with disabilities and lists “Dentistry for individuals with disabilities.” | The official program page lists Medicaid among accepted insurances and says Medicaid-covered people are eligible subject to financial screening. | The page states comprehensive adult and pediatric care, a limited walk-in policy, and dental resident/attending supervision. | New-patient availability, waitlist, hygienist count, accessibility detail, sedation, hospital privileges, named provider, condition-specific capability. |
| `northwell-health-dental-clinic-11040-2026-10-30` | Northwell Health Dental Clinic | 270-05 76th Avenue, 1st Floor, New Hyde Park, NY 11040 | Northwell describes pediatric dentistry for children with special health care needs and states its department is a regional referral center for special-needs children. | New York State Department of Health lists the facility in its “Dental Clinics that Accept Medicaid” directory. | Northwell describes treatment under sedation and general anesthesia; its clinic page names the location and phone. | New-patient availability, waitlist, hygienist count, accessibility detail, hospital privileges, named provider, condition-specific capability. |
| `ron-kosinski-nyu-10010-2026-10-30` | Ron Kosinski, DMD — provider-to-facility candidate at NYU Dentistry Oral Health Center for People with Disabilities | 345 E. 24th Street, 8th floor, New York, NY 10010 | The current official center page identifies Ron Kosinski, DMD at the center in its educational mission section. The facility-level disability-care claim remains separate from the provider relationship. | No provider-specific insurance claim. The broader NYU Medicaid statement remains **requires confirmation** for this facility and provider. | The official center page identifies him as DMD and names the center; facility-level accommodations/sedation are not converted into a provider-specific service claim. | Current patient roster or schedule, new-patient availability, waitlist, hygienist count, provider-specific accessibility/sedation, hospital privileges, conditions, and provider-specific Medicaid acceptance. |

## Field-level evidence plan

Each Firebase bundle contains the following common record controls:

- `candidate_status: intake_only`
- `facility_state: NY`
- `record_type: practice_facility` or `provider_facility`, but only when a source names the individual and the facility relationship
- `profession: Dentist`
- `insurance_status`, `new_patient_status`, `waitlist_status`, `hygienist_status`, `accessibility_status`, `sedation_status`, and `hospital_privileges_status` using only the workflow’s defined values.
- An `evidence` array with `field_key`, source role/organization/title/URL, source-check timestamp, scope, exact supporting text, and a public-label draft only when the evidence is attributable to the specific facility.

Facility candidates are normalized to the named facility. They are deliberately one practice/facility candidate per ZIP, consistent with the review model’s deduplication rule. The one named provider candidate is a separate `provider_facility` record with a source-backed relationship and does not infer clinical, coverage, or availability claims from the facility.

## Sources

1. [NYU Dentistry Oral Health Center for People with Disabilities](https://dental.nyu.edu/patientcare/ohcpd.html) — facility, disability-care scope, accommodations, sedation, and phone.
2. [NYU Dentistry Patient Care](https://dental.nyu.edu/patientcare.html) — broader NYU College of Dentistry Medicaid/Medicaid Managed Care statement; requires center-specific confirmation.
3. [Columbia University Pediatric Dentistry Clinic](https://www.dental.columbia.edu/teaching-clinics/pediatric-dentistry-clinic) — scope, special-needs service, Medicaid, sedation/general anesthesia, location, and phone.
4. [Staten Island University Hospital Dental Medicine](https://siuh.northwell.edu/dental-medicine) — disability-care scope, Medicaid eligibility/accepted-insurance statement, service scope, and intake context.
5. [Staten Island University Hospital Contact Us](https://siuh.northwell.edu/contact-us) — North Campus address used for the facility location.
6. [Northwell Health Dental Clinic](https://www.northwell.edu/doctors-offices/northwell-health-dental-clinic) — clinic location/phone, pediatric special-health-care-needs service, and sedation/general anesthesia.
7. [Northwell Health Dental Medicine](https://www.northwell.edu/dental-medicine) — department special-needs-child referral/sedation context.
8. [New York State Department of Health: Dental Clinics that Accept Medicaid](https://www.health.ny.gov/diseases/aids/general/resources/dental_resource_directory/medicaid_medicare.htm) — Northwell Health Dental Clinic Medicaid-directory listing and contact/location.

## Review checklist before any public use

1. Re-open every source and compare the saved exact text, source URL, location, and phone.
2. Cross-check insurance with the applicable current payer/plan directory or facility billing office before showing it as a public coverage filter.
3. Never transform “not mentioned,” “requires confirmation,” or broader-institution evidence into a negative claim or a facility-specific positive claim.
4. Confirm the facility is accepting the relevant patient type and verify any current waitlist/new-patient information directly; no values are assumed.
5. Only an authorized reviewer may substantiate each evidence row and use the existing review-to-public-directory conversion path.
