# Women’s Health Postpartum Support — Verification

## Release scope

The supplied **Ability Village Women’s Health: Postpartum FAQ Pack** and **Ability Village Postpartum Resource Guides** were incorporated as a new public, source-linked guide:

- **Route:** `/womens-health/postpartum`
- **Hub entry point:** a first-of-hub **Postpartum & New Family Support** pathway on `/womens-health`

The release intentionally does **not** reproduce draft editorial strategy as medical instruction. It provides general support navigation, directs visitors to clinicians for individualized care, and keeps time-sensitive sources linked.

## Source and safety review

| Area | Public implementation |
| --- | --- |
| Urgent maternal signs | Prominent emergency panel, 911 action, a concise non-exhaustive sign list, and a link to [CDC HEAR HER](https://www.cdc.gov/hearher/maternal-warning-signs/index.html). |
| Maternal mental health | 988 action plus the verified **National Maternal Mental Health Hotline — 1-833-TLC-MAMA (1-833-852-6262)**, including its 24/7 free/confidential and family-inclusive context. |
| Recovery and access | Non-diagnostic recovery and follow-up prompts, including accessible equipment, transfer, communication, sensory, and written-instruction requests. |
| Feeding | Nonjudgmental breastfeeding, pumping, bottle-feeding, and combination-feeding support with qualified-provider escalation. |
| Infant sleep | CDC-aligned foundational safe-sleep guidance: back for every sleep; firm, flat safety-approved surface; room-sharing without bed-sharing; no soft items in the sleep area. |
| Family support | Practical partner/family, NICU, loss, disability-access, and return-to-work/benefits question pathways without universalizing a family’s situation. |

Primary source details are preserved in [postpartum source notes](./womens-postpartum-source-notes.md).

## Technical verification

The following completed successfully on September 30, 2026:

```sh
pnpm check
pnpm vitest run \
  server/womensPostpartumSupport.test.ts \
  server/womensPostpartumSupportBrowser.test.ts \
  server/healthHubsBrowser.test.ts \
  server/pagePreviewMetadata.test.ts
git diff --check
```

Result: **4 test files / 18 tests passed**, with a clean TypeScript check and whitespace validation.

Coverage confirms:

- emergency, 988, and current `1-833-TLC-MAMA` actions;
- recovery, feeding, newborn-safe-sleep, disability-access, and family-support content;
- direct guide route and Women’s Health hub entry point;
- corrected postpartum-depression resource phone target;
- crawler-visible canonical title and description; and
- live-browser behavior at a 390px mobile viewport, including no horizontal overflow.

## Responsive visual review

Desktop and 390 × 844 phone previews were reviewed for both the guide and the revised Women’s Health hub. The urgent panel remains first in the guide, action buttons remain distinct and tap-sized, cards reflow to one column on a phone, and the hub’s postpartum pathway remains visible ahead of the general topic cards.

## Production verification

On September 30, 2026, the custom-domain release was verified in Chromium at a **390 × 844** phone viewport after propagation:

- `https://abilityvillage.com/womens-health/postpartum` returned HTTP 200 and rendered the exact page title **Postpartum & New Family Support Guide | Ability Village** after client hydration.
- The live guide rendered its urgent maternal-warning heading, one-tap **911** action, and current **1-833-TLC-MAMA** action without page or console errors.
- The guide did not exceed the phone viewport width (`390px` document width / `390px` viewport width).
- `https://abilityvillage.com/womens-health` rendered the **Postpartum & new family support** entry and its direct guide link.

The title-correction checkpoint and the full postpartum release are live and verified.
