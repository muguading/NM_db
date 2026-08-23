from __future__ import annotations

import json
from pathlib import Path
import sqlite3
import subprocess
import sys

from sample_database_app.store import PortalStore, SQLITE_SCHEMA_VERSION


PROJECT_ROOT = Path(__file__).resolve().parents[1]
CHECK_SCRIPT = PROJECT_ROOT / "scripts" / "check_sqlite_integrity.py"


def create_store(tmp_path: Path, monkeypatch) -> PortalStore:
    monkeypatch.setenv("SAMPLE_DB_SQLITE_TIMEOUT_SECONDS", "17")
    monkeypatch.setenv("SAMPLE_DB_SQLITE_SYNCHRONOUS", "FULL")
    monkeypatch.setenv("SAMPLE_DB_SQLITE_WAL_AUTOCHECKPOINT_PAGES", "321")
    return PortalStore.from_project_root(tmp_path / "portal-data")


def test_store_configures_wal_foreign_keys_and_migration_ledger(tmp_path: Path, monkeypatch) -> None:
    store = create_store(tmp_path, monkeypatch)

    report = store.sqlite_integrity_report(full=True)

    assert report["status"] == "ok"
    assert report["integrity"] == ["ok"]
    assert report["foreign_key_violations"] == []
    assert report["journal_mode"] == "wal"
    assert report["synchronous"] == "FULL"
    assert report["foreign_keys"] is True
    assert report["busy_timeout_ms"] == 17_000
    assert report["wal_autocheckpoint_pages"] == 321
    assert report["schema_version"] == SQLITE_SCHEMA_VERSION
    assert report["migrations"][-1]["name"] == "sqlite_runtime_hardening"


def test_integrity_report_detects_foreign_key_violations(tmp_path: Path, monkeypatch) -> None:
    store = create_store(tmp_path, monkeypatch)

    with sqlite3.connect(store.db_path) as raw_connection:
        raw_connection.execute(
            """
            INSERT INTO sample_library_metadata_index (sample_key, field_key, value_text, value_lower)
            VALUES (?, ?, ?, ?)
            """,
            ("missing-sample", "ward", "ICU", "icu"),
        )

    report = store.sqlite_integrity_report()

    assert report["status"] == "degraded"
    assert len(report["foreign_key_violations"]) == 1
    assert any("外键完整性问题" in problem for problem in report["problems"])


def test_integrity_check_script_emits_machine_readable_success_report(tmp_path: Path, monkeypatch) -> None:
    store = create_store(tmp_path, monkeypatch)

    completed = subprocess.run(
        [sys.executable, str(CHECK_SCRIPT), "--database", str(store.db_path), "--json"],
        cwd=PROJECT_ROOT,
        text=True,
        capture_output=True,
        check=False,
    )

    assert completed.returncode == 0, completed.stderr
    payload = json.loads(completed.stdout)
    assert payload["status"] == "ok"
    assert payload["journal_mode"] == "wal"
    assert payload["schema_version"] == SQLITE_SCHEMA_VERSION
