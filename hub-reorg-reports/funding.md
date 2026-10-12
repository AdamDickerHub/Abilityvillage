# Funding & Benefits hub inventory

> **Scope:** one existing hub only. Evidence was read locally from `client/src/App.tsx`, `client/src/pages/FundingHub.tsx`, `client/src/pages/funding/*`, shared community-hub data, relevant companion guides/tools, route tests, and server-side privacy/navigation code. **No application file was modified and no network was used.**

## id

`funding`

**Evidence:** `shared/communityHubs.ts` is the canonical community registry and declares `{ id: "funding", label: "Funding & Grants Resource Hub", href: "/funding" }`.

## label

`Funding & Benefits` *(published registry label: `Funding & Grants Resource Hub`)*

The requested working label identifies the existing `funding` hub. Preserve the registry label unless a coordinated navigation/metadata/sitemap label change is intentionally approved.

## primary_href

`/funding`

## existing_routes

**Hub and category guides:** `/funding`, `/funding/federal`, `/funding/states`, `/funding/waivers`, `/funding/able-trusts`, `/funding/grants`, `/funding/canada`, `/funding/uk-europe`, `/funding/international`.

**Hub tools and preparation assets:** `/tools/funding-pathway-finder`, `/tools/funding-meeting-checklist`, `/benefits/appeal-readiness`, `/benefits-calculator`, `/benefits-guide`, `/financial-benefits`, `/guides/canada-benefits`, `/funding/crisis-support#crisis-guide`.

**Related, distinct planning/grant routes to preserve:** `/future-care-plan`, `/planning-ahead`, `/letter-of-intent`, `/grants`, `/advocates/legal-aid`, `/funding/partner-with-us`.

**Published anchor:** `/funding#prepare` is an explicit landing-page section (`<section id="prepare">`) for existing preparation tools. It is not an invented topic anchor. Do **not** treat the runtime-generated `HubHeroTableOfContents` heading hashes as stable shortcut contracts.

## published_assets

- **Hub landing and eight category guides:** the landing page presents federal benefits, U.S. state funding, HCBS waivers, ABLE accounts/special-needs trusts, grants, Canada, UK/Europe, and international funding. `App.tsx` registers each guide directly; the sitemap publishes the hub and the U.S./Canada/grants/savings/waiver guide routes.
- **Country and regional discovery:** the **Funding Pathway Finder** at `/tools/funding-pathway-finder` asks only broad region, goal, and audience questions. It explicitly does not request names, income, diagnoses, or account details; selections stay on the page. It routes visitors to the established U.S., Canada, UK/Europe, or international guides rather than determining eligibility.
- **Published country-specific material:** `/funding/states` is an interactive U.S. 50-state-plus-DC guide; `/funding/canada` links to the separately published official province/territory guide at `/guides/canada-benefits`; `/funding/uk-europe` and `/funding/international` provide regional starting points. Keep all country routes distinct—Canada’s official provincial links are more specific than the overview page.
- **Application/meeting preparation:** `/tools/funding-meeting-checklist` is a print-friendly checklist for program/notice questions, records, deadlines, follow-up, and copies. It expressly does not submit an application, determine eligibility, guarantee funding, or preserve a deadline, and tells visitors not to enter Social Security, account, medical-record, income, or other highly sensitive details.
- **Appeal preparation:** `/benefits/appeal-readiness` is the canonical private, printable Benefits Appeal-Readiness Toolkit. It stores the draft only in the visitor’s browser (`av-benefits-appeal-readiness:v1`), supports print and clear-on-device, does not file an appeal or preserve a deadline, and warns visitors to avoid sensitive identifiers. The tool covers the notice, deadline, records, questions, next step, and copies of submissions.
- **Landing-page preparation section:** `/funding#prepare` contains the existing guided-start CTA, `AppealReadinessCta`, appointment-preparation CTA, and planning/book resources. It has enough published content for the requested application-or-appeal shortcut without a new anchor or a new page.
- **Savings and future planning:** `/funding/able-trusts` covers ABLE accounts, special-needs trusts, SSI/Medicaid-resource-limit context, and international equivalents. It intentionally links onward to `/future-care-plan`, `/letter-of-intent`, and `/planning-ahead`; these are complementary future-planning assets, not replacements for the funding guide.
- **Grant resources:** `/funding/grants` is a searchable disability grants/scholarships/emergency-funds database with external organization application links and a current-eligibility/deadline warning. `/grants` is a separate autism-family grants/financial-assistance experience with category filtering and browser-local saved grants (`abilityhub_saved_grants`); it is overlapping but not interchangeable.
- **Financial-stability safety support:** `/funding/crisis-support#crisis-guide` is a published, test-backed hub-specific financial-crisis plan. It has direct anchor behavior and browser-local private-plan storage with clear/print controls; preserve its 911/211 and immediate-essentials framing.
- **Optional emailed notes consent:** Funding Pathway Finder’s email-to-self option requires sign-in, explicit `privacyConfirmed: true`, and sends only to the signed-in account email. The server states notes are not stored by this feature after delivery. Keep the consent checkbox, sensitive-data warning, no-storage behavior, and print alternative.

