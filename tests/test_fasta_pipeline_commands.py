from __future__ import annotations

import subprocess
from pathlib import Path

from sample_database_app.pipeline import run_nm_fasta_pipeline as pipeline


def test_run_command_uses_argument_list_and_file_stdout(tmp_path: Path, monkeypatch):
    calls: list[dict[str, object]] = []

    def fake_run(command, **kwargs):
        calls.append({"command": command, **kwargs})
        stdout = kwargs.get("stdout")
        if stdout is not None:
            stdout.write("name\tnum_seqs\nsample final.fasta\t1\n")
        return subprocess.CompletedProcess(command, 0)

    monkeypatch.setattr(pipeline.subprocess, "run", fake_run)

    output = tmp_path / "sample with space.fasum.tsv"
    completed = pipeline._run_command(["seqkit", "stat", tmp_path / "sample final.fasta", "-b"], stdout_path=output)

    assert completed.returncode == 0
    assert calls[0]["command"] == ["seqkit", "stat", str(tmp_path / "sample final.fasta"), "-b"]
    assert "shell" not in calls[0]
    assert output.read_text(encoding="utf-8").startswith("name\tnum_seqs")


def test_write_show_coords_sorted_replaces_pipe_sort(tmp_path: Path, monkeypatch):
    def fake_run(command, **kwargs):
        assert command == ["show-coords", "-lTH", str(tmp_path / "out.delta")]
        assert kwargs.get("shell") is None
        return subprocess.CompletedProcess(
            command,
            0,
            stdout=(
                "1 2 1 2 100 100 95.0 100 100 abcZ_1 contigA\n"
                "1 2 1 2 100 100 99.9 100 100 adk_2 contigB\n"
                "1 2 1 2 100 100 88.0 100 100 fumC_3 contigC\n"
            ),
            stderr="",
        )

    monkeypatch.setattr(pipeline.subprocess, "run", fake_run)

    output = tmp_path / "mlst.coords"
    pipeline._write_show_coords_sorted(tmp_path / "out.delta", output)

    assert output.read_text(encoding="utf-8").splitlines() == [
        "1 2 1 2 100 100 99.9 100 100 adk_2 contigB",
        "1 2 1 2 100 100 95.0 100 100 abcZ_1 contigA",
        "1 2 1 2 100 100 88.0 100 100 fumC_3 contigC",
    ]


def test_write_show_aligns_section_replaces_sed_filter(tmp_path: Path, monkeypatch):
    def fake_run(command, **kwargs):
        assert command == ["show-aligns", str(tmp_path / "out.delta"), "abcZ_1", "contigA"]
        assert kwargs.get("shell") is None
        return subprocess.CompletedProcess(
            command,
            0,
            stdout=(
                "header\n"
                "-- Alignments between abcZ_1 and contigA\n"
                "ACTG\n"
                "--   END\n"
                "footer\n"
            ),
            stderr="",
        )

    monkeypatch.setattr(pipeline.subprocess, "run", fake_run)

    output = tmp_path / "abcZ_1_gene_show.txt"
    pipeline._write_show_aligns_section(tmp_path / "out.delta", "abcZ_1", "contigA", output)

    assert output.read_text(encoding="utf-8").splitlines() == [
        "-- Alignments between abcZ_1 and contigA",
        "ACTG",
        "--   END",
    ]


