#!/usr/bin/env bash
# Publish the website: ./scripts/publish.sh
#
# 1. checks that every change is committed, that this computer has everything already on GitHub, that there is
#    something new to publish, and that the site builds without errors;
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

usage="Usage: ./scripts/publish.sh [--yes] [--redeploy v2026.12.01]"
yes=false; redeploy=""
while (($#)); do
  case "$1" in
    --yes) yes=true ;;
    --redeploy) redeploy="${2:?Which version? List them with: git tag --list 'v*'}"; shift ;;
    *) echo "Unknown option: $1"; echo "$usage"; exit 1 ;;
  esac
  shift
done

confirm() {
  $yes && return 0
  read -r -p "$1 [y/N] " ok
  [[ "$ok" =~ ^[Yy]$ ]] || { echo "Nothing published."; exit 0; }
}

name="$(git config user.name || true)"; email="$(git config user.email || true)"
if [[ -z "$name" || -z "$email" ]]; then
  echo "Git does not know who you are yet, so nothing can be published under your name."
  echo "Set it once on this computer (use your own name and the email of your GitHub account):"
  echo '  git config --global user.name "Your Name"'
  echo '  git config --global user.email "you@example.org"'
  exit 1
fi

if [[ -n "$redeploy" ]]; then
  # Ask GitHub, not this computer: a tag that was never sent there cannot be published.
  git ls-remote --exit-code --tags origin "refs/tags/$redeploy" >/dev/null \
    || { echo "GitHub has no version called $redeploy. List them with: git ls-remote --tags origin 'v*'"; exit 1; }
  confirm "Publish $redeploy again, in place of what is online now?"
  gh workflow run deploy.yml --ref "$redeploy"
  echo "Publishing $redeploy again. Follow it on GitHub, under Actions."
  exit 0
fi

branch="$(git rev-parse --abbrev-ref HEAD)"
[[ "$branch" == "main" ]] || { echo "Publish from the main branch (you are on $branch)."; exit 1; }
if [[ -n "$(git status --porcelain)" ]]; then
  echo "There are changes that are not committed yet:"; git status --short
  echo "Commit them first (or ask Claude to), then run this again."; exit 1
fi

git fetch --tags --quiet origin
if [[ -n "$(git rev-list HEAD..origin/main)" ]]; then
  echo "Someone else has published changes that this computer does not have yet."
  echo "Bring them in first with: git pull --rebase   (then check the preview and run this again)"
  exit 1
fi
published="$(git tag --points-at HEAD --list 'v*' | tail -n 1)"
if [[ -n "$published" ]]; then
  echo "Nothing new to publish: this is already version $published."
  echo "To publish it again anyway: ./scripts/publish.sh --redeploy $published"
  exit 0
fi

echo "Checking that the site builds…"
hugo --gc --minify --cleanDestinationDir --quiet || { echo "The build failed: nothing was published. Fix the error above first."; exit 1; }

base="v$(date +%Y.%m.%d)"; tag="$base"; n=1
while git rev-parse -q --verify "refs/tags/$tag" >/dev/null; do n=$((n + 1)); tag="$base.$n"; done

echo "Publishing as $name <$email>, version $tag."
confirm "Publish the website as $tag?"
git push origin main || { echo "Could not send the changes to GitHub: nothing was published."; exit 1; }
git tag -a "$tag" -m "Publish $tag"
# Remove the tag again if GitHub did not get it, so the next run does not skip it or think it is published.
git push origin "$tag" || { git tag -d "$tag" >/dev/null; echo "Could not send version $tag to GitHub: nothing was published. Run this again."; exit 1; }
echo "Done: GitHub is publishing $tag. It is live at https://dzongsarinstitute.org/ in a minute or two."
