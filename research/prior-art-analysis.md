# Prior-art and ecosystem analysis

MCI is an executable reference design, not a novelty claim. Adjacent work includes delegated-choice competition analysis (Boa et al., SSRN 7655520), recommendation steering/exposure research, Certificate Transparency (RFC 9162), procurement suites, recommender audits and data provenance systems. These differ in purpose and evidence model; detailed systematic comparison remains future work.

The nine named sibling repositories were checked through their public GitHub metadata and default-branch READMEs on 2026-12-20:

| Repository | README responsibility observed | MCI boundary |
|---|---|---|
| [agent-trust-probe](https://github.com/vishnugovind10/agent-trust-probe) | AgencyOS: bounded machine agency, signed passports and counterparty verification | Identity and authority; MCI asks what opportunities were surfaced. |
| [agentic-financial-consequence](https://github.com/vishnugovind10/agentic-financial-consequence) | Binds authorized intent to observed execution, settlement, liquidity, reconciliation and consequence | Post-choice consequence; MCI is discovery evidence. |
| [institutional-digital-asset-assurance](https://github.com/vishnugovind10/institutional-digital-asset-assurance) | Institutional digital-asset controls and go-live decisions, synthetic demo | Institutional assurance; MCI focuses consideration-set provenance. |
| [institutional-settlement-state-machine](https://github.com/vishnugovind10/institutional-settlement-state-machine) | Coordinated institutional settlement state transitions | Settlement state; MCI is upstream. |
| [payflow-control-plane](https://github.com/vishnugovind10/payflow-control-plane) | Payment intent across authority, compliance evidence, FX, liquidity, routing and treasury | Payment execution economics; no payment adapter here. |
| [capital-aware-payment-orchestration](https://github.com/vishnugovind10/capital-aware-payment-orchestration) | Synthetic portfolio-aware payment planning | Shared capital and payment planning; distinct from supplier discovery. |
| [institutional-digital-collateral-stack](https://github.com/vishnugovind10/institutional-digital-collateral-stack) | Institutional settlement control-plane reference architecture | Collateral and settlement control; MCI does not model either. |
| [continuity-control-plane](https://github.com/vishnugovind10/continuity-control-plane) | Checks authorized institutional operation against later execution, observation, reconciliation and evidence | Execution continuity; MCI checks pre-selection opportunity evidence. |
| [pqc-trust-continuity-lab](https://github.com/vishnugovind10/pqc-trust-continuity-lab) | Adversarial harness for protocol, certificate trust and historical evidence transitions | Cryptographic trust transition; MCI uses signatures only as byte integrity. |

This is README-level scope comparison, not a full audit of every schema, test and implementation module. No module reuse or integration is claimed.

ACES (mycustomai/ACES) is a user-supplied lead; its contents were not inspected in this pass, so its overlap is unresolved. This is a limitation, not evidence of absence.
