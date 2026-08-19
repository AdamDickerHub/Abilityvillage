# Outrank Speech Therapy Article Layout Comparison

The live AbilityVillage article at `https://abilityvillage.com/blog/speech-therapy-exercises` was inspected on 2026-08-19. Its imported Markdown preserves the source hierarchy and links, but the current article shell introduces two source-breaking presentation differences: it repeats the opening paragraph as a generic excerpt before the original Markdown body, and it renders the source table of contents as a long in-body list rather than source-aware navigation.

The administrator-supplied Outrank Markdown export preserves explicit anchor tags, `##` / `###` heading hierarchy, image blocks, quoted practical/safety callouts, ordered comparison-table content, and authored in-body links. The correction will keep that authored content in sequence, suppress the duplicate generic excerpt for Outrank posts, and move the authored table of contents into a sticky, responsive navigation panel tied to the source anchors.

The authenticated Outrank dashboard route redirected to sign-in in the sandbox browser, so it could not be visually inspected in this session. The supplied Markdown export remains the authoritative source-format reference for the implementation.
