#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
bash "$PROJECT_ROOT/scripts/release_quality_check.sh"

VERSION="${VERSION:-$(date +%Y.%m.%d)}"
PACKAGE_NAME="nm-genome-database"
DIST_ROOT="${DIST_ROOT:-$PROJECT_ROOT/dist}"
STAGE="$DIST_ROOT/${PACKAGE_NAME}_${VERSION}_all"
OUTPUT="$DIST_ROOT/${PACKAGE_NAME}_${VERSION}_all.deb"

rm -rf "$STAGE"
mkdir -p \
  "$STAGE/DEBIAN" \
  "$STAGE/opt/nm-genome-database/app/sample_database_app" \
  "$STAGE/opt/nm-genome-database/app/deploy" \
  "$STAGE/opt/nm-genome-database/app/scripts" \
  "$STAGE/opt/nm-genome-database/share" \
  "$STAGE/etc/systemd/system" \
  "$STAGE/etc/nginx/conf.d"

copy_tree() {
  source="$1"
  target="$2"
  shift 2
  mkdir -p "$target"
  COPYFILE_DISABLE=1 tar \
    --format ustar \
    --no-xattrs \
    --exclude='.DS_Store' \
    --exclude='__pycache__' \
    --exclude='*.pyc' \
    --exclude='.git' \
    "$@" \
    -cf - -C "$source" . | COPYFILE_DISABLE=1 tar --no-xattrs -xf - -C "$target"
}

for file in app.py store.py sample_library_manager.py pubmlst_knowledge.py phylo_tree.py nm_typing_knowledge.py __init__.py requirements.txt README.md; do
  [ -f "$PROJECT_ROOT/sample_database_app/$file" ] && cp "$PROJECT_ROOT/sample_database_app/$file" "$STAGE/opt/nm-genome-database/app/sample_database_app/"
done
copy_tree "$PROJECT_ROOT/sample_database_app/static" "$STAGE/opt/nm-genome-database/app/sample_database_app/static"
copy_tree "$PROJECT_ROOT/sample_database_app/templates" "$STAGE/opt/nm-genome-database/app/sample_database_app/templates"
copy_tree "$PROJECT_ROOT/sample_database_app/pipeline" "$STAGE/opt/nm-genome-database/app/sample_database_app/pipeline"
copy_tree "$PROJECT_ROOT/sample_database_app/NM_mutate" "$STAGE/opt/nm-genome-database/app/sample_database_app/NM_mutate"

for public_dir in igv cgview itol; do
  [ -d "$PROJECT_ROOT/sample_database_app/public/$public_dir" ] && \
    copy_tree "$PROJECT_ROOT/sample_database_app/public/$public_dir" "$STAGE/opt/nm-genome-database/app/sample_database_app/public/$public_dir"
done

if [ -d "$PROJECT_ROOT/sample_database_app/public/GrapeTree-master" ]; then
  grapetree_target="$STAGE/opt/nm-genome-database/app/sample_database_app/public/GrapeTree-master"
  mkdir -p "$grapetree_target"
  [ -f "$PROJECT_ROOT/sample_database_app/public/GrapeTree-master/MSTree_holder.html" ] && \
    cp "$PROJECT_ROOT/sample_database_app/public/GrapeTree-master/MSTree_holder.html" "$grapetree_target/"
  for file in LICENSE README.md; do
    [ -f "$PROJECT_ROOT/sample_database_app/public/GrapeTree-master/$file" ] && \
      cp "$PROJECT_ROOT/sample_database_app/public/GrapeTree-master/$file" "$grapetree_target/"
  done
  [ -d "$PROJECT_ROOT/sample_database_app/public/GrapeTree-master/static" ] && \
    copy_tree "$PROJECT_ROOT/sample_database_app/public/GrapeTree-master/static" "$grapetree_target/static" \
      --exclude='tests' \
      --exclude='*/tests'
fi

