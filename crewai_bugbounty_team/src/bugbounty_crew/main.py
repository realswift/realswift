"""CLI entry point for the bug bounty crew.

Usage:
    python -m bugbounty_crew.main run <target>
    python -m bugbounty_crew.main list [--target <target>]
"""

from __future__ import annotations

import argparse
import sys

from dotenv import load_dotenv

from bugbounty_crew import storage
from bugbounty_crew.scope import check_scope


def run(target: str) -> None:
    decision = check_scope(target)
    if not decision.authorized:
        print(f"Refusing to run: {decision.reason}")
        print("Edit config/scope.yaml to add this target before running the crew.")
        sys.exit(1)

    # Imported lazily: constructing BugBountyCrew touches crewai's LLM setup,
    # which requires API keys we don't want to demand for `list`.
    from bugbounty_crew.crew import BugBountyCrew

    result = BugBountyCrew().crew().kickoff(inputs={"target": target})
    print(result)


def list_findings(target: str | None) -> None:
    findings = storage.list_findings(target=target)
    if not findings:
        print("No findings stored yet.")
        return
    for f in findings:
        print(f"#{f.id:<4} [{f.severity:<13}] {f.status:<9} {f.target:<30} {f.title}")
        print(f"       report: {f.report_path}  ({f.created_at})")


def main() -> None:
    load_dotenv()

    parser = argparse.ArgumentParser(description="Bug bounty CrewAI team")
    subparsers = parser.add_subparsers(dest="command", required=True)

    run_parser = subparsers.add_parser("run", help="Run the crew against a target")
    run_parser.add_argument("target", help="Hostname or URL, e.g. app.example.com")

    list_parser = subparsers.add_parser("list", help="List stored findings")
    list_parser.add_argument("--target", default=None, help="Filter by target")

    args = parser.parse_args()

    if args.command == "run":
        run(args.target)
    elif args.command == "list":
        list_findings(args.target)


if __name__ == "__main__":
    main()
