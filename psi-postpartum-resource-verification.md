# PSI Maternal Mental Health Resource — Verification

## Scope

This update adds the official **Postpartum Support International (PSI) HelpLine** to Ability Village’s Women’s Health Resource Hub, its Postpartum & New Family Support guide, and the AI search assistant’s curated knowledge/context.

## Source boundary

PSI’s official HelpLine page was reviewed on 2026-10-07. The contact details used are:

- Call 1-800-944-4773 (4PPD); press 1 for En Español or 2 for English.
- Text “Help” to 800-944-4773 in English; text 971-203-7773 en Español.
- PSI is explicitly presented as a **non-emergency** information, support, and local-referral route. It is not a crisis hotline and does not handle emergencies.

The update keeps emergency guidance distinct: 911/local emergency services for immediate danger or medical emergency, 988 for emotional crisis support in the United States, and the 24/7 National Maternal Mental Health Hotline at 1-833-TLC-MAMA.

Official source: [PSI HelpLine](https://postpartum.net/get-help/psi-helpline/).

## Implementation

- Added PSI to Women’s Health official starting points and the visible postpartum start-here pathway.
- Added a distinct PSI support section to `/womens-health/postpartum` with call and English text actions, Spanish text details, clearly stated response hours, and its non-crisis boundary.
- Added PSI to AI search’s Women’s Health directory context and its response rules, so postpartum/perinatal/maternal mental-health queries are routed to the source-linked postpartum guide while emergencies remain prioritized.
- Added “Postpartum Support” as a quick AI-search topic.

## Local validation

Executed successfully:

```sh
pnpm check
pnpm vitest run \
  server/womensPostpartumSupport.test.ts \
  server/womensPostpartumSupportBrowser.test.ts \
  server/aiSearchKnowledge.test.ts \
  server/healthHubsBrowser.test.ts
git diff --check
```

Results: TypeScript passed; **4 test files / 11 tests passed**. The phone tests confirm the hub and postpartum guide retain their PSI, emergency, and no-horizontal-overflow behavior at a 390px viewport.

## Visual review

Full-page desktop and 390px mobile screenshots were captured for `/womens-health` and `/womens-health/postpartum`. The PSI panel remains readable, buttons wrap appropriately, the emergency hierarchy remains first, and no horizontal overflow was observed.

## Production verification

Verified on the Ability Village production domain on **October 12, 2026**:

- `https://abilityvillage.com/womens-health` returned HTTP 200 and rendered **Postpartum Support International** with the **1-800-944-4773** HelpLine.
- `https://abilityvillage.com/womens-health/postpartum` returned HTTP 200 and rendered the PSI source link, the English HelpLine number, the Spanish text number **971-203-7773**, and the general text-contact guidance.

The production pages preserve PSI’s non-emergency boundary alongside separate 911, 988, and National Maternal Mental Health Hotline pathways.
