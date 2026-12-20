# Research hypotheses and protocol

These hypotheses are exploratory synthetic experiments, not empirical market findings.

| Hypothesis | Null | Independent variable | Dependent variable / metric | Protocol and confounds |
|---|---|---|---|---|
| H1: agent-controlled discovery creates measurable omission | Omission rate is zero | fraction of offers withheld | unexplained omission rate | deterministic synthetic opportunity universe; hidden eligibility and source faults confound observability |
| H2: configurations vary selection on identical set | selection dispersion is zero | ranking configuration | selected-offer distribution | replay same set across price, delivery and weighted criteria; differences need not imply misconduct |
| H3: selective discovery can cause greater loss than price manipulation | omission loss ≤ price distortion loss | omitted count vs price perturbation | selected-price regret | controlled offer distributions; price-only metric excludes quality, contract risk and strategic response |
| H4: independent source evidence improves unsupported-optimality detection | detection unchanged | agent-only vs source-captured evidence | detectable conflict rate | synthetic seeded omissions; source capture may itself be incomplete |
| H5: coverage and selection quality differ | metrics are perfectly coupled | coverage and ranking policy varied independently | coverage vs objective regret | factorial synthetic runs; chosen objective is not principal welfare |

Only the six deterministic adversarial fixtures are implemented at v0.1.0. The larger factorial experiments are planned; no statistical claims are made. Future runs should publish seeds, distributions, sample counts, confidence intervals, and sensitivity analysis.
