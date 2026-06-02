#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PYTHON="${PYTHON:-python3}"
export META_MGE_ENV="${META_MGE_ENV:-genomad}"

cd "$PROJECT_DIR"
"$PYTHON" sample_database_app/pipeline/run_nm_fasta_pipeline.py "$@"
