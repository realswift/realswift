import secrets

import requests
from crewai.tools import BaseTool
from pydantic import BaseModel, Field

from bugbounty_crew.scope import check_scope, required_user_agent

REQUEST_TIMEOUT = 10
COMMON_SENSITIVE_PATHS = [
    "/.env",
    "/.git/config",
    "/.git/HEAD",
    "/config.json",
    "/wp-config.php.bak",
    "/.aws/credentials",
]


class ExposureCheckInput(BaseModel):
    target: str = Field(..., description="Hostname or URL to check, e.g. 'https://app.example.com'.")


class ExposureCheckTool(BaseTool):
    name: str = "exposure_check"
    description: str = (
        "Check an in-scope target for a short, fixed list of commonly "
        "exposed sensitive files (.env, .git/config, etc.) with plain GET "
        "requests - not a scanner, a handful of individually justified "
        "checks. Automatically rules out false positives on single-page "
        "apps that return HTTP 200 for every path (client-side routing "
        "fallback) by comparing each hit against a random control path "
        "that cannot exist. Refuses to run if scope_check has not "
        "authorized the target."
    )
    args_schema: type[BaseModel] = ExposureCheckInput

    def _run(self, target: str) -> str:
        decision = check_scope(target)
        if not decision.authorized:
            return f"REFUSED: {decision.reason} Not performing any request."

        base = target if "://" in target else f"https://{target}"
        base = base.rstrip("/")
        headers = {"User-Agent": required_user_agent()}

        control_path = f"/__bugbounty-control-check-{secrets.token_hex(8)}"
        control = self._fetch(base, control_path, headers)

        lines = [f"Exposure check for {base} (control signature: {control}):"]
        for path in COMMON_SENSITIVE_PATHS:
            signature = self._fetch(base, path, headers)
            if signature is None:
                lines.append(f"- GET {path}: request failed")
            elif signature == control:
                lines.append(
                    f"- GET {path}: HTTP 200 but identical to the control path "
                    "(catch-all/SPA fallback) -> not a real exposure"
                )
            else:
                status = signature.split("|", 1)[0]
                if status == "200":
                    lines.append(f"- GET {path}: HTTP 200, distinct from control -> NEEDS MANUAL REVIEW")
                else:
                    lines.append(f"- GET {path}: HTTP {status}")

        return "\n".join(lines)

    @staticmethod
    def _fetch(base: str, path: str, headers: dict) -> str | None:
        try:
            resp = requests.get(f"{base}{path}", headers=headers, timeout=REQUEST_TIMEOUT)
        except requests.RequestException:
            return None
        return f"{resp.status_code}|{len(resp.content)}"
