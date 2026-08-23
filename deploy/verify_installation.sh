#!/usr/bin/env bash
set -euo pipefail

APP_ROOT="${APP_ROOT:-/opt/nm-genome-database}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck disable=SC1091
. "$SCRIPT_DIR/data_root_common.sh"
DATA_ROOT="$(nmdb_data_root /var/lib/nm-genome-database)"
CONFIG="${CONFIG:-/etc/nm-genome-database/nm-genome-database.env}"
check_databases=0
[ "${1:-}" = "--databases" ] && check_databases=1
failed=0

check() {
  label="$1"
  path="$2"
  if [ -e "$path" ]; then
    echo "正常: $label -> $path"
  else
    echo "缺失: $label -> $path" >&2
    failed=1
  fi
}

check "主程序" "$APP_ROOT/app/sample_database_app/app.py"
check "Web Python" "$APP_ROOT/venv/bin/python"
check "Gunicorn" "$APP_ROOT/venv/bin/gunicorn"
check "配置文件" "$CONFIG"
check "业务数据目录" "$DATA_ROOT/data"
sqlite_database="$DATA_ROOT/data/bac_analysis_portal.sqlite3"
check "SQLite 主库" "$sqlite_database"

if [ -f "$sqlite_database" ]; then
  if ! "$APP_ROOT/venv/bin/python" "$APP_ROOT/app/scripts/check_sqlite_integrity.py" --database "$sqlite_database" --full; then
    echo "SQLite 完整性或运行时配置检查失败" >&2
    failed=1
  fi
fi

if [ -f "$CONFIG" ]; then
  session_secret="$(sed -n 's/^SAMPLE_DB_SECRET=//p' "$CONFIG" | tail -n 1)"
  case "$session_secret" in
    ""|"REPLACE_WITH_RANDOM_SECRET"|"sample-db-local-dev")
      echo "配置异常: SAMPLE_DB_SECRET 未设置为固定随机值" >&2
      failed=1
      ;;
  esac
  if ! grep -q '^SAMPLE_DB_SESSION_DAYS=' "$CONFIG"; then
    echo "配置提醒: 未设置 SAMPLE_DB_SESSION_DAYS，应用将使用默认 30 天"
  fi
fi

analysis_prefix="$APP_ROOT/micromamba/envs/nm_fasta_pipeline"
if [ -x "$analysis_prefix/bin/prokka" ]; then
  analysis_path="$analysis_prefix/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
  for tool in perl prokka parallel blastp hmmpress hmmscan cmsearch any2fasta transterm ziggypep pyrodigal taxonkit java tbl2asn iqtree mafft grapetree snippy snippy-core freebayes; do
    if [ ! -x "$analysis_prefix/bin/$tool" ]; then
      echo "分析环境异常: 缺少 $tool" >&2
      failed=1
    fi
  done
  if ! env PATH="$analysis_path" "$analysis_prefix/bin/perl" -MXML::Simple -e 'exit 0' >/dev/null 2>&1; then
    echo "分析环境异常: Perl 无法加载 XML::Simple" >&2
    failed=1
  fi
  if ! env PATH="$analysis_path" "$analysis_prefix/bin/prokka" --version >/dev/null 2>&1; then
    echo "分析环境异常: Prokka 无法启动" >&2
    failed=1
  fi
  if ! env PATH="$analysis_path" "$analysis_prefix/bin/python" -c 'import coloredlogs, humanfriendly, git, gitdb, smmap, xlsxwriter' >/dev/null 2>&1; then
    echo "分析环境异常: STAR-AMR 依赖的 Python 模块不可用" >&2
    failed=1
  fi
  if ! printf 'parallel-shell-ok\n' | env SHELL=/bin/bash PATH="$analysis_path" "$analysis_prefix/bin/parallel" --gnu --plain -j 1 --pipe grep -q parallel-shell-ok; then
    echo "分析环境异常: GNU Parallel 无法使用 /bin/bash 启动子任务" >&2
    failed=1
  fi
  if ! find "$analysis_prefix/db/kingdom/Bacteria" -maxdepth 1 -name 'IS*' -print -quit 2>/dev/null | grep -q .; then
    echo "分析环境异常: 缺少 Prokka Bacteria/IS 数据库" >&2
    failed=1
  fi
  if ! env PATH="$analysis_path" "$analysis_prefix/bin/iqtree" --version >/dev/null 2>&1; then
    echo "构树环境异常: IQ-TREE 无法启动" >&2
    failed=1
  fi
  if ! env PATH="$analysis_path" "$analysis_prefix/bin/mafft" --version >/dev/null 2>&1; then
    echo "构树环境异常: MAFFT 无法启动" >&2
    failed=1
  fi
fi