copy_tree "$PROJECT_ROOT/scripts" "$STAGE/opt/nm-genome-database/app/scripts"
for file in \
  requirements-production.txt DEPLOYMENT_DEB.md CUSTOMER_SITE_DEPLOYMENT_RUNBOOK.md \
  data_root_common.sh install_all.sh install_runtime.sh install_database_resources.sh \
  migrate_business_data.sh verify_installation.sh run_serotype.sh build_database_resources.sh \
  backup_deployment.sh restore_deployment.sh relocate_data_root.sh verify_deb_artifact.sh; do
  cp "$PROJECT_ROOT/deploy/$file" "$STAGE/opt/nm-genome-database/app/deploy/"
done
find "$STAGE/opt/nm-genome-database/app/deploy" -maxdepth 1 -type f -name '*.sh' -exec chmod 0755 {} \;

cp "$PROJECT_ROOT/deploy/debian/nm-genome-database.env" "$STAGE/opt/nm-genome-database/share/"
cp "$PROJECT_ROOT/deploy/debian/install.conf.example" "$STAGE/opt/nm-genome-database/share/"
cp "$PROJECT_ROOT/deploy/debian/nm-genome-database.service" "$STAGE/etc/systemd/system/"
cp "$PROJECT_ROOT/deploy/debian/nginx.conf" "$STAGE/etc/nginx/conf.d/nm-genome-database.conf"
cp "$PROJECT_ROOT/deploy/debian/postinst" "$PROJECT_ROOT/deploy/debian/prerm" "$PROJECT_ROOT/deploy/debian/postrm" "$STAGE/DEBIAN/"
chmod 0755 "$STAGE/DEBIAN/postinst" "$STAGE/DEBIAN/prerm" "$STAGE/DEBIAN/postrm"

installed_size="$(du -sk "$STAGE" | awk '{print $1}')"
cat > "$STAGE/DEBIAN/control" <<EOF
Package: $PACKAGE_NAME
Version: $VERSION
Section: science
Priority: optional
Architecture: all
Depends: python3, adduser, ca-certificates
Recommends: nginx, sqlite3, rsync
Installed-Size: $installed_size
Maintainer: Minhang Central Hospital
Description: Neisseria meningitidis genome database web application
 Clinical genome sample database, FASTA import, typing summaries,
 governance, phylogeny and analysis integration.
EOF

mkdir -p "$DIST_ROOT"
rm -f "$OUTPUT" "$OUTPUT.sha256"
if command -v xattr >/dev/null 2>&1; then
  xattr -cr "$STAGE" 2>/dev/null || true
fi
find "$STAGE" -name '.DS_Store' -delete
if command -v dpkg-deb >/dev/null 2>&1; then
  dpkg-deb --root-owner-group --build "$STAGE" "$OUTPUT"
else
  work="$DIST_ROOT/.deb-work-$VERSION"
  rm -rf "$work"
  mkdir -p "$work"
  printf '2.0\n' > "$work/debian-binary"
  COPYFILE_DISABLE=1 tar --format ustar --no-xattrs --uid 0 --gid 0 --uname root --gname root -czf "$work/control.tar.gz" -C "$STAGE/DEBIAN" .
  COPYFILE_DISABLE=1 tar --format ustar --no-xattrs --uid 0 --gid 0 --uname root --gname root -czf "$work/data.tar.gz" --exclude='./DEBIAN' -C "$STAGE" .
  (cd "$work" && ar -qcS "$OUTPUT" debian-binary control.tar.gz data.tar.gz)
  rm -rf "$work"
fi

if command -v sha256sum >/dev/null 2>&1; then
  (cd "$(dirname "$OUTPUT")" && sha256sum "$(basename "$OUTPUT")" > "$(basename "$OUTPUT").sha256")
else
  (cd "$(dirname "$OUTPUT")" && shasum -a 256 "$(basename "$OUTPUT")" > "$(basename "$OUTPUT").sha256")
fi
echo "$OUTPUT"
