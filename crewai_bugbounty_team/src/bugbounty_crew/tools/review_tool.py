from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

from crewai.tools import BaseTool
from pydantic import BaseModel, Field

from bugbounty_crew import storage

PROCESS_LOG_PATH = Path("storage/process_notes.md")


class ListFindingsInput(BaseModel):
    target: Optional[str] = Field(
        default=None, description="Only list findings for this target. Omit for all targets."
    )


class ListFindingsTool(BaseTool):
    name: str = "list_findings"
    description: str = (
        "List findings already stored in the database, optionally filtered by "
        "target. Use this before approving a new report to check whether the "
        "same bug was already documented and stored, so the crew never files "
        "a duplicate."
    )
    args_schema: type[BaseModel] = ListFindingsInput

    def _run(self, target: Optional[str] = None) -> str:
        findings = storage.list_findings(target=target)
        if not findings:
            return "No findings stored yet for this filter."
        lines = [
            f"#{f.id} [{f.severity}] {f.status} {f.target}: {f.title} ({f.report_path})"
            for f in findings
        ]
        return "\n".join(lines)


class LogEfficiencyNoteInput(BaseModel):
    note: str = Field(
        ...,
        description=(
            "A concrete, actionable process-improvement note, e.g. "
            "'recon spent a full pass on /security.txt across 3 runs with no "
            "hits for this target type — skip it for API-only targets'."
        ),
    )


class LogEfficiencyNoteTool(BaseTool):
    name: str = "log_efficiency_note"
    description: str = (
        "Append a dated, concrete process-improvement note to the crew's "
        "running efficiency log (storage/process_notes.md). Use this once per "
        "run to record what wasted time or produced weak results — redundant "
        "tool calls, vague recon evidence, triage that let unsupported leads "
        "through, reports that needed rework — so future runs of this crew "
        "get faster and more accurate. Write notes generic enough to apply "
        "beyond this one run, not a rehash of this run's specific finding."
    )
    args_schema: type[BaseModel] = LogEfficiencyNoteInput

    def _run(self, note: str) -> str:
        PROCESS_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
        timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
        with PROCESS_LOG_PATH.open("a", encoding="utf-8") as f:
            f.write(f"- [{timestamp}] {note}\n")
        return f"Logged efficiency note to {PROCESS_LOG_PATH}"
