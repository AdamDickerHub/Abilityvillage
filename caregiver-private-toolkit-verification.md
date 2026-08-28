# Private Caregiver Toolkit Verification

## Privacy and access boundaries

Medication-change entries are account-scoped and require sign-in. They are not in public profiles, directory records, site search, or sharing links. The new plan-sharing record stores only a SHA-256 hash of a high-entropy token; it is read-only, time-limited to a maximum of 30 days, revocable by the plan owner, and marked `noindex, nofollow, noarchive` at the shared-plan route.

## Responsive review

Desktop and 390px phone reviews confirmed that the medication tracker renders a clear private-data notice, a factual update form, and an empty safe-history state without clipping. The sharing page explains the limited data surface and shows the save-plan-first state when no private plan has been saved. After a plan exists, the same page exposes recipient labeling, a 7-, 14-, or 30-day expiry choice, a copy action, email-draft action, and active-link revocation controls.

The care-team question builder remains readable at phone width. Its specialist-template selector offers primary/pediatric care, therapy, school/IEP, specialist clinic, and pharmacist/prescriber prompts while preserving visitor-selected and custom questions, print, copy, and download actions.
