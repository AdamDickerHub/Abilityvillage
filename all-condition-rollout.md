# All-Condition Rollout Record

## Outcome

Ability Village now exposes **120 unique public condition guides**. Every guide has a complete core record and a reusable support baseline that provides financial-navigation starting points, education-access guidance, a condition-appropriate care-path entry, FAQ content, daily-living planning prompts, early-support prompts, adult-life planning prompts, and a condition-preserving professional directory route.

| Coverage area | Before rollout | After rollout |
|---|---:|---:|
| Unique public condition guides | Inconsistent due to duplicate legacy records and static copy | 120, dynamically reflected by Conditions A–Z |
| Core overview, symptoms, diagnosis, treatment, resources, and related conditions | 118 source records audited | 120 public guides with core records |
| Full public guidance baseline | Only enriched records exposed all optional modules | All 120 guides expose the same core guidance tabs without inventing condition-specific clinical facts |
| Curated condition book cards | 37 source records with editorial lists | 37 curated lists remain; the other 83 guides offer an honest topic-specific book discovery route rather than fabricated titles, ratings, or reviews |
| Local professional discovery | Condition pages already had condition-aware routing | All 120 use condition-preserving Professional and Choose Providers Near You routes; the latter begins with a saved visitor region and never requests device location automatically |

## Catalog reconciliation

The audit found three legacy FASD entries that could inflate counts and create duplicate public cards. The public catalog now keeps the most complete matching record for a normalized condition name, so it exposes one FASD guide. POTS, MCAS, and Long COVID were then added as carefully scoped guides supported by the source record in `condition-catalog-sources.md`. The live public catalog is therefore **120 unique guides**.

## Professional coverage boundary

The rollout improves how every family reaches relevant professionals. It does **not** invent or publish professional profiles where coverage is thin. The condition and nearby filters now make gaps visible so the directory can prioritize verified outreach and approval. The administrator coverage dashboard remains the operational place to identify regions and condition categories needing verified listings.

## Verification

The automated all-condition test verifies 120 unique slugs, core content for every guide, a complete fallback enrichment baseline for every guide, and condition-preserving professional and nearby-provider route construction. Representative mobile browser checks cover Autism, FASD, POTS, MCAS, and Long COVID.

### Visual checks

| Viewport and route | Observed result |
|---|---|
| 1280 × 720, `/conditions` | The public catalog shows **120** consistently in the hero, summary card, and All filter. |
| 1280 × 720, `/conditions/long-covid` | The new guide shows its full condition header and all core guidance tabs, including financial help, school rights, therapy, FAQ, daily living, and books. |
| 390 × 844, `/conditions/long-covid` | The condition header, tab row, Find Support control, and mobile navigation remain readable without horizontal overflow. |
| 390 × 844, Long COVID nearby directory route | The directory retains the Long COVID condition and Professional context, starts from the saved Middle East region, and explains that device location is not requested automatically. |

### Saved-location propagation

Nearby searches now carry a saved **country** into the database-backed directory query and keep a saved **state or province** in the existing state filter. Automated browser checks seed a United Arab Emirates selection and a California selection, then confirm that the nearby-provider route displays the correct country or state starting point without requesting device location.
