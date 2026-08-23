#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"
PYTHON_BIN="${PYTHON_BIN:-python3}"

printf '%s\n' '执行发布质量门禁'

"$PYTHON_BIN" -m compileall -q \
  sample_database_app/*.py \
  sample_database_app/pipeline \
  scripts \
  deploy

if "$PYTHON_BIN" -m pytest --version >/dev/null 2>&1; then
  "$PYTHON_BIN" -m pytest tests
else
  pytest tests
fi
npm test --prefix sample_database_app/static
bash -n deploy/*.sh release_to_cloud.sh
