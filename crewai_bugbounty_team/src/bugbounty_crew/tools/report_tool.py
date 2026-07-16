import re
from datetime import datetime, timezone
from pathlib import Path

from crewai.tools import BaseTool
from pydantic import BaseModel, Field

REPORTS_DIR = Path("reports")


def _slugify(title: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    return slug or "finding"


class SaveReportInput(BaseModel):
    title: str = Field(..., description="Short finding title, used to build the filename.")
    markdown: str = Field(..., description="Full report content in Markdown.")


class SaveReportTool(BaseTool):
    name: str = "save_report"
    description: str = (
        "Save a finished bug bounty report (Markdown text) to the reports/ "
        "directory. Returns the file path it was written to. Call this once "
        "per finished report before recording it in the database."
    )
    args_schema: type[BaseModel] = SaveReportInput

    def _run(self, title: str, markdown: str) -> str:
        REPORTS_DIR.mkdir(parents=True, exist_ok=True)
        timestamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
        filename = f"{timestamp}-{_slugify(title)}.md"
        path = REPORTS_DIR / filename
        path.write_text(markdown, encoding="utf-8")
        return f"Saved report to {path}"
