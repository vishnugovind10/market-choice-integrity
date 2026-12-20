# Problem formulation

Let a principal declare scope `M` with permitted source set `S` and eligibility predicate `E`. Sources expose unknown opportunity universes `U_s`; an agent observes returned evidence `R_s`, derives consideration set `C`, and records selection `y ∈ C`. The principal observes the record but may not observe `U_s` or source-side omissions.

CSA tests consistency of a supplied evidence graph: scope → source runs → offer receipts → consideration/exclusion → selection. It can establish whether captured records cohere and whether declared sources report completion. It cannot establish `⋃U_s` from agent-only data. Market completeness is therefore not an output property absent an independent reference universe or source guarantee.

Separate properties: market completeness (unknown eligible universe covered); source coverage (declared sources attempted); search execution completeness (query/pagination finished); offer receipt completeness (all returned offers captured); consideration completeness (received eligible offers accounted for); decision transparency (criteria and representations recorded); selection quality (objective-specific comparison); principal welfare (utility under actual preferences and constraints). No implication between adjacent properties is assumed.

## Assurance rule

`CONFLICT` takes precedence when contradictions or policy violations are evidenced. Otherwise missing required evidence yields `PARTIAL`; empty/insufficient evidence yields `UNKNOWN`; `VERIFIED` means only internally consistent supplied evidence within the declared source boundary.
