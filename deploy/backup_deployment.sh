#!/usr/bin/env bash
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "请使用 root 权限运行" >&2; exit 1; }
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck disable=SC1091
. "$SCRIPT_DIR/data_root_common.sh"
DATA_ROOT="$(nmdb_data_root /var/lib/nm-genome-database)"
BACKUP_ROOT="${BACKUP_ROOT:-$DATA_ROOT/backups}"
target="$BACKUP_ROOT/nm-genome-database-data-$(date +%Y%m%d%H%M%S).tar.zst"

mkdir -p "$BACKUP_ROOT"
was_active=0
if systemctl is-active --quiet nm-genome-database.service; then
  was_active=1
  systemctl stop nm-genome-database.service
fi
restart_service() {
  [ "$was_active" -eq 1 ] && systemctl start nm-genome-database.service || true
}
trap restart_service EXIT
tar --zstd -cf "$target" -C "$DATA_ROOT" --exclude='./backups' data
sha256sum "$target" > "$target.sha256"
echo "$target"
