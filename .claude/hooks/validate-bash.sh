#!/usr/bin/env bash
# PreToolUse hook for Bash: blocks obviously destructive commands.
# Reads the tool call JSON on stdin, expects .tool_input.command.
set -euo pipefail

command_str="$(cat | python3 -c 'import json,sys; print(json.load(sys.stdin).get("tool_input", {}).get("command", ""))' 2>/dev/null || true)"

if [ -z "$command_str" ]; then
  exit 0
fi

deny_patterns=(
  'rm[[:space:]]+-[a-zA-Z]*r[a-zA-Z]*f'
  'rm[[:space:]]+-[a-zA-Z]*f[a-zA-Z]*r'
  'git[[:space:]]+push[[:space:]]+.*--force'
  'git[[:space:]]+reset[[:space:]]+--hard'
  'git[[:space:]]+clean[[:space:]]+-[a-zA-Z]*f'
  ':\(\)\{.*\};:'
)

for pattern in "${deny_patterns[@]}"; do
  if [[ "$command_str" =~ $pattern ]]; then
    echo "Blocked potentially destructive command: $command_str" >&2
    echo "If this is intentional, run it manually outside the hook." >&2
    exit 2
  fi
done

exit 0
