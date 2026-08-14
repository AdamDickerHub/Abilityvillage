# Veterans Emergency Hotline Section — Live Preview

## Pre-publication check

The live page at `https://abilityvillage.com/veterans/crisis-situations` successfully loaded the previously published crisis guide. It rendered the existing emergency 911, Veterans Crisis Line (988 then 1 / text 838255), housing call, category navigation, and Top 50 content without a route failure.

The newly authored dedicated **Emergency Veteran crisis hotline & text lines** section was not yet present in the live response at the time of this check, which is expected because it is awaiting the next verified checkpoint. A post-publication live check is required to confirm the new call, text, chat, relay, overseas, and housing cards render correctly.

## Pre-publication layout check

The local verified build shows the dedicated hotline section directly below the immediate-safety alert. At desktop width, all six contact cards are visible in a balanced grid with distinct call, text, chat, relay, housing, and overseas actions. At 390px, the cards stack in a single column with no horizontal overflow and preserve readable, separate touch targets for each contact route.

## Post-publication domain check

Immediately after checkpoint `d843a76b`, the custom domain still returned the previous published client bundle: the route was live and functional, but the dedicated hotline section was not yet in the extracted content. The project-domain request did not render application content in the browser. This is a deployment-propagation observation, not a source-code failure; the verified local build contains the new section and focused tests pass. The custom domain should be rechecked after propagation before treating the live visual preview as final.

## Final live-domain confirmation

After propagation, the custom domain correctly rendered the new section. Live page extraction confirms the heading, the 911 action, Veterans Crisis Line call action (988 then press 1), text action (838255), chat action, TTY/relay guidance, overseas-calling route, 24/7 VA housing call (877-424-3838), source links, and the new rapid-reference anchor. The rendered viewport shows the emergency panel followed by the distinct hotline-card grid with a clear visual hierarchy.

## Live phone-width confirmation

An automated Chromium check against the custom domain at **390 × 844** verified all six hotline actions, including 911, 988 then press 1, text 838255, chat, housing support, and overseas numbers. The page completed without horizontal overflow, and the captured full-page mobile rendering shows the hotline cards stacked with readable text and separated touch targets.
