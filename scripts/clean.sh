#!/usr/bin/env bash
# Remove old reports and screenshots before a fresh run.
set -euo pipefail

rm -rf reports cypress/screenshots cypress/videos
echo "Cleaned reports and screenshots."
