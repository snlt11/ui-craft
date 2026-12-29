#!/usr/bin/env bash
# Installs ui-craft into ~/.claude (macOS and Linux). Run it again to update.
# A file of yours that differs is moved to ~/.claude/ui-craft-backup/<date>/ first. CLAUDE.md and settings.json are never touched.
set -euo pipefail
cd "$(dirname "$0")"
DEST="$HOME/.claude"; OLD="$DEST/ui-craft-backup/$(date +%Y%m%d-%H%M%S)"; new=0; same=0; moved=0
while IFS= read -r f; do
  if [ -e "$DEST/$f" ]; then
    if cmp -s "$f" "$DEST/$f"; then same=$((same+1)); continue; fi
    mkdir -p "$OLD/$(dirname "$f")"; mv "$DEST/$f" "$OLD/$f"; moved=$((moved+1))
  fi
  mkdir -p "$DEST/$(dirname "$f")"; cp -p "$f" "$DEST/$f"; new=$((new+1))
done < <(find skills standards bin -type f | sort)
echo "$new files installed, $same already up to date"
if [ "$moved" -gt 0 ]; then echo "$moved older files are in $OLD"; fi

# The UI guides come from their author, at the version this skill was written for.
repo=https://github.com/batuhankarasakal/Skills; commit=36b162c1db8272ccd529eab8fb6636c07c2740ba; lib="$DEST/skill-library/batu-skills"
if [ -d "$lib/skills" ]; then echo "UI guides: already there"
else
  tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
  if git clone -q "$repo" "$tmp/r" && git -C "$tmp/r" checkout -q "$commit"; then
    mkdir -p "$lib"; cp -R "$tmp/r/skills" "$tmp/r/LICENSE" "$lib/"
    printf 'Source: %s (MIT, Batuhan Karasakal)\nCommit: %s, files unchanged.\n' "$repo" "$commit" > "$lib/SOURCE.txt"
    echo "UI guides: downloaded from $repo"
  else echo "UI guides: could not download $repo. ui-craft works without them; run this again later." >&2; fi
fi
for t in python3 node; do command -v "$t" >/dev/null 2>&1 || echo "Missing: $t (needed by the tools in bin/)"; done
echo "Done. Start Claude Code again and ask for a screen, or type /ui-demos. The optional hook is described in README.md."
