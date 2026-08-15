# Canadian Province and Territory Map Reconciliation

## Scope and result

The homepage map now receives an explicit live metric object for every Canadian province and territory. The map uses the current directory as the source of truth and distinguishes professionals, organizations, and listings carrying an actual condition tag. It also presents zero-valued regions explicitly rather than falling back to sample data.

The audit found imported Ontario records under both `ON` and the full name `Ontario`. The map and directory now merge those forms for both the metric and the province directory route, without modifying directory records.

| Map figure | Meaning |
|---|---|
| **Professionals** | Live Canadian directory rows categorized as `Professional` for the selected province or territory. |
| **Organizations** | Live Canadian directory rows categorized as `Organization` for the selected province or territory. |
| **Condition-tagged listings** | Live Canadian records whose imported condition field contains a tag. This is not an inferred number of conditions. |

## Verification

The regional metrics endpoint exposes exactly the 13 province-and-territory codes used by the map. The browser regression verifies every region has a metric object, each total equals professionals plus organizations, and every condition-tagged count is bounded by its regional total. It also opens the Canada map, validates Ontario’s live hover metrics, and confirms the Ontario selection routes to the normalized Canadian directory filter.

## Source-coverage limitation

The current Canadian import covers 26 listings, including 1 professional and 25 organizations. Regions with no imported listing accurately display zero; this is a directory-coverage gap rather than a map failure. The map intentionally exposes the actual state of the current source data.