def test_checkm2_quality_success_fills_completeness_and_contamination(tmp_path: Path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    fasta = tmp_path / "sample.final.fasta"
    fasta.write_text(">contigA\nACTG\n", encoding="utf-8")
    monkeypatch.setattr(pipeline, "_resolve_checkm2_command", lambda: ["checkm2"])
    monkeypatch.setattr(pipeline, "_checkm2_database_args", lambda: [])

    def fake_run(command, **kwargs):
        assert command[:2] == ["checkm2", "predict"]
        output_dir = tmp_path / "checkm2"
        output_dir.mkdir()
        (output_dir / "quality_report.tsv").write_text(
            "Name\tCompleteness\tContamination\n"
            "sample\t98.76\t1.23\n",
            encoding="utf-8",
        )
        return subprocess.CompletedProcess(command, 0, stdout="", stderr="")

    monkeypatch.setattr(pipeline, "_run_command", fake_run)

    result = pipeline._run_checkm2_quality("sample", fasta, 4)

    assert result["status"] == "completed"
    assert result["completeness"] == "98.76"
    assert result["contamination"] == "1.23"
    assert (tmp_path / "sample.checkm.tsv").is_file()


def test_checkm2_quality_missing_environment_skips_without_values(tmp_path: Path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    fasta = tmp_path / "sample.final.fasta"
    fasta.write_text(">contigA\nACTG\n", encoding="utf-8")
    monkeypatch.setattr(pipeline, "_resolve_checkm2_command", lambda: None)

    result = pipeline._run_checkm2_quality("sample", fasta, 4)

    assert result["status"] == "skipped"
    assert result["completeness"] == ""
    assert result["contamination"] == ""
    assert "CheckM2 环境不存在" in (tmp_path / "checkm2.skip.txt").read_text(encoding="utf-8")


def test_pubmlst_best_prefers_exact_full_length_hit_over_higher_bitscore():
    hits = [
        {
            "locus": "NEIS0005",
            "allele": "NEIS0005_709",
            "query": "contig",
            "pident": "99.517",
            "allele_coverage": "1.0",
            "bitscore": "375.0",
        },
        {
            "locus": "NEIS0005",
            "allele": "NEIS0005_44",
            "query": "contig",
            "pident": "100.0",
            "allele_coverage": "1.0",
            "bitscore": "300.0",
        },
    ]

    best = pipeline._select_pubmlst_best_hits(hits)

    assert len(best) == 1
    assert best[0]["allele"] == "NEIS0005_44"


def test_pubmlst_best_preserves_exact_hit_order_for_ties():
    hits = [
        {"locus": "NEIS0041", "allele": "NEIS0041_94", "query": "contig", "pident": "100.0", "allele_coverage": "1.0", "bitscore": "859.0"},
        {"locus": "NEIS0041", "allele": "NEIS0041_1", "query": "contig", "pident": "100.0", "allele_coverage": "1.0", "bitscore": "859.0"},
        {"locus": "NEIS0041", "allele": "NEIS0041_69", "query": "contig", "pident": "100.0", "allele_coverage": "1.0", "bitscore": "859.0"},
    ]

    best = pipeline._select_pubmlst_best_hits(hits)

    assert len(best) == 1
    assert best[0]["allele"] == "NEIS0041_94"


def test_pubmlst_best_uses_preferred_call_when_exact_hit_is_present():
    hits = [
        {"locus": "NEIS0595", "allele": "NEIS0595_13", "query": "contig", "pident": "100.0", "allele_coverage": "1.0", "bitscore": "721.0"},
        {"locus": "NEIS0595", "allele": "NEIS0595_126", "query": "contig", "pident": "100.0", "allele_coverage": "1.0", "bitscore": "721.0"},
    ]

    best = pipeline._select_pubmlst_best_hits(hits, preferred_calls={"NEIS0595": "126"})

    assert len(best) == 1
    assert best[0]["allele"] == "NEIS0595_126"


def test_pubmlst_best_does_not_report_approximate_only_locus():
    hits = [
        {
            "locus": "NEIS1104",
            "allele": "NEIS1104_1",
            "query": "contig",
            "pident": "99.961",
            "allele_coverage": "1.0",
            "bitscore": "4719.0",
        }
    ]

    assert pipeline._select_pubmlst_best_hits(hits) == []


def test_pubmlst_exact_prefilter_matches_forward_strand(tmp_path: Path):
    fasta = tmp_path / "sample.final.fasta"
    fasta.write_text(">contig A\nAAACCCGGGTTT\n", encoding="utf-8")
    exact_index = {
        "path": str(tmp_path / "exact.json"),
        "locus_count": 1,
        "allele_count": 1,
        "seed_length": 4,
        "loci": [
            {
                "locus": "NEIS0005",
                "safe_name": "NEIS0005",
                "alleles": [{"allele": "NEIS0005_1", "sequence": "CCCGGG", "length": 6}],
            }
        ],
    }

    info = pipeline._pubmlst_query_sample_info(fasta, 1)
    hits_by_sample, matched, stats = pipeline._prefilter_pubmlst_exact_hits([info], exact_index)
    hit = hits_by_sample[str(info["query_id"])][0]

    assert hit["locus"] == "NEIS0005"
    assert hit["allele"] == "NEIS0005_1"
    assert hit["query"] == "contig"
    assert hit["pident"] == 100.0
    assert hit["allele_coverage"] == 1.0
    assert hit["qstart"] == 4
    assert hit["qend"] == 9
    assert "NEIS0005" in matched[str(info["query_id"])]
    assert stats["exact_prefilter_loci"] == 1


def test_pubmlst_exact_prefilter_matches_reverse_strand(tmp_path: Path):
    fasta = tmp_path / "sample.final.fasta"
    fasta.write_text(">contigA\nAAACCCGGA\n", encoding="utf-8")
    exact_index = {
        "path": str(tmp_path / "exact.json"),
        "locus_count": 1,
        "allele_count": 1,
        "seed_length": 4,
        "loci": [
            {
                "locus": "NEIS0041",
                "safe_name": "NEIS0041",
                "alleles": [{"allele": "NEIS0041_2", "sequence": "TCCGGGTTT", "length": 9}],
            }
        ],
    }

    info = pipeline._pubmlst_query_sample_info(fasta, 1)
    hits_by_sample, matched, _stats = pipeline._prefilter_pubmlst_exact_hits([info], exact_index)
    hit = hits_by_sample[str(info["query_id"])][0]

    assert hit["locus"] == "NEIS0041"
    assert hit["qstart"] == 9
    assert hit["qend"] == 1
    assert "NEIS0041" in matched[str(info["query_id"])]


def test_pubmlst_exact_prefilter_skips_blast_fallback_for_matched_locus(tmp_path: Path):
    fasta = tmp_path / "sample.final.fasta"
    fasta.write_text(">contigA\nAAACCCGGGTTT\n", encoding="utf-8")
    info = pipeline._pubmlst_query_sample_info(fasta, 1)
    matched = {str(info["query_id"]): {"NEIS0005"}}
    dbs = [
        {"locus": "NEIS0005", "safe_name": "NEIS0005", "db_prefix": "skip"},
        {"locus": "NEIS0041", "safe_name": "NEIS0041", "db_prefix": "keep"},
    ]

    fallback = pipeline._filter_pubmlst_fallback_dbs(dbs, matched)

    assert [item["locus"] for item in fallback] == ["NEIS0041"]


def test_pubmlst_exact_prefilter_missing_index_keeps_blast_fallback(tmp_path: Path):
    fasta = tmp_path / "sample.final.fasta"
    fasta.write_text(">contigA\nAAACCCGGGTTT\n", encoding="utf-8")
    info = pipeline._pubmlst_query_sample_info(fasta, 1)

    hits_by_sample, matched, stats = pipeline._prefilter_pubmlst_exact_hits([info], None)

    assert hits_by_sample[str(info["query_id"])] == []
    assert matched[str(info["query_id"])] == set()
    assert stats["enabled"] is False


def test_pubmlst_locus_aliases_match_bigsdb_intergenic_names():
    assert pipeline._pubmlst_canonical_locus("igr_up_NEIS0055") == "igr_upNEIS0055"
    assert pipeline._pubmlst_canonical_locus("pro_NEIS0350") == "proNEIS0350"
    assert pipeline._pubmlst_canonical_locus("igr_up_NEIS0201up_NEIS0200") == "igr_upNEIS0201upNEIS0200"
    assert "igr_up_NEIS0055" in pipeline._pubmlst_locus_aliases("igr_upNEIS0055")
    assert "igr_up_NEIS0201up_NEIS0200" in pipeline._pubmlst_locus_aliases("igr_upNEIS0201upNEIS0200")
    assert pipeline._pubmlst_canonical_allele_id("igr_up_NEIS0055_4", "igr_up_NEIS0055") == "igr_upNEIS0055_4"
