# Postpartum Support & Emergency Contacts Checklist — Verification

## Release scope

A new public, privacy-conscious printable tool is available at `/womens-health/postpartum-checklist`.

- The **one-page letter-size checklist** keeps urgent options, care-team contacts, practical support steps, and a question/notes space together.
- It includes explicit U.S. emergency and support routes: **911**, **988**, and the **National Maternal Mental Health Hotline** at **1-833-TLC-MAMA / 1-833-852-6262**.
- No personal data is stored, uploaded, or sent by the tool. Visitors can enter private notes and contacts for the current page, then print when ready.
- It is linked from both the **Women’s Health Resource Hub** and the existing **Postpartum & New Family Support** guide.
- Crawler-visible title, description, Open Graph, canonical URL, and structured guide metadata are configured for the new route.

## Local validation

On September 30, 2026:

- `pnpm check` passed.
- Focused Vitest coverage passed: **22 assertions across 5 suites** for the checklist, its physical print rendering, existing postpartum routes, and crawler metadata.
- A real Chromium print-to-PDF assertion confirmed the completed checklist exports as **one US Letter page**.
- Desktop (1440px) and phone (390px) screenshots were reviewed. At phone width, controls stack cleanly without horizontal overflow; the emergency block, contact fields, checklist, notes, and privacy notice remain readable and tappable.

## Production verification

Pending deployment checkpoint and custom-domain verification.

## Production verification

On September 30, 2026, the release was confirmed on the Ability Village custom domain after propagation. A fresh phone browser check loaded the new checklist with its print control and no horizontal overflow. The same production check found the printable-checklist entry in both the Women’s Health Resource Hub and the postpartum support guide. The crawler response also served the dedicated checklist title, description, and canonical URL.
