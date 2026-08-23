#!/usr/bin/env bash
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "请使用 root 权限运行: sudo bash install_all.sh" >&2; exit 1; }

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -d "$SCRIPT_DIR/deploy" ] && [ -d "$SCRIPT_DIR/conda" ]; then
  KIT_ROOT="$SCRIPT_DIR"
elif [ "$(basename "$SCRIPT_DIR")" = "deploy" ] && [ -d "$SCRIPT_DIR/../conda" ]; then
  KIT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
else
  echo "请在 deployment kit 根目录运行 install_all.sh" >&2
  exit 1
fi

. /etc/os-release
case "${ID:-}" in
  ubuntu|debian) ;;
  *) echo "仅支持 Ubuntu/Debian，当前系统: ${PRETTY_NAME:-unknown}" >&2; exit 1 ;;
esac

if [ -n "${NM_DATA_ROOT:-}" ]; then
  case "$NM_DATA_ROOT" in
    /*) ;;
    *) echo "NM_DATA_ROOT 必须是绝对路径: $NM_DATA_ROOT" >&2; exit 1 ;;
  esac
  mkdir -p /etc/nm-genome-database
  printf 'NM_DATA_ROOT=%s\n' "$NM_DATA_ROOT" > /etc/nm-genome-database/install.conf
fi

shopt -s nullglob
deb_candidates=("$KIT_ROOT"/nm-genome-database_*_all.deb)
[ "${#deb_candidates[@]}" -gt 0 ] || { echo "缺少主软件 DEB: $KIT_ROOT/nm-genome-database_*_all.deb" >&2; exit 1; }
DEB="${DEB:-${deb_candidates[${#deb_candidates[@]}-1]}}"
[ -f "$DEB" ] || { echo "主软件 DEB 不存在: $DEB" >&2; exit 1; }

portal_env="$KIT_ROOT/conda/nm_portal.yml"
fasta_env="$KIT_ROOT/conda/nm_fasta_pipeline.yml"
aux_env="$KIT_ROOT/conda/nm_auxiliary.yml"
serotype_env="$KIT_ROOT/conda/nm_serotype.yml"
checkm2_env="$KIT_ROOT/conda/nm_checkm2.yml"
[ -f "$portal_env" ] || { echo "缺少 Web 环境定义: $portal_env" >&2; exit 1; }
[ -f "$fasta_env" ] || { echo "缺少分析环境定义: $fasta_env" >&2; exit 1; }

pipeline_archive="${NM_FASTA_PIPELINE_ARCHIVE:-}"
if [ -z "$pipeline_archive" ]; then
  pipeline_archives=("$KIT_ROOT"/nm_fasta_pipeline-*.tar.zst "$KIT_ROOT"/../nm_fasta_pipeline-*.tar.zst)
  if [ "${#pipeline_archives[@]}" -gt 0 ]; then
    pipeline_archive="${pipeline_archives[${#pipeline_archives[@]}-1]}"
  fi
fi

companion_envs_archive="${NM_COMPANION_ENVS_ARCHIVE:-}"
if [ -z "$companion_envs_archive" ]; then
  companion_archives=("$KIT_ROOT"/nm-genome-database-companion-envs-*.tar.zst "$KIT_ROOT"/../nm-genome-database-companion-envs-*.tar.zst)
  if [ "${#companion_archives[@]}" -gt 0 ]; then
    companion_envs_archive="${companion_archives[${#companion_archives[@]}-1]}"
  fi
fi

echo "==> 1/5 安装运行环境"
PORTAL_ENV_FILE="$portal_env" ENV_FILE="$fasta_env" AUX_ENV_FILE="$aux_env" SEROTYPE_ENV_FILE="$serotype_env" CHECKM2_ENV_FILE="$checkm2_env" NM_FASTA_PIPELINE_ARCHIVE="$pipeline_archive" NM_COMPANION_ENVS_ARCHIVE="$companion_envs_archive" bash "$KIT_ROOT/deploy/install_runtime.sh"

echo "==> 2/5 安装主软件"
DEBIAN_FRONTEND=noninteractive apt-get install -y "$DEB"

echo "==> 3/5 配置 Nginx"
rm -f /etc/nginx/sites-enabled/default
if command -v nginx >/dev/null 2>&1; then
  nginx -t
  systemctl reload nginx 2>/dev/null || systemctl restart nginx 2>/dev/null || true
fi

database_bundle="${DATABASE_BUNDLE:-}"
if [ -z "$database_bundle" ]; then
  db_candidates=("$KIT_ROOT"/nm-genome-databases-*.tar.zst "$KIT_ROOT"/../nm-genome-databases-*.tar.zst)
  if [ "${#db_candidates[@]}" -gt 0 ]; then
    database_bundle="${db_candidates[${#db_candidates[@]}-1]}"
  fi
fi

if [ -n "$database_bundle" ]; then
  [ -f "$database_bundle" ] || { echo "指定的数据库资源包不存在: $database_bundle" >&2; exit 1; }
  echo "==> 4/5 导入数据库资源: $database_bundle"
  /opt/nm-genome-database/app/deploy/install_database_resources.sh "$database_bundle"
else
  echo "==> 4/5 未找到数据库资源包，跳过数据库导入"
  echo "    稍后可执行: sudo /opt/nm-genome-database/app/deploy/install_database_resources.sh <nm-genome-databases-*.tar.zst>"
fi

echo "==> 5/5 验证安装"
/opt/nm-genome-database/app/deploy/verify_installation.sh
if [ -n "$database_bundle" ]; then
  /opt/nm-genome-database/app/deploy/verify_installation.sh --databases
fi

credentials=/root/nm-genome-database-initial-credentials.txt
echo
echo "安装完成。"
echo "访问地址: http://服务器IP/"
[ -f "$credentials" ] && echo "初始账号密码: $credentials"
