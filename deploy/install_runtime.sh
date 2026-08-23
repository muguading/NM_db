#!/usr/bin/env bash
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "请使用 root 权限运行: sudo $0" >&2; exit 1; }
command -v apt-get >/dev/null 2>&1 || { echo "仅支持 Ubuntu/Debian 系统" >&2; exit 1; }

. /etc/os-release
case "${ID:-}" in
  ubuntu|debian) ;;
  *) echo "不支持的系统: ${PRETTY_NAME:-unknown}" >&2; exit 1 ;;
esac
if [ "${ID:-}" = "ubuntu" ] && dpkg --compare-versions "${VERSION_ID:-0}" lt "20.04"; then
  echo "需要 Ubuntu 20.04 或更高版本" >&2
  exit 1
fi

apt-get update
DEBIAN_FRONTEND=noninteractive apt-get install -y \
  ca-certificates curl rsync unzip gzip bzip2 xz-utils zstd tar \
  sqlite3 nginx python3 python3-venv python3-pip \
  build-essential libffi-dev libssl-dev zlib1g-dev libbz2-dev liblzma-dev

INSTALL_ROOT="${INSTALL_ROOT:-/opt/nm-genome-database}"
MAMBA_ROOT="$INSTALL_ROOT/micromamba"
MICROMAMBA="$INSTALL_ROOT/bin/micromamba"
mkdir -p "$INSTALL_ROOT/bin" "$MAMBA_ROOT"

if [ ! -x "$MICROMAMBA" ]; then
  arch="$(dpkg --print-architecture)"
  case "$arch" in
    amd64) mamba_arch=linux-64 ;;
    arm64) mamba_arch=linux-aarch64 ;;
    *) echo "不支持的架构: $arch" >&2; exit 1 ;;
  esac
  curl -L "https://micro.mamba.pm/api/micromamba/$mamba_arch/latest" \
    | tar -xj -C "$INSTALL_ROOT" bin/micromamba
fi

arch="${arch:-$(dpkg --print-architecture)}"
if [ "$arch" = "arm64" ] && [ -z "${INSTALL_ANALYSIS_ENV+x}" ]; then
  INSTALL_ANALYSIS_ENV=0
  echo "提示: arm64 默认仅安装 Web 环境；完整 Bioconda 分析环境以 amd64 为正式支持目标。"
fi

project_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Web 服务由 DEB 的 postinst 使用 Ubuntu Python 3.10 建立 venv。不要在此处再
# 创建 nm_portal Conda 环境：它既不被 systemd 服务使用，也会让安装在分析环境
# 尚未开始前因 Conda 求解失败而中断。
sync_conda_env() {
  local env_name="$1"
  local env_file="$2"
  [ -f "$env_file" ] || { echo "缺少环境定义: $env_file" >&2; exit 1; }

  if [ -x "$MAMBA_ROOT/envs/$env_name/bin/python" ]; then
    echo "环境已存在，跳过在线重建: $env_name"
    return 0
  fi
  MAMBA_ROOT_PREFIX="$MAMBA_ROOT" "$MICROMAMBA" create -y -n "$env_name" -f "$env_file"
}

restore_env_archive() {
  local archive="$1"
  local env_name="$2"
  [ -f "$archive" ] || { echo "环境归档不存在: $archive" >&2; exit 1; }
  echo "从归档恢复 $env_name: $archive"
  rm -rf "$MAMBA_ROOT/envs/$env_name"
  mkdir -p "$MAMBA_ROOT/envs"
  tar --zstd -xf "$archive" -C "$MAMBA_ROOT/envs"
  [ -x "$MAMBA_ROOT/envs/$env_name/bin/python" ] || {
    echo "环境归档结构无效，缺少 $env_name Python" >&2
    exit 1
  }
  if [ -x "$MAMBA_ROOT/envs/$env_name/bin/conda-unpack" ]; then
    "$MAMBA_ROOT/envs/$env_name/bin/conda-unpack"
  fi
}

if [ "${INSTALL_ANALYSIS_ENV:-1}" = "1" ]; then
  env_file="${ENV_FILE:-$project_root/sample_database_app/pipeline/conda/nm_fasta_pipeline.yml}"
  pipeline_archive="${NM_FASTA_PIPELINE_ARCHIVE:-}"
  if [ -n "$pipeline_archive" ]; then
    restore_env_archive "$pipeline_archive" nm_fasta_pipeline
  else
    sync_conda_env nm_fasta_pipeline "$env_file"
  fi

  serotype_env_file="${SEROTYPE_ENV_FILE:-$project_root/sample_database_app/pipeline/conda/nm_serotype.yml}"
  companion_envs_archive="${NM_COMPANION_ENVS_ARCHIVE:-}"
  if [ -n "$companion_envs_archive" ]; then
    restore_env_archive "$companion_envs_archive" meningotype
    [ -x "$MAMBA_ROOT/envs/checkm2/bin/python" ] || {
      echo "环境归档结构无效，缺少 checkm2 Python" >&2
      exit 1
    }
    if [ -x "$MAMBA_ROOT/envs/checkm2/bin/conda-unpack" ]; then
      "$MAMBA_ROOT/envs/checkm2/bin/conda-unpack"
    fi
  fi
  if [ "${INSTALL_SEROTYPE_ENV:-1}" = "1" ] && [ -f "$serotype_env_file" ]; then
    sync_conda_env meningotype "$serotype_env_file"
    MAMBA_ROOT_PREFIX="$MAMBA_ROOT" "$MICROMAMBA" run -n meningotype python -c 'from Bio.Blast.Applications import NcbiblastnCommandline; import pkg_resources; import meningotype'
  fi

  checkm2_env_file="${CHECKM2_ENV_FILE:-$project_root/sample_database_app/pipeline/conda/nm_checkm2.yml}"
  if [ "${INSTALL_CHECKM2_ENV:-1}" = "1" ]; then
    sync_conda_env checkm2 "$checkm2_env_file"
    MAMBA_ROOT_PREFIX="$MAMBA_ROOT" "$MICROMAMBA" run -n checkm2 python -c 'import checkm2'
    MAMBA_ROOT_PREFIX="$MAMBA_ROOT" "$MICROMAMBA" run -n checkm2 checkm2 --help >/dev/null
  fi
fi

echo "运行环境安装完成。下一步安装 DEB: sudo apt install ./nm-genome-database_*_all.deb"
