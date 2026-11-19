# Neurodiversity practical-tools finder — November 19, 2026

## Requested scope

Add a search bar and category filters to help visitors find the five existing practical tools on the Neurodivergent Adults & Self-Advocacy hub. Retain the approved hub title, image, badge, menu, existing guides, rights and crisis paths, worksheet privacy, main-site canonicals and exact Neurodiversity hostname.

## Design and behavior

The shared finder appears on the hub as compact tool links and on the learning overview alongside the existing full guidance and optional worksheets. Categories are All tools, Housing & daily support, Boundaries & communication, Meetings & follow-up, Workplace accommodations, and Medical appointments. Search matches only authored tool titles, summaries, guidance, prompts and explicit topic keywords, not a visitor's edited answers. Matching is case/accent/punctuation-normalized and requires all entered terms. Counts follow the query independently of the selected category. Category plus search produces combined results; empty results provide a reset, and all five tools remain available without an account.

Search/filter state stays in React memory. No search URL parameters, persistence, analytics calls, database writes, new API or new routes are added. Compact tool links retain the current host and use existing overview anchors. In the full view, filtering hides and closes tools without unmounting their worksheets, preserving edited entries while browsing this open page. Resetting filters must not erase notes. Explicit Clear worksheet, reload, or leaving the page retain the original deletion behavior. Copies, downloads and printed material still have the original shared-device disclosures.

## Deliberate non-changes

No clinical or diagnostic claims, new provider data, contributor biography, book/gallery publication, billing, DNS, Firebase, Magazine intake, scheduled task, indexing-policy or global navigation changes. The underlying twelve chapters and five tool texts remain unchanged.

## Validation

TypeScript and production build pass, together with 520 focused assertions across search, original learning content/privacy, public statuses, titles and exact hostname routing. All four complete finder browser cases pass at desktop1280/phone390 on the main site and hostname-preserving Neurodiversity preview. These cover every category, query/category combinations, accents/punctuation, visible counts, empty/reset, keyboard controls, minimum16px search text and44px category targets, actual same-host tool opening, retained edited notes when hidden/revealed or reset, current-edit copy/real text download, no submitted or stored test text, explicit clear and reload loss, canonical parity and zero horizontal overflow. Two retained phone learning cases also pass, including every original chapter/tool and blocked-clipboard/print alternatives. The initial test-only syntax/hidden-card-count assumptions were corrected without changing the working application behavior.

Actual desktop and phone preview screenshots were reviewed. Full category labels wrap rather than truncate, selected states use readable text and native aria-pressed semantics, and the existing masthead remains unchanged. The phone screenshot includes the preview-only Manus banner; it is not a public-site footer change.

The release checkpoint and trusted real-production finder checks are still pending; no public completion is implied by the preview results.
