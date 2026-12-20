# Architecture

The v0.1.0 package has strict Pydantic models for scope, source run, offer, exclusion and selection. `audit()` evaluates the evidence graph and returns an auditable JSON object. `scenarios.py` supplies deterministic fixtures used directly by the Streamlit interface and tests. `core.py` canonicalizes JSON, hashes evidence and signs/verifies digests using Ed25519.

```mermaid
flowchart LR
 Scope --> SourceRun --> OfferReceipt --> ConsiderationSet --> Selection
 SourceRun --> Audit
 OfferReceipt --> Audit
 ConsiderationSet --> Audit
 Selection --> Audit
 Audit --> Report
```

No network adapter or marketplace connector is present. The app is a local synthetic demonstrator. The reference serialization uses sorted compact UTF-8 JSON and rejects NaN; it is project-specific and is not advertised as a standards-compliant JSON canonicalization scheme. `generated_at` is report metadata and excluded from the evidence digest.
