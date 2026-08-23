#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="${VERSION:-$(date +%Y%m%d)}"
DIST_ROOT="${DIST_ROOT:-$PROJECT_ROOT/dist}"
STAGE="$DIST_ROOT/nm-genome-databases-$VERSION"
OUTPUT="$DIST_ROOT/nm-genome-databases-$VERSION.tar.zst"
PUBMLST_SOURCE="${PUBMLST_SOURCE:-$PROJECT_ROOT/sample_database_app/data/pubmlst/neisseria_meningitidis_api}"
CGMLST_SOURCE="${CGMLST_SOURCE:-$PROJECT_ROOT/bigsdb.txt}"
AMR_SOURCE="${AMR_SOURCE:-$PROJECT_ROOT/sample_database_app/NM_mutate/neisseria_meningitidis_snp_amr_associations_literature_updated.csv}"
CHECKM2_DB_SOURCE="${CHECKM2_DB_SOURCE:-$PROJECT_ROOT/sample_database_app/uniref100.KO.1.dmnd}"
CARD_SOURCE="${CARD_SOURCE:-}"
VFDB_SOURCE="${VFDB_SOURCE:-}"
SKIP_PIPELINE="${SKIP_PIPELINE:-0}"
SKIP_CHECKM2_DB="${SKIP_CHECKM2_DB:-0}"

detect_pipeline_root() {
  if [ -n "${PIPELINE_ROOT:-${DELIVERY_ROOT:-}}" ]; then
    printf '%s\n' "${PIPELINE_ROOT:-$DELIVERY_ROOT}"
    return 0
  fi

  for candidate in \
    "$PROJECT_ROOT/neisseria_meningitidis_pipeline" \
    "$PROJECT_ROOT/delivery/neisseria_meningitidis_pipeline" \
    "$PROJECT_ROOT/../neisseria_meningitidis_pipeline" \
    "$PROJECT_ROOT/../delivery/neisseria_meningitidis_pipeline" \
    "$PROJECT_ROOT/../../metagenomic/delivery/neisseria_meningitidis_pipeline" \
    "/Users/wuhhh/Desktop/徐老师/代码/metagenomic/delivery/neisseria_meningitidis_pipeline"; do
    if [ -d "$candidate/nm_pipeline" ] && [ -f "$candidate/run_neisseria_meningitidis_pipeline.py" ]; then
      printf '%s\n' "$candidate"
      return 0
    fi
  done

  return 1
}

PIPELINE_ROOT="$(detect_pipeline_root || true)"

if [ "$SKIP_CHECKM2_DB" != "1" ] && [ ! -f "$CHECKM2_DB_SOURCE" ]; then
  cat >&2 <<EOF
缺少 CheckM2 数据库: $CHECKM2_DB_SOURCE
请确认 sample_database_app/uniref100.KO.1.dmnd 已存在，或显式指定:
  CHECKM2_DB_SOURCE=/path/to/uniref100.KO.1.dmnd bash deploy/build_database_resources.sh
如只是测试资源打包，可设置 SKIP_CHECKM2_DB=1。
EOF
  exit 1
fi

if [ -z "$CARD_SOURCE" ] || [ ! -f "$CARD_SOURCE/sequences" ]; then
  cat >&2 <<EOF
缺少 CARD 序列库: ${CARD_SOURCE:-未指定}/sequences
请显式指定 CARD 数据库目录，例如:
  CARD_SOURCE=/path/to/card bash deploy/build_database_resources.sh
EOF
  exit 1
fi

if [ -z "$VFDB_SOURCE" ] || [ ! -f "$VFDB_SOURCE/VFs_meta.tsv" ]; then
  cat >&2 <<EOF
缺少 VFDB 元数据表: ${VFDB_SOURCE:-未指定}/VFs_meta.tsv
请显式指定 VFDB 数据库目录，例如:
  VFDB_SOURCE=/path/to/vfdb bash deploy/build_database_resources.sh
EOF
  exit 1
fi

rm -rf "$STAGE"
mkdir -p "$STAGE/databases/pubmlst" "$STAGE/databases/cgmlst" "$STAGE/databases/amr" \
  "$STAGE/databases/card" "$STAGE/databases/vfdb"

if [ -d "$PUBMLST_SOURCE" ]; then
  rsync -a --exclude='versions' --exclude='*.bak' \
    "$PUBMLST_SOURCE/" \
    "$STAGE/databases/pubmlst/neisseria_meningitidis_api/"
fi
[ -f "$CGMLST_SOURCE" ] && cp "$CGMLST_SOURCE" "$STAGE/databases/cgmlst/bigsdb.txt"
[ -f "$AMR_SOURCE" ] && cp "$AMR_SOURCE" "$STAGE/databases/amr/neisseria_meningitidis_snp_amr_associations_literature_updated.csv"
cp "$CARD_SOURCE/sequences" "$STAGE/databases/card/sequences"
cp "$VFDB_SOURCE/VFs_meta.tsv" "$STAGE/databases/vfdb/VFs_meta.tsv"
if [ "$SKIP_CHECKM2_DB" = "1" ]; then
  echo "警告: SKIP_CHECKM2_DB=1，数据库资源包不会包含 CheckM2 数据库" >&2
else
  mkdir -p "$STAGE/databases/checkm2/CheckM2_database"
  cp "$CHECKM2_DB_SOURCE" "$STAGE/databases/checkm2/CheckM2_database/uniref100.KO.1.dmnd"
fi

if [ -n "$PIPELINE_ROOT" ]; then
  [ -d "$PIPELINE_ROOT" ] || { echo "PIPELINE_ROOT 不存在: $PIPELINE_ROOT" >&2; exit 1; }
  echo "使用分析流程目录: $PIPELINE_ROOT"
  rsync -a --exclude='.DS_Store' --exclude='__pycache__' "$PIPELINE_ROOT/" "$STAGE/databases/neisseria_meningitidis_pipeline/"
elif [ "$SKIP_PIPELINE" = "1" ]; then
  echo "警告: SKIP_PIPELINE=1，数据库资源包不会包含 neisseria_meningitidis_pipeline" >&2
else
  cat >&2 <<'EOF'
未找到 neisseria_meningitidis_pipeline。
请把流程目录放在项目相邻目录，或显式指定:
  PIPELINE_ROOT=/path/to/neisseria_meningitidis_pipeline bash deploy/build_database_resources.sh
如只是测试资源打包，可设置 SKIP_PIPELINE=1。
EOF
  exit 1
fi

(cd "$STAGE" && find databases -type f -print0 | sort -z | xargs -0 sha256sum > checksums.sha256)
tar --zstd -cf "$OUTPUT" -C "$STAGE" .
(cd "$(dirname "$OUTPUT")" && sha256sum "$(basename "$OUTPUT")" > "$(basename "$OUTPUT").sha256")
echo "$OUTPUT"
