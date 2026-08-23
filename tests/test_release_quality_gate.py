from __future__ import annotations

from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]


def test_release_quality_check_covers_required_verifications():
    source = (PROJECT_ROOT / "scripts" / "release_quality_check.sh").read_text(encoding="utf-8")

    assert '"$PYTHON_BIN" -m compileall -q' in source
    assert '"$PYTHON_BIN" -m pytest tests' in source
    assert "npm test --prefix sample_database_app/static" in source
    assert "bash -n deploy/*.sh release_to_cloud.sh" in source


def test_release_builders_require_quality_gate_before_packaging():
    gate = 'bash "$PROJECT_ROOT/scripts/release_quality_check.sh"'

    for relative_path in (
        "deploy/build_deb.sh",
        "deploy/build_deployment_kit.sh",
    ):
        source = (PROJECT_ROOT / relative_path).read_text(encoding="utf-8")
        assert gate in source

    deployment_kit = (PROJECT_ROOT / "deploy" / "build_deployment_kit.sh").read_text(encoding="utf-8")
    assert 'if [ "${FORCE_REBUILD:-0}" = "1" ] || [ ! -f "$DEB" ]; then' in deployment_kit
    assert 'VERSION="$VERSION" DIST_ROOT="$DIST_ROOT" bash "$PROJECT_ROOT/deploy/build_deb.sh"' in deployment_kit


def test_release_entrypoint_uses_the_deb_deployment_kit_only():
    source = (PROJECT_ROOT / "deploy" / "build_release.sh").read_text(encoding="utf-8")

    assert 'bash "$PROJECT_ROOT/deploy/build_deployment_kit.sh"' in source
    assert "FORCE_REBUILD=1" in source
    assert "nm-portal" not in source
    assert "application.tar.gz" not in source

    cloud_release = (PROJECT_ROOT / "release_to_cloud.sh").read_text(encoding="utf-8")
    assert 'VERSION="$VERSION" bash deploy/build_release.sh' in cloud_release
    assert 'bash deploy/build_deb.sh' not in cloud_release
    assert 'bash deploy/build_deployment_kit.sh' not in cloud_release


def test_legacy_nm_portal_deployment_files_are_absent():
    legacy_paths = (
        "deploy/INSTALLATION.md",
        "deploy/backup.sh",
        "deploy/build_database_bundle.sh",
        "deploy/install.sh",
        "deploy/install_analysis.sh",
        "deploy/install_database_bundle.sh",
        "deploy/nginx-nm-portal.conf",
        "deploy/nm-portal.env.example",
        "deploy/nm-portal.service",
        "deploy/restore.sh",
        "deploy/uninstall.sh",
        "deploy/verify.sh",
        "deploy/verify_databases.sh",
        "deploy/init_admin.py",
    )

    for relative_path in legacy_paths:
        assert not (PROJECT_ROOT / relative_path).exists(), relative_path

    deployment_guide = (PROJECT_ROOT / "deploy" / "DEPLOYMENT_DEB.md").read_text(encoding="utf-8")
    assert "nm-portal" not in deployment_guide
