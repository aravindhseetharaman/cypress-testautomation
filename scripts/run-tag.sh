#!/usr/bin/env bash
# Run only the scenarios with one tag.
# Usage:  ./scripts/run-tag.sh @smoke
set -euo pipefail

TAG="${1:-}"
if [ -z "$TAG" ]; then
  echo "Please give a tag, for example: ./scripts/run-tag.sh @smoke"
  exit 1
fi

npx cypress run --env tags="$TAG"
