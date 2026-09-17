# Dental Petition Discovery and Social Preview — Verification

## Desktop preview review

On September 17, 2026, the local preview was visually reviewed at 1440 × 900. The homepage now presents a high-contrast announcement bar directly below the persistent primary navigation. It has a clear **“New: Dental Access petition”** label, direct **“Read & sign”** call to action, and keyboard-reachable dismiss button. The bar does not obstruct the header or homepage hero.

The Dentistry Resource Hub continues to render its shared hub hero and Start Here pathways. Directly below, it now begins with a large, high-contrast Dental Access petition callout. The top of the card is visible immediately below the hub hero and retains a clear petition action plus a separate directory path for visitors seeking care now.

## Social metadata implementation

The supplied 1254 × 1254 PNG is uploaded at `/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png`. Crawler-visible server delivery is configured to set it as both `og:image` and `twitter:image` on `/petiton_for_dental_care`, with matching 1254 × 1254 dimensions, descriptive alternative text, petition-specific title, description, and canonical URL. The browser-side SEO component uses the same asset and dimensions after application hydration.

## Mobile preview review

At 390 × 844, the homepage petition announcement reflows into a compact two-line campaign message with a full-size **Read & sign** action and a separate visible dismiss control. It remains legible, interactive, and does not cause horizontal scrolling.

The Dentistry Resource Hub now places **Sign the Dental Access petition** as the first visible Start Here path in its hero. This gives mobile visitors a direct discoverable route before the standard hub content begins; the wider campaign notice remains immediately below the hero for added context and the direct full-page action.

## Production verification

On September 17, 2026, the public custom-domain route `https://abilityvillage.com/petiton_for_dental_care` was checked after deployment propagation. Its crawler-visible HTML now serves the supplied petition artwork at `https://abilityvillage.com/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png` for both `og:image` and `twitter:image`, with the confirmed 1254 × 1254 dimensions and descriptive alternative text. The public asset route successfully resolves through the managed storage redirect. This is the metadata LinkedIn and other Open Graph/Twitter-compatible sharing platforms receive when they fetch the public petition link.

## Production discovery-path verification

On September 17, 2026, Chromium checked the live custom domain at 1440 × 900 and 390 × 844 after the release propagated. The public homepage displayed the announcement bar, whose **Read & sign** action points to `/petiton_for_dental_care`; its dismiss control hid the bar and the choice persisted after a same-session reload. Both desktop and mobile homepage layouts had no horizontal overflow.

The live Dentistry Resource Hub showed **Sign the Dental Access petition** as the first Start Here path at both viewport widths. Selecting it moved to the large campaign callout, which exposed the direct `/petiton_for_dental_care` action. The live desktop and mobile Dentistry Hub layouts had no horizontal overflow.

A separate live 390 × 844 interaction check confirmed the final mobile requirement: tapping the first **Sign the Dental Access petition** Start Here path reaches the visible campaign callout, whose **Read & sign the petition** action links directly to `/petiton_for_dental_care`. The mobile Dentistry Hub remains free of horizontal overflow.
