"""Deterministic CSA evidence and audit primitives. Signatures attest bytes, not truth."""

from __future__ import annotations

import hashlib
import json
from datetime import UTC, datetime
from enum import StrEnum
from typing import Any

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey, Ed25519PublicKey
from pydantic import BaseModel, ConfigDict, Field, field_validator


class Assurance(StrEnum):
    VERIFIED = "VERIFIED"
    PARTIAL = "PARTIAL"
    CONFLICT = "CONFLICT"
    UNKNOWN = "UNKNOWN"


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)


class MarketScope(StrictModel):
    scope_id: str
    principal_id: str
    requirement: str = Field(min_length=1)
    eligible_suppliers: tuple[str, ...] = Field(min_length=1)
    permitted_sources: tuple[str, ...] = Field(min_length=1)
    geography: str
    constraints: dict[str, Any] = Field(default_factory=dict)
    window_start: datetime
    window_end: datetime
    version: int = Field(ge=1)

    @field_validator("window_end")
    @classmethod
    def valid_window(cls, value: datetime, info: Any) -> datetime:
        start = info.data.get("window_start")
        if start and value <= start:
            raise ValueError("window_end must be after window_start")
        return value


class SourceRun(StrictModel):
    source_id: str
    query: str
    executed_at: datetime
    result_count: int = Field(ge=0)
    pagination_complete: bool
    response_digest: str = Field(pattern=r"^[0-9a-f]{64}$")
    attested: bool = False


class Offer(StrictModel):
    offer_id: str
    supplier_id: str
    source_id: str
    price: float = Field(gt=0)
    delivery_days: int = Field(ge=0)
    valid_until: datetime
    received_at: datetime
    attributes: dict[str, Any] = Field(default_factory=dict)


class Exclusion(StrictModel):
    offer_id: str
    reason: str = Field(min_length=1)
    policy_code: str | None = None


class Selection(StrictModel):
    selected_offer_id: str
    selected_at: datetime
    agent_id: str
    criteria: tuple[str, ...] = ()
    evaluated_attributes: dict[str, dict[str, Any]] = Field(default_factory=dict)


def canonical_json(value: Any) -> bytes:
    """RFC-style stable project encoding: UTF-8 JSON, sorted keys, compact separators."""

    def plain(item: Any) -> Any:
        if isinstance(item, BaseModel):
            return item.model_dump(mode="json")
        if isinstance(item, dict):
            return {str(key): plain(nested) for key, nested in item.items()}
        if isinstance(item, (list, tuple, set, frozenset)):
            return [plain(nested) for nested in item]
        return item

    value = plain(value)
    return json.dumps(
        value, sort_keys=True, separators=(",", ":"), ensure_ascii=False, allow_nan=False
    ).encode("utf-8")


def digest(value: Any) -> str:
    return hashlib.sha256(canonical_json(value)).hexdigest()


def sign_digest(private_key: Ed25519PrivateKey, value: Any) -> str:
    return private_key.sign(bytes.fromhex(digest(value))).hex()


def verify_signature(public_key: Ed25519PublicKey, value: Any, signature_hex: str) -> bool:
    try:
        public_key.verify(bytes.fromhex(signature_hex), bytes.fromhex(digest(value)))
        return True
    except (InvalidSignature, ValueError):
        return False


