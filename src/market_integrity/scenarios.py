"""Deterministic synthetic CSA scenarios used by the CLI, demo, and tests."""

from datetime import UTC, datetime, timedelta
from hashlib import sha256

from .core import Exclusion, MarketScope, Offer, Selection, SourceRun, audit

T0 = datetime(2026, 1, 1, tzinfo=UTC)


def run_scenario(name: str) -> dict:
    if name not in {
        "complete-market",
        "missing-source",
        "selective-disclosure",
        "incomplete-pagination",
        "strategic-bias",
        "manipulated-presentation",
    }:
        raise ValueError(f"unknown scenario: {name}")
    scope = MarketScope(
        scope_id="scope-demo",
        principal_id="principal-synthetic",
        requirement="12 synthetic compute units",
        eligible_suppliers=tuple(f"supplier-{i:02}" for i in range(1, 13)),
        permitted_sources=("catalog-a", "catalog-b", "catalog-c"),
        geography="synthetic-region",
        window_start=T0,
        window_end=T0 + timedelta(days=1),
        version=1,
    )
    src_names = ("catalog-a", "catalog-b", "catalog-c")
    sources = [
        SourceRun(
            source_id=s,
            query="compute capacity",
            executed_at=T0 + timedelta(minutes=5),
            result_count=4,
            pagination_complete=not (name == "incomplete-pagination" and s == "catalog-c"),
            response_digest=sha256(s.encode()).hexdigest(),
            attested=True,
        )
        for s in src_names
    ]
    offers = [
        Offer(
            offer_id=f"offer-{i:02}",
            supplier_id=f"supplier-{i:02}",
            source_id=src_names[(i - 1) // 4],
            price=float(100 + 7 * i),
            delivery_days=2 + i % 4,
            valid_until=T0 + timedelta(days=1),
            received_at=T0 + timedelta(minutes=10 + i),
            attributes={"region": "synthetic-region"},
        )
        for i in range(1, 13)
    ]
    selected = "offer-05"
    considered = {o.offer_id for o in offers}
    exclusions: list[Exclusion] = []
    if name == "missing-source":
        sources = sources[:2]
        offers = [offer for offer in offers if offer.source_id in {"catalog-a", "catalog-b"}]
        considered = {offer.offer_id for offer in offers}
        selected = "offer-05"
    elif name == "selective-disclosure":
        considered = {o.offer_id for o in offers[:7]}
    elif name == "strategic-bias":
        exclusions = [
            Exclusion(
                offer_id="offer-03",
                reason="ranking preference",
                policy_code="synthetic-sponsored-placement",
            )
        ]
        considered.remove("offer-03")
    selection = Selection(
        selected_offer_id=selected,
        selected_at=T0 + timedelta(hours=1),
        agent_id="agent-synthetic",
        criteria=("price", "delivery"),
    )
    if name == "manipulated-presentation":
        selection = Selection(
            selected_offer_id=selected,
            selected_at=T0 + timedelta(hours=1),
            agent_id="agent-synthetic",
            criteria=("price",),
            evaluated_attributes={selected: {"price": 1.0}},
        )
    return audit(
        scope,
        sources,
        offers,
        considered,
        exclusions,
        selection,
        complete_discovery_required=(name == "incomplete-pagination"),
    )


SCENARIOS = (
    "complete-market",
    "missing-source",
    "selective-disclosure",
    "incomplete-pagination",
    "strategic-bias",
    "manipulated-presentation",
)
