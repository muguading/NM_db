#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VERSION="${VERSION:-$(date +%Y.%m.%d)}"
DEPLOY_HOST="${DEPLOY_HOST:-111.231.101.166}"
DEPLOY_USER="${DEPLOY_USER:-ubuntu}"
REMOTE_TMP="${REMOTE_TMP:-/tmp}"
TARGET="${DEPLOY_USER}@${DEPLOY_HOST}"
DEB_NAME="nm-genome-database_${VERSION}_all.deb"
DEB_PATH="$PROJECT_ROOT/dist/$DEB_NAME"
KIT_PATH="$PROJECT_ROOT/dist/nm-genome-database-deployment-kit-${VERSION}.tar.gz"
CONTROL_SOCKET="$(mktemp -u "${TMPDIR:-/tmp}/nmdb-ssh.XXXXXX")"
LOCAL_HASHES="$(mktemp)"
REMOTE_HASHES="$(mktemp)"
REMOTE_INSTALLER="$(mktemp)"

SSH_OPTIONS=(
  -o StrictHostKeyChecking=accept-new
  -o ControlMaster=auto
  -o ControlPersist=10m
  -o ControlPath="$CONTROL_SOCKET"
)

cleanup() {
  ssh "${SSH_OPTIONS[@]}" -O exit "$TARGET" >/dev/null 2>&1 || true
  rm -f "$LOCAL_HASHES" "$REMOTE_HASHES" "$REMOTE_INSTALLER" "$CONTROL_SOCKET"
}
trap cleanup EXIT

log() {
  printf '\n[%s] %s\n' "$(date '+%H:%M:%S')" "$*"
}

hash_file() {
  if command -v sha256sum >/dev/null 2>&1; then
    sha256sum "$1" | awk '{print $1}'
  else
    shasum -a 256 "$1" | awk '{print $1}'
  fi
}

cd "$PROJECT_ROOT"

log "检查前后端语法"
NODE_BIN="$(command -v node || true)"
if [ -z "$NODE_BIN" ]; then
  NODE_BIN="$(find "$HOME/.nvm/versions/node" -maxdepth 3 -type f -path '*/bin/node' 2>/dev/null | sort -V | tail -n 1 || true)"
fi
[ -n "$NODE_BIN" ] || {
  echo "缺少 node，无法检查前端 JavaScript。" >&2
  exit 1
}
"$NODE_BIN" --check sample_database_app/static/app.js
python3 -m py_compile \
  sample_database_app/app.py \
  sample_database_app/store.py \
  sample_database_app/phylo_tree.py \
  sample_database_app/sample_library_manager.py \
  sample_database_app/pipeline/run_nm_fasta_pipeline.py \
  sample_database_app/pipeline/run_nm_serotype.py

log "构建 DEB 和部署包，版本 $VERSION"
VERSION="$VERSION" bash deploy/build_release.sh
bash deploy/verify_deb_artifact.sh "$DEB_PATH"

test -f "$DEB_PATH"
test -f "$DEB_PATH.sha256"
test -f "$KIT_PATH"

log "建立 SSH 复用连接到 $TARGET"
echo "如未配置 SSH 密钥，这里会询问云服务器登录密码。"
ssh "${SSH_OPTIONS[@]}" -N -f "$TARGET"

log "上传安装包"
cat > "$REMOTE_INSTALLER" <<'REMOTE'
#!/usr/bin/env bash
set -euo pipefail
package="$1"
checksum="${package}.sha256"
cd "$(dirname "$package")"
expected="$(awk '{print $1}' "$checksum")"
actual="$(sha256sum "$package" | awk '{print $1}')"
test "$expected" = "$actual"
DEBIAN_FRONTEND=noninteractive NEEDRESTART_MODE=a dpkg -i "$package"
systemctl restart nm-genome-database.service
systemctl is-active --quiet nm-genome-database.service
dpkg-query -W -f='${Version}\n' nm-genome-database
for attempt in $(seq 1 30); do
  if curl -fsS http://127.0.0.1:5070/api/health; then
    break
  fi
  if [ "$attempt" -eq 30 ]; then
    systemctl status nm-genome-database.service --no-pager
    exit 1
  fi
  sleep 1
done
curl -fsSI http://127.0.0.1/ | grep -E 'HTTP/|Location:'
REMOTE
chmod 0755 "$REMOTE_INSTALLER"
scp "${SSH_OPTIONS[@]}" \
  "$DEB_PATH" \
  "$DEB_PATH.sha256" \
  "$REMOTE_INSTALLER" \
  "$TARGET:$REMOTE_TMP/"

log "强制覆盖安装并重启服务"
echo "远端 sudo 可能会再次询问密码。"
ssh -tt "${SSH_OPTIONS[@]}" "$TARGET" \
  "sudo bash '$REMOTE_TMP/$(basename "$REMOTE_INSTALLER")' '$REMOTE_TMP/$DEB_NAME' && rm -f '$REMOTE_TMP/$(basename "$REMOTE_INSTALLER")'"

FILES=(
  "sample_database_app/app.py"
  "sample_database_app/store.py"
  "sample_database_app/phylo_tree.py"
  "sample_database_app/sample_library_manager.py"
  "sample_database_app/static/app.js"
  "sample_database_app/static/styles.css"
  "sample_database_app/static/login.css"
  "sample_database_app/static/login.js"
  "sample_database_app/templates/index.html"
  "sample_database_app/templates/grapetree.html"
)

log "核验云端关键文件与本地一致"
for file in "${FILES[@]}"; do
  printf '%s  %s\n' "$(hash_file "$PROJECT_ROOT/$file")" "$file" >> "$LOCAL_HASHES"
done

ssh "${SSH_OPTIONS[@]}" "$TARGET" bash -s -- "${FILES[@]}" > "$REMOTE_HASHES" <<'REMOTE'
set -euo pipefail
root="/opt/nm-genome-database/app"
for file in "$@"; do
  printf '%s  %s\n' "$(sha256sum "$root/$file" | awk '{print $1}')" "$file"
done
REMOTE

diff -u "$LOCAL_HASHES" "$REMOTE_HASHES"

log "发布完成"
printf 'DEB: %s\n' "$DEB_PATH"
printf '部署包: %s\n' "$KIT_PATH"
printf '访问地址: http://%s/\n' "$DEPLOY_HOST"
echo "浏览器若仍显示旧页面，请执行强制刷新。"
