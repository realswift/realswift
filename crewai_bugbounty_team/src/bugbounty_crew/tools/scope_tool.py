from crewai.tools import BaseTool
from pydantic import BaseModel, Field

from bugbounty_crew.scope import check_scope


class ScopeCheckInput(BaseModel):
    target: str = Field(..., description="Hostname or URL to check, e.g. 'app.example.com'.")


class ScopeCheckTool(BaseTool):
    name: str = "scope_check"
    description: str = (
        "Check whether a target hostname/URL is authorized for testing under "
        "the current bug bounty program's scope file. ALWAYS call this before "
        "using any other recon tool on a target. Returns whether the target "
        "is authorized and why."
    )
    args_schema: type[BaseModel] = ScopeCheckInput

    def _run(self, target: str) -> str:
        decision = check_scope(target)
        status = "AUTHORIZED" if decision.authorized else "NOT AUTHORIZED"
        return f"{status}: {decision.reason}"
