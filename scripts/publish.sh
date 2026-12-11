#!/usr/bin/env bash
# Publish the website: ./scripts/publish.sh
#
# 1. checks that every change is committed and that the site builds without errors;
# 2. sends the commits to GitHub and adds a dated version tag (v2026.12.11, then v2026.12.11.2, …);
# 3. GitHub sees the tag and publishes the site (.github/workflows/deploy.yml), usually within two minutes.
#
# Going back to an earlier version: ./scripts/publish.sh --redeploy v2026.12.01  (publishes that tag again)
# --yes skips the final question (for Claude, once the person has said yes in the conversation).
#
# Commits and tags carry the name and email of the person publishing (git config user.name / user.email),
# so the history shows who changed and published what.
set -euo pipefail
cd "$(dirname "$0")/.."

name="$(git config user.name || true)"; email="$(git config user.email || true)"
if [[ -z "$name" || -z "$email" ]]; then
  echo "Git does not know who you are yet, so nothing can be published under your name."
  echo "Set it once on this computer (use your own name and the email of your GitHub account):"
  echo '  git config --global user.name "Your Name"'
  echo '  git config --global user.email "you@example.org"'
  exit 1
fi

if [[ "${1:-}" == "--redeploy" ]]; then
  old="${2:?Which version? List them with: git tag --list 'v*'}"
  git rev-parse -q --verify "refs/tags/$old" >/dev/null || { echo "No version called $old."; exit 1; }
  gh workflow run deploy.yml --ref "$old"
  echo "Publishing $old again. Follow it on GitHub, under Actions."
  exit 0
fi

branch="$(git rev-parse --abbrev-ref HEAD)"
[[ "$branch" == "main" ]] || { echo "Publish from the main branch (you are on $branch)."; exit 1; }
if [[ -n "$(git status --porcelain)" ]]; then
  echo "There are changes that are not committed yet:"; git status --short
  echo "Commit them first (or ask Claude to), then run this again."; exit 1
fi

echo "Checking that the site builds…"
hugo --gc --minify --cleanDestinationDir --quiet || { echo "The build failed: nothing was published. Fix the error above first."; exit 1; }

git fetch --tags --quiet origin
base="v$(date +%Y.%m.%d)"; tag="$base"; n=1
while git rev-parse -q --verify "refs/tags/$tag" >/dev/null; do n=$((n + 1)); tag="$base.$n"; done

echo "Publishing as $name <$email>, version $tag."
if [[ "${1:-}" != "--yes" ]]; then
  read -r -p "Publish the website as $tag? [y/N] " ok
  [[ "$ok" =~ ^[Yy]$ ]] || { echo "Nothing published."; exit 0; }
fi
git push origin main
git tag -a "$tag" -m "Publish $tag"
git push origin "$tag"
echo "Done: GitHub is publishing $tag. It is live at https://dzongsarinstitute.org/ in a minute or two."
