import pytest
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from hypothesis import given
from hypothesis import strategies as st

from market_integrity.core import canonical_json, sign_digest, verify_signature
from market_integrity.scenarios import run_scenario


@pytest.mark.parametrize(
    "scenario,expected",
    [
        ("complete-market", "VERIFIED"),
        ("missing-source", "PARTIAL"),
        ("selective-disclosure", "CONFLICT"),
        ("incomplete-pagination", "CONFLICT"),
        ("strategic-bias", "VERIFIED"),
        ("manipulated-presentation", "CONFLICT"),
    ],
)
def test_scenarios(scenario, expected):
    assert run_scenario(scenario)["assurance"] == expected


def test_signature_detects_modified_evidence():
    key = Ed25519PrivateKey.generate()
    value = {"offer": "x", "price": 12}
    signature = sign_digest(key, value)
    assert verify_signature(key.public_key(), value, signature)
    assert not verify_signature(key.public_key(), {"offer": "x", "price": 13}, signature)
    assert not verify_signature(key.public_key(), value, "00")


@given(st.dictionaries(st.text(min_size=1), st.integers()))
def test_canonical_json_ignores_mapping_insertion_order(value):
    assert canonical_json(value) == canonical_json(dict(reversed(list(value.items()))))


def test_duplicate_offer_is_conflict():
    result = run_scenario("complete-market")
    assert result["assurance"] == "VERIFIED"
    assert result["not_verified"]