## proposed_shortcuts

| label | target | status | reason |
|---|---|---|---|
| Find benefits in my country | `/tools/funding-pathway-finder` | `published` | Direct registered tool and the landing page’s primary CTA. It starts with United States, Canada, United Kingdom/Europe, or another country and sends visitors to the appropriate existing country/regional guide without collecting sensitive eligibility inputs or claiming an eligibility result. |
| Prepare an application or appeal | `/funding#prepare` | `published` | Existing explicit landing-page anchor to the published **Prepare before you apply or meet** section. That section brings together the funding-meeting checklist, canonical appeal-readiness toolkit, and appointment-preparation support, so it genuinely covers the “application or appeal” wording without inventing a combined tool. The underlying canonical appeal route is `/benefits/appeal-readiness`. |
| Grants & future savings | `/funding` | `published` | No narrower single existing route truthfully combines grants **and** future savings. The published hub landing is the genuine common destination: it exposes separate `/funding/grants` and `/funding/able-trusts` cards and preserves the distinction between grant-seeking and ABLE/trust planning. Do not point this combined label only to one of those two guides. |

## navigation_risks

1. **Broken appeal link in the Funding Pathway Finder:** `FundingPathwayFinder.tsx` uses `/benefits-appeal-readiness`, but `App.tsx` registers only `/benefits/appeal-readiness`. The Finder’s appeal follow-up is therefore a misleading/dead internal target despite the genuine canonical toolkit existing. Use the canonical route for any repaired/surfaced link; preserve the toolkit and its privacy behavior.
2. **The related test currently preserves the wrong Finder target instead of detecting it.** `server/fundingPathwayFinder.test.ts` asserts the incorrect `/benefits-appeal-readiness` string. A targeted test run on 2026-10-12 had **7 passing / 2 failing assertions**; neither failure validates this broken route, so passing source-string assertions should not be treated as route verification.
3. **Tennessee state links are malformed at render time.** `FundingStates.tsx` constructs agency URLs as `https://${selected.ddUrl}` and `https://${selected.medicaidUrl}`, while Tennessee’s stored values already begin `https://`. The two Tennessee buttons would produce `https://https://www.tn.gov/...`. Preserve the state guide and its other state entries; normalize rendering/data for this exception rather than removing Tennessee content.
4. **Canonical appeal route must not be replaced by an alias.** `/benefits/appeal-readiness` is registered in `App.tsx`, present in the sitemap, and linked by `AppealReadinessCta`; no `/benefits-appeal-readiness` redirect exists. If compatibility is needed, add an explicit redirect only through an intentional future change—do not silently switch canonical references to the bad alias.
5. **Overlapping grant routes are not duplicates to collapse.** `/funding/grants` is the hub’s cross-disability grants database; `/grants` is a separate autism-family financial-assistance page with its own filters and saved-grant state. Their shared names/content can mislead navigation authors, but both working experiences and the browser-local saved grants behavior must remain available.
6. **Overlapping benefits guides are also distinct.** `/funding/federal`, `/financial-benefits`, and `/benefits-guide` overlap on SSI/SSDI/Medicaid/ABLE material but differ in scope and interaction: the former is the hub’s U.S. guide, `/financial-benefits` is a global filterable overview, and `/benefits-guide` includes a printable checklist and email-gated PDF behavior. Keep them all; do not consolidate by deleting guides or downloads/forms.
7. **Canada overview versus official provincial guide must remain separate.** `/funding/canada` is an overview and routes to `/guides/canada-benefits`; the latter exposes province/territory-level official benefits and service-navigation links. A shortcut labelled “in my country” should use the Finder, not inaccurately imply `/funding/canada` covers every country.
8. **Do not use generated table-of-contents hashes as permanent shortcuts.** `HubHeroTableOfContents` derives heading IDs at runtime and can be editor-ordered. The server only accepts `#...` values for editor-managed pathways; it does not establish that auto-generated hashes are durable public contracts. `/funding#prepare` is safe because it is explicit in source.
9. **Current test drift signals two additional discovery/accessibility concerns.** The appeal-readiness test expects `AppealReadinessCta` on the Caregivers page but the source does not contain it; and the Finder test expects `aria-label="Jump to a section of this hub"`, which is absent from `HubHeroTableOfContents`. These are not reasons to remove current Funding assets. Resolve expectations versus implementation deliberately, retaining accessible navigation and all priority tool surfaces.
10. **Eligibility language and dated figures require careful framing, not removal.** Several guides/calculators use 2024 amounts and simplified “likely eligible” language. The Finder explicitly avoids determination and is the safer country shortcut. Preserve existing disclaimers, official-agency paths, and the instruction to verify current rules; do not portray any informational tool as an application or decision service.
11. **Future Care SEO route mismatch is a related planning risk.** `FutureCare.tsx` is registered at `/future-care-plan` but declares `url="/future-care"` in SEO. Existing Funding links correctly use `/future-care-plan`; preserve that direct route when cross-linking and avoid introducing `/future-care` as a shortcut until an explicit alias/canonical decision is made.

