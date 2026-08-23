#!/usr/bin/env bash
set -euo pipefail

[ "$#" -eq 1 ] || { echo "用法: sudo $0 <业务数据备份.tar.zst>" >&2; exit 1; }
[ "$(id -u)" -eq 0 ] || { echo "请使用 root 权限运行" >&2; exit 1; }
backup="$(readlink -f "$1")"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck disable=SC1091
. "$SCRIPT_DIR/data_root_common.sh"
DATA_ROOT="$(nmdb_data_root /var/lib/nm-genome-database)"
[ -f "$backup" ] || { echo "备份不存在: $backup" >&2; exit 1; }

sha_file="$backup.sha256"
[ -f "$sha_file" ] && sha256sum -c "$sha_file"
systemctl stop nm-genome-database.service 2>/dev/null || true
[ -d "$DATA_ROOT/data" ] && mv "$DATA_ROOT/data" "$DATA_ROOT/data.before-restore.$(date +%Y%m%d%H%M%S)"
tar --zstd -xf "$backup" -C "$DATA_ROOT"
chown -R nmdb:nmdb "$DATA_ROOT/data"
systemctl start nm-genome-database.service
/opt/nm-genome-database/app/deploy/verify_installation.sh
