#!/usr/bin/env bash
set -euo pipefail

[ "$#" -eq 1 ] || { echo "用法: sudo $0 <数据库资源目录或 tar 包>" >&2; exit 1; }
[ "$(id -u)" -eq 0 ] || { echo "请使用 root 权限运行" >&2; exit 1; }

source_path="$(readlink -f "$1")"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck disable=SC1091
. "$SCRIPT_DIR/data_root_common.sh"
DATA_ROOT="$(nmdb_data_root /var/lib/nm-genome-database)"
TARGET="$DATA_ROOT/.database-import-$(date +%Y%m%d%H%M%S)"
mkdir -p "$TARGET"

if [ -d "$source_path" ]; then
  rsync -a "$source_path/" "$TARGET/"
elif [ -f "$source_path" ]; then
  case "$source_path" in
    *.tar.zst|*.tzst) tar --zstd -xf "$source_path" -C "$TARGET" ;;
    *.tar.gz|*.tgz) tar -xzf "$source_path" -C "$TARGET" ;;
    *.tar.xz) tar -xJf "$source_path" -C "$TARGET" ;;
    *) echo "不支持的资源包格式: $source_path" >&2; rm -rf "$TARGET"; exit 1 ;;
  esac
else
  echo "资源不存在: $source_path" >&2
  exit 1
fi

manifest="$TARGET/checksums.sha256"
if [ -f "$manifest" ]; then
  (cd "$TARGET" && sha256sum -c checksums.sha256)
else
  echo "警告: 资源包没有 checksums.sha256，无法验证完整性" >&2
fi

# 校验成功后直接切换同一文件系统中的暂存目录，避免在导入期间同时保留
# 两份大型数据库。该资源包可超过十 GB，复制模式会使中小容量服务器失败。
if [ -d "$TARGET/databases" ]; then
  rm -rf "$DATA_ROOT/databases"
  mv "$TARGET/databases" "$DATA_ROOT/databases"
else
  mkdir -p "$DATA_ROOT/databases"
fi
# 兼容旧资源包：原 delivery 流程目录统一并入 databases。
[ -d "$TARGET/delivery/neisseria_meningitidis_pipeline" ] && \
  mkdir -p "$DATA_ROOT/databases/neisseria_meningitidis_pipeline" && \
  rsync -a "$TARGET/delivery/neisseria_meningitidis_pipeline/" "$DATA_ROOT/databases/neisseria_meningitidis_pipeline/"
[ -d "$TARGET/data/pubmlst" ] && mkdir -p "$DATA_ROOT/databases/pubmlst" && rsync -a "$TARGET/data/pubmlst/" "$DATA_ROOT/databases/pubmlst/"
rm -rf "$TARGET"

if [ -d "$DATA_ROOT/delivery/neisseria_meningitidis_pipeline" ]; then
  mkdir -p "$DATA_ROOT/databases/neisseria_meningitidis_pipeline"
  rsync -a "$DATA_ROOT/delivery/neisseria_meningitidis_pipeline/" "$DATA_ROOT/databases/neisseria_meningitidis_pipeline/"
  rm -rf "$DATA_ROOT/delivery"
fi

chown -R nmdb:nmdb "$DATA_ROOT/databases"
systemctl restart nm-genome-database.service 2>/dev/null || true
/opt/nm-genome-database/app/deploy/verify_installation.sh --databases
