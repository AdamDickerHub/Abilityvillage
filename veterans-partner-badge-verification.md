# Veterans Partner With Us Badge — Verification

## Change

The supplied **Proud Supporter of the Ability Village Veterans Hub** badge is now displayed inside the public Veterans Partner with Us page’s badge-eligibility panel. The current managed badge asset is also reused by the Veterans Resource Hub and administrator badge workflow, so partners see the same badge they may receive after approval.

The page keeps its clear safeguard: the badge identifies an **approved Veterans directory-network participant** only. It does not mean Ability Village endorses, certifies, or guarantees an organization, program, or result.

## Accessibility and layout

The image uses descriptive alternative text — “Proud Supporter of the Ability Village Veterans Hub” — and a visible explanation of the limited badge meaning. It is inside a semantic `figure` with an explanatory caption. The asset preserves its full square artwork, scales to the available card width, and does not crop the badge.

## Validation

- `pnpm check` completed without TypeScript errors.
- Focused Vitest validation passed: **4 files, 14 tests**.
- The coverage includes the current managed badge reference in the Veterans Hub, the public Partner with Us page, its non-endorsement text, and mobile rendering.
- Full-page preview review at **1440 × 900** and **390 × 844** confirmed the badge is readable in the eligibility panel and the page has no mobile horizontal overflow.
