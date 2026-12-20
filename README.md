# Market Choice Integrity

**Independent verification of the opportunities autonomous agents consider, exclude and select.**

MCI is a Python reference implementation for evidence around delegated commercial discovery. A transaction may be properly authorised and successfully executed while its discovery process omitted suppliers or distorted offers. MCI records the declared scope, source runs, received offers, consideration and selection so an independent reviewer can check what the evidence supports.

## What this project establishes

Consideration Set Attestation (CSA) hashes deterministic evidence, supports Ed25519 signatures, checks declared source coverage, pagination flags, offer provenance, exclusions, selection chronology and presentation fidelity, then emits a JSON report with explicit assurance semantics. `VERIFIED` means internally consistent supplied evidence within the declared scope. It does not mean the global market was complete, the source was truthful, or the choice was optimal.

```mermaid
flowchart LR
 P[Principal scope] --> A[Discovery adapters]
 A --> S[Source run evidence]
 S --> R[Offer receipts]
 R --> C[Consideration set and exclusions]
 C --> D[Selection record]
 S --> V[CSA verifier]
 R --> V
 C --> V
 D --> V
 V --> O[Evidence report and counterfactuals]
```

```mermaid
sequenceDiagram
 participant P as Principal
 participant X as Discovery source
 participant A as Agent
 participant M as MCI recorder
 P->>M: Declare scope and permitted sources
 A->>X: Execute query and pagination
 X-->>A: Return offers and source metadata
 A->>M: Record source response and offer receipts
 A->>M: Record considered, excluded, selected offers
 M->>M: Canonicalize, hash, verify signatures, audit consistency
 M-->>P: CSA JSON report (VERIFIED/PARTIAL/CONFLICT/UNKNOWN)
```

## Run

Python 3.11+ is required.

```bash
python -m venv .venv
# Windows: .venv\Scripts\Activate.ps1
pip install -e '.[dev,demo]'
pytest
streamlit run src/market_integrity/demo.py
```

The demo executes six deterministic synthetic cases: complete evidence, missing source, selective disclosure, incomplete pagination, observable strategic-bias evidence and manipulated presentation. No live market integration exists. Use `run_scenario(name)` from Python or download the report in the UI.

## Assurance semantics and limits

| Outcome | Meaning |
|---|---|
| VERIFIED | Supplied evidence is internally consistent; declared sources and recorded opportunities meet the current checks. |
| PARTIAL | Required evidence, source runs or pagination are missing/incomplete. |
| CONFLICT | Evidence conflicts, invalid relationships or unexplained omissions are present. |
| UNKNOWN | Evidence is insufficient to make a defensible determination. |

The verifier separates source coverage, pagination completion, receipt count, consideration coverage, unexplained omissions and source concentration. Its price comparison is a narrow observed counterfactual, not total cost of ownership or a welfare estimate. Signatures prove control of a signing key over bytes; they do not prove those bytes truthful. A marketplace can return a signed but incomplete result set. Hidden incentives and unobserved suppliers cannot be detected without independent evidence.

## Trust boundaries

```mermaid
flowchart TB
 A[Agent: may omit or alter data] -->|claimed records| V[Verifier]
 S[Marketplace: may return incomplete results] -->|responses| A
 S -->|independent capture, if available| V
 K[Attestor key: authenticity of signed bytes] --> V
 V --> R[Bounded assurance report]
 V -. cannot prove .-> G[Global completeness or fairness]
```

See [threat model](docs/threat-model.md), [assurance semantics](docs/assurance-semantics.md), and [research](research/literature-review.md). Prior-art review identifies adjacent delegated-choice research, recommendation exposure work and transparency systems; MCI makes no novelty or market-fairness claim. Repository ecosystem boundaries are documented in [prior-art analysis](research/prior-art-analysis.md).

## Reproducibility

Synthetic fixture generation is deterministic. The report generation timestamp is intentionally live; compare `assurance`, `metrics`, findings and evidence digest when reproducing. The six core scenarios are test-pinned. Hypotheses and their limits are in [research-hypotheses](research/research-hypotheses.md).

## Roadmap

- Define portable JSON Schemas and versioned conformance fixtures.
- Add independent source adapters and provenance capture contracts.
- Strengthen chronology/replay checks and add key lifecycle guidance.
- Evaluate counterfactuals using documented TCO and risk models.
- Study coverage and selection separately over larger synthetic samples.

## Existing project separation

MCI concerns opportunity discovery upstream of authority, consequence, settlement, payment and collateral controls. It currently uses independent synthetic adapters and has no integrations with sibling repositories. See [architecture](docs/architecture.md).

## Licence and contribution

Apache-2.0. Contributions should preserve explicit evidence boundaries and include deterministic tests for changes to assurance logic. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
