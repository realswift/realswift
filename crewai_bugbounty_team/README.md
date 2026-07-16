# Bug Bounty CrewAI Team

A [CrewAI](https://docs.crewai.com/) team of five agents that works a bug
bounty target end to end:

1. **Recon Specialist** — checks the target against your scope file, then
   gathers passive, non-intrusive evidence (HTTP headers, `robots.txt`,
   `security.txt`, optionally web search).
2. **Vulnerability Analyst** — triages the leads, drops anything without
   real evidence or outside the rules of engagement, assigns severity.
3. **Report Writer** — turns each validated finding into a complete,
   reproducible Markdown report.
4. **QA & Crew Efficiency Lead** — reviews every report for completeness
   and severity accuracy, checks the database so the crew never files a
   duplicate, delegates weak work back to the responsible agent for a
   redo, and logs concrete process-improvement notes so later runs need
   fewer revision cycles.
5. **Archivist** — saves each approved report to `reports/` and records it
   in a local SQLite database (`storage/findings.db`) so nothing lost or
   submitted twice.

## ⚠️ Authorized use only

This crew is built to work **only** inside a scope you are explicitly
authorized to test (e.g. a live bug bounty program's published policy).
Every network-touching tool calls `scope_check` first and refuses to run
against anything not listed in `config/scope.yaml`. It does not, and
should not be extended to, run exploitation, brute forcing, denial of
service, or high-volume scanning — the recon tool is intentionally limited
to a handful of safe, read-only requests. You are responsible for
confirming your authorization before pointing this at anything.

## Setup

```bash
cd crewai_bugbounty_team
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt   # or: pip install -e .

cp .env.example .env               # add your LLM API key
cp config/scope.example.yaml config/scope.yaml   # define your authorized scope
```

Edit `config/scope.yaml` with the real program name, authorized domains,
out-of-scope hosts, and allowed test types before running anything.

## Usage

Run the crew against an authorized target:

```bash
python -m bugbounty_crew.main run app.example.com
```

The crew refuses to start if the target isn't listed in
`config/scope.yaml`. On success, each validated finding is written to
`reports/<timestamp>-<slug>.md` and recorded in `storage/findings.db`.

List stored findings:

```bash
python -m bugbounty_crew.main list
python -m bugbounty_crew.main list --target app.example.com
```

## Project layout

```
config/
  agents.yaml       # role/goal/backstory for each agent
  tasks.yaml        # recon -> triage -> document -> review -> store pipeline
  scope.example.yaml  # copy to scope.yaml and fill in your program
src/bugbounty_crew/
  crew.py           # CrewBase wiring agents + tasks together
  main.py           # CLI: run / list
  scope.py          # scope-file loading and matching
  storage.py        # SQLite findings store
  tools/
    scope_tool.py   # scope_check tool
    recon_tool.py   # http_recon tool (passive, 3 requests max)
    report_tool.py  # save_report tool (writes Markdown to reports/)
    review_tool.py  # list_findings (dedupe) + log_efficiency_note tools
    storage_tool.py # store_finding tool (writes to findings.db)
reports/            # generated reports (git-ignored, .gitkeep tracked)
storage/            # findings.db + process_notes.md (git-ignored, .gitkeep tracked)
```

## The efficiency log

Every run, the QA reviewer appends at least one concrete observation to
`storage/process_notes.md` — what slowed the run down, what needed a
revision cycle, what evidence was too vague to act on. Skim that file
occasionally and fold the recurring patterns back into `config/agents.yaml`
/ `config/tasks.yaml` (e.g. tightening the recon task's evidence
requirements) so the crew genuinely gets faster over time instead of just
generating advice nobody reads.

## Extending recon

The `http_recon` tool is deliberately minimal and safe by default. If you
need deeper recon (subdomain enumeration, CVE matching against fingerprinted
software, etc.), add new tools under `src/bugbounty_crew/tools/` that call
`scope.check_scope()` first, the same way `recon_tool.py` and
`storage_tool.py` do, and register them on `recon_specialist` in `crew.py`.
