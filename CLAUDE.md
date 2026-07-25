# realswift/realswift

This is a GitHub **profile README repo** — the special repo whose `README.md`
GitHub renders on the `realswift` profile page. There is no application
code, no build, no tests, and no API here; the only real artifact is
`README.md`.

## What "done" looks like here

- `README.md` renders correctly on the GitHub profile page.
- Markdown is valid, links resolve, and any badges/images load.
- Tone matches the existing bullet-list, first-person intro style.

## Working in this repo

- Changes almost always mean editing `README.md` directly — reach for that
  first before creating new files.
- There is nothing to test or lint; "correctness" means "renders as
  intended on GitHub" (use the profile preview link GitHub provides on
  the file).
- See `.claude/rules/` for formatting conventions, `.claude/commands/` for
  the `/review` and `/fix-issue` workflows, and `.claude/agents/` for the
  review/audit subagents.

## Personal overrides

Personal, machine-specific settings go in `CLAUDE.local.md` and
`.claude/settings.local.json` — both are git-ignored, so they never get
committed. Create them locally if you want overrides; don't expect them
to exist in a fresh clone.
