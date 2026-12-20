"""Streamlit demo entry point; scenario engine is project code, not mock UI output."""

import json

from .scenarios import SCENARIOS, run_scenario


def main() -> None:
    try:
        import streamlit as st
    except ImportError as exc:
        raise SystemExit("Install the demo extra: pip install -e '.[demo]'") from exc
    st.set_page_config(page_title="Market Choice Integrity", layout="wide")
    st.title("Market Choice Integrity")
    st.caption("Synthetic evidence only · CSA reference demo · no live marketplace connections")
    scenario = st.selectbox("Adversarial scenario", SCENARIOS)
    report = run_scenario(scenario)
    left, right = st.columns([1, 2])
    left.metric("Assurance", report["assurance"])
    left.metric("Offers received", report["metrics"]["offer_receipt_count"])
    left.metric("Declared source coverage", f"{report['metrics']['declared_source_coverage']:.0%}")
    right.subheader("Findings")
    for finding in report["conflicts"] + report["gaps"]:
        right.write(f"• {finding}")
    right.subheader("Evidence report")
    payload = json.dumps(report, indent=2)
    right.code(payload, language="json")
    right.download_button(
        "Download audit report", payload, file_name=f"mci-{scenario}.json", mime="application/json"
    )


if __name__ == "__main__":
    main()
