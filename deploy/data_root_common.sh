#!/usr/bin/env bash
set -euo pipefail

nmdb_data_root() {
  local default_root="${1:-/var/lib/nm-genome-database}"
  local config_root="${CONFIG_ROOT:-/etc/nm-genome-database}"
  local install_config="$config_root/install.conf"
  local configured=""

  if [ -n "${DATA_ROOT:-}" ]; then
    configured="$DATA_ROOT"
  elif [ -f "$install_config" ]; then
    # shellcheck disable=SC1090
    . "$install_config"
    configured="${NM_DATA_ROOT:-${DATA_ROOT:-}}"
  fi

  configured="${configured:-$default_root}"
  case "$configured" in
    /*) printf '%s\n' "$configured" ;;
    *) echo "数据根目录必须是绝对路径: $configured" >&2; return 1 ;;
  esac
}
