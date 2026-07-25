---
description: Review pending README.md changes before they go to the profile
---

Review the working-tree diff against `README.md` (and any other tracked
files) and check:

1. **Renders correctly** — valid Markdown, no broken syntax.
2. **Links and images resolve** — no dead links, no 404 badges/images.
3. **Tone matches** the existing style: first-person, one bullet per idea,
   emoji-prefixed, per `.claude/rules/code-style.md`.
4. **No secrets or PII** — no tokens, emails, private URLs, or other
   sensitive info added to a public profile file.
5. **The trailing `<!--- ... --->` comment block is still present.**

Report findings as a short list. If everything checks out, say so plainly
instead of inventing nitpicks.
