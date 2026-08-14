# Condition-to-Professional Directory Verification

## Verified flow

On August 14, 2026, the condition discovery path was checked in Chromium at desktop and phone widths. Opening the Autism Spectrum Disorder condition page displays a visible **Find Support** action. That action points to `/directory?condition=Autism%20Spectrum%20Disorder%20(ASD)&type=Professional`.

The destination renders the condition-specific heading **“Autism Spectrum Disorder (ASD) Professionals & Organizations,”** explains that professional support is being matched to the selected condition, and preserves a removable **Condition** chip plus the **Professional** result type. The filter drawer provides controls to broaden results to all listings or organizations.

| Viewport | Result |
|---|---|
| 1280 × 720 desktop | Condition-specific title, professional-first context, search control, and region navigation render without overlap. |
| 390 × 844 phone | Condition-specific heading, explanatory copy, region navigation, search entry, and fixed mobile navigation control remain readable and usable. |

## Automated validation

`server/conditionDirectoryBrowser.test.ts` passes at desktop and 390px phone widths. It verifies the condition-page support link, the condition-specific directory heading, the persistent condition chip, the professional-first state, the accessible mobile filter trigger, and the ability to broaden the result type.

`pnpm exec tsc --noEmit` passes. The complete regression suite ran with **95 passing tests**; one unrelated Resend live-domain configuration test timed out while connecting to `api.resend.com`.
