# Healthcare Directory Filter Parity Audit

## Comparison source

The prior public directory at `https://specialneeds.manus.space/professionals` exposed a detailed advanced-filter panel for professional type, condition, insurance, age group, visit type, languages, and availability. The Ability Village directory already had a clearer visual structure, exact location controls, professional-only healthcare scope, search restricted to published provider details, distance tools, ADA accessibility, and source-published sedation filtering.

## Restored filter coverage

| Prior directory choice | Ability Village implementation |
|---|---|
| Professional type | Restored the full former professional-type list, plus current Ability Village specialty choices. Matching uses source-published category, specialty, service, or description text. |
| Conditions | Replaced the ten-item subset with the full Ability Village condition catalogue. Existing canonical/synonym matching remains in use. |
| Insurance | Restored the prior named insurance options and a source-backed “Not listed” choice. |
| Languages | Restored the prior English filter and matches the published `languages` field. |
| Age group | Restored Children, Adolescents, Adults, and Seniors. Matching is restricted to published listing text. |
| Visit type | Restored in-office and telehealth/remote filtering when the published listing text states that detail. |
| Availability | Restored accepting-new-patients and waitlist filtering when a published listing explicitly states that detail. |

## Data and safety constraints

The implementation keeps a selected country, state/province, and city exact; continues to exclude organizations from the healthcare route; and does not use street addresses or geographic labels as provider-search matches. Visit type and availability controls explicitly state that they rely on source-published text, because those fields are sparse in the current imported dataset and should not be inferred.

## Development verification

The development healthcare route continues to render as a professional-only directory with its existing location selector, search bar, saved-search control, list/map controls, and filter trigger. The restored filter work is contained within the existing filter panel, preserving the current visual hierarchy.

The rendered panel confirms the complete restored professional-type list, the full Ability Village condition catalogue, named insurance choices plus “Not listed,” English language support, Children/Adolescents/Adults/Seniors, in-office and telehealth/remote visit choices, accepting-new-patients and waitlist availability choices, ADA accessibility, and the existing source-published sedation filter.

A live development interaction with the restored **Dentist** option reduced the healthcare directory from 31,488 results to 559 published professional matches. The returned cards displayed dentist-specialty details and remained in the healthcare-professional result section, confirming the professional-type filter and scope work together.

Combining **Dentist** with the restored **Aetna** insurance choice reduced those matches further to 114 professional results. Clearing the active filter chips restored the full professional result set, confirming composable filtering and reset behavior.

The accepting-new-patients option is intentionally restricted to exact source text. The current imported data has only sparse availability statements, so the directory query now applies the same complete-record safeguards before it reports a total as the interface applies before it renders a card. This prevents an availability filter from claiming a hidden, incomplete record as a visible result.

After that safeguard, the development availability URL correctly reports zero renderable professionals and shows the ordinary no-results explanation rather than a contradictory positive count. A direct full-catalogue Autism Spectrum Disorder route also preserves the selected condition in its breadcrumb, hero title, filter state, and professional-only result scope while the complete query is loading.

Once settled, the direct Autism Spectrum Disorder filter returned 65 complete healthcare-professional matches. The resulting cards remained professional-only and included source-published autism-relevant specialty or description details. This verifies the expanded condition menu uses the existing canonical/synonym matching rather than a short hard-coded subset.

Desktop and 390px phone visual reviews confirm that the healthcare directory retains its existing hierarchy, location selector, readable header, and responsive hero presentation. The dedicated browser regression additionally opens the full filter panel at each viewport, verifies the restored choices, confirms a selected professional filter becomes an active chip, and checks that the phone root does not overflow horizontally.

## Production verification

After checkpoint `a05a870b` propagated, the live Ability Village condition URL preserved its Autism Spectrum Disorder filter through the breadcrumb, page title, active chip, and healthcare-professional result section. The live query completed with 207 complete professional matches and rendered source-published autism-relevant provider cards, confirming production delivery of the updated directory query path.

The first production panel check immediately after checkpoint publication still exposed the prior compact filter choices, even though the condition-query result had updated. The release therefore remains under propagation verification; the live filter-menu parity task will stay open until the expanded choice set is confirmed from the custom domain.

A fresh cache-busting production request after the initial delay still returned the compact professional, condition, insurance, and ADA-only menu. This confirms the client-bundle propagation is lagging independently of the updated server query. No completion claim is being made until the live client bundle is confirmed to expose the expanded controls.

After the extended propagation window, a newly opened cache-busting production route temporarily rendered as an unhydrated blank shell after initial HTML content. This is being treated as a transient deployment/client-bundle state; the filter release remains pending final live confirmation.

The freshly hydrated production route now confirms the complete filter panel is live: 63 professional choices, 120 condition choices, 17 insurance choices, English language, four age groups, both visit types, both source-published availability choices, and ADA accessibility. The live panel is expanded and the full choice inventory matches the completed Ability Village implementation.
