#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="${VERSION:-$(date +%Y.%m.%d)}"
DIST_ROOT="${DIST_ROOT:-$PROJECT_ROOT/dist}"
DEB="${DEB:-$DIST_ROOT/nm-genome-database_${VERSION}_all.deb}"
STAGE="$DIST_ROOT/nm-genome-database-deployment-kit-$VERSION"
OUTPUT="$DIST_ROOT/nm-genome-database-deployment-kit-$VERSION.tar.gz"

if [ "${FORCE_REBUILD:-0}" = "1" ] || [ ! -f "$DEB" ]; then
  VERSION="$VERSION" DIST_ROOT="$DIST_ROOT" bash "$PROJECT_ROOT/deploy/build_deb.sh"
else
  bash "$PROJECT_ROOT/scripts/release_quality_check.sh"
fi
[ -f "$DEB" ] || { echo "缺少 DEB: $DEB" >&2; exit 1; }

rm -rf "$STAGE"
mkdir -p "$STAGE/deploy" "$STAGE/conda"
cp "$DEB" "$DEB.sha256" "$STAGE/"
cp \
  "$PROJECT_ROOT/deploy/DEPLOYMENT_DEB.md" \
  "$PROJECT_ROOT/deploy/CUSTOMER_SITE_DEPLOYMENT_RUNBOOK.md" \
  "$PROJECT_ROOT/deploy/install_all.sh" \
  "$PROJECT_ROOT/deploy/data_root_common.sh" \
  "$PROJECT_ROOT/deploy/install_runtime.sh" \
  "$PROJECT_ROOT/deploy/install_database_resources.sh" \
  "$PROJECT_ROOT/deploy/run_serotype.sh" \
  "$PROJECT_ROOT/deploy/migrate_business_data.sh" \
  "$PROJECT_ROOT/deploy/verify_installation.sh" \
  "$PROJECT_ROOT/deploy/backup_deployment.sh" \
  "$PROJECT_ROOT/deploy/restore_deployment.sh" \
  "$PROJECT_ROOT/deploy/relocate_data_root.sh" \
  "$STAGE/deploy/"
cp "$PROJECT_ROOT/deploy/debian/install.conf.example" "$STAGE/deploy/"
cp "$PROJECT_ROOT/sample_database_app/pipeline/conda/"*.yml "$STAGE/conda/"
chmod 0755 "$STAGE/deploy/"*.sh
cp "$PROJECT_ROOT/deploy/install_all.sh" "$STAGE/install_all.sh"
chmod 0755 "$STAGE/install_all.sh"

cat > "$STAGE/README-FIRST.txt" <<EOF
脑膜炎奈瑟基因组数据库部署包 $VERSION

最短安装路径:

1. 将本部署包和数据库资源包复制到服务器同一目录。
   推荐交付文件:
   - nm-genome-database-deployment-kit-$VERSION.tar.gz
   - nm-genome-databases-20260611.tar.zst

2. 解压并进入目录:
   tar -xzf nm-genome-database-deployment-kit-$VERSION.tar.gz
   cd nm-genome-database-deployment-kit-$VERSION

3. 一条命令安装:
   sudo bash install_all.sh

可选:
   数据放到独立磁盘:
   sudo NM_DATA_ROOT=/data/nm-genome-database bash install_all.sh

   数据库包不在当前目录:
   sudo DATABASE_BUNDLE=/path/to/nm-genome-databases-20260611.tar.zst bash install_all.sh

   只装 Web，不装完整分析环境:
   sudo INSTALL_ANALYSIS_ENV=0 bash install_all.sh

   完整分析环境会默认安装独立 CheckM2 环境，用于回填完整性和污染率。
   如需跳过 CheckM2 环境:
   sudo INSTALL_CHECKM2_ENV=0 bash install_all.sh

遇到问题再看:
   现场操作手册: deploy/CUSTOMER_SITE_DEPLOYMENT_RUNBOOK.md
   技术说明: deploy/DEPLOYMENT_DEB.md

独立血清型鉴定:
   sudo -u nmdb /opt/nm-genome-database/app/deploy/run_serotype.sh -i sample.fasta -o serotype.tsv --json serotype.json
EOF

rm -f "$OUTPUT" "$OUTPUT.sha256"
if command -v xattr >/dev/null 2>&1; then
  xattr -cr "$STAGE" 2>/dev/null || true
fi
find "$STAGE" -name '.DS_Store' -delete
COPYFILE_DISABLE=1 tar --format ustar --no-xattrs -czf "$OUTPUT" -C "$DIST_ROOT" "$(basename "$STAGE")"
(cd "$(dirname "$OUTPUT")" && sha256sum "$(basename "$OUTPUT")" > "$(basename "$OUTPUT").sha256")
echo "$OUTPUT"
