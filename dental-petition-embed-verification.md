# Dental Petition Embed Widget — Verification

## Desktop preview review

On September 17, 2026, the standalone `/embed/dental-access-petition` route was reviewed at 1440 × 900. It renders as a compact, uncluttered Ability Village campaign card rather than a full site page: branded campaign artwork, clear initiative label, readable action statement, current public supporter total, private-information reassurance, and a high-contrast **Read & sign the petition** action. The call to action opens the official petition form in a new tab, keeping signatures and personally identifying details on Ability Village.

The public petition page retains its normal campaign layout. The new website-embed installation section appears after existing sharing actions and will provide a visible code block, copy control, accessibility-focused installation instructions, and a preview link.

## Embed safety and metadata

The recommended snippet is a responsive iframe capped at 680 pixels wide with a 480-pixel height, descriptive title, lazy loading, and a strict-origin referrer policy. The embed route deliberately excludes the site header, footer, floating Ask Anything control, geo prompt, and back-to-top button. It provides only public campaign information and no signature form. The standalone route is tagged `noindex, follow` through crawler-visible server metadata so the canonical full petition remains the search result.

## Mobile preview review

At 390 × 844, the standalone card responsively converts to a vertical presentation: the supplied campaign image remains fully recognizable, the title wraps naturally, the supporter/privacy indicators remain legible, and the primary action remains comfortably tappable. The card had no horizontal overflow and is visually suitable for the provided iframe dimensions.

The mobile petition page continues to retain its accessible existing header and campaign hero. The new embed installation area is further down the campaign page and does not crowd the initial action pathways.
