#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="${VERSION:-$(date +%Y.%m.%d)}"
DIST_ROOT="${DIST_ROOT:-$PROJECT_ROOT/dist}"
DEB="$DIST_ROOT/nm-genome-database_${VERSION}_all.deb"
KIT="$DIST_ROOT/nm-genome-database-deployment-kit-${VERSION}.tar.gz"

FORCE_REBUILD=1 VERSION="$VERSION" DIST_ROOT="$DIST_ROOT" DEB="$DEB" bash "$PROJECT_ROOT/deploy/build_deployment_kit.sh"

test -f "$DEB"
test -f "$DEB.sha256"
test -f "$KIT"
test -f "$KIT.sha256"

printf '统一发布构建完成:\n%s\n%s\n' "$DEB" "$KIT"