## preservation_actions

1. Preserve `/funding` as primary and retain the shared registry record (`funding`, `Funding & Grants Resource Hub`, `/funding`) to keep header/community navigation, metadata, and sitemap parity aligned.
2. Preserve every direct Funding guide and both registered Funding tools. Use the three published shortcut targets above; no new landing-page content, new tool, or invented `#topic-N` anchor is required.
3. Preserve the explicit `/funding#prepare` section and the three component routes it surfaces, especially the canonical `/benefits/appeal-readiness` toolkit. Retain its browser-local draft key, print/reset behavior, deadline/non-filing warnings, sensitive-data warnings, and official appeal/advocacy links.
4. Preserve Funding Pathway Finder’s non-determinative posture, no-sensitive-input design, no-selection-storage statement, printable results, and signed-in-email consent flow. Any correction of its appeal destination must retain the explicit consent checkbox, own-email restriction, no-storage-after-delivery message, and print fallback.
5. Preserve `/tools/funding-meeting-checklist` as a printable worksheet and keep its non-submission, no-eligibility, no-guarantee, no-deadline-preservation, and sensitive-data boundaries. Do not convert it into an application form or account record.
6. Preserve all country/regional guides and state/province content. Correct only the Tennessee URL construction defect when separately approved; do not delete the Tennessee entry or reduce state, Canadian province/territory, UK/Europe, or international coverage.
7. Preserve both grant experiences—`/funding/grants` and `/grants`—including external application links, filters, eligibility/deadline cautions, and `/grants` browser-local saved-grant controls. Label their distinct scope clearly rather than deduplicating them.
8. Preserve complementary guides and planning routes (`/benefits-guide`, `/financial-benefits`, `/benefits-calculator`, `/future-care-plan`, `/planning-ahead`, `/letter-of-intent`, `/guides/canada-benefits`) and their working printable, download, form, newsletter, or privacy behavior. Do not replace them with a shortcut-only hub landing.
9. Preserve `/funding/crisis-support#crisis-guide`, its direct deep-link anchor, emergency/211/official-resource routes, and browser-local/print/clear crisis-plan behavior. The Funding landing’s Financial Crisis Plan link is browser-test-backed.
10. Retain the `HubHeroTableOfContents` editor ordering/recommendation controls and their CMS permission boundary. If future shortcuts require anchors, use only explicit, published stable anchors such as `#prepare`, never a generated heading ID without a stability contract.

## evidence_notes

- `App.tsx` registers `/funding`, all eight Funding category guides, both Funding tool routes, canonical `/benefits/appeal-readiness`, `/benefits-calculator`, `/benefits-guide`, `/financial-benefits`, and the dynamic `/:hub/crisis-support` route that serves `/funding/crisis-support`.
- `shared/communityHubs.ts` supplies the canonical ID/label/href; `client/src/data/communityHubs.ts` supplies the public Funding presentation description and direct Federal Benefits, Medicaid Waivers, and Grants Database links.
- `FundingHub.tsx` supplies the landing cards, primary pathway cards, explicit `#prepare` section, Finder/meeting-checklist links, appeal CTA, grant/savings guidance, and `/funding/crisis-support#crisis-guide` link.
- `FundingPathwayFinder.tsx`, `FundingMeetingChecklist.tsx`, `BenefitsAppealReadiness.tsx`, and `server/routers/fundingNotes.ts` establish the privacy, consent, browser-local, printable, non-filing, and non-determinative boundaries described above.
- `FundingFederal.tsx`, `FundingStates.tsx`, `FundingWaivers.tsx`, `FundingAbleTrusts.tsx`, `FundingGrants.tsx`, `FundingCanada.tsx`, `FundingUKEurope.tsx`, and `FundingInternational.tsx` establish the published category coverage. `FundingStates.tsx` contains the Tennessee protocol defect noted above.
- `communityCrisisGuidesBrowser.test.ts` verifies the Funding landing’s Financial Crisis Plan href. `benefitsAppealReadiness.test.ts` verifies canonical route/local/print/non-filing expectations. The focused test command `pnpm exec vitest run server/benefitsAppealReadiness.test.ts server/fundingPathwayFinder.test.ts --reporter=dot` completed with 7/9 tests passing and the two drift failures documented under navigation risks.
