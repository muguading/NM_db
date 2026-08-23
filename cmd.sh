#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PYTHON="/Users/wuhhh/Desktop/徐老师/代码/metagenomic/.venv_web/bin/python"
PORT="${PORT:-5070}"

if [ ! -x "$PYTHON" ]; then
  echo "未找到可运行的 Python 环境：$PYTHON" >&2
  echo "请先安装依赖：python3 -m pip install -r \"$APP_DIR/sample_database_app/requirements.txt\"" >&2
  exit 1
fi

cd "$APP_DIR"
echo "启动样本数据库独立版：http://127.0.0.1:${PORT}"
SAMPLE_DB_HOST="${SAMPLE_DB_HOST:-127.0.0.1}" SAMPLE_DB_DEBUG="${SAMPLE_DB_DEBUG:-0}" PORT="$PORT" PYTHONDONTWRITEBYTECODE=1 "$PYTHON" -m sample_database_app.app
