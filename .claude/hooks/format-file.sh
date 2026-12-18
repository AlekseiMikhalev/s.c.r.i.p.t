#!/usr/bin/env bash
# PostToolUse hook: run Prettier on any file Claude just edited, so diffs are always formatted.
# Never blocks: formatting failures (e.g. a syntax error mid-edit) are left for lint/typecheck.
set -euo pipefail

file_path="$(jq -r '.tool_input.file_path // empty')"
[[ -z "$file_path" || ! -f "$file_path" ]] && exit 0

case "$file_path" in
  "$CLAUDE_PROJECT_DIR"/node_modules/* | "$CLAUDE_PROJECT_DIR"/dist/*) exit 0 ;;
  "$CLAUDE_PROJECT_DIR"/*) ;;
  *) exit 0 ;; # outside the repo
esac

case "$file_path" in
  *.ts | *.tsx | *.js | *.mjs | *.json | *.css | *.md | *.yml | *.yaml | *.html)
    cd "$CLAUDE_PROJECT_DIR"
    npx --no-install prettier --write --log-level=warn "$file_path" >/dev/null 2>&1 || true
    ;;
esac
exit 0
