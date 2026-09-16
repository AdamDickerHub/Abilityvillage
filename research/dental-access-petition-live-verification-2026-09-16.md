# Dental Access for Every Ability Petition — Live Verification

## Initial deployment check

The version `4d6bb84a` checkpoint deployed successfully. The live HTML referenced the production bundle `/assets/index-KbAnHvux.js`, and inspection of that bundle found the exact requested route string: `/petiton_for_dental_care`.

Despite that current-bundle evidence, two browser checks of the custom-domain route initially rendered the site’s prior **Page not found** interface. The local page and focused tests render the route correctly. The remaining production task is therefore to resolve the live client’s route behavior or cache consistency before marking the campaign published.

## Edge-cache diagnosis

Browser inspection showed that the stale custom-domain page was executing `/assets/index-CJQSRjoQ.js`, while a cache-bypassing `fetch(..., { cache: "no-store" })` of the same domain returned the newer `/assets/index-KbAnHvux.js` HTML reference. No service worker registration was present. This identifies a temporary edge/browser client-shell cache mismatch rather than a missing route in the deployed bundle. The managed deployment domain initially returned a blank client frame during this check and does not yet provide a stronger verification source than the local route and the custom-domain no-store bundle check.

## Successful production rendering

After edge-cache convergence, the custom-domain route rendered the full public campaign at `https://abilityvillage.com/petiton_for_dental_care`. The live page shows **Dental Access for Every Ability™**, a public supporter count of **0**, the aggregate-only privacy statement, the consent-aware petition form, private story pathway, private professional-feedback pathway, and links to the Dentistry Hub, published dental directory, and practice-listing workflow.
