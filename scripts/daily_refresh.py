"""Refresh a desktop profile using its configured sources, without sending messages."""

import argparse
from datetime import date

from deployments.desktop.shared.agents import run_daily_push


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--user-id", required=True)
    args = parser.parse_args()
    # An overlapping window allows for weekends and indexing delays.
    refresh = run_daily_push(
        args.user_id, days=7, target_date=date.today().isoformat(), new_only=True
    )
    result = refresh["result"]
    if not result:
        return
    if not result.get("success"):
        raise SystemExit(result.get("message") or "Daily refresh failed")
    saved = refresh["push"] or {}
    if saved.get("push_id") != result["push_id"] or len(saved["papers"]) != result["paper_count"]:
        raise SystemExit("Could not persist all recommendations")
    print(f"Saved {result['paper_count']} new recommendations")


if __name__ == "__main__":
    main()