serotype_prefix="$APP_ROOT/micromamba/envs/meningotype"
if [ -d "$APP_ROOT/micromamba/envs/nm_fasta_pipeline" ] && [ ! -x "$serotype_prefix/bin/python" ]; then
  echo "血清型环境异常: 缺少专用环境 $serotype_prefix" >&2
  failed=1
elif [ -x "$serotype_prefix/bin/python" ]; then
  serotype_path="$serotype_prefix/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
  for tool in python blastn blastx mlst isPcr; do
    if [ ! -x "$serotype_prefix/bin/$tool" ]; then
      echo "血清型环境异常: 缺少 $tool" >&2
      failed=1
    fi
  done
  if ! env PATH="$serotype_path" "$serotype_prefix/bin/python" -c 'from Bio.Blast.Applications import NcbiblastnCommandline; import pkg_resources; import meningotype' >/dev/null 2>&1; then
    echo "血清型环境异常: meningotype 兼容依赖不可用" >&2
    failed=1
  fi
fi

checkm2_prefix="$APP_ROOT/micromamba/envs/checkm2"
if [ "${INSTALL_CHECKM2_ENV:-1}" = "0" ]; then
  echo "配置提示: INSTALL_CHECKM2_ENV=0，跳过 CheckM2 环境验证"
elif [ -d "$APP_ROOT/micromamba/envs/nm_fasta_pipeline" ] && [ ! -x "$checkm2_prefix/bin/checkm2" ]; then
  echo "CheckM2 环境异常: 缺少专用环境 $checkm2_prefix" >&2
  failed=1
elif [ -x "$checkm2_prefix/bin/checkm2" ]; then
  checkm2_path="$checkm2_prefix/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
  for tool in python checkm2 diamond prodigal; do
    if [ ! -x "$checkm2_prefix/bin/$tool" ]; then
      echo "CheckM2 环境异常: 缺少 $tool" >&2
      failed=1
    fi
  done
  if ! env PATH="$checkm2_path" "$checkm2_prefix/bin/python" -c 'import checkm2' >/dev/null 2>&1; then
    echo "CheckM2 环境异常: Python 无法导入 checkm2" >&2
    failed=1
  fi
  if ! env PATH="$checkm2_path" "$checkm2_prefix/bin/checkm2" --help >/dev/null 2>&1; then
    echo "CheckM2 环境异常: checkm2 无法启动" >&2
    failed=1
  fi
fi

if command -v systemctl >/dev/null 2>&1; then
  systemctl is-active --quiet nm-genome-database.service || { echo "服务未运行" >&2; failed=1; }
fi
curl -fsS http://127.0.0.1:5070/api/health >/dev/null || { echo "健康检查失败" >&2; failed=1; }

if [ "$check_databases" -eq 1 ]; then
  check "PubMLST" "$DATA_ROOT/databases/pubmlst/neisseria_meningitidis_api"
  check "cgMLST profiles" "$DATA_ROOT/databases/cgmlst/bigsdb.txt"
  check "CARD 序列库" "$DATA_ROOT/databases/card/sequences"
  check "VFDB 元数据表" "$DATA_ROOT/databases/vfdb/VFs_meta.tsv"
  check "分析流程" "$DATA_ROOT/databases/neisseria_meningitidis_pipeline"
  check "CheckM2 数据库" "$DATA_ROOT/databases/checkm2/CheckM2_database/uniref100.KO.1.dmnd"
  pubmlst_index="$DATA_ROOT/databases/pubmlst/neisseria_meningitidis_api/blast/blast_db.json"
  if [ -f "$pubmlst_index" ] && ! "$APP_ROOT/venv/bin/python" - "$pubmlst_index" <<'PY'
import json
import sys
from pathlib import Path

index = Path(sys.argv[1]).resolve()
payload = json.loads(index.read_text(encoding="utf-8"))
db_dir = index.parent / "allele_dbs"
bad = []
for item in payload.get("dbs", []):
    if not isinstance(item, dict) or item.get("status") != "ready":
        continue
    raw = Path(str(item.get("db_prefix") or "")).expanduser()
    relocated = db_dir / raw.name
    if any(raw.with_suffix(suffix).is_file() for suffix in (".nin", ".nhr", ".nsq", ".nal", ".ndb")):
        continue
    if any(relocated.with_suffix(suffix).is_file() for suffix in (".nin", ".nhr", ".nsq", ".nal", ".ndb")):
        continue
    bad.append(str(item.get("locus") or item.get("safe_name") or raw.name))
    if len(bad) >= 5:
        break
if bad:
    print("PubMLST BLAST 索引异常: 无法定位 " + ", ".join(bad), file=sys.stderr)
    raise SystemExit(1)
PY
  then
    failed=1
  fi
fi

[ "$failed" -eq 0 ] && echo "部署验证通过"
exit "$failed"