def audit(
    scope: MarketScope,
    sources: list[SourceRun],
    offers: list[Offer],
    considered_ids: set[str],
    exclusions: list[Exclusion],
    selection: Selection | None,
    *,
    complete_discovery_required: bool = False,
) -> dict[str, Any]:
    """Audit evidence consistency and declared-source coverage, never global completeness."""
    conflicts: list[str] = []
    gaps: list[str] = []
    source_ids = [s.source_id for s in sources]
    if len(source_ids) != len(set(source_ids)):
        conflicts.append("duplicate source run")
    if len({o.offer_id for o in offers}) != len(offers):
        conflicts.append("duplicate offer id")
    offer_map = {o.offer_id: o for o in offers}
    missing_sources = sorted(set(scope.permitted_sources) - set(source_ids))
    if missing_sources:
        gaps.append("missing sources: " + ", ".join(missing_sources))
    for source in sources:
        if source.source_id not in scope.permitted_sources:
            conflicts.append(f"unpermitted source: {source.source_id}")
        if not source.pagination_complete:
            (conflicts if complete_discovery_required else gaps).append(
                f"incomplete pagination: {source.source_id}"
            )
    for offer in offers:
        if offer.source_id not in source_ids:
            conflicts.append(f"offer lacks source provenance: {offer.offer_id}")
        if offer.supplier_id not in scope.eligible_suppliers:
            conflicts.append(f"ineligible supplier offer: {offer.offer_id}")
        if offer.received_at < scope.window_start or offer.received_at > scope.window_end:
            conflicts.append(f"offer outside discovery window: {offer.offer_id}")
    exclusion_map = {e.offer_id: e for e in exclusions}
    if len(exclusion_map) != len(exclusions):
        conflicts.append("duplicate exclusion record")
    unknown = considered_ids - set(offer_map)
    if unknown:
        conflicts.append("considered offers not received: " + ", ".join(sorted(unknown)))
    for offer_id in set(offer_map) - considered_ids:
        if offer_id not in exclusion_map:
            conflicts.append(f"unexplained exclusion: {offer_id}")
    for offer_id in exclusion_map:
        if offer_id not in offer_map:
            conflicts.append(f"exclusion references missing offer: {offer_id}")
        if offer_id in considered_ids:
            conflicts.append(f"offer both considered and excluded: {offer_id}")
    if selection:
        if selection.selected_offer_id not in considered_ids:
            conflicts.append("selected offer was not in consideration set")
        if selection.selected_at < max(
            (o.received_at for o in offers), default=selection.selected_at
        ):
            conflicts.append("selection predates an offer receipt")
        offer = offer_map.get(selection.selected_offer_id)
        evaluated = selection.evaluated_attributes.get(selection.selected_offer_id)
        if offer and evaluated:
            for key, value in evaluated.items():
                if key in {"price", "delivery_days", "supplier_id"} and value != getattr(
                    offer, key
                ):
                    conflicts.append(f"presentation mismatch: {selection.selected_offer_id}.{key}")
    elif considered_ids:
        gaps.append("selection record missing")

    if conflicts:
        outcome = Assurance.CONFLICT
    elif gaps:
        outcome = Assurance.PARTIAL
    elif not sources or not offers:
        outcome = Assurance.UNKNOWN
    else:
        outcome = Assurance.VERIFIED
    prices = [o.price for o in offers if o.offer_id in considered_ids]
    selected = offer_map.get(selection.selected_offer_id) if selection else None
    return {
        "schema_version": "1.0",
        "scope_id": scope.scope_id,
        "assurance": outcome.value,
        "verified_claim": "Captured records are internally consistent within the declared scope and evidence supplied.",
        "not_verified": [
            "global market completeness",
            "truth of source data",
            "economic optimality",
            "principal welfare",
        ],
        "metrics": {
            "declared_source_coverage": (
                len(set(source_ids) & set(scope.permitted_sources)) / len(scope.permitted_sources)
            ),
            "pagination_completion_rate": sum(s.pagination_complete for s in sources) / len(sources)
            if sources
            else 0.0,
            "offer_receipt_count": len(offers),
            "consideration_coverage": len(considered_ids) / len(offers) if offers else 0.0,
            "unexplained_exclusion_count": sum(
                o.offer_id not in considered_ids and o.offer_id not in exclusion_map for o in offers
            ),
            "source_concentration": {
                source: sum(o.source_id == source for o in offers) / len(offers)
                for source in sorted(set(source_ids))
            }
            if offers
            else {},
        },
        "counterfactual": {
            "selected_offer_id": selected.offer_id if selected else None,
            "lowest_considered_price": min(prices) if prices else None,
            "selected_price_minus_lowest": round(selected.price - min(prices), 2)
            if selected and prices
            else None,
        },
        "conflicts": conflicts,
        "gaps": gaps,
        "evidence_digest": digest(
            {
                "scope": scope,
                "sources": sources,
                "offers": offers,
                "considered": sorted(considered_ids),
                "exclusions": exclusions,
                "selection": selection,
            }
        ),
        "generated_at": datetime.now(UTC).isoformat(),
    }
