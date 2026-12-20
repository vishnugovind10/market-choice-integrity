# Threat model

| Threat | Evidence/detection | Residual risk |
|---|---|---|
| Agent suppresses offers | independent receipt set exposes unexplained omission | undelivered/uncaptured offer is invisible |
| Marketplace selectively returns results | compare independent source evidence or supplier universe | signed response may still be incomplete |
| Intermediary manipulates rankings | compare source attributes with agent-evaluated representation | hidden ranking factors may be unknown |
| Paid placement | detect only if incentive disclosure or ranking evidence exists | hidden payment is unobservable |
| Pagination truncated | source pagination flag and required-completeness policy | dishonest source can misstate completion |
| Fabricated receipt | source signature or independent capture | no trust root/source integration in v0.1 |
| Late receipt | timestamps and selection chronology checks | clocks and timestamps may be manipulated |
| Offer altered later | signed/digested original offer comparison | source may never have signed original |
| Duplicate offer | duplicate IDs and source-aware normalization | equivalent offers with distinct IDs require policy |
| Marketplace/broker collusion | independent evidence may reveal disagreement | colluding parties can coordinate false evidence |
| Valid signature, incomplete data | report states source completeness is unverified | cryptography cannot prove completeness |
| Configuration changed | record configuration identifier in selection evidence | v0.1 schema does not enforce immutable model registry |
| Source unavailable | missing source yields PARTIAL | outage cause and alternatives remain context-specific |
| Hidden eligibility rule | compare declared scope and captured rule traces | undisclosed rules may be unobservable |

Trust boundaries: principal scope is policy input; agent records may be adversarial; source assertions may be authentic yet incomplete; verifier code checks consistency; signing-key custody is external. Integrity, authenticity, completeness and economic fairness are separate properties.
