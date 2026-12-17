#!/bin/bash
# Stop hook: checks files changed since the last commit before Claude finishes.
# Exit 2 sends the message back to Claude to fix. Exit 0 lets it stop.

MAX_LINES=120
export PATH="$HOME/.bun/bin:$PATH"

# Already retrying after a failed check: let Claude stop.
if grep -qE '"stop_hook_active": *true'; then exit 0; fi

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
git rev-parse --verify -q HEAD >/dev/null || exit 0

files=()
while IFS= read -r file; do
  if [ -f "$file" ]; then files+=("$file"); fi
done < <(
  {
    git diff HEAD --name-only --diff-filter=d
    git ls-files --others --exclude-standard
  } | grep -E '\.(ts|tsx|js|jsx|mjs)$' | sort -u
)
[ ${#files[@]} -eq 0 ] && exit 0

problems=""

# Line limit: new files stay within it; older long files may shrink but not grow.
for file in "${files[@]}"; do
  case "$file" in components/ui/*) continue ;; esac
  now=$(wc -l <"$file" | tr -d ' ')
  before=$(git show "HEAD:$file" 2>/dev/null | wc -l | tr -d ' ')
  if [ "$now" -gt "$MAX_LINES" ] && [ "$now" -gt "$before" ]; then
    problems+="$file has $now lines (was $before, limit $MAX_LINES). Split it by responsibility."$'\n'
  fi
done

if command -v bun >/dev/null && [ -d node_modules ]; then
  if ! output=$(bun run typecheck 2>&1); then
    problems+="Typecheck failed:"$'\n'"$(tail -n 30 <<<"$output")"$'\n'
  fi
  if ! output=$(bunx eslint --quiet --no-warn-ignored "${files[@]}" 2>&1); then
    problems+="Lint failed:"$'\n'"$(tail -n 40 <<<"$output")"$'\n'
  fi
fi

[ -z "$problems" ] && exit 0
printf 'Fix these before finishing:\n%s' "$problems" >&2
exit 2
