from __future__ import annotations

from pathlib import Path

from sample_database_app.sample_library_manager import SampleLibraryManager


def test_collect_pipeline_result_reads_sequence_only_gene_columns(tmp_path: Path):
    output_dir = tmp_path / "fasta_only"
    output_dir.mkdir()
    (output_dir / "sample.vfdb.tsv").write_text(
        "SEQUENCE\t%COVERAGE\t%IDENTITY\n"
        "ctrA\t99.0\t98.5\n"
        "porA\t100.0\t99.1\n",
        encoding="utf-8",
    )
    (output_dir / "sample.card.tsv").write_text(
        "SEQUENCE\t%COVERAGE\t%IDENTITY\n"
        "penA\t96.0\t97.2\n"
        "mtrR\t93.5\t95.0\n",
        encoding="utf-8",
    )

    manager = SampleLibraryManager.__new__(SampleLibraryManager)
    result = manager._collect_pipeline_result(output_dir)

    assert result["virulence_count"] == 2
    assert result["virulence_gene_hits"] == "ctrA、porA"
    assert result["virulence_gene_hits_json"] == ["ctrA", "porA"]
    assert result["resistance_count"] == 2
    assert result["resistance_gene_hits"] == "penA、mtrR"
    assert result["resistance_gene_hits_json"] == ["penA", "mtrR"]


def test_collect_pipeline_result_reads_named_amr_and_virulence_columns(tmp_path: Path):
    output_dir = tmp_path / "fasta_only"
    output_dir.mkdir()
    (output_dir / "sample.virulence.csv").write_text(
        "Virulence Gene,Present\n"
        "fHbp,yes\n"
        "nhba,yes\n",
        encoding="utf-8",
    )
    (output_dir / "sample.staramr.csv").write_text(
        "AMR Gene,Present\n"
        "rpoB,yes\n"
        "gyrA,yes\n",
        encoding="utf-8",
    )

    manager = SampleLibraryManager.__new__(SampleLibraryManager)
    result = manager._collect_pipeline_result(output_dir)

    assert result["virulence_gene_hits_json"] == ["fHbp", "nhba"]
    assert result["resistance_gene_hits_json"] == ["rpoB", "gyrA"]
