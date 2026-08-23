from __future__ import annotations

import gzip
import subprocess
import sys
from pathlib import Path

import brotli

from sample_database_app.app import STATIC_BUILD_VERSION, app


PROJECT_ROOT = Path(__file__).resolve().parents[1]
STATIC_ROOT = PROJECT_ROOT / "sample_database_app" / "static"


def test_versioned_static_assets_are_immutable_and_content_encoded():
    client = app.test_client()
    asset_url = f"/static/v/{STATIC_BUILD_VERSION}/app.js"
    original = (STATIC_ROOT / "app.js").read_bytes()

    brotli_response = client.get(asset_url, headers={"Accept-Encoding": "br"})
    assert brotli_response.status_code == 200
    assert brotli_response.headers["Content-Encoding"] == "br"
    assert brotli_response.headers["Cache-Control"] == "public, max-age=31536000, immutable"
    assert "Accept-Encoding" in brotli_response.headers["Vary"]
    assert brotli.decompress(brotli_response.data) == original

    gzip_response = client.get(asset_url, headers={"Accept-Encoding": "gzip"})
    assert gzip_response.status_code == 200
    assert gzip_response.headers["Content-Encoding"] == "gzip"
    assert gzip.decompress(gzip_response.data) == original

    legacy_response = client.get("/static/app.js")
    assert legacy_response.status_code == 200
    assert legacy_response.headers["Cache-Control"] == "public, max-age=3600"
    assert client.get("/static/v/not-a-build/app.js").status_code == 404


def test_precompression_script_writes_reproducible_sidecars(tmp_path: Path):
    static_root = tmp_path / "static"
    static_root.mkdir()
    source = static_root / "entry.js"
    payload = b"export const workspace = 'samples';\n" * 32
    source.write_bytes(payload)

    command = [sys.executable, "scripts/precompress_static_assets.py", str(static_root)]
    completed = subprocess.run(command, cwd=PROJECT_ROOT, text=True, capture_output=True, check=False)

    assert completed.returncode == 0, completed.stderr
    assert completed.stdout == "precompressed 1 static assets\n"
    assert brotli.decompress((static_root / "entry.js.br").read_bytes()) == payload
    assert gzip.decompress((static_root / "entry.js.gz").read_bytes()) == payload


def test_workspace_css_reuses_shared_base_rules():
    shell = (STATIC_ROOT / "css" / "10-shell.css").read_text(encoding="utf-8")
    governance = (STATIC_ROOT / "css" / "60-governance.css").read_text(encoding="utf-8")
    access = (STATIC_ROOT / "css" / "70-access.css").read_text(encoding="utf-8")

    assert ".app-backdrop {\n  background: #e9eef5;\n}" in shell
    assert ".app-backdrop {\n  background: #e9eef5;\n}" not in governance
    assert ".app-backdrop {\n  background: #e9eef5;\n}" not in access
    assert "#database-surveillance-country .viz-shell,\n  #database-surveillance-timeline .viz-shell {\n    gap: 8px;\n  }" not in governance
