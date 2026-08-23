#!/usr/bin/env bash
set -euo pipefail

[ "$#" -eq 1 ] || { echo "用法: sudo $0 <新的数据根目录>" >&2; exit 1; }
[ "$(id -u)" -eq 0 ] || { echo "请使用 root 权限运行" >&2; exit 1; }

CONFIG_ROOT="${CONFIG_ROOT:-/etc/nm-genome-database}"
ENV_FILE="$CONFIG_ROOT/nm-genome-database.env"
INSTALL_CONFIG="$CONFIG_ROOT/install.conf"
DEFAULT_DATA_ROOT="/var/lib/nm-genome-database"
new_root="$1"

case "$new_root" in
  /*) ;;
  *) echo "新的数据根目录必须是绝对路径: $new_root" >&2; exit 1 ;;
esac

old_root="${DATA_ROOT:-}"
if [ -z "$old_root" ] && [ -f "$INSTALL_CONFIG" ]; then
  # shellcheck disable=SC1090
  . "$INSTALL_CONFIG"
  old_root="${NM_DATA_ROOT:-${DATA_ROOT:-}}"
fi
old_root="${old_root:-$DEFAULT_DATA_ROOT}"

if [ "$old_root" = "$new_root" ]; then
  echo "数据根目录未变化: $new_root"
  exit 0
fi

was_active=0
if systemctl is-active --quiet nm-genome-database.service 2>/dev/null; then
  was_active=1
  systemctl stop nm-genome-database.service
fi

mkdir -p "$new_root"
if [ -d "$old_root" ]; then
  rsync -aH "$old_root/" "$new_root/"
else
  mkdir -p "$new_root/data" "$new_root/databases" "$new_root/backups"
fi

mkdir -p "$CONFIG_ROOT"
printf 'NM_DATA_ROOT=%s\n' "$new_root" > "$INSTALL_CONFIG"
chown root:nmdb "$INSTALL_CONFIG" 2>/dev/null || chown root:root "$INSTALL_CONFIG"
chmod 0640 "$INSTALL_CONFIG"

if [ -f "$ENV_FILE" ]; then
  cp "$ENV_FILE" "$ENV_FILE.before-data-root-$(date +%Y%m%d%H%M%S)"
  old_escaped="$(printf '%s\n' "$old_root" | sed 's/[\/&]/\\&/g')"
  new_escaped="$(printf '%s\n' "$new_root" | sed 's/[\/&]/\\&/g')"
  sed -i "s/$old_escaped/$new_escaped/g" "$ENV_FILE"
fi

chown -R nmdb:nmdb "$new_root"
systemctl daemon-reload 2>/dev/null || true
[ "$was_active" -eq 1 ] && systemctl start nm-genome-database.service || true

echo "数据根目录已迁移到: $new_root"
echo "旧目录未自动删除，请验收通过后再由管理员手动清理: $old_root"
