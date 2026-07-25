---
name: deploy
description: How a README change actually reaches the live GitHub profile page
---

# Deploy

There's no build or deploy pipeline here. GitHub renders whatever
`README.md` looks like on the repo's **default branch** directly onto the
`realswift` profile page — nothing else needs to run.

"Deploying" a change means:

1. Merge (or push directly, if that's the workflow in use) to the default
   branch.
2. Open the profile page (`github.com/realswift`) and confirm the change
   appears — GitHub's render can lag by a few seconds to a minute after a
   push.
3. If it doesn't look right live, see `.claude/rules/testing.md` for what
   to re-check.

See `deploy-config.md` for the one thing that actually matters: which
branch GitHub treats as the profile source.
