from __future__ import annotations

import importlib
import io
import json
import sys
import zipfile
from pathlib import Path

import pytest

from sample_database_app.sample_library_manager import analysis_run_root
from sample_database_app.store import PortalStore


@pytest.fixture()
def app_module(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    data_root = tmp_path / "data"
    public_root = tmp_path / "public"
    monkeypatch.setenv("SAMPLE_DB_DATA_ROOT", str(data_root))
    monkeypatch.setenv("SAMPLE_DB_PUBLIC_ROOT", str(public_root))
    sys.modules.pop("sample_database_app.app", None)
    module = importlib.import_module("sample_database_app.app")
    module.app.config.update(TESTING=True)
    module.app.config["DATA_ROOT_FOR_TESTS"] = str(data_root)
    store = PortalStore.from_project_root(data_root)
    try:
        store.create_user(
            username="qa-admin",
            password="qa-pass",
            role="admin",
            display_name="QA 管理员",
            group_name="",
        )
    except ValueError:
        pass
    return module


@pytest.fixture()
def client(app_module):
    with app_module.app.test_client() as test_client:
        yield test_client


def login(client):
    response = client.post("/api/login", json={"username": "qa-admin", "password": "qa-pass"})
    assert response.status_code == 200
    return response.get_json()


def test_health_and_login_page_are_reachable(client):
    assert client.get("/api/health").status_code == 200
    login_page = client.get("/login")
    assert login_page.status_code == 200
    assert b"html" in login_page.data.lower()


def test_authenticated_home_and_system_status_are_reachable(client):
    login(client)

    assert client.get("/").status_code == 200
    status_response = client.get("/api/system/status")

    assert status_response.status_code == 200
    status_payload = status_response.get_json()
    assert "active_jobs" in status_payload
    sqlite_check = next(item for item in status_payload["checks"] if item["label"] == "SQLite 完整性")
    assert sqlite_check["status"] == "ok"
    assert status_payload["database"]["sqlite"]["journal_mode"] == "wal"


def test_protected_api_requires_login(client):
    response = client.get("/api/database/samples")

    assert response.status_code == 401
    assert "error" in response.get_json()


def test_local_import_without_file_returns_readable_error(client):
    login(client)

    response = client.post(
        "/api/database/local-import",
        data={"payload": json.dumps({"sample_name": "NM-001"})},
        content_type="multipart/form-data",
    )

    assert response.status_code == 400
    assert "FASTA" in response.get_json()["error"]


def test_batch_table_import_rejects_wrong_file_type(client):
    login(client)

    response = client.post(
        "/api/database/batch-import",
        data={"file": (io.BytesIO(b"sample_name\nNM-001\n"), "samples.xlsx")},
        content_type="multipart/form-data",
    )

    assert response.status_code == 400
    assert "CSV / TSV / TXT" in response.get_json()["error"]


def test_batch_fasta_import_skips_fastq_with_reason(client):
    login(client)

    response = client.post(
        "/api/database/batch-fasta-import",
        data={"files": [(io.BytesIO(b"@read\nACGT\n+\n!!!!\n"), "reads.fastq")]},
        content_type="multipart/form-data",
    )

    payload = response.get_json()
    assert response.status_code == 200
    assert payload["imported_count"] == 0
    assert payload["skipped_count"] == 1
    assert "FASTA" in payload["skipped"][0]["reason"]


def test_analysis_job_without_samples_is_rejected(client):
    login(client)

    response = client.post("/api/database/analysis-jobs", json={"sample_keys": []})

    assert response.status_code == 400
    assert "至少一个" in response.get_json()["error"]


def test_tree_job_requires_at_least_three_samples(client):
    login(client)

    response = client.post("/api/database/tree", json={"sample_keys": ["s1", "s2"]})

    assert response.status_code == 400
    assert "至少" in response.get_json()["error"]
    assert "3" in response.get_json()["error"]


def test_parse_upload_table_accepts_csv_and_tsv(app_module):
    csv_rows = app_module.parse_upload_table(
        "samples.csv",
        "sample_name,final_fasta_path\nNM-001,/tmp/NM-001.fasta\n".encode("utf-8"),
    )
    tsv_rows = app_module.parse_upload_table(
        "samples.tsv",
        "sample_name\tfinal_fasta_path\nNM-002\t/tmp/NM-002.fasta\n".encode("utf-8"),
    )

    assert csv_rows == [{"sample_name": "NM-001", "final_fasta_path": "/tmp/NM-001.fasta"}]
    assert tsv_rows == [{"sample_name": "NM-002", "final_fasta_path": "/tmp/NM-002.fasta"}]


def test_parse_upload_table_rejects_empty_and_unsupported_files(app_module):
    with pytest.raises(app_module.ValidationError, match="不能为空"):
        app_module.parse_upload_table("empty.csv", b"")

    with pytest.raises(app_module.ValidationError, match="CSV / TSV / TXT"):
        app_module.parse_upload_table("reads.fastq", b"@read\nACGT\n+\n!!!!\n")


def test_fasta_filename_to_sample_name_uses_safe_basename(app_module):
    assert app_module.fasta_filename_to_sample_name("../中文 样本.final.fasta") == "中文 样本"
    assert app_module.fasta_filename_to_sample_name("sample #1 (A+B).fna") == "sample #1 (A+B)"


def test_analysis_run_root_is_stable_and_user_scoped(tmp_path: Path):
    alice = {"sample_key": "sample::alice::001", "sample_name": "NM-001", "owner": "alice"}
    bob = {"sample_key": "sample::bob::001", "sample_name": "NM-001", "owner": "bob"}

    assert analysis_run_root(tmp_path, alice) == analysis_run_root(tmp_path, alice)
    assert analysis_run_root(tmp_path, alice) != analysis_run_root(tmp_path, bob)


def test_missing_analysis_result_returns_user_readable_status(app_module, tmp_path: Path):
    record = {"sample_key": "sample::qa::001", "sample_name": "NM-001", "owner": "qa"}

    result = app_module.build_sample_analysis_result(record, tmp_path)

    assert result["status"] == "missing"
    assert "未找到" in result["message"]


@pytest.mark.parametrize("sample_count", [20, 200, 1000])
def test_batch_import_preview_counts_large_tables(client, tmp_path: Path, sample_count: int):
    login(client)
    rows = ["sample_name,final_fasta_path"]
    for index in range(sample_count):
        fasta = tmp_path / f"NM-{index:04d}.fasta"
        fasta.write_text(f">NM-{index:04d}\nACGTACGT\n", encoding="utf-8")
        rows.append(f"NM-{index:04d},{fasta}")

    response = client.post(
        "/api/database/batch-import/preview",
        data={"file": (io.BytesIO("\n".join(rows).encode("utf-8")), "samples.csv")},
        content_type="multipart/form-data",
    )

    payload = response.get_json()
    assert response.status_code == 200
    assert payload["summary"]["total_samples"] == sample_count
    assert payload["summary"]["importable_count"] == sample_count
    assert payload["summary"]["failed_count"] == 0


def test_batch_import_preview_reports_missing_invalid_and_duplicate_fasta(client, tmp_path: Path):
    login(client)
    valid = tmp_path / "NM-DUP.fasta"
    invalid = tmp_path / "NM-BAD.fasta"
    valid.write_text(">NM-DUP\nACGT\n", encoding="utf-8")
    invalid.write_text("ACGT without header\n", encoding="utf-8")
    client.post(
        "/api/database/local-import",
        data={
            "file": (io.BytesIO(valid.read_bytes()), "NM-DUP.fasta"),
            "payload": json.dumps({"sample_name": "NM-DUP", "library_scope": "personal"}),
        },
        content_type="multipart/form-data",
    )
    table = "\n".join(
        [
            "sample_name,final_fasta_path",
            f"NM-DUP,{valid}",
            "NM-MISSING,",
            f"NM-BAD,{invalid}",
        ]
    )

    response = client.post(
        "/api/database/batch-import/preview",
        data={"file": (io.BytesIO(table.encode("utf-8")), "samples.csv")},
        content_type="multipart/form-data",
    )

    payload = response.get_json()
    assert response.status_code == 200
    assert payload["summary"]["duplicate_count"] == 1
    assert payload["summary"]["missing_fasta_count"] == 1
    assert payload["summary"]["invalid_fasta_count"] == 1
    assert payload["summary"]["failed_count"] == 2
    assert "默认跳过" in payload["duplicate_policy"]


def test_batch_fasta_preview_reports_invalid_upload(client):
    login(client)

    response = client.post(
        "/api/database/batch-fasta-import/preview",
        data={"files": [(io.BytesIO(b"ACGT without header\n"), "NM-BAD.fasta")]},
        content_type="multipart/form-data",
    )

    payload = response.get_json()
    assert response.status_code == 200
    assert payload["summary"]["invalid_fasta_count"] == 1
    assert payload["items"][0]["status"] == "failed"


def test_analysis_result_and_review_package_are_consistent(client, app_module, tmp_path: Path):
    login(client)
    fasta = tmp_path / "NM-RESULT.fasta"
    fasta.write_text(">NM-RESULT\nACGTACGTACGT\n", encoding="utf-8")
    import_response = client.post(
        "/api/database/local-import",
        data={
            "file": (io.BytesIO(fasta.read_bytes()), "NM-RESULT.fasta"),
            "payload": json.dumps({"sample_name": "NM-RESULT", "genome_id": "G-NM-RESULT", "library_scope": "personal"}),
        },
        content_type="multipart/form-data",
    )
    record = import_response.get_json()["items"][0]
    output_dir = analysis_run_root(Path(app_module.app.config["DATA_ROOT_FOR_TESTS"]), record) / "fasta_only"
    sample_dir = output_dir / "fastq_analysis" / "NM-RESULT"
    sample_dir.mkdir(parents=True)
    (sample_dir / "NM-RESULT.fasum.tsv").write_text("sum_len\tnum_seqs\tN50\tGC(%)\n12\t1\t12\t50\n", encoding="utf-8")
    (sample_dir / "NM-RESULT_mlst.csv").write_text("NM-RESULT,abc,74,abcZ_1,adk_2\n", encoding="utf-8")
    (sample_dir / "NM-RESULT_serotype_result.tsv").write_text("SEROGROUP\tPorA\tFetA\nB\tP1.7\tF1-5\n", encoding="utf-8")
    (sample_dir / "NM-RESULT.neisseria_amr_calls.csv").write_text("status,gene,drug_class,drug,protein_change,evidence_strength\ncalled,penA,beta-lactam,penicillin,A12T,strong\n", encoding="utf-8")
    (sample_dir / "NM-RESULT.vfdb.tsv").write_text("基因名称\t覆盖度%\t一致性%\nopa\t98\t99\n", encoding="utf-8")
    (sample_dir / "NM-RESULT.mge_risk_summary.tsv").write_text("gene_type\tgene_name\trisk_level\nAMR\tpenA\thigh\n", encoding="utf-8")
    (sample_dir / "Assem_info.tsv").write_text("序列名称\t序列长度\ncontig1\t12\n", encoding="utf-8")
    log_path = output_dir / "sample_database_analysis.log"
    log_path.write_text("pipeline finished\n", encoding="utf-8")
    provenance_path = output_dir / "fasta_only_provenance.json"
    provenance_path.write_text(
        json.dumps(
            {
                "software_versions": {"mlst": {"version": "mlst 2.23.0"}},
                "signature_payload": {
                    "input_fasta": {"path": str(fasta), "sha256": "sha-test"},
                    "pubmlst_blast_index": {"path": "/missing/pubmlst", "exists": False},
                    "cgmlst_v3_profiles": {"path": "/missing/bigsdb.txt", "exists": False},
                },
            }
        ),
        encoding="utf-8",
    )
    metadata = [
        {"key": "analysis_status", "value": "completed"},
        {"key": "analysis_time", "value": "2026-07-08T00:00:00+00:00"},
        {"key": "analysis_output_dir", "value": str(output_dir)},
        {"key": "analysis_log_path", "value": str(log_path)},
        {"key": "analysis_provenance_path", "value": str(provenance_path)},
    ]
    PortalStore.from_project_root(Path(app_module.app.config["DATA_ROOT_FOR_TESTS"])).update_sample_library_record(
        record["sample_key"],
        custom_metadata_json=json.dumps(metadata),
    )

    result_response = client.get(f"/api/database/samples/{record['sample_key']}/analysis-result")
    result = result_response.get_json()

    assert result_response.status_code == 200
    assert result["metrics"]["mlst_st"] == "74"
    assert result["metrics"]["serogroup"] == "B"
    assert result["provenance"]["input_fasta_sha256"] == "sha-test"
    package_response = client.get(f"/api/database/samples/{record['sample_key']}/review-package")
    assert package_response.status_code == 200
    with zipfile.ZipFile(io.BytesIO(package_response.data)) as archive:
        names = set(archive.namelist())
        assert {
            "sample_summary.csv",
            "analysis_result.csv",
            "mlst_result.tsv",
            "resistance_mutation.tsv",
            "virulence_gene.tsv",
            "mge_result.tsv",
            "assembly_qc.tsv",
            "software_versions.txt",
            "database_versions.txt",
            "pipeline_log.txt",
            "failed_reason.txt",
            "input_fasta_md5.txt",
        } <= names
        assert "ST" in archive.read("mlst_result.tsv").decode("utf-8") or "st" in archive.read("mlst_result.tsv").decode("utf-8").lower()
        assert "penA" in archive.read("resistance_mutation.tsv").decode("utf-8")
        assert "opa" in archive.read("virulence_gene.tsv").decode("utf-8")
        assert "科研和监测分析" in archive.read("sample_summary.csv").decode("utf-8")
        assert "/missing/pubmlst" in archive.read("database_versions.txt").decode("utf-8")


def test_review_package_requires_authentication(client):
    response = client.get("/api/database/samples/does-not-exist/review-package")

    assert response.status_code == 401
