#!/usr/bin/env bash
set -euo pipefail

[ "$#" -eq 1 ] || { echo "用法: sudo $0 <旧 data 目录>" >&2; exit 1; }
[ "$(id -u)" -eq 0 ] || { echo "请使用 root 权限运行" >&2; exit 1; }

source_data="$(readlink -f "$1")"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck disable=SC1091
. "$SCRIPT_DIR/data_root_common.sh"
DATA_ROOT="$(nmdb_data_root /var/lib/nm-genome-database)"
target_data="$DATA_ROOT/data"
[ -d "$source_data" ] || { echo "旧数据目录不存在: $source_data" >&2; exit 1; }

systemctl stop nm-genome-database.service 2>/dev/null || true
if [ -d "$target_data" ] && [ "$(find "$target_data" -mindepth 1 -print -quit)" ]; then
  mv "$target_data" "${target_data}.before-migration.$(date +%Y%m%d%H%M%S)"
fi
mkdir -p "$target_data"
rsync -aH --info=progress2 "$source_data/" "$target_data/"
chown -R nmdb:nmdb "$target_data"
systemctl start nm-genome-database.service
/opt/nm-genome-database/app/deploy/verify_installation.sh
