"""Scope loading and enforcement for the bug bounty crew.

Every tool that touches a network target must call `check_scope()` first.
This is the single place that decides whether a hostname is something the
crew is authorized to look at, based on config/scope.yaml.
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import urlparse

import yaml

DEFAULT_SCOPE_FILE = "config/scope.yaml"


@dataclass
class ScopeDecision:
    target: str
    authorized: bool
    reason: str


def _scope_file_path() -> Path:
    return Path(os.environ.get("BUGBOUNTY_SCOPE_FILE", DEFAULT_SCOPE_FILE))


def load_scope() -> dict:
    path = _scope_file_path()
    if not path.exists():
        raise FileNotFoundError(
            f"Scope file not found at {path}. Copy config/scope.example.yaml "
            "to config/scope.yaml and fill in a program you are actually "
            "authorized to test before running the crew."
        )
    with path.open("r", encoding="utf-8") as f:
        data = yaml.safe_load(f) or {}
    data.setdefault("authorized_domains", [])
    data.setdefault("out_of_scope", [])
    return data


def required_user_agent() -> str:
    """Build a User-Agent string honoring any program-mandated suffix.

    Several bug bounty programs require a specific User-Agent (marker) on
    all test traffic so it can be identified/allow-listed. Set
    `required_user_agent_suffix` in config/scope.yaml when a program
    requires this.
    """
    scope = load_scope()
    suffix = scope.get("required_user_agent_suffix")
    base = "bugbounty-crew/0.1 (+passive-recon)"
    return f"{base} {suffix}" if suffix else base


def _hostname(target: str) -> str:
    target = target.strip()
    if "://" not in target:
        target = f"https://{target}"
    parsed = urlparse(target)
    return (parsed.hostname or "").lower()


def _matches(host: str, pattern: str) -> bool:
    pattern = pattern.strip().lower()
    if pattern.startswith("*."):
        suffix = pattern[1:]  # ".example.com"
        return host == pattern[2:] or host.endswith(suffix)
    return host == pattern


def check_scope(target: str) -> ScopeDecision:
    scope = load_scope()
    host = _hostname(target)

    if not host:
        return ScopeDecision(target, False, "Could not parse a hostname from the target.")

    for pattern in scope.get("out_of_scope", []):
        if _matches(host, pattern):
            return ScopeDecision(
                target, False, f"'{host}' matches out_of_scope entry '{pattern}'."
            )

    for pattern in scope.get("authorized_domains", []):
        if _matches(host, pattern):
            return ScopeDecision(
                target, True, f"'{host}' matches authorized_domains entry '{pattern}'."
            )

    return ScopeDecision(
        target,
        False,
        f"'{host}' is not listed under authorized_domains in {_scope_file_path()}.",
    )
