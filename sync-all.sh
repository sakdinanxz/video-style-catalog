#!/usr/bin/env bash
set -euo pipefail

# One-command updater: syncs BOTH video-style-catalog and skills-manual
# with the latest live SKILL.md files, re-encrypts password-protected .md downloads,
# commits any changes, and pushes both repos to GitHub Pages.

CATALOG_DIR="/Users/dovyqwe/video-style-catalog"
MANUAL_DIR="/Users/dovyqwe/skills-manual"
KEY_FILE="$CATALOG_DIR/.download-key"

if [ -z "${SKILL_DL_PASS:-}" ] && [ -f "$KEY_FILE" ]; then
  export SKILL_DL_PASS="$(tr -d '\r\n' < "$KEY_FILE")"
fi

if [ -z "${SKILL_DL_PASS:-}" ]; then
  echo "Error: SKILL_DL_PASS not set and $KEY_FILE not found." >&2
  exit 1
fi

echo "==> [1/4] Syncing & encrypting all styles in video-style-catalog..."
node "$CATALOG_DIR/sync_downloads.mjs"

echo "==> [2/4] Rebuilding skills-manual catalog & encrypting Mode B v2..."
python3 "$MANUAL_DIR/build_skills.py"
if [ -f "$CATALOG_DIR/downloads/tiktok-mode-b-v2.enc.json" ]; then
  mkdir -p "$MANUAL_DIR/downloads"
  cp "$CATALOG_DIR/downloads/tiktok-mode-b-v2.enc.json" "$MANUAL_DIR/downloads/tiktok-workflow-mode-b-v2.enc.json"
fi

echo "==> [3/4] Pushing video-style-catalog (if changed)..."
if [ -n "$(git -C "$CATALOG_DIR" status --porcelain)" ]; then
  git -C "$CATALOG_DIR" add index.html capcut-studio/index.html ae-shots-studio/ downloads/ media/ sync_downloads.mjs sync-all.sh .gitignore
  git -C "$CATALOG_DIR" commit -m "Sync catalog styles and encrypted .md downloads ($(date '+%Y-%m-%d %H:%M'))"
  git -C "$CATALOG_DIR" push origin main
else
  echo "    video-style-catalog already up to date."
fi

echo "==> [4/4] Pushing skills-manual (if changed)..."
if [ -n "$(git -C "$MANUAL_DIR" status --porcelain)" ]; then
  git -C "$MANUAL_DIR" add index.html skills-index.json thai_catalog.py manuals/ downloads/
  git -C "$MANUAL_DIR" commit -m "Sync skills manual and encrypted .md downloads ($(date '+%Y-%m-%d %H:%M'))"
  git -C "$MANUAL_DIR" push origin main
else
  echo "    skills-manual already up to date."
fi

echo "✅ Both websites synced and pushed!"
