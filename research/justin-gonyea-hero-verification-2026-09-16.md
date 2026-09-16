# Justin Gonyea Homepage Hero Verification — September 16, 2026

## Local validation

The selected Justin Gonyea managed image remains the live `home.hero.image` record. The named homepage-hero configuration applies `object-position: 50% top` plus `transform: translateX(7%) scale(1.23)` only when that image is selected. This shifts the portrait rightward on the wide hero canvas so the left-aligned headline does not obscure Justin’s face.

TypeScript validation and the focused editor/homepage tests passed. Desktop and 390px phone previews showed readable headline and controls with a respectful portrait crop.

## Production propagation observation

The first production check after version `58646457` confirmed the selected Justin image and descriptive alternative text, but browser-computed style still reported `transform: none`. This indicates the prior client bundle was cached while the new deployment was propagating. A deployment-complete notification arrived immediately afterward; the production check will be repeated before the tracker is closed.

The final production check confirmed the selected Justin image, descriptive alternative text, and the visible rightward crop. Justin’s portrait now sits to the right of the left-aligned headline while the original headline, controls, and responsive hero layout remain readable.

The production browser’s computed style confirms the released focal adjustment: `transform: matrix(1.23, 0, 0, 1.23, 89.18, 0)` with `object-position: 50% 0%`. This is the computed form of the configured `translateX(7%) scale(1.23)` rightward transform.
