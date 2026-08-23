from __future__ import annotations

import re
from pathlib import Path

from sample_database_app.app import FRONTEND_STYLESHEETS, STATIC_BUILD_VERSION, app


PROJECT_ROOT = Path(__file__).resolve().parents[1]
STATIC_ROOT = PROJECT_ROOT / "sample_database_app" / "static"
TEMPLATES_ROOT = PROJECT_ROOT / "sample_database_app" / "templates"


def authenticated_client():
    client = app.test_client()
    with client.session_transaction() as session:
        session.update(
            {
                "authenticated": True,
                "username": "admin",
                "role": "admin",
                "group_name": "闵中心医院",
            }
        )
    return client


def test_frontend_template_renders_unique_required_ids():
    response = authenticated_client().get("/")
    assert response.status_code == 200
    html = response.get_data(as_text=True)
    ids = re.findall(r'\bid="([^"]+)"', html)

    assert len(ids) == len(set(ids))
    for stylesheet in FRONTEND_STYLESHEETS:
        assert f"/static/v/{STATIC_BUILD_VERSION}/{stylesheet}" in html
    for workspace_stylesheet in ("css/40-analysis.css", "css/50-surveillance.css", "css/60-governance.css", "css/70-access.css"):
        assert f"/static/v/{STATIC_BUILD_VERSION}/{workspace_stylesheet}" in html
    assert 'name="static-asset-base"' in html
    for required_id in (
        "database-tab",
        "analysis-visualization-tab",
        "surveillance-insight-tab",
        "database-governance-tab",
        "configuration-access-tab",
        "database-list",
        "database-batch-import-precheck",
        "toast",
    ):
        assert required_id in ids
    for required_id in (
        "open-local-import-modal",
        "open-batch-import-modal",
        "open-database-field-template",
        "open-database-release-modal",
        "refresh-database-button",
    ):
        assert required_id in ids


def test_delivery_controls_are_bound_to_current_modal_contract():
    source = (STATIC_ROOT / "js" / "core" / "application.js").read_text(encoding="utf-8")

    for trigger_id, modal_id in (
        ("open-local-import-modal", "database-local-import-modal"),
        ("open-batch-import-modal", "database-batch-import-modal"),
        ("open-database-release-modal", "database-release-modal"),
    ):
        assert f'bindOpenClose("{trigger_id}", "{modal_id}"' in source


def test_frontend_includes_and_assets_exist():
    index = (TEMPLATES_ROOT / "index.html").read_text(encoding="utf-8")
    assert '{% include "shared/sidebar.html" %}' in index
    assert '{% include "dialogs/all.html" %}' in index
    for workspace in ("samples", "analysis", "surveillance", "governance", "access"):
        assert f'{{% include "workspaces/{workspace}.html" %}}' in index
        assert (TEMPLATES_ROOT / "workspaces" / f"{workspace}.html").is_file()
    for stylesheet in FRONTEND_STYLESHEETS:
        assert (STATIC_ROOT / stylesheet).is_file()
    assert (STATIC_ROOT / "app.js").is_file()


def test_frontend_static_assets_are_served():
    client = authenticated_client()
    assets = [
        "app.js",
        "js/core/composition.js",
        "js/features/samples/index.js",
        *FRONTEND_STYLESHEETS,
    ]
    for asset in assets:
        response = client.get(f"/static/{asset}")
        assert response.status_code == 200, asset


def test_system_status_exposes_delivery_readiness():
    response = authenticated_client().get("/api/system/status")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["status"] in {"ready", "degraded"}
    assert {"main_samples", "personal_samples", "field_templates", "pending_submissions", "releases"} <= set(payload["summary"])
    assert {"analysis", "tree", "pubmlst", "export"} <= set(payload["active_jobs"])
    assert any(item["label"] == "SQLite 主库" for item in payload["checks"])


def test_batch_fasta_picker_does_not_request_directory_permission():
    html = authenticated_client().get("/").get_data(as_text=True)
    input_match = re.search(r'<input[^>]+id="database_batch_fasta_folder"[^>]*>', html)

    assert input_match
    batch_input = input_match.group(0)
    assert "multiple" in batch_input
    assert "webkitdirectory" not in batch_input
    assert not re.search(r"\bdirectory(?:\s|=|>)", batch_input)


def test_application_sources_do_not_use_native_blocking_dialogs():
    native_dialog = re.compile(r"\b(?:alert|confirm|prompt)\s*\(")

    for source_root in (STATIC_ROOT / "js", TEMPLATES_ROOT):
        for path in source_root.rglob("*"):
            if path.suffix not in {".js", ".html"}:
                continue
            assert not native_dialog.search(path.read_text(encoding="utf-8")), path
