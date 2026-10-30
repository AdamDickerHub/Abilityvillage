# New York Dentist Filter Specification — Implementation Notes

**Source received:** https://docs.google.com/document/d/1DAn8jraXeqcXHqzdfXHIWOI4ntRiEB7w/edit  
**Retrieved:** 2026-10-30 13:24 UTC  
**Scope:** Dental-hub and professional-directory filtering; this is not authorization to enumerate, import, or publish providers.

## Requested discovery fields

The supplied document asks that New York dentistry discovery support: individual dentists and practices; provider-to-practice relationship; one provider record per distinct facility ZIP, with same-ZIP facilities deduplicated; all Ability Village conditions plus a simple special-needs/none-mentioned index; insurance; Medicaid/new-patient indicators; waitlists; hygienist count; facility accessibility; sedation; and hospital-privilege signals.

The user screenshot specifically depicts a professional search state of:

- United States / New York
- professional record type
- profession = Dentist
- insurance = Medicaid
- option counts displayed beside filters
- target count = 9

## Source and wording safeguards applied

The specification proposes several source-derived statuses, including an instruction to treat omitted hospital privileges as “No.” Existing Ability Village source-review policy and the completed New York dentistry source registry take precedence for public-facing output: source silence is **not** negative evidence. Public filters and labels must use source-supported positive facts, or “not publicly stated,” “not found/not mentioned as of [date],” “requires confirmation,” or “not confirmed as of [date]”; they must not infer “No,” “does not accept,” “not accessible,” “no sedation,” or “no privileges.”

Insurance is a discovery signal only unless separately supported by dated payer/plan evidence. New-patient, waitlist, accessibility, sedation, and hospital-privilege filters remain limited to source-published statements. InsureKidsNow and NYSED must not be used to create an automated or bulk public provider roster.

## Audit finding

A read-only query against the current public-directory contract found exactly **9** complete, public, New York, professional records matching the current `Dentist` profession predicate and published `Medicaid` insurance predicate, after the public exclusion rules and client-visible deduplication logic. This validates the screenshot target as a real current directory result, not a seeded claim.
