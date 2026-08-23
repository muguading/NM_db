#!/usr/bin/env bash
set -euo pipefail

[ "$#" -eq 1 ] || { echo "用法: $0 <nm-genome-database.deb>" >&2; exit 1; }
package="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
[ -f "$package" ] || { echo "DEB 不存在: $package" >&2; exit 1; }
command -v ar >/dev/null 2>&1 || { echo "缺少 ar" >&2; exit 1; }

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
(cd "$work" && ar -x "$package")

for member in debian-binary control.tar.gz data.tar.gz; do
  [ -f "$work/$member" ] || { echo "DEB 缺少成员: $member" >&2; exit 1; }
done
grep -qx '2.0' "$work/debian-binary"

mkdir "$work/control" "$work/data"
tar -xzf "$work/control.tar.gz" -C "$work/control"
tar -xzf "$work/data.tar.gz" -C "$work/data"

grep -q '^Package: nm-genome-database$' "$work/control/control"
grep -q '^Architecture: all$' "$work/control/control"
test -x "$work/control/postinst"
test -x "$work/control/prerm"
test -x "$work/control/postrm"

test -f "$work/data/opt/nm-genome-database/app/sample_database_app/app.py"
test -f "$work/data/opt/nm-genome-database/app/deploy/verify_installation.sh"
test -x "$work/data/opt/nm-genome-database/app/scripts/check_sqlite_integrity.py"
test -x "$work/data/opt/nm-genome-database/app/scripts/precompress_static_assets.py"
grep -qx 'Brotli>=1.1,<2' "$work/data/opt/nm-genome-database/app/deploy/requirements-production.txt"
grep -q 'gzip on;' "$work/data/etc/nginx/conf.d/nm-genome-database.conf"
grep -q 'precompress_static_assets.py' "$work/control/postinst"
test -f "$work/data/etc/systemd/system/nm-genome-database.service"
test -f "$work/data/etc/nginx/conf.d/nm-genome-database.conf"
test ! -e "$work/data/var/lib/nm-genome-database"
test ! -e "$work/data/var/log/nm-genome-database"
test ! -e "$work/data/etc/nm-genome-database/nm-genome-database.env"

for forbidden in data uploads tree_runs tree_jobs test_data __pycache__; do
  if find "$work/data/opt/nm-genome-database/app/sample_database_app" -type d -name "$forbidden" -print -quit | grep -q .; then
    echo "DEB 混入禁止目录: $forbidden" >&2
    exit 1
  fi
done

echo "DEB 结构验证通过: $package"
