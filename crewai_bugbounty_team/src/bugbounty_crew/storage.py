"""SQLite-backed store for bug bounty findings."""

from __future__ import annotations

import sqlite3
from contextlib import contextmanager
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Iterator, Optional

DEFAULT_DB_PATH = Path("storage/findings.db")

SCHEMA = """
CREATE TABLE IF NOT EXISTS findings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    target TEXT NOT NULL,
    severity TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft',
    report_path TEXT NOT NULL,
    created_at TEXT NOT NULL
);
"""

VALID_SEVERITIES = {"Critical", "High", "Medium", "Low", "Informational"}
VALID_STATUSES = {"draft", "submitted", "accepted", "duplicate", "rejected", "resolved"}


@dataclass
class Finding:
    id: int
    title: str
    target: str
    severity: str
    status: str
    report_path: str
    created_at: str


def _db_path() -> Path:
    return DEFAULT_DB_PATH


@contextmanager
def _connection() -> Iterator[sqlite3.Connection]:
    path = _db_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    conn.execute(SCHEMA)
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def store_finding(title: str, target: str, severity: str, report_path: str,
                   status: str = "draft") -> Finding:
    severity = severity.strip().title() if severity else "Informational"
    if severity not in VALID_SEVERITIES:
        severity = "Informational"
    status = status.strip().lower() if status else "draft"
    if status not in VALID_STATUSES:
        status = "draft"

    created_at = datetime.now(timezone.utc).isoformat()
    with _connection() as conn:
        cur = conn.execute(
            "INSERT INTO findings (title, target, severity, status, report_path, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?)",
            (title, target, severity, status, report_path, created_at),
        )
        return Finding(cur.lastrowid, title, target, severity, status, report_path, created_at)


def list_findings(target: Optional[str] = None) -> list[Finding]:
    with _connection() as conn:
        if target:
            rows = conn.execute(
                "SELECT id, title, target, severity, status, report_path, created_at "
                "FROM findings WHERE target = ? ORDER BY id DESC",
                (target,),
            ).fetchall()
        else:
            rows = conn.execute(
                "SELECT id, title, target, severity, status, report_path, created_at "
                "FROM findings ORDER BY id DESC"
            ).fetchall()
    return [Finding(*row) for row in rows]


def update_status(finding_id: int, status: str) -> bool:
    status = status.strip().lower()
    if status not in VALID_STATUSES:
        raise ValueError(f"Invalid status '{status}'. Must be one of {sorted(VALID_STATUSES)}.")
    with _connection() as conn:
        cur = conn.execute(
            "UPDATE findings SET status = ? WHERE id = ?", (status, finding_id)
        )
        return cur.rowcount > 0
