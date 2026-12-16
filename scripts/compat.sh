#!/bin/sh
# Fails if this tree removes, renames or newly requires a field compared to BASE_REF.
# Usage: sh scripts/compat.sh [base ref, default origin/main]
set -e
BASE_REF=${1:-origin/main}
ROOT=$(pwd)
TMP=$(mktemp -d)
TSX="$ROOT/node_modules/.bin/tsx"
git worktree add -q --detach "$TMP/base" "$BASE_REF"
trap 'git worktree remove --force "$TMP/base"; rm -rf "$TMP"' EXIT
ln -s "$ROOT/node_modules" "$TMP/base/node_modules"
"$TSX" scripts/schema.ts src/index.tsx > "$TMP/head.json"
# Run inside the base tree with its own tsconfig so its JSX compiles as it did on that branch.
(cd "$TMP/base" && "$TSX" --tsconfig tsconfig.json "$ROOT/scripts/schema.ts" src/index.tsx) > "$TMP/base.json"
"$TSX" scripts/compat.ts "$TMP/base.json" "$TMP/head.json"
