#!/usr/bin/env bash
set -euo pipefail

APP_ROOT="${APP_ROOT:-/opt/nm-genome-database}"
PYTHON="${PYTHON:-$APP_ROOT/micromamba/envs/nm_portal/bin/python}"
if [ ! -x "$PYTHON" ]; then
  PYTHON=python3
fi

export PYTHONPATH="$APP_ROOT/app${PYTHONPATH:+:$PYTHONPATH}"
export NM_CONDA_ROOT="${NM_CONDA_ROOT:-$APP_ROOT/micromamba}"
if [ -z "${NM_MENINGOTYPE_PREFIX:-}" ] && [ -x "$NM_CONDA_ROOT/envs/meningotype/bin/python" ]; then
  export NM_MENINGOTYPE_PREFIX="$NM_CONDA_ROOT/envs/meningotype"
elif [ -z "${NM_MENINGOTYPE_PREFIX:-}" ] && [ -x "$NM_CONDA_ROOT/envs/nm_auxiliary/bin/python" ]; then
  export NM_MENINGOTYPE_PREFIX="$NM_CONDA_ROOT/envs/nm_auxiliary"
fi
export SHELL=/bin/bash

exec "$PYTHON" -m sample_database_app.pipeline.run_nm_serotype "$@"
