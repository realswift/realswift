from crewai.tools import BaseTool
from pydantic import BaseModel, Field
import requests

from bugbounty_crew.scope import check_scope, required_user_agent

REQUEST_TIMEOUT = 10
SAFE_PATHS = ["/", "/robots.txt", "/.well-known/security.txt"]
INTERESTING_HEADERS = [
    "server",
    "x-powered-by",
    "strict-transport-security",
    "content-security-policy",
    "x-frame-options",
    "x-content-type-options",
    "access-control-allow-origin",
]


class HttpReconInput(BaseModel):
    target: str = Field(..., description="Hostname or URL to inspect, e.g. 'https://app.example.com'.")


class HttpReconTool(BaseTool):
    name: str = "http_recon"
    description: str = (
        "Passive, non-intrusive HTTP recon on an in-scope target: fetches "
        "'/', '/robots.txt' and '/.well-known/security.txt' with plain GET "
        "requests and reports response codes, security-relevant headers, and "
        "notable header omissions. Refuses to run if scope_check has not "
        "authorized the target. Never brute-forces paths or sends more than "
        "these three requests."
    )
    args_schema: type[BaseModel] = HttpReconInput

    def _run(self, target: str) -> str:
        decision = check_scope(target)
        if not decision.authorized:
            return f"REFUSED: {decision.reason} Not performing any request."

        base = target if "://" in target else f"https://{target}"
        base = base.rstrip("/")
        headers = {"User-Agent": required_user_agent()}

        lines = [f"Passive HTTP recon for {base}:"]
        for path in SAFE_PATHS:
            url = f"{base}{path}"
            try:
                resp = requests.get(url, headers=headers, timeout=REQUEST_TIMEOUT, allow_redirects=True)
            except requests.RequestException as exc:
                lines.append(f"- GET {path}: request failed ({exc})")
                continue

            lines.append(f"- GET {path}: HTTP {resp.status_code}")
            present = {
                h: resp.headers[h] for h in INTERESTING_HEADERS if h in resp.headers
            }
            missing = [h for h in INTERESTING_HEADERS if h not in resp.headers]
            if present:
                for h, v in present.items():
                    lines.append(f"    header {h}: {v}")
            if missing and path == "/":
                lines.append(f"    missing security headers: {', '.join(missing)}")

        return "\n".join(lines)
