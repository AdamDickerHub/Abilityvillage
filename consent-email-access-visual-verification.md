# Consent, Private Email, and Access Review Visual Verification

## Consent acknowledgment

At desktop width, the optional Speech Progress Tracker acknowledgment presents the privacy notice, optional identity fields, participation choices, acknowledgment checkbox, signature lines, and print action in a legible single-page form. At 390px, the inputs, radio options, acknowledgement block, and signature fields stack cleanly without horizontal overflow. The print action remains visible at the top of the page.

## Therapist comparison export

At desktop width, the private-email and PDF actions sit together above the comparison content, with the browser-data notice retaining clear visual hierarchy. At 390px, both actions wrap into distinct full-width rows, preserving readable labels and touch targets. The empty export state correctly keeps email sending unavailable until comparison data exists.

## Interaction coverage

Focused browser tests verify consent form availability and private-email confirmation gating. Server tests verify that recipient, explicit privacy confirmation, selected sections, and delivery outcome are all enforced. The access-review reminder is covered by component regression assertions alongside existing share-link lifecycle coverage.
