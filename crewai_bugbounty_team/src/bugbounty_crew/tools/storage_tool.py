from crewai.tools import BaseTool
from pydantic import BaseModel, Field

from bugbounty_crew import storage


class StoreFindingInput(BaseModel):
    title: str = Field(..., description="Finding title, matching the saved report's title.")
    target: str = Field(..., description="The target this finding applies to.")
    severity: str = Field(
        ..., description="One of: Critical, High, Medium, Low, Informational."
    )
    report_path: str = Field(..., description="Path returned by the save_report tool.")


class StoreFindingTool(BaseTool):
    name: str = "store_finding"
    description: str = (
        "Record a saved report in the findings database (storage/findings.db) "
        "with its title, target, severity, and report file path, status "
        "'draft'. Returns the new record id. Call save_report first."
    )
    args_schema: type[BaseModel] = StoreFindingInput

    def _run(self, title: str, target: str, severity: str, report_path: str) -> str:
        finding = storage.store_finding(
            title=title, target=target, severity=severity, report_path=report_path
        )
        return (
            f"Stored finding #{finding.id} ('{finding.title}', {finding.severity}) "
            f"for target {finding.target} -> {finding.report_path}"
        )
