#!/usr/bin/env bash
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "请使用 root 权限运行: sudo bash $0" >&2; exit 1; }

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
shopt -s nullglob
kits=("$SCRIPT_DIR"/nm-genome-database-deployment-kit-*.tar.gz)
[ "${#kits[@]}" -eq 1 ] || { echo "目录中应恰好有一个 deployment kit" >&2; exit 1; }
kit_tar="${kits[0]}"
kit_name="$(basename "$kit_tar" .tar.gz)"
dbs=("$SCRIPT_DIR"/nm-genome-databases-*.tar.zst)
backups=("$SCRIPT_DIR"/backups/nm-genome-database-databases-backup-*.tar.zst)
if [ "${#backups[@]}" -eq 1 ]; then
  database_bundle="${backups[0]}"
  echo "使用完整 databases 备份包恢复。"
elif [ "${#dbs[@]}" -eq 1 ]; then
  database_bundle="${dbs[0]}"
elif [ "${#dbs[@]}" -eq 0 ]; then
  echo "目录中应恰好有一个数据库资源包，或一个 databases 备份包" >&2
  exit 1
else
  echo "目录中存在多个数据库资源包" >&2
  exit 1
fi

for file in "$kit_tar" "$database_bundle"; do
  checksum="$file.sha256"
  if [ -f "$checksum" ]; then
    expected_hash="$(awk 'NR == 1 { print $1 }' "$checksum")"
    actual_hash="$(sha256sum "$file" | awk '{ print $1 }')"
    [ "$expected_hash" = "$actual_hash" ] || { echo "校验失败: $file" >&2; exit 1; }
  fi
done

[ -d "$SCRIPT_DIR/$kit_name" ] || tar -xzf "$kit_tar" -C "$SCRIPT_DIR"
if [ -n "${NM_DATA_ROOT:-}" ]; then
  DATABASE_BUNDLE="$database_bundle" NM_DATA_ROOT="$NM_DATA_ROOT" bash "$SCRIPT_DIR/$kit_name/install_all.sh"
else
  DATABASE_BUNDLE="$database_bundle" bash "$SCRIPT_DIR/$kit_name/install_all.sh"
fi
