from __future__ import annotations

from pathlib import Path

from sample_database_app.app import build_sample_analysis_result, scoped_analysis_output_dir
from sample_database_app.sample_library_manager import analysis_run_root


def test_same_sample_name_isolated_between_users(tmp_path: Path):
    alice = {
        "sample_key": "sample::alice::001",
        "sample_name": "NM-001",
        "owner": "alice",
    }
    bob = {
        "sample_key": "sample::bob::001",
        "sample_name": "NM-001",
        "owner": "bob",
    }

    alice_root = analysis_run_root(tmp_path, alice)
    bob_root = analysis_run_root(tmp_path, bob)

    assert alice_root != bob_root
    assert alice_root.parts[-3] == "by_user"
    assert "alice" in alice_root.parts[-2]
    assert "bob" in bob_root.parts[-2]


def test_duplicate_names_for_one_user_are_isolated_by_sample_record(tmp_path: Path):
    first = {
        "sample_key": "sample::alice::001",
        "sample_name": "NM-001",
        "owner": "alice",
    }
    second = {
        "sample_key": "sample::alice::002",
        "sample_name": "NM-001",
        "owner": "alice",
    }

    assert analysis_run_root(tmp_path, first) != analysis_run_root(tmp_path, second)


def test_analysis_root_is_stable_for_same_record(tmp_path: Path):
    record = {
        "sample_key": "sample::alice::001",
        "sample_name": "NM-001",
        "owner": "alice",
    }

    assert analysis_run_root(tmp_path, record) == analysis_run_root(
        tmp_path,
        record,
        username="admin",
    )


def test_legacy_shared_output_is_not_exposed_as_user_result(tmp_path: Path):
    record = {
        "sample_key": "sample::alice::001",
        "sample_name": "NM-001",
        "owner": "alice",
        "custom_metadata_json": (
            '[{"key":"analysis_output_dir","value":"'
            + str(tmp_path / "analysis_runs" / "NM-001" / "fasta_only")
            + '"}]'
        ),
    }

    assert scoped_analysis_output_dir(record, tmp_path) is None


def test_admin_legacy_output_does_not_bleed_into_duplicate_user_record(tmp_path: Path):
    legacy_output = tmp_path / "analysis_runs" / "NM-001" / "fasta_only"
    (legacy_output / "fastq_analysis" / "NM-001").mkdir(parents=True)
    admin_record = {
        "sample_key": "sample::admin::001",
        "sample_name": "NM-001",
        "owner": "admin",
        "library_scope": "main",
        "custom_metadata_json": (
            '[{"key":"analysis_output_dir","value":"' + str(legacy_output) + '"}]'
        ),
    }
    user_duplicate = {
        "sample_key": "sample::alice::001",
        "sample_name": "NM-001",
        "owner": "alice",
        "library_scope": "main",
    }

    assert scoped_analysis_output_dir(admin_record, tmp_path) == legacy_output.resolve()
    assert build_sample_analysis_result(admin_record, tmp_path)["status"] == "ok"
    assert build_sample_analysis_result(user_duplicate, tmp_path)["status"] == "missing"


def test_scoped_output_is_accepted_for_own_record(tmp_path: Path):
    record = {
        "sample_key": "sample::alice::001",
        "sample_name": "NM-001",
        "owner": "alice",
    }
    output_dir = analysis_run_root(tmp_path, record) / "fasta_only"
    record["custom_metadata_json"] = (
        '[{"key":"analysis_output_dir","value":"' + str(output_dir) + '"}]'
    )

    assert scoped_analysis_output_dir(record, tmp_path) == output_dir.resolve()


def test_analysis_result_reads_actual_uploaded_file_prefix(tmp_path: Path):
    record = {
        "sample_key": "sample::admin::nm08",
        "sample_name": "NM-08_GCF_000152165.1",
        "owner": "admin",
    }
    output_dir = analysis_run_root(tmp_path, record) / "fasta_only"
    sample_dir = output_dir / "fastq_analysis" / "uploaded"
    sample_dir.mkdir(parents=True)
    (sample_dir / "uploaded.card.tsv").write_text(
        "SEQUENCE\t%COVERAGE\t%IDENTITY\n"
        "farA\t99.0\t98.0\n"
        "mtrC\t97.0\t96.0\n",
        encoding="utf-8",
    )
    (sample_dir / "uploaded.vfdb.tsv").write_text(
        "SEQUENCE\t%COVERAGE\t%IDENTITY\n"
        "pilE\t99.0\t98.0\n"
        "ctrA\t97.0\t96.0\n",
        encoding="utf-8",
    )
    record["custom_metadata_json"] = (
        '[{"key":"analysis_output_dir","value":"' + str(output_dir) + '"}]'
    )

    result = build_sample_analysis_result(record, tmp_path)

    assert result["status"] == "ok"
    assert result["metrics"]["card_count"] == 2
    assert result["metrics"]["vfdb_count"] == 2
    assert [row["SEQUENCE"] for row in result["amr"]["genes"]] == ["farA", "mtrC"]
    assert [row["SEQUENCE"] for row in result["virulence"]["genes"]] == ["pilE", "ctrA"]
    files = {item["label"]: item for item in result["files"]}
    assert files["CARD"]["exists"] is True
    assert files["CARD"]["filename"] == "uploaded.card.tsv"
    assert files["VFDB"]["exists"] is True
    assert files["VFDB"]["filename"] == "uploaded.vfdb.tsv"
