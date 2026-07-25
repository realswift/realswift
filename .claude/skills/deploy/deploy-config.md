# Deploy config

- **Source of truth:** the repo's default branch (currently `main`, unless
  changed in repo settings).
- **What GitHub reads:** `README.md` at the root of the default branch —
  nothing in `.claude/` or any other path affects the profile page.
- **No CI, no build step, no environment variables** — there is nothing
  to configure beyond getting the Markdown right on the default branch.
