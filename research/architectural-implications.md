# Architectural implications

1. Freeze a principal-declared scope before discovery; version it.
2. Record each permitted source run, query, time, response digest and pagination status.
3. Preserve original offer evidence separately from normalized agent-facing attributes.
4. Require explicit inclusion or exclusion accounting for each received offer.
5. Bind selection to received and considered offer identifiers and chronology.
6. Canonicalize before hashing/signing; signatures attest bytes and key control only.
7. Report independent metrics and bounded claims; never compress into a fairness score.
8. Keep transaction authority, execution and welfare decisions outside CSA.
9. A complete result list is only as strong as the source's completeness evidence.
