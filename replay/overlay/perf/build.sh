#!/usr/bin/env bash
# Builds excalidraw.com's app (excalidraw-app/build) with whichever package
# manager this commit pins: yarn 1 until the move to pnpm, pnpm after it.
set -euo pipefail
export HUSKY=0 CI=true
pm=$(node -p "require('./package.json').packageManager || 'yarn@1.22.22'")
pm=${pm%%+*}
case "$pm" in
  pnpm@*)
    npx --yes "$pm" install --frozen-lockfile
    npx --yes "$pm" build:app:docker
    ;;
  yarn@*)
    npx --yes "$pm" install --frozen-lockfile --network-timeout 600000
    npx --yes "$pm" build:app:docker
    ;;
  *) echo "build.sh: unknown package manager $pm" >&2; exit 1 ;;
esac
test -f excalidraw-app/build/index.html
