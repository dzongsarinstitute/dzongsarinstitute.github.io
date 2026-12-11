#!/usr/bin/env bash
# Preview the website on this computer: ./scripts/serve.sh  then open http://localhost:1313/en/
# Changes to content, photos and styles appear in the browser as soon as a file is saved. Ctrl+C stops it.
set -euo pipefail
cd "$(dirname "$0")/.."
command -v hugo >/dev/null || { echo "Hugo is not installed. See README.md (Install)."; exit 1; }
exec hugo server --buildDrafts --buildFuture --disableFastRender --navigateToChanged "$@"
