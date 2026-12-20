# Protocol mapping

| CSA record | v0.1.0 model | Purpose |
|---|---|---|
| Market scope manifest | `MarketScope` | freezes declared boundary and permitted sources |
| Source discovery/search manifest | `SourceRun` | query, time, count, pagination and response digest |
| Offer receipt | `Offer` | normalized commercial opportunity and source provenance |
| Consideration set | sorted offer IDs | records accounted-for received opportunities |
| Exclusion register | `Exclusion` | requires a reason for each excluded received offer |
| Selection record | `Selection` | binds selected offer to agent, criteria and time |
| Evidence report | `audit()` dict | metrics, conflicts, gaps, bounded claim and digest |

Portable JSON Schema files and full source signature envelopes are planned; the Python models are the current executable contract.
