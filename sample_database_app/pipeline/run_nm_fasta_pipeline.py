#!/usr/bin/env python3
from __future__ import annotations

import argparse
import csv
import gzip
import hashlib
import json
import multiprocessing
import os
import re
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass
from pathlib import Path
from types import SimpleNamespace


PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_DATA_ROOT = Path(
    os.environ.get("SAMPLE_DB_DATA_ROOT", str(PROJECT_ROOT / "sample_database_app" / "data"))
).expanduser()
_LEGACY_DELIVERY_ROOT = Path("/Users/wuhhh/Desktop/徐老师/代码/metagenomic/delivery/neisseria_meningitidis_pipeline")
DEFAULT_DELIVERY_ROOT = Path(
    os.environ.get(
        "NM_FASTA_DELIVERY_ROOT",
        str(_LEGACY_DELIVERY_ROOT if _LEGACY_DELIVERY_ROOT.is_dir() else "/opt/nm-portal/databases/neisseria_meningitidis_pipeline"),
    )
).expanduser()

DEFAULT_SPECIES = "Neisseria meningitidis"
DEFAULT_RUNFLOW = "功能注释,耐药与毒力,移动元件分析,mlst检验,血清型检验"
DEFAULT_RUNFLOW_NO_SEROTYPE = "功能注释,耐药与毒力,移动元件分析,mlst检验"
DEFAULT_METHOD = "fasta"
DEFAULT_ASM_TYPE = "fasta"
DEFAULT_GENOME_LEN = "2.2m"
DEFAULT_MIN_LEN = "500"
DEFAULT_MIN_Q = "10"
DEFAULT_RMHOST = "norm"
DEFAULT_ABUN = "1"
DEFAULT_RNA = "0"
DEFAULT_IFANNO = "Anno"
FASTA_SUFFIXES = (".fa", ".fasta", ".fna", ".fas", ".fa.gz", ".fasta.gz", ".fna.gz", ".fas.gz")
CORE_COMMANDS = (
    "seqkit",
    "prokka",
    "samtools",
    "bedtools",
    "abricate",
    "kraken2",
    "mlst",
    "dnadiff",
    "show-coords",
    "show-aligns",
    "blastn",
    "staramr",
    "snippy",
)
MGE_COMMANDS = ("diamond",)
FIXED_CONDA_BIN = Path(os.environ.get("NM_CONDA_BIN", "/opt/conda/bin/conda")).expanduser()
DEFAULT_PUBMLST_ALLELE_DIR = DEFAULT_DATA_ROOT / "pubmlst" / "neisseria_meningitidis_api" / "alleles"
DEFAULT_PUBMLST_BLAST_INDEX = DEFAULT_DATA_ROOT / "pubmlst" / "neisseria_meningitidis_api" / "blast" / "blast_db.json"
PUBMLST_BLAST_DB_DIR_NAME = "allele_dbs"
PUBMLST_EXACT_INDEX_NAME = "exact_allele_index.json"
PUBMLST_EXACT_INDEX_JSONL_NAME = "exact_allele_index.jsonl"
DEFAULT_NM_CGMLST_V3_PROFILES = PROJECT_ROOT / "bigsdb.txt"
DEFAULT_NM_AMR_SITE_TABLE = PROJECT_ROOT / "sample_database_app" / "NM_mutate" / "neisseria_meningitidis_snp_amr_associations_literature_updated.csv"
DEFAULT_NM_REF_FASTA = PROJECT_ROOT / "sample_database_app" / "data" / "reference" / "neisseria_meningitidis_ref.fna"
DEFAULT_CHECKM2_ENV = "checkm2"


@dataclass(frozen=True)
class FastaSample:
    name: str
    fasta: Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="本项目脑膜炎奈瑟菌 FASTA-only 流程：跳过前期数据处理，直接从组装 fasta 进入后续分析。"
    )
    parser.add_argument("-i", "--input", default="", help="输入 fasta 文件、fasta 目录，或 CSV/TSV 样本表")
    parser.add_argument("-o", "--output", required=True, help="输出目录")
    parser.add_argument("-t", "--thread", type=int, default=10, help="线程数")
    parser.add_argument("--delivery-root", default=str(DEFAULT_DELIVERY_ROOT), help="交付版流程目录")
    parser.add_argument("--skip-serotype", action="store_true", help="跳过血清型检验")
    parser.add_argument("--skip-amr-postprocess", action="store_true", help="跳过脑膜炎奈瑟菌耐药位点补充判读")
    parser.add_argument("--pubmlst-only", action="store_true", help="只刷新已有输出中的 PubMLST allele BLAST 结果")
    parser.add_argument("--target-loci", default="", help="仅刷新指定 PubMLST locus，多个 locus 用逗号分隔")
    parser.add_argument("--check-deps", action="store_true", help="只做轻量依赖检查，不启动流程")
    return parser.parse_args()


def _install_delivery_import_path(delivery_root: Path) -> None:
    root = delivery_root.expanduser().resolve()
    if not (root / "nm_pipeline").is_dir():
        raise FileNotFoundError(f"未找到交付版 nm_pipeline 目录: {root}")
    if str(root) not in sys.path:
        sys.path.insert(0, str(root))


def _safe_sample_name(raw: object, fallback: str) -> str:
    text = str(raw or "").strip() or fallback
    text = re.sub(r"\.(fa|fasta|fna|fas)(\.gz)?$", "", text, flags=re.IGNORECASE)
    text = re.sub(r"[^\w.-]+", "_", text, flags=re.UNICODE).strip("._")
    return text or fallback


def _sample_name_from_path(path: Path) -> str:
    name = path.name
    for suffix in FASTA_SUFFIXES:
        if name.lower().endswith(suffix):
            name = name[: -len(suffix)]
            break
    return _safe_sample_name(name, "sample1")


def _is_fasta_path(path: Path) -> bool:
    lower = path.name.lower()
    return any(lower.endswith(suffix) for suffix in FASTA_SUFFIXES)


def _open_text(path: Path):
    if path.name.lower().endswith(".gz"):
        return gzip.open(path, "rt", encoding="utf-8", errors="replace")
    return path.open("r", encoding="utf-8", errors="replace")


def normalize_fasta(source: Path, destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    wrote_sequence = False
    saw_header = False
    with _open_text(source) as handle, destination.open("w", encoding="utf-8") as out:
        for raw_line in handle:
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith(">"):
                saw_header = True
                out.write(line + "\n")
                continue
            if not saw_header:
                raise ValueError(f"不是合法 FASTA，首个序列前缺少 header: {source}")
            out.write(line + "\n")
            wrote_sequence = True
    if not wrote_sequence:
        raise ValueError(f"FASTA 中没有序列: {source}")


def _table_delimiter(path: Path) -> str:
    if path.suffix.lower() == ".csv":
        return ","
    return "\t"


def _pick(row: dict[str, str], keys: tuple[str, ...]) -> str:
    for key in keys:
        value = str(row.get(key) or "").strip()
        if value:
            return value
    return ""


def samples_from_table(path: Path) -> list[FastaSample]:
    samples: list[FastaSample] = []
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle, delimiter=_table_delimiter(path))
        for index, row in enumerate(reader, start=2):
            fasta_raw = _pick(row, ("final_fasta_path", "fasta", "FASTA", "三代数据"))
            if not fasta_raw:
                continue
            fasta_path = Path(fasta_raw).expanduser()
            name = _pick(row, ("sample_name", "样本名称", "sample", "Sample"))
            samples.append(FastaSample(_safe_sample_name(name, f"sample{index - 1}"), fasta_path))
    return samples


def discover_samples(input_path: Path) -> list[FastaSample]:
    resolved = input_path.expanduser().resolve()
    if resolved.is_dir():
        samples = [FastaSample(_sample_name_from_path(path), path) for path in sorted(resolved.iterdir()) if path.is_file() and _is_fasta_path(path)]
    elif resolved.is_file() and _is_fasta_path(resolved):
        samples = [FastaSample(_sample_name_from_path(resolved), resolved)]
    elif resolved.is_file() and resolved.suffix.lower() in {".csv", ".tsv", ".txt"}:
        samples = samples_from_table(resolved)
    else:
        raise ValueError(f"输入必须是 fasta 文件、fasta 目录或 CSV/TSV 样本表: {resolved}")

    if not samples:
        raise ValueError(f"未发现可分析的 fasta 样本: {resolved}")
    for sample in samples:
        if not sample.fasta.expanduser().is_file():
            raise FileNotFoundError(f"{sample.name} 的 fasta 文件不存在: {sample.fasta}")
    return samples


def _build_pipeline_args(args: argparse.Namespace) -> SimpleNamespace:
    delivery_root = Path(args.delivery_root).expanduser().resolve()
    return SimpleNamespace(
        input=str(Path(args.input).expanduser().resolve()),
        output=str(Path(args.output).expanduser().resolve()),
        inputtype="fasta",
        thread=int(args.thread),
        analysis_target="bacteria",
        minlongfilt=DEFAULT_MIN_LEN,
        Qfilt=DEFAULT_MIN_Q,
        fake_pip=0,
        method=DEFAULT_METHOD,
        long_type="",
        ref=str(delivery_root / "database" / "NMref" / "ref.fna"),
        gtf=str(delivery_root / "database" / "NMref" / "genomic.gff"),
        genome_len=DEFAULT_GENOME_LEN,
        asm_type=DEFAULT_ASM_TYPE,
        polish_times="0",
        polish_soft="",
        species=DEFAULT_SPECIES,
        ifanno=DEFAULT_IFANNO,
        ifAnno=DEFAULT_IFANNO,
        rmhost=DEFAULT_RMHOST,
        abun=DEFAULT_ABUN,
        rna=DEFAULT_RNA,
        barcodekit="none",
        runflow=DEFAULT_RUNFLOW_NO_SEROTYPE if args.skip_serotype else DEFAULT_RUNFLOW,
    )


def _write_plasflow_placeholder(finalfa: str | Path, output_path: str | Path) -> None:
    rows = ["contig_name\tlabel"]
    opener = gzip.open if str(finalfa).lower().endswith(".gz") else open
    with opener(finalfa, "rt", encoding="utf-8", errors="replace") as handle:
        for line in handle:
            if not line.startswith(">"):
                continue
            contig = line[1:].strip()
            if contig:
                rows.append(f"{contig}\tchromosome")
    Path(output_path).write_text("\n".join(rows) + "\n", encoding="utf-8")


def _run_command(
    command: list[str | Path],
    *,
    stdout_path: Path | None = None,
    append: bool = False,
    log_handle=None,
    env: dict[str, str] | None = None,
) -> subprocess.CompletedProcess[str]:
    normalized = [str(item) for item in command]
    stdout_target = None
    close_stdout = False
    try:
        if stdout_path is not None:
            stdout_path.parent.mkdir(parents=True, exist_ok=True)
            stdout_target = stdout_path.open("a" if append else "w", encoding="utf-8")
            close_stdout = True
        elif log_handle is not None:
            stdout_target = log_handle
        completed = subprocess.run(
            normalized,
            text=True,
            stdout=stdout_target if stdout_target is not None else subprocess.PIPE,
            stderr=log_handle if log_handle is not None else subprocess.PIPE,
            env=env,
        )
    finally:
        if close_stdout and stdout_target is not None:
            stdout_target.close()
    return completed


def _run_command_stdout(command: list[str | Path], *, log_handle=None) -> str:
    completed = subprocess.run([str(item) for item in command], text=True, capture_output=True)
    if log_handle is not None:
        if completed.stdout:
            log_handle.write(completed.stdout)
        if completed.stderr:
            log_handle.write(completed.stderr)
    return completed.stdout or ""


def _env_flag_enabled(name: str, default: bool = True) -> bool:
    raw = os.environ.get(name)
    if raw is None:
        return default
    return str(raw).strip().lower() not in {"0", "false", "no", "off", "skip", "disabled"}


def _existing_file(path_text: str) -> Path | None:
    path = Path(path_text).expanduser()
    return path if path.is_file() else None


def _resolve_checkm2_command() -> list[str] | None:
    if not _env_flag_enabled("NM_CHECKM2_ENABLED", True):
        return None

    explicit = str(os.environ.get("NM_CHECKM2_BIN") or "").strip()
    if explicit:
        path = _existing_file(explicit)
        if path:
            return [str(path)]
        return None

    prefix = str(os.environ.get("NM_CHECKM2_PREFIX") or "").strip()
    env_name = str(os.environ.get("NM_CHECKM2_ENV") or DEFAULT_CHECKM2_ENV).strip() or DEFAULT_CHECKM2_ENV
    conda_root = str(os.environ.get("NM_CONDA_ROOT") or "").strip()
    prefix_candidates = []
    if prefix:
        prefix_candidates.append(Path(prefix).expanduser())
    if conda_root:
        prefix_candidates.append(Path(conda_root).expanduser() / "envs" / env_name)
    for candidate in prefix_candidates:
        binary = candidate / "bin" / "checkm2"
        if binary.is_file():
            return [str(binary)]

    discovered = shutil.which("checkm2")
    if discovered:
        return [discovered]

    runner_candidates = [
        str(os.environ.get("NM_MICROMAMBA_BIN") or "").strip(),
        str(os.environ.get("NM_CONDA_BIN") or "").strip(),
        str(FIXED_CONDA_BIN if FIXED_CONDA_BIN.is_file() else ""),
        shutil.which("micromamba") or "",
        shutil.which("conda") or "",
        shutil.which("mamba") or "",
    ]
    for runner_text in runner_candidates:
        if not runner_text:
            continue
        runner = Path(runner_text).expanduser()
        if runner.is_file():
            return [str(runner), "run", "-n", env_name, "checkm2"]
    return None


def _checkm2_env(command_prefix: list[str]) -> dict[str, str]:
    env = os.environ.copy()
    path_parts: list[str] = []
    first = Path(str(command_prefix[0])).expanduser() if command_prefix else Path()
    if first.name == "checkm2" and first.parent.is_dir():
        path_parts.append(str(first.parent))
    prefix = str(os.environ.get("NM_CHECKM2_PREFIX") or "").strip()
    if prefix:
        bin_dir = Path(prefix).expanduser() / "bin"
        if bin_dir.is_dir():
            path_parts.append(str(bin_dir))
    if path_parts:
        env["PATH"] = os.pathsep.join([*path_parts, env.get("PATH", "")])
    return env


def _checkm2_database_args() -> list[str]:
    db_text = str(os.environ.get("NM_CHECKM2_DB") or os.environ.get("CHECKM2DB") or "").strip()
    if not db_text:
        return []
    db_path = Path(db_text).expanduser()
    if not db_path.exists():
        return []
    return ["--database_path", str(db_path)]


def _parse_checkm2_quality_report(path: Path, sample_name: str) -> tuple[str, str]:
    if not path.is_file():
        return "", ""
    rows = []
    with path.open("r", encoding="utf-8-sig", errors="replace", newline="") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            rows.append({str(key or "").strip(): str(value or "").strip() for key, value in row.items()})
    if not rows:
        return "", ""
    normalized_sample = sample_name.lower()
    selected = next(
        (
            row for row in rows
            if str(row.get("Name") or row.get("name") or "").strip().lower() in {normalized_sample, f"{normalized_sample}.fna"}
        ),
        rows[0],
    )
    completeness = _pick(selected, ("Completeness", "completeness", "完整性"))
    contamination = _pick(selected, ("Contamination", "contamination", "污染率"))
    return completeness, contamination


def _write_checkm2_skip(path: Path, message: str, completed: subprocess.CompletedProcess[str] | None = None) -> None:
    lines = [message]
    if completed is not None:
        lines.append(f"returncode={completed.returncode}")
        if completed.stdout:
            lines.append("stdout:")
            lines.append(str(completed.stdout)[-4000:])
        if completed.stderr:
            lines.append("stderr:")
            lines.append(str(completed.stderr)[-4000:])
    path.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")


def _run_checkm2_quality(pre: str, finalfa: str | Path, threads: int) -> dict[str, str]:
    sample_bin_dir = Path(f"{pre}_bin_genome_out")
    sample_bin_dir.mkdir(exist_ok=True)
    shutil.copyfile(finalfa, sample_bin_dir / f"{pre}.fna")

    skip_path = Path("checkm2.skip.txt")
    log_path = Path("checkm2.log")
    output_dir = Path("checkm2")
    command_prefix = _resolve_checkm2_command()
    if not command_prefix:
        _write_checkm2_skip(skip_path, "CheckM2 环境不存在或 NM_CHECKM2_ENABLED=0，本步骤跳过。")
        return {"status": "skipped", "completeness": "", "contamination": "", "message": "checkm2 unavailable"}

    if output_dir.is_file():
        output_dir.unlink()
    elif output_dir.is_dir():
        shutil.rmtree(output_dir)

    command = [
        *command_prefix,
        "predict",
        "--threads",
        str(max(1, int(os.environ.get("NM_CHECKM2_THREADS") or threads or 1))),
        "--input",
        str(sample_bin_dir),
        "--output-directory",
        str(output_dir),
        *_checkm2_database_args(),
    ]
    if _env_flag_enabled("NM_CHECKM2_LOWMEM", True):
        command.append("--lowmem")
    with log_path.open("w", encoding="utf-8") as log_handle:
        log_handle.write("$ " + " ".join(command) + "\n")
        completed = _run_command(command, log_handle=log_handle, env=_checkm2_env(command_prefix))
    if completed.returncode != 0:
        _write_checkm2_skip(skip_path, "CheckM2 运行失败，本步骤跳过完整性/污染率回填。", completed)
        return {"status": "failed", "completeness": "", "contamination": "", "message": "checkm2 failed"}

    quality_report = output_dir / "quality_report.tsv"
    completeness, contamination = _parse_checkm2_quality_report(quality_report, pre)
    if not completeness or not contamination:
        _write_checkm2_skip(skip_path, "CheckM2 已运行但 quality_report.tsv 中没有可用完整性/污染率，本步骤跳过回填。", completed)
        return {"status": "empty", "completeness": "", "contamination": "", "message": "checkm2 empty report"}

    shutil.copyfile(quality_report, Path(f"{pre}.checkm.tsv"))
    return {
        "status": "completed",
        "completeness": completeness,
        "contamination": contamination,
        "message": "checkm2 completed",
        "quality_report": str(quality_report),
    }


def _write_show_coords_sorted(delta_path: Path, output_path: Path, *, log_handle=None) -> None:
    output = _run_command_stdout(["show-coords", "-lTH", delta_path], log_handle=log_handle)

    def sort_key(line: str) -> float:
        parts = line.split()
        if len(parts) < 7:
            return float("-inf")
        try:
            return float(parts[6])
        except ValueError:
            return float("-inf")

    lines = [line for line in output.splitlines() if line.strip()]
    lines.sort(key=sort_key, reverse=True)
    output_path.write_text(("\n".join(lines) + "\n") if lines else "", encoding="utf-8")


def _write_show_aligns_section(delta_path: Path, gene_name: str, seq_name: str, output_path: Path) -> None:
    output = _run_command_stdout(["show-aligns", delta_path, gene_name, seq_name])
    selected: list[str] = []
    collecting = False
    for line in output.splitlines():
        if "-- Alignments" in line:
            collecting = True
        if collecting:
            selected.append(line)
        if collecting and "--   END" in line:
            break
    output_path.write_text(("\n".join(selected) + "\n") if selected else "", encoding="utf-8")


def _install_fasta_only_compatibility(assembly_module) -> None:
    def enhance_plasmid_results_fasta_safe(finalfa, Pre, log_path="asb.log"):
        pd = assembly_module.pd
        placeholder = Path(f"{Pre}_plaspredict.tsv")
        if not placeholder.is_file():
            _write_plasflow_placeholder(finalfa, placeholder)
        with open(log_path, "a", encoding="utf-8") as logf:
            _run_command(["staramr", "search", finalfa, "-o", "staramr_result", "-n", "30"], log_handle=logf)

        plasmidfinder_path = Path("staramr_result") / "plasmidfinder.tsv"
        if plasmidfinder_path.is_file():
            plasmiddb = pd.read_table(plasmidfinder_path)
        else:
            plasmiddb = pd.DataFrame(columns=["Contig", "Plasmid"])
        rawindexname = plasmiddb.index.name
        if plasmiddb.shape[0] > 1 and "Contig" in plasmiddb.columns:
            plasmiddb = plasmiddb.groupby("Contig").apply(assembly_module._join_plasmid)
            plasmiddb.index.name = rawindexname

        plasflowdb = pd.read_table(placeholder)[["contig_name", "label"]]
        flyedb = pd.read_table("flye_output/assembly_info.txt")
        flyedb = flyedb.merge(plasflowdb, left_on="序列名称", right_on="contig_name").drop("contig_name", axis=1)
        if "Contig" in plasmiddb.columns:
            flyedb = flyedb.merge(plasmiddb, left_on="序列名称", right_on="Contig", how="left").drop("Contig", axis=1)
        elif not plasmiddb.empty:
            flyedb = flyedb.merge(plasmiddb, left_on="序列名称", right_index=True, how="left")
        flyedb = flyedb.rename(columns={"label": "基因组/质粒", "Plasmid": "质粒分型"})
        if "质粒分型" not in flyedb.columns:
            flyedb["质粒分型"] = "-"
        flyedb.fillna("-", inplace=True)
        flyedb.to_csv("tmp1.tsv", sep="\t", index=False)
        flyedb["序列长度"] = flyedb["序列长度"].astype("int")
        plasmidlist = flyedb.loc[
            (flyedb["基因组/质粒"].str.contains("plasmid")) | ((flyedb["质粒分型"] != "-") & (flyedb["序列长度"] < 1000000)),
            "序列名称",
        ].tolist()
        flyedb["占比"] = (flyedb["序列长度"] / flyedb["序列长度"].sum()).round(2)
        flyedb = flyedb[["序列名称", "序列长度", "平均深度", "是否成环", "基因组/质粒", "质粒分型", "占比"]]
        flyedb.to_csv("flye_output/assembly_info.txt", sep="\t", index=False)
        return flyedb, plasmidlist

    def export_plasmid_gbk_and_cgview_fasta_safe(Pre, plasmidlist):
        Path("cgview.log").write_text("FASTA-only 流程未配置 CGView，本步骤已跳过。\n", encoding="utf-8")

    def run_checkm_and_write_summary_fasta_safe(Pre, finalfa, threads, species, flyedb):
        pd = assembly_module.pd
        checkm2_result = _run_checkm2_quality(Pre, finalfa, threads)
        _run_command(["seqkit", "stat", finalfa, "-b", "-T", "-a"], stdout_path=Path(f"{Pre}.fasum.tsv"))
        fadb = pd.read_table(f"{Pre}.fasum.tsv")
        assdict = {
            "Contig数量": fadb["num_seqs"].tolist()[0],
            "N50长度": fadb["N50"].tolist()[0],
            "组装基因组长度": fadb["sum_len"].tolist()[0],
            "最长片段长度": fadb["max_len"].tolist()[0],
            "污染率": checkm2_result.get("contamination") or "-",
            "完整性": checkm2_result.get("completeness") or "-",
            "主基因组是否成环": "-",
        }
        assdb = pd.DataFrame(assdict, index=[0])
        assdb["样本名称"] = Pre
        assdb = assdb[["样本名称", "Contig数量", "N50长度", "最长片段长度", "主基因组是否成环", "污染率", "完整性"]]
        assdb["主基因组是否成环"] = flyedb["是否成环"].tolist()[0]
        assdb.to_csv(f"{Pre}.assemble.result.tsv", sep="\t", index=False)

    assembly_module.enhance_plasmid_results = enhance_plasmid_results_fasta_safe
    assembly_module.export_plasmid_gbk_and_cgview = export_plasmid_gbk_and_cgview_fasta_safe
    assembly_module.run_checkm_and_write_summary = run_checkm_and_write_summary_fasta_safe


def _install_strain_typing_compatibility(strain_typing_module) -> None:
    def run_mlst_core_local(pre: str, requested_scheme: str | None):
        pd = strain_typing_module.pd
        scheme = strain_typing_module.NEISSERIA_MLST_SCHEME
        _run_command(["mlst", "--quiet", "--csv", f"{pre}.final.fasta"], stdout_path=Path(f"{pre}_mlst.csv"))
        mlst_gene = pd.read_table(f"{pre}_mlst.csv", sep=",", header=None) if os.path.isfile(f"{pre}_mlst.csv") else pd.DataFrame()
        if mlst_gene.empty or mlst_gene.shape[1] <= 4:
            _run_command(["mlst", "--scheme", scheme, "--quiet", "--csv", f"{pre}.final.fasta"], stdout_path=Path(f"{pre}_mlst.csv"))
            mlst_gene = pd.read_table(f"{pre}_mlst.csv", sep=",", header=None) if os.path.isfile(f"{pre}_mlst.csv") else pd.DataFrame()

        if mlst_gene.empty or mlst_gene.shape[1] < 3:
            strain_typing_module._write_placeholder_mlst(pre, scheme)
            strain_typing_module._update_checkm_with_mlst(pre, scheme)
            return scheme, "Unknown"

        mlst_species = str(mlst_gene.iloc[0, 1] or scheme)
        mlst_st = str(mlst_gene.iloc[0, 2] or "Unknown")

        if os.path.isfile("mlst_all.fa"):
            os.remove("mlst_all.fa")
        allele_dir = Path(os.environ.get("NM_PUBMLST_ALLELE_DIR", str(DEFAULT_PUBMLST_ALLELE_DIR))).expanduser()
        for item in mlst_gene.iloc[0, :].tolist():
            text = str(item)
            if "(" not in text or ")" not in text:
                continue
            gene = text.split("(")[0]
            gene_num = text.split("(")[1].split(")")[0]
            allele_fasta = allele_dir / f"{gene}.fasta"
            if not allele_fasta.is_file():
                allele_fasta = allele_dir / f"{gene}.tfa"
            if allele_fasta.is_file():
                _run_command(["seqkit", "grep", "-p", f"{gene}_{gene_num}", allele_fasta], stdout_path=Path("mlst_all.fa"), append=True)

        if os.path.isfile("mlst_all.fa") and os.path.getsize("mlst_all.fa") > 0:
            with open("mlst.log", "w", encoding="utf-8") as mlst_log:
                _run_command(["dnadiff", "mlst_all.fa", f"{pre}.final.fasta"], log_handle=mlst_log)
                _write_show_coords_sorted(Path("out.delta"), Path("mlst.coords"), log_handle=mlst_log)

        if os.path.isfile("mlst.coords") and os.path.getsize("mlst.coords") > 0:
            stat = pd.read_table("mlst.coords", header=None)
            stat.columns = ["起始位置", "终止位置", "比对起始位置", "比对终止位置", "基因长度", "比对长度", "一致性%", "基因长度_2", "序列长度", "管家基因", "序列名称"]
            stat.insert(1, "管家基因序号", stat["管家基因"].astype(str).str.split("_").str[1].fillna("-"))
            stat["序列分型(ST)"] = mlst_st
            stat["物种信息"] = mlst_species
            stat = stat[[
                "管家基因",
                "管家基因序号",
                "起始位置",
                "终止位置",
                "序列名称",
                "比对起始位置",
                "比对终止位置",
                "基因长度",
                "比对长度",
                "一致性%",
                "序列分型(ST)",
                "物种信息",
            ]]
            stat.to_csv(f"{pre}.mlst_Stat.txt", sep="\t", index=False)
            for gene_name in stat["管家基因"].astype(str).tolist():
                seq_name = stat.loc[stat["管家基因"].astype(str) == gene_name, "序列名称"].astype(str).tolist()[0]
                _write_show_aligns_section(Path("out.delta"), gene_name, seq_name, Path(f"{gene_name}_gene_show.txt"))
        else:
            strain_typing_module._write_placeholder_mlst(pre, mlst_species)

        strain_typing_module._update_checkm_with_mlst(pre, mlst_species)
        print(mlst_species, pre)
        return mlst_species, mlst_st

    def serotype_nm_local(pre: str, threads: int | None = None):
        pd = strain_typing_module.pd
        thread_num = int(threads or 10)
        result_path = f"{pre}_serotype_result.tsv"
        from sample_database_app.pipeline.run_nm_serotype import (
            parse_serotype_summary,
            resolve_env_prefix_from_settings,
            run_meningotype,
            serotype_summary_has_error,
        )

        try:
            env_prefix = resolve_env_prefix_from_settings()
            returncode = run_meningotype(Path(f"{pre}.final.fasta").resolve(), Path(result_path).resolve(), env_prefix, thread_num)
            completed = subprocess.CompletedProcess([], returncode)
        except Exception as exc:
            Path(result_path).write_text(str(exc) + "\n", encoding="utf-8")
            completed = subprocess.CompletedProcess([], 1)
        if completed.returncode != 0 or not os.path.isfile(result_path) or os.path.getsize(result_path) == 0:
            pd.DataFrame(
                [{
                    "SAMPLE_ID": f"{pre}.final.fasta",
                    "SEROGROUP": "-",
                    "ctrA": "-",
                    "MLST": "-",
                    "PorA": "-",
                    "FetA": "-",
                    "PorB": "-",
                    "fHbp": "-",
                    "NHBA": "-",
                    "NadA": "-",
                    "BAST": "-",
                    "注释": "meningotype 未生成结果",
                }]
            ).to_csv(result_path, sep="\t", index=False)
            return "-"

        raw = pd.DataFrame([parse_serotype_summary(Path(result_path))]).fillna("-")
        if raw.empty or not any(column in raw.columns for column in ("SEROGROUP", "血清型", "serotype", "serogroup")):
            raw = pd.read_table(result_path, sep="\t").fillna("-")
        if serotype_summary_has_error({column: str(raw.iloc[0].get(column) or "-") for column in raw.columns} if not raw.empty else {}):
            pd.DataFrame(
                [{
                    "SAMPLE_ID": f"{pre}.final.fasta",
                    "SEROGROUP": "-",
                    "ctrA": "-",
                    "MLST": "-",
                    "PorA": "-",
                    "FetA": "-",
                    "PorB": "-",
                    "fHbp": "-",
                    "NHBA": "-",
                    "NadA": "-",
                    "BAST": "-",
                    "注释": "meningotype 返回错误",
                }]
            ).to_csv(result_path, sep="\t", index=False)
            return "-"
        if "SEROGROUP" in raw.columns:
            current_serogroup = strain_typing_module._first_nonempty_value(raw, ["SEROGROUP"], default="-")
            if current_serogroup == "-":
                capsule_markers = {
                    "sacB": "A",
                    "synD": "B",
                    "siaD/synD": "B",
                    "siaD_synD": "B",
                    "synE": "C",
                    "synG": "W",
                    "xcbB": "X",
                    "synF": "Y",
                }
                vfdb_path = Path(f"{pre}.vfdb.tsv")
                if vfdb_path.is_file() and vfdb_path.stat().st_size > 0:
                    vfdb = pd.read_table(vfdb_path, sep="\t").fillna("-")
                    genes = set(vfdb.get("基因名称", pd.Series(dtype=str)).astype(str))
                    for marker, serogroup in capsule_markers.items():
                        if marker in genes:
                            raw["SEROGROUP"] = serogroup
                            raw.to_csv(result_path, sep="\t", index=False)
                            break
        if "MLST" in raw.columns:
            mlst_stat_path = Path(f"{pre}.mlst_Stat.txt")
            if mlst_stat_path.is_file() and mlst_stat_path.stat().st_size > 0:
                mlst_stat = pd.read_table(mlst_stat_path, sep="\t").fillna("-")
                mlst_st = strain_typing_module._first_nonempty_value(mlst_stat, ["序列分型(ST)", "ST"], default="-")
                if mlst_st != "-":
                    raw["MLST"] = mlst_st
                    raw.to_csv(result_path, sep="\t", index=False)
        return strain_typing_module._first_nonempty_value(
            raw,
            ["SEROGROUP", "血清型", "亚型预测", "serotype", "serogroup", "prediction", "result", "type"],
            default="-",
        )

    strain_typing_module._run_mlst_core = run_mlst_core_local
    strain_typing_module.serotype_nm = serotype_nm_local


def _write_fixed_taxonomy_placeholders(pre: str) -> None:
    final_fasta = Path(f"{pre}.final.fasta")
    contigs: list[str] = []
    if final_fasta.is_file():
        with final_fasta.open("r", encoding="utf-8", errors="replace") as handle:
            for line in handle:
                if not line.startswith(">"):
                    continue
                header = line[1:].strip()
                if header:
                    contigs.append(header)
                    first_token = header.split()[0]
                    if first_token != header:
                        contigs.append(first_token)
    if not contigs:
        contigs = [pre]

    taxid = "487"
    species = DEFAULT_SPECIES
    Path(f"{pre}_assem.kraken2.txt").write_text(f"100.00\t1\t1\t{taxid}\t{species}\n", encoding="utf-8")
    rows = [f"C\t{contig}\t{taxid}\t0\t{taxid}:1" for contig in dict.fromkeys(contigs)]
    Path(f"{pre}_assem.txt").write_text("\n".join(rows) + "\n", encoding="utf-8")

    assembly_info = Path("flye_output") / "assembly_info.txt"
    if assembly_info.is_file():
        lines = assembly_info.read_text(encoding="utf-8", errors="replace").splitlines()
        normalized = []
        for index, line in enumerate(lines):
            if index == 0 or not line.strip():
                normalized.append(line)
                continue
            fields = line.split("\t")
            if fields:
                fields[0] = fields[0].split()[0]
            normalized.append("\t".join(fields))
        assembly_info.write_text("\n".join(normalized) + "\n", encoding="utf-8")


def _install_annotation_compatibility(annotation_module) -> None:
    original = annotation_module.assem_vfdr

    def assem_vfdr_fasta_safe(pre: str, inty: str = "fastq"):
        if inty == "fasta":
            _write_fixed_taxonomy_placeholders(pre)
        return original(pre, inty)

    annotation_module.assem_vfdr = assem_vfdr_fasta_safe


def _configure_runtime(pipeline_args: SimpleNamespace, cpu_count: int):
    import nm_pipeline.assembly as assembly_module
    import nm_pipeline.annotation as annotation_module
    import nm_pipeline.strain_typing as strain_typing_module
    from nm_pipeline.assembly import Annotate_func, asb_func
    from nm_pipeline.config import build_pipeline_config
    from nm_pipeline.context import RuntimeContext, set_runtime_context
    from nm_pipeline.envlog import write_env_log
    from nm_pipeline.genomad_mge import AnnoEle
    from nm_pipeline.strain_typing import mlst_only, mlst_serotype, serotype_only
    from nm_pipeline.taxonomy import kk2
    from nm_pipeline.workflow import register_workflow_callbacks

    _install_fasta_only_compatibility(assembly_module)
    _install_annotation_compatibility(annotation_module)
    _install_strain_typing_compatibility(strain_typing_module)
    AnnoFun = annotation_module.AnnoFun
    VFDR = annotation_module.VFDR
    pipeline_config = build_pipeline_config(pipeline_args, cpu_count)
    set_runtime_context(
        RuntimeContext(
            ofn=pipeline_config.ofn,
            runflow=pipeline_config.runflow,
            method=pipeline_config.method,
            rmhost=pipeline_config.rmhost,
            tspeabun=pipeline_config.tspeabun,
            nt=pipeline_config.nt,
            krdb=pipeline_config.krdb,
            wkdir=pipeline_config.ofn,
            long_type=pipeline_config.long_type,
            analysis_target=pipeline_config.analysis_target,
            species=pipeline_config.species,
            genome_len=pipeline_config.genome_len,
            ref=pipeline_config.ref,
            gtf=pipeline_config.gtf,
            vfmeta=pipeline_config.vfmeta,
            resources=pipeline_config.resources,
        )
    )
    register_workflow_callbacks(
        asb_func=asb_func,
        Annotate_func=Annotate_func,
        kk2=kk2,
        AnnoFun=AnnoFun,
        AnnoEle=AnnoEle,
        VFDR=VFDR,
        mlst_only=mlst_only,
        serotype_only=serotype_only,
        mlst_serotype=mlst_serotype,
    )
    write_env_log(argv=pipeline_args, pipeline_config=pipeline_config)
    return pipeline_config


def _conda_available() -> bool:
    if shutil.which("conda") is not None or FIXED_CONDA_BIN.is_file():
        return True
    configured = str(os.environ.get("NM_MICROMAMBA_BIN") or "").strip()
    candidates = [configured, shutil.which("micromamba") or "", "/opt/nm-genome-database/bin/micromamba"]
    return any(candidate and Path(candidate).expanduser().is_file() for candidate in candidates)


def _check_delivery_resources(delivery_root: Path, *, skip_serotype: bool) -> list[str]:
    resource_specs = [
        ("META_VF_META_TABLE", delivery_root / "database" / "vfdb" / "VFs_meta.tsv"),
        ("META_CARD_SEQUENCES", delivery_root / "database" / "card" / "sequences"),
        ("NM_REF_FASTA", delivery_root / "database" / "NMref" / "ref.fna"),
        ("NM_REF_GFF", delivery_root / "database" / "NMref" / "genomic.gff"),
        ("NM_AMR_SITE_TABLE", DEFAULT_NM_AMR_SITE_TABLE if DEFAULT_NM_AMR_SITE_TABLE.is_file() else delivery_root / "database" / "NM_mutate" / "neisseria_meningitidis_snp_amr_associations_literature_updated.csv"),
    ]
    missing = []
    for env_name, default_path in resource_specs:
        path = Path(os.environ.get(env_name, str(default_path))).expanduser()
        if not path.exists():
            missing.append(f"资源不存在: {path}（可用 {env_name} 覆盖）")
    amr_checker = PROJECT_ROOT / "scripts" / "check_neisseria_meningitidis_amr_sites.py"
    if not amr_checker.is_file() and not (delivery_root / "scripts" / "check_neisseria_meningitidis_amr_sites.py").is_file():
        missing.append(f"资源不存在: {amr_checker} 或 {delivery_root / 'scripts' / 'check_neisseria_meningitidis_amr_sites.py'}")
    return missing


def check_fasta_only_deps(delivery_root: Path, *, skip_serotype: bool) -> list[str]:
    missing = [name for name in CORE_COMMANDS if shutil.which(name) is None]
    missing.extend([name for name in MGE_COMMANDS if shutil.which(name) is None])
    if not _conda_available():
        missing.append("conda")
    missing.extend(_check_delivery_resources(delivery_root, skip_serotype=skip_serotype))
    if not skip_serotype and not _conda_available():
        missing.append("conda env: meningotype")
    return missing


def prepare_output(output_dir: Path) -> Path:
    output_dir.mkdir(parents=True, exist_ok=True)
    analysis_root = output_dir / "fastq_analysis"
    analysis_root.mkdir(exist_ok=True)
    (analysis_root / "Samplelist.txt").write_text("", encoding="utf-8")
    return analysis_root


def run_samples(samples: list[FastaSample], pipeline_config) -> None:
    from nm_pipeline.context import update_runtime_context
    from nm_pipeline.workflow import main_process

    output_dir = Path(pipeline_config.ofn).resolve()
    analysis_root = prepare_output(output_dir)
    original_cwd = Path.cwd()
    try:
        for index, sample in enumerate(samples, start=1):
            sample_dir = analysis_root / sample.name
            sample_dir.mkdir(parents=True, exist_ok=True)
            with (analysis_root / "Samplelist.txt").open("a", encoding="utf-8") as handle:
                handle.write(f"{sample.name}\n")
            final_fasta = sample_dir / f"{sample.name}.final.fasta"
            normalize_fasta(sample.fasta.expanduser().resolve(), final_fasta)

            os.chdir(sample_dir)
            update_runtime_context(wkdir=str(sample_dir))
            main_process(
                str(final_fasta),
                0,
                0,
                int(pipeline_config.nt),
                DEFAULT_SPECIES,
                pipeline_config.mmethod,
                sample.name,
                pipeline_config.minl,
                pipeline_config.minQ,
                pipeline_config.asm_type,
                len(samples),
                index,
                pipeline_config.ptimes,
                pipeline_config.psoft,
                pipeline_config.rnalib,
                0,
                pipeline_config.ref,
                pipeline_config.gtf,
            )
            os.chdir(output_dir)
            update_runtime_context(wkdir=str(output_dir))
    finally:
        os.chdir(original_cwd)


def run_pubmlst_allele_blast(output_root: Path, threads: int, target_loci: list[str] | None = None) -> list[Path]:
    started = time.time()
    index_path = Path(os.environ.get("NM_PUBMLST_BLAST_INDEX", str(DEFAULT_PUBMLST_BLAST_INDEX))).expanduser()
    if not index_path.is_file():
        print(f"PubMLST allele BLAST 库索引不存在，跳过: {index_path}")
        return []
    try:
        index = json.loads(index_path.read_text(encoding="utf-8"))
    except Exception as exc:
        print(f"PubMLST allele BLAST 库索引无法读取，跳过: {exc}")
        return []
    dbs = [
        item for item in index.get("dbs", [])
        if isinstance(item, dict) and item.get("status") == "ready" and item.get("db_prefix")
    ]
    dbs = _relocate_pubmlst_db_prefixes(dbs, index_path)
    target_locus_set = {str(item or "").strip() for item in target_loci or [] if str(item or "").strip()}
    if target_locus_set:
        dbs = [
            item for item in dbs
            if str(item.get("locus") or item.get("safe_name") or "").strip() in target_locus_set
            or str(item.get("safe_name") or "").strip() in target_locus_set
        ]
    if not dbs:
        print("PubMLST allele BLAST 库为空或目标 locus 无 nucleotide 库，跳过。")
        return []
    blastn = os.environ.get("NM_BLASTN_BIN") or shutil.which("blastn") or "blastn"
    exact_index = _load_pubmlst_exact_index(index_path, dbs)
    preferred_calls = _load_pubmlst_preferred_calls()
    final_fastas = [
        path for path in sorted(output_root.rglob("*.final.fasta"))
        if "staramr_result" not in {part.lower() for part in path.parts}
    ]
    if not final_fastas:
        return []
    if len(final_fastas) == 1:
        outputs, stats = _blast_sample_against_pubmlst_dbs(
            final_fastas[0],
            dbs,
            blastn,
            threads,
            target_locus_set=target_locus_set,
            exact_index=exact_index,
            preferred_calls=preferred_calls,
        )
    else:
        outputs, stats = _blast_samples_against_pubmlst_dbs(
            final_fastas,
            dbs,
            blastn,
            threads,
            target_locus_set=target_locus_set,
            exact_index=exact_index,
            preferred_calls=preferred_calls,
        )
    stats["elapsed_seconds"] = round(time.time() - started, 3)
    _write_pubmlst_exact_prefilter_stats(output_root, stats)
    _print_pubmlst_exact_prefilter_stats(stats)
    return outputs


def _relocate_pubmlst_db_prefixes(dbs: list[dict[str, object]], index_path: Path) -> list[dict[str, object]]:
    allele_db_dir = index_path.resolve().parent / PUBMLST_BLAST_DB_DIR_NAME
    relocated: list[dict[str, object]] = []
    for item in dbs:
        prefix = Path(str(item.get("db_prefix") or "")).expanduser()
        if _blast_db_prefix_exists(prefix):
            relocated.append(item)
            continue
        fallback = allele_db_dir / prefix.name
        if _blast_db_prefix_exists(fallback):
            next_item = dict(item)
            next_item["db_prefix"] = str(fallback)
            relocated.append(next_item)
            continue
        relocated.append(item)
    return relocated


def _blast_db_prefix_exists(prefix: Path) -> bool:
    return any(prefix.with_suffix(suffix).is_file() for suffix in (".nin", ".nhr", ".nsq", ".nal", ".ndb"))


def _pubmlst_canonical_locus(raw_locus: object) -> str:
    locus = str(raw_locus or "").strip().lstrip("'")
    # BIGSdb reports some intergenic/promoter loci without the separator that
    # appears in local FASTA-safe names, e.g. igr_upNEIS0055 vs igr_up_NEIS0055.
    if locus.startswith(("igr_up", "igr_down", "pro_")):
        locus = re.sub(r"^(igr_(?:up|down))_+(NEIS\d+)", r"\1\2", locus)
        locus = re.sub(r"^pro_+(NEIS\d+)", r"pro\1", locus)
        locus = locus.replace("_NEIS", "NEIS")
    return locus


def _pubmlst_locus_aliases(raw_locus: object) -> set[str]:
    text = str(raw_locus or "").strip().lstrip("'")
    canonical = _pubmlst_canonical_locus(text)
    aliases = {text, canonical} - {""}
    for prefix in ("igr_up", "igr_down", "pro"):
        if canonical.startswith(prefix + "NEIS"):
            aliases.add(canonical.replace(prefix + "NEIS", prefix + "_NEIS", 1))
            aliases.add(canonical.replace("NEIS", "_NEIS"))
    return aliases


def _pubmlst_canonical_allele_id(raw_allele: object, raw_locus: object) -> str:
    allele = str(raw_allele or "").strip().lstrip("'")
    canonical_locus = _pubmlst_canonical_locus(raw_locus)
    for alias in sorted(_pubmlst_locus_aliases(raw_locus), key=len, reverse=True):
        prefix = f"{alias}_"
        if allele.startswith(prefix):
            return f"{canonical_locus}_{allele[len(prefix):]}"
    return allele


def _pubmlst_allele_number_for_locus(raw_allele: object, raw_locus: object) -> str:
    allele = _pubmlst_canonical_allele_id(raw_allele, raw_locus)
    locus = _pubmlst_canonical_locus(raw_locus)
    prefix = f"{locus}_"
    if allele.startswith(prefix):
        return allele[len(prefix):]
    return allele


def _load_pubmlst_preferred_calls() -> dict[str, str]:
    path_text = str(os.environ.get("NM_PUBMLST_PREFERRED_CALLS") or "").strip()
    if not path_text:
        return {}
    path = Path(path_text).expanduser()
    if not path.is_file():
        print(f"PubMLST preferred calls 文件不存在，忽略: {path}")
        return {}
    try:
        with path.open("r", encoding="utf-8-sig", newline="") as handle:
            reader = csv.DictReader(handle, delimiter="\t")
            calls: dict[str, str] = {}
            for row in reader:
                locus = _pubmlst_canonical_locus(row.get("Locus") or row.get("locus") or "")
                allele = str(row.get("Allele") or row.get("allele") or "").strip()
                if locus and allele and allele not in {"-", "N"}:
                    calls[locus] = _pubmlst_allele_number_for_locus(allele, locus)
            if calls:
                print(f"PubMLST preferred calls loaded: {len(calls)} loci from {path}")
            return calls
    except Exception as exc:
        print(f"PubMLST preferred calls 无法读取，忽略: {exc}")
        return {}


def _load_pubmlst_exact_index(index_path: Path, dbs: list[dict[str, object]]) -> dict[str, object] | None:
    exact_path = Path(
        os.environ.get("NM_PUBMLST_EXACT_INDEX")
        or str(index_path.resolve().parent / PUBMLST_EXACT_INDEX_NAME)
    ).expanduser()
    if not exact_path.is_file():
        return None
    try:
        payload = json.loads(exact_path.read_text(encoding="utf-8"))
    except Exception as exc:
        print(f"PubMLST exact allele index 无法读取，回退到 BLAST-only: {exc}")
        return None
    loci = payload.get("loci")
    jsonl_path = str(payload.get("jsonl_path") or "").strip()
    resolved_jsonl = (exact_path.parent / jsonl_path).resolve() if jsonl_path and not Path(jsonl_path).is_absolute() else Path(jsonl_path).expanduser()
    if not isinstance(loci, list) and not resolved_jsonl.is_file():
        print("PubMLST exact allele index 格式不正确，回退到 BLAST-only。")
        return None
    allowed = {
        alias
        for item in dbs
        if isinstance(item, dict)
        for alias in _pubmlst_locus_aliases(item.get("locus") or item.get("safe_name") or "")
    } | {
        alias
        for item in dbs
        if isinstance(item, dict)
        for alias in _pubmlst_locus_aliases(item.get("safe_name") or "")
    }
    if isinstance(loci, list) and any(isinstance(item, dict) and isinstance(item.get("alleles"), list) for item in loci):
        pass
    elif resolved_jsonl.is_file():
        sqlite_path = str(payload.get("sqlite_path") or "").strip()
        resolved_sqlite = (exact_path.parent / sqlite_path).resolve() if sqlite_path and not Path(sqlite_path).is_absolute() else Path(sqlite_path).expanduser()
        return {
            "path": str(exact_path),
            "jsonl_path": str(resolved_jsonl),
            "sqlite_path": str(resolved_sqlite) if resolved_sqlite.is_file() else "",
            "version": payload.get("version"),
            "seed_length": int(payload.get("seed_length") or 16),
            "locus_count": int(payload.get("locus_count") or 0),
            "allele_count": int(payload.get("allele_count") or 0),
            "allowed_loci": allowed,
        }
    filtered_loci: list[dict[str, object]] = []
    allele_count = 0
    for item in loci:
        if not isinstance(item, dict):
            continue
        locus = _pubmlst_canonical_locus(item.get("locus") or item.get("safe_name") or "")
        safe_name = str(item.get("safe_name") or locus).strip()
        if allowed and not (_pubmlst_locus_aliases(locus) | _pubmlst_locus_aliases(safe_name)) & allowed:
            continue
        alleles = [
            allele for allele in item.get("alleles", [])
            if isinstance(allele, dict)
            and (str(allele.get("sequence") or "").strip() or str(allele.get("sequence_hash") or "").strip())
        ]
        if not alleles:
            continue
        next_item = dict(item)
        next_item["alleles"] = alleles
        filtered_loci.append(next_item)
        allele_count += len(alleles)
    if not filtered_loci:
        return None
    return {
        "path": str(exact_path),
        "version": payload.get("version"),
        "seed_length": int(payload.get("seed_length") or 16),
        "loci": filtered_loci,
        "locus_count": len(filtered_loci),
        "allele_count": allele_count,
    }


def _pubmlst_max_workers(threads: int) -> int:
    cpu_count = os.cpu_count() or 1
    default_limit = min(max(1, int(threads or 1)), cpu_count, 16)
    raw_limit = str(os.environ.get("NM_PUBMLST_MAX_WORKERS") or "").strip()
    if not raw_limit:
        return default_limit
    try:
        return max(1, min(int(threads or 1), int(raw_limit)))
    except ValueError:
        return default_limit


def _pubmlst_db_locus_keys(db: dict[str, object]) -> set[str]:
    return _pubmlst_locus_aliases(db.get("locus") or "") | _pubmlst_locus_aliases(db.get("safe_name") or "")


def _filter_pubmlst_fallback_dbs(dbs: list[dict[str, object]], matched_loci_by_query_id: dict[str, set[str]]) -> list[dict[str, object]]:
    if not matched_loci_by_query_id:
        return list(dbs)
    fallback: list[dict[str, object]] = []
    for db in dbs:
        keys = _pubmlst_db_locus_keys(db)
        if not keys:
            fallback.append(db)
            continue
        if all(keys & matched for matched in matched_loci_by_query_id.values()):
            continue
        fallback.append(db)
    return fallback


def _read_pubmlst_query_sequences(final_fasta: Path) -> list[dict[str, object]]:
    records: list[dict[str, object]] = []
    current_header = ""
    sequence_parts: list[str] = []

    def flush() -> None:
        nonlocal current_header, sequence_parts
        if not current_header:
            sequence_parts = []
            return
        sequence = "".join(sequence_parts).replace(" ", "").replace("-", "").replace(".", "").upper()
        if sequence:
            records.append({"query": current_header, "sequence": sequence, "length": len(sequence)})
        current_header = ""
        sequence_parts = []

    with _open_text(final_fasta) as handle:
        for raw_line in handle:
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith(">"):
                flush()
                current_header = re.sub(r"[^A-Za-z0-9._-]+", "_", line[1:].strip().split()[0]).strip("._") or "contig"
            else:
                sequence_parts.append(line)
        flush()
    return records


_REVERSE_COMPLEMENT_TABLE = str.maketrans("ACGTRYSWKMBDHVNacgtryswkmbdhvn", "TGCAYRSWMKVHDBNtgcayrswmkvhdbn")


def _reverse_complement(sequence: str) -> str:
    return sequence.translate(_REVERSE_COMPLEMENT_TABLE)[::-1].upper()


def _pubmlst_exact_locus_allowed(locus: str, safe_name: str, target_locus_set: set[str] | None) -> bool:
    if not target_locus_set:
        return True
    aliases = _pubmlst_locus_aliases(locus) | _pubmlst_locus_aliases(safe_name)
    return bool(aliases & target_locus_set)


def _collect_pubmlst_sample_seeds(records: list[dict[str, object]], seed_length: int) -> set[str]:
    seeds: set[str] = set()
    seed_length = max(1, int(seed_length or 16))
    for record in records:
        sequence = str(record.get("sequence") or "")
        if len(sequence) < seed_length:
            continue
        for scan_sequence in (sequence, _reverse_complement(sequence)):
            for index in range(0, len(scan_sequence) - seed_length + 1):
                seeds.add(scan_sequence[index:index + seed_length])
    return seeds


def _iter_pubmlst_exact_index_alleles(exact_index: dict[str, object], target_locus_set: set[str] | None, sample_seeds: set[str] | None):
    allowed_loci = exact_index.get("allowed_loci") if isinstance(exact_index.get("allowed_loci"), set) else set()
    sqlite_path = str(exact_index.get("sqlite_path") or "")
    if sqlite_path and sample_seeds:
        try:
            conn = sqlite3.connect(sqlite_path)
            conn.execute("PRAGMA temp_store=MEMORY")
            conn.execute("CREATE TEMP TABLE sample_seeds(seed TEXT PRIMARY KEY)")
            conn.executemany("INSERT OR IGNORE INTO sample_seeds VALUES (?)", ((seed,) for seed in sample_seeds))
            query = (
                "SELECT a.seed,a.locus,a.safe_name,a.allele,a.length,a.sequence_hash "
                "FROM alleles a JOIN sample_seeds s ON a.seed=s.seed"
            )
            for seed, locus, safe_name, allele, length, sequence_hash in conn.execute(query):
                locus = _pubmlst_canonical_locus(locus or safe_name or "")
                safe_name = str(safe_name or locus).strip()
                if allowed_loci and not (_pubmlst_locus_aliases(locus) | _pubmlst_locus_aliases(safe_name)) & allowed_loci:
                    continue
                if not _pubmlst_exact_locus_allowed(locus, safe_name, target_locus_set):
                    continue
                yield locus, safe_name, {
                    "seed": str(seed or ""),
                    "locus": locus,
                    "safe_name": safe_name,
                    "allele": _pubmlst_canonical_allele_id(allele, locus),
                    "length": int(length or 0),
                    "sequence_hash": str(sequence_hash or ""),
                }
            conn.close()
        except sqlite3.Error:
            return
        return
    jsonl_path = str(exact_index.get("jsonl_path") or "")
    if jsonl_path:
        try:
            with Path(jsonl_path).open("r", encoding="utf-8") as handle:
                for raw_line in handle:
                    if not raw_line.strip():
                        continue
                    try:
                        item = json.loads(raw_line)
                    except json.JSONDecodeError:
                        continue
                    if not isinstance(item, dict):
                        continue
                    locus = _pubmlst_canonical_locus(item.get("locus") or item.get("safe_name") or "")
                    safe_name = str(item.get("safe_name") or locus).strip()
                    if allowed_loci and not (_pubmlst_locus_aliases(locus) | _pubmlst_locus_aliases(safe_name)) & allowed_loci:
                        continue
                    if not _pubmlst_exact_locus_allowed(locus, safe_name, target_locus_set):
                        continue
                    seed = str(item.get("seed") or "").strip().upper()
                    if sample_seeds is not None and seed not in sample_seeds:
                        continue
                    yield locus, safe_name, item
        except OSError:
            return
        return
    for locus_item in exact_index.get("loci", []):
        if not isinstance(locus_item, dict):
            continue
        locus = _pubmlst_canonical_locus(locus_item.get("locus") or locus_item.get("safe_name") or "")
        safe_name = str(locus_item.get("safe_name") or locus).strip()
        if not _pubmlst_exact_locus_allowed(locus, safe_name, target_locus_set):
            continue
        for item in locus_item.get("alleles", []):
            if not isinstance(item, dict):
                continue
            seed = str(item.get("seed") or item.get("sequence") or "").strip().upper()[: int(exact_index.get("seed_length") or 16)]
            if sample_seeds is not None and seed not in sample_seeds:
                continue
            yield locus, safe_name, item


def _build_pubmlst_exact_matcher(
    exact_index: dict[str, object] | None,
    target_locus_set: set[str] | None = None,
    sample_seeds: set[str] | None = None,
) -> dict[str, object] | None:
    if not exact_index:
        return None
    seed_length = max(1, int(exact_index.get("seed_length") or 16))
    seeds: dict[tuple[int, str], list[dict[str, object]]] = {}
    allele_count = 0
    for locus, safe_name, allele_item in _iter_pubmlst_exact_index_alleles(exact_index, target_locus_set, sample_seeds):
        sequence = str(allele_item.get("sequence") or "").strip().upper()
        stored_length = int(allele_item.get("length") or len(sequence) or 0)
        sequence_hash = str(allele_item.get("sequence_hash") or "").strip()
        seed = str(allele_item.get("seed") or "").strip().upper()
        if not sequence and (not seed or not sequence_hash or stored_length <= 0):
            continue
        length = len(sequence) if sequence else stored_length
        seed_len = min(seed_length, length)
        if not seed:
            seed = sequence[:seed_len]
        else:
            seed = seed[:seed_len]
        record = {
            "locus": locus,
            "safe_name": safe_name,
            "allele": _pubmlst_canonical_allele_id(allele_item.get("allele") or "", locus),
            "sequence": sequence,
            "length": length,
            "sequence_hash": sequence_hash or hashlib.sha256(sequence.encode("ascii", errors="ignore")).hexdigest(),
        }
        seeds.setdefault((seed_len, seed), []).append(record)
        allele_count += 1
    if not seeds:
        return None
    return {"seed_lengths": sorted({key[0] for key in seeds}, reverse=True), "seeds": seeds, "allele_count": allele_count}


def _prefilter_pubmlst_exact_hits(
    sample_infos: list[dict[str, object]],
    exact_index: dict[str, object] | None,
    target_locus_set: set[str] | None = None,
) -> tuple[dict[str, list[dict[str, object]]], dict[str, set[str]], dict[str, object]]:
    hits_by_query_id: dict[str, list[dict[str, object]]] = {str(info["query_id"]): [] for info in sample_infos}
    matched_loci_by_query_id: dict[str, set[str]] = {str(info["query_id"]): set() for info in sample_infos}
    stats: dict[str, object] = {
        "enabled": bool(exact_index),
        "index_path": str(exact_index.get("path") or "") if exact_index else "",
        "index_locus_count": int(exact_index.get("locus_count") or 0) if exact_index else 0,
        "index_allele_count": int(exact_index.get("allele_count") or 0) if exact_index else 0,
        "per_sample": {},
        "exact_prefilter_loci": 0,
        "exact_prefilter_sample_loci": 0,
        "exact_prefilter_hits": 0,
        "ambiguous_exact_loci": 0,
        "ambiguous_exact_hits": 0,
    }
    if not exact_index:
        return hits_by_query_id, matched_loci_by_query_id, stats
    index_seed_length = max(1, int(exact_index.get("seed_length") or 16))
    for info in sample_infos:
        query_id = str(info["query_id"])
        output_name = str(info.get("output_name") or query_id)
        seen: set[tuple[str, str, str, str, str]] = set()
        query_records = _read_pubmlst_query_sequences(Path(str(info["path"])))
        sample_seeds = _collect_pubmlst_sample_seeds(query_records, index_seed_length)
        matcher = _build_pubmlst_exact_matcher(exact_index, target_locus_set, sample_seeds)
        if not matcher:
            stats["per_sample"][output_name] = {
                "exact_prefilter_loci": 0,
                "exact_prefilter_hits": 0,
                "ambiguous_exact_loci": 0,
                "ambiguous_exact_hits": 0,
            }
            continue
        seed_lengths = list(matcher["seed_lengths"])
        seeds = matcher["seeds"]
        for record in query_records:
            query_name = str(record["query"])
            sequence = str(record["sequence"])
            query_length = int(record["length"])
            for strand, scan_sequence in (("+", sequence), ("-", _reverse_complement(sequence))):
                scan_length = len(scan_sequence)
                for seed_len in seed_lengths:
                    if scan_length < seed_len:
                        continue
                    for index in range(0, scan_length - seed_len + 1):
                        candidates = seeds.get((seed_len, scan_sequence[index:index + seed_len]))
                        if not candidates:
                            continue
                        for allele in candidates:
                            allele_length = int(allele["length"])
                            if index + allele_length > scan_length:
                                continue
                            allele_sequence = str(allele.get("sequence") or "")
                            window = scan_sequence[index:index + allele_length]
                            if allele_sequence:
                                if window != allele_sequence:
                                    continue
                            elif hashlib.sha256(window.encode("ascii", errors="ignore")).hexdigest() != str(allele.get("sequence_hash") or ""):
                                continue
                            if strand == "+":
                                qstart = index + 1
                                qend = index + allele_length
                            else:
                                qstart = query_length - index
                                qend = query_length - index - allele_length + 1
                            locus = _pubmlst_canonical_locus(allele["locus"])
                            allele_id = _pubmlst_canonical_allele_id(allele["allele"], locus)
                            key = (locus, allele_id, query_name, str(qstart), str(qend))
                            if key in seen:
                                continue
                            seen.add(key)
                            hits_by_query_id[query_id].append({
                                "locus": locus,
                                "allele": allele_id,
                                "query": query_name,
                                "pident": 100.0,
                                "allele_coverage": 1.0,
                                "alignment_length": allele_length,
                                "query_length": query_length,
                                "allele_length": allele_length,
                                "qstart": qstart,
                                "qend": qend,
                                "sstart": 1,
                                "send": allele_length,
                                "evalue": "0.0",
                                "bitscore": float(allele_length * 2),
                            })
        grouped_hits: dict[str, list[dict[str, object]]] = {}
        for hit in hits_by_query_id[query_id]:
            locus = str(hit.get("locus") or "")
            if locus:
                grouped_hits.setdefault(locus, []).append(hit)
        filtered_hits: list[dict[str, object]] = []
        ambiguous_loci = 0
        ambiguous_hits = 0
        for locus, locus_hits in grouped_hits.items():
            allele_ids = {str(hit.get("allele") or "") for hit in locus_hits}
            if len(allele_ids) == 1:
                filtered_hits.extend(locus_hits)
                matched_loci_by_query_id[query_id].add(locus)
            else:
                ambiguous_loci += 1
                ambiguous_hits += len(locus_hits)
        hits_by_query_id[query_id] = filtered_hits
        stats["per_sample"][output_name] = {
            "exact_prefilter_loci": len({str(hit.get("locus") or "") for hit in hits_by_query_id[query_id]} - {""}),
            "exact_prefilter_hits": len(hits_by_query_id[query_id]),
            "ambiguous_exact_loci": ambiguous_loci,
            "ambiguous_exact_hits": ambiguous_hits,
        }
    stats["exact_prefilter_loci"] = len({
        str(hit.get("locus") or "")
        for hits in hits_by_query_id.values()
        for hit in hits
        if str(hit.get("locus") or "")
    })
    stats["exact_prefilter_sample_loci"] = sum(
        int(item.get("exact_prefilter_loci") or 0)
        for item in stats.get("per_sample", {}).values()
        if isinstance(item, dict)
    )
    stats["exact_prefilter_hits"] = sum(len(hits) for hits in hits_by_query_id.values())
    stats["ambiguous_exact_loci"] = sum(
        int(item.get("ambiguous_exact_loci") or 0)
        for item in stats.get("per_sample", {}).values()
        if isinstance(item, dict)
    )
    stats["ambiguous_exact_hits"] = sum(
        int(item.get("ambiguous_exact_hits") or 0)
        for item in stats.get("per_sample", {}).values()
        if isinstance(item, dict)
    )
    return hits_by_query_id, matched_loci_by_query_id, stats


def _pubmlst_fallback_loci_for_sample(dbs: list[dict[str, object]], matched_loci: set[str]) -> int:
    return sum(1 for db in dbs if not (_pubmlst_db_locus_keys(db) & matched_loci))


def _write_pubmlst_exact_prefilter_stats(output_root: Path, stats: dict[str, object]) -> None:
    try:
        output_root.mkdir(parents=True, exist_ok=True)
        (output_root / "pubmlst_exact_prefilter_stats.json").write_text(
            json.dumps(stats, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
    except Exception:
        return


def _print_pubmlst_exact_prefilter_stats(stats: dict[str, object]) -> None:
    if not stats.get("enabled"):
        print("PubMLST exact prefilter: index missing, all loci sent to BLAST fallback")
        return
    print(
        "PubMLST exact prefilter: "
        f"{int(stats.get('exact_prefilter_loci') or 0)} loci matched, "
        f"{int(stats.get('blast_fallback_loci') or 0)} loci sent to BLAST fallback"
    )


def _blast_samples_against_pubmlst_dbs(
    final_fastas: list[Path],
    dbs: list[dict[str, object]],
    blastn: str,
    threads: int,
    *,
    target_locus_set: set[str] | None = None,
    exact_index: dict[str, object] | None = None,
    preferred_calls: dict[str, str] | None = None,
) -> tuple[list[Path], dict[str, object]]:
    sample_infos = [_pubmlst_query_sample_info(path, index) for index, path in enumerate(final_fastas, start=1)]
    sample_dirs = {info["query_id"]: info["path"].parent for info in sample_infos}
    sample_output_names = {info["query_id"]: info["output_name"] for info in sample_infos}
    exact_hits, matched_loci_by_query_id, stats = _prefilter_pubmlst_exact_hits(sample_infos, exact_index, target_locus_set)
    fallback_dbs = _filter_pubmlst_fallback_dbs(dbs, matched_loci_by_query_id)
    stats.update({
        "sample_count": len(sample_infos),
        "total_blast_loci": len(dbs),
        "blast_fallback_loci": len(fallback_dbs),
        "skipped_blast_loci": max(0, len(dbs) - len(fallback_dbs)),
        "max_workers": _pubmlst_max_workers(threads),
    })
    for info in sample_infos:
        query_id = str(info["query_id"])
        per_sample = stats.setdefault("per_sample", {}).setdefault(str(info.get("output_name") or query_id), {})
        if isinstance(per_sample, dict):
            per_sample["blast_fallback_loci"] = _pubmlst_fallback_loci_for_sample(dbs, matched_loci_by_query_id.get(query_id, set()))
            per_sample["skipped_blast_loci"] = max(0, len(dbs) - int(per_sample["blast_fallback_loci"]))
    sample_hits: dict[str, list[dict[str, object]]] = {query_id: list(exact_hits.get(query_id, [])) for query_id in sample_dirs}
    errors: list[dict[str, str]] = []
    worker_count = int(stats["max_workers"])

    with tempfile.TemporaryDirectory(prefix="pubmlst_blast_query_") as temp_dir:
        combined_query = Path(temp_dir) / "samples.fasta"
        _write_combined_pubmlst_query(sample_infos, combined_query)
        with ThreadPoolExecutor(max_workers=worker_count) as pool:
            future_map = {
                pool.submit(_blast_one_locus_db, combined_query, db, blastn): db
                for db in fallback_dbs
            }
            for future in as_completed(future_map):
                db = future_map[future]
                try:
                    for hit in future.result():
                        sample_name, query_name = _split_combined_query_id(str(hit.get("query") or ""))
                        if sample_name not in sample_hits:
                            continue
                        if _pubmlst_db_locus_keys(db) & matched_loci_by_query_id.get(sample_name, set()):
                            continue
                        next_hit = dict(hit)
                        next_hit["query"] = query_name
                        sample_hits[sample_name].append(next_hit)
                except Exception as exc:
                    errors.append({"locus": _pubmlst_canonical_locus(db.get("locus") or db.get("safe_name") or ""), "error": str(exc)})

    outputs: list[Path] = []
    for sample_name, hits in sample_hits.items():
        sample_dir = sample_dirs[sample_name]
        output_name = sample_output_names[sample_name]
        hits_path = sample_dir / f"{output_name}.pubmlst_allele_hits.tsv"
        best_path = sample_dir / f"{output_name}.pubmlst_allele_best.tsv"
        if target_locus_set:
            hits = _merge_pubmlst_locus_rows(_read_pubmlst_hits(hits_path), hits, target_locus_set)
        hits = _sort_pubmlst_hits(hits)
        _write_pubmlst_hits(hits_path, hits, errors=errors)
        best_hits = _select_pubmlst_best_hits(hits, preferred_calls=preferred_calls)
        if target_locus_set:
            best_hits = {
                str(hit.get("locus") or ""): hit
                for hit in _merge_pubmlst_locus_rows(_read_pubmlst_hits(best_path), best_hits, target_locus_set)
                if str(hit.get("locus") or "")
            }
            best_hits = list(best_hits.values())
        _write_pubmlst_hits(best_path, _sort_pubmlst_hits(best_hits), errors=[])
        outputs.extend([hits_path, best_path])
    return outputs, stats


def _pubmlst_query_sample_info(final_fasta: Path, index: int) -> dict[str, object]:
    output_name = final_fasta.name[: -len(".final.fasta")]
    ancestry = [part for part in final_fasta.parts[-7:-1] if part not in {"fastq_analysis", output_name}]
    raw_query_id = "_".join([*ancestry, output_name, str(index)])
    query_id = re.sub(r"[^A-Za-z0-9._-]+", "_", raw_query_id).strip("._") or f"sample_{index}"
    return {"path": final_fasta, "query_id": query_id, "output_name": output_name}


def _write_combined_pubmlst_query(sample_infos: list[dict[str, object]], output: Path) -> None:
    with output.open("w", encoding="utf-8") as out:
        for info in sample_infos:
            final_fasta = Path(str(info["path"]))
            sample_name = str(info["query_id"])
            with _open_text(final_fasta) as handle:
                current_header = ""
                for raw_line in handle:
                    line = raw_line.strip()
                    if not line:
                        continue
                    if line.startswith(">"):
                        current_header = re.sub(r"[^A-Za-z0-9._-]+", "_", line[1:].strip().split()[0]).strip("._") or "contig"
                        out.write(f">{sample_name}|||{current_header}\n")
                    elif current_header:
                        out.write(line + "\n")


def _split_combined_query_id(query_id: str) -> tuple[str, str]:
    if "|||" not in query_id:
        return "", query_id
    sample_name, query_name = query_id.split("|||", 1)
    return sample_name, query_name


def _blast_sample_against_pubmlst_dbs(
    final_fasta: Path,
    dbs: list[dict[str, object]],
    blastn: str,
    threads: int,
    *,
    target_locus_set: set[str] | None = None,
    exact_index: dict[str, object] | None = None,
    preferred_calls: dict[str, str] | None = None,
) -> tuple[list[Path], dict[str, object]]:
    sample_dir = final_fasta.parent
    sample_name = final_fasta.name[: -len(".final.fasta")]
    hits_path = sample_dir / f"{sample_name}.pubmlst_allele_hits.tsv"
    best_path = sample_dir / f"{sample_name}.pubmlst_allele_best.tsv"
    sample_info = _pubmlst_query_sample_info(final_fasta, 1)
    exact_hits, matched_loci_by_query_id, stats = _prefilter_pubmlst_exact_hits([sample_info], exact_index, target_locus_set)
    query_id = str(sample_info["query_id"])
    matched_loci = matched_loci_by_query_id.get(query_id, set())
    fallback_dbs = _filter_pubmlst_fallback_dbs(dbs, {query_id: matched_loci})
    stats.update({
        "sample_count": 1,
        "total_blast_loci": len(dbs),
        "blast_fallback_loci": len(fallback_dbs),
        "skipped_blast_loci": max(0, len(dbs) - len(fallback_dbs)),
        "max_workers": _pubmlst_max_workers(threads),
    })
    per_sample = stats.setdefault("per_sample", {}).setdefault(sample_name, {})
    if isinstance(per_sample, dict):
        per_sample["blast_fallback_loci"] = len(fallback_dbs)
        per_sample["skipped_blast_loci"] = max(0, len(dbs) - len(fallback_dbs))
    worker_count = int(stats["max_workers"])
    hits: list[dict[str, object]] = list(exact_hits.get(query_id, []))
    errors: list[dict[str, str]] = []

    with ThreadPoolExecutor(max_workers=worker_count) as pool:
        future_map = {
            pool.submit(_blast_one_locus_db, final_fasta, db, blastn): db
            for db in fallback_dbs
        }
        for future in as_completed(future_map):
            db = future_map[future]
            try:
                hits.extend(future.result())
            except Exception as exc:
                errors.append({"locus": _pubmlst_canonical_locus(db.get("locus") or db.get("safe_name") or ""), "error": str(exc)})

    if target_locus_set:
        hits = _merge_pubmlst_locus_rows(_read_pubmlst_hits(hits_path), hits, target_locus_set)
    hits = _sort_pubmlst_hits(hits)
    _write_pubmlst_hits(hits_path, hits, errors=errors)
    best_hits = _select_pubmlst_best_hits(hits, preferred_calls=preferred_calls)
    if target_locus_set:
        best_hits = {
            str(hit.get("locus") or ""): hit
            for hit in _merge_pubmlst_locus_rows(_read_pubmlst_hits(best_path), best_hits, target_locus_set)
            if str(hit.get("locus") or "")
        }
        best_hits = list(best_hits.values())
    _write_pubmlst_hits(best_path, _sort_pubmlst_hits(best_hits), errors=[])
    return [hits_path, best_path], stats


def _blast_one_locus_db(final_fasta: Path, db: dict[str, object], blastn: str) -> list[dict[str, object]]:
    outfmt = "6 qseqid sseqid pident length qlen slen qstart qend sstart send evalue bitscore"
    command = [
        blastn,
        "-query",
        str(final_fasta),
        "-db",
        str(db.get("db_prefix")),
        "-outfmt",
        outfmt,
        "-max_target_seqs",
        "25",
        "-num_threads",
        "1",
    ]
    completed = subprocess.run(command, text=True, capture_output=True)
    if completed.returncode != 0:
        raise RuntimeError((completed.stderr or completed.stdout or "blastn failed").strip())
    hits: list[dict[str, object]] = []
    for line in (completed.stdout or "").splitlines():
        parts = line.rstrip("\n").split("\t")
        if len(parts) < 12:
            continue
        qseqid, sseqid = parts[0], parts[1]
        pident = _safe_float(parts[2])
        length = _safe_float(parts[3])
        qlen = _safe_float(parts[4])
        slen = _safe_float(parts[5])
        allele_coverage = length / slen if slen else 0.0
        if pident < 95.0 or allele_coverage < 0.90:
            continue
        hits.append({
            "locus": _pubmlst_canonical_locus(db.get("locus") or db.get("safe_name") or ""),
            "allele": _pubmlst_canonical_allele_id(sseqid, db.get("locus") or db.get("safe_name") or ""),
            "query": qseqid,
            "pident": round(pident, 4),
            "alignment_length": int(length),
            "query_length": int(qlen),
            "allele_length": int(slen),
            "allele_coverage": round(allele_coverage, 4),
            "qstart": parts[6],
            "qend": parts[7],
            "sstart": parts[8],
            "send": parts[9],
            "evalue": parts[10],
            "bitscore": _safe_float(parts[11]),
        })
    return hits


def _write_pubmlst_hits(path: Path, hits: list[dict[str, object]], *, errors: list[dict[str, str]]) -> None:
    columns = [
        "locus", "allele", "query", "pident", "allele_coverage", "alignment_length",
        "query_length", "allele_length", "qstart", "qend", "sstart", "send", "evalue", "bitscore",
    ]
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=columns, delimiter="\t")
        writer.writeheader()
        for hit in hits:
            writer.writerow({column: hit.get(column, "") for column in columns})
    if errors:
        error_path = path.with_suffix(".errors.json")
        error_path.write_text(json.dumps(errors, ensure_ascii=False, indent=2), encoding="utf-8")


def _read_pubmlst_hits(path: Path) -> list[dict[str, object]]:
    if not path.is_file():
        return []
    try:
        with path.open("r", encoding="utf-8-sig", newline="") as handle:
            return [
                {str(key or "").strip(): str(value or "").strip() for key, value in row.items()}
                for row in csv.DictReader(handle, delimiter="\t")
            ]
    except Exception:
        return []


def _merge_pubmlst_locus_rows(existing_rows: list[dict[str, object]], new_rows: list[dict[str, object]], target_locus_set: set[str]) -> list[dict[str, object]]:
    if not target_locus_set:
        return list(new_rows)
    canonical_targets = {_pubmlst_canonical_locus(item) for item in target_locus_set}
    retained = [
        row for row in existing_rows
        if _pubmlst_canonical_locus(row.get("locus") or "") not in canonical_targets
    ]
    return [*retained, *new_rows]


def _sort_pubmlst_hits(hits: list[dict[str, object]]) -> list[dict[str, object]]:
    return sorted(
        hits,
        key=lambda item: (
            str(item.get("locus") or ""),
            -_safe_float(item.get("bitscore") or 0),
            -_safe_float(item.get("pident") or 0),
            -_safe_float(item.get("allele_coverage") or 0),
        ),
    )


def _select_pubmlst_best_hits(hits: list[dict[str, object]], *, preferred_calls: dict[str, str] | None = None) -> list[dict[str, object]]:
    grouped: dict[str, list[dict[str, object]]] = {}
    for hit in hits:
        locus = _pubmlst_canonical_locus(hit.get("locus") or "")
        if not locus:
            continue
        hit = {**hit, "locus": locus, "allele": _pubmlst_canonical_allele_id(hit.get("allele") or "", locus)}
        grouped.setdefault(locus, []).append(hit)

    best_hits: list[dict[str, object]] = []
    preferred_calls = preferred_calls or {}
    for locus, locus_hits in grouped.items():
        exact_hits = [hit for hit in locus_hits if _is_exact_pubmlst_allele_hit(hit)]
        if exact_hits:
            preferred_allele = preferred_calls.get(locus)
            if preferred_allele:
                preferred_hits = [
                    hit for hit in exact_hits
                    if _pubmlst_allele_number_for_locus(hit.get("allele") or "", locus) == preferred_allele
                ]
                if preferred_hits:
                    best_hits.append(preferred_hits[0])
                    continue
            best_hits.append(exact_hits[0])
    return best_hits


def _is_exact_pubmlst_allele_hit(hit: dict[str, object]) -> bool:
    return _safe_float(hit.get("pident")) >= 100.0 and _safe_float(hit.get("allele_coverage")) >= 1.0


def _pubmlst_allele_id_rank(allele_id: str) -> tuple[object, ...]:
    text = allele_id.strip().lstrip("'")
    if "_" in text:
        text = text.rsplit("_", 1)[-1]
    if text.isdigit():
        return (0, int(text))
    return (1, [int(part) if part.isdigit() else part for part in re.split(r"(\d+)", text)])


def _safe_float(value: object) -> float:
    try:
        return float(str(value))
    except Exception:
        return 0.0


def run_nm_cgmlst_v3_typing(output_root: Path, hits_paths: list[Path] | None = None) -> list[Path]:
    profiles_path = Path(
        os.environ.get("NM_CGMLST_V3_PROFILES", str(DEFAULT_NM_CGMLST_V3_PROFILES))
    ).expanduser()
    if not profiles_path.is_file():
        print(f"cgMLST v3 profile 表不存在，跳过: {profiles_path}")
        return []

    with profiles_path.open("r", encoding="utf-8-sig", errors="replace") as handle:
        header = handle.readline().rstrip("\r\n").split("\t")
    if not header or header[0] != "cgST":
        print(f"cgMLST v3 profile 表格式错误，首列应为 cgST: {profiles_path}")
        return []

    locus_columns = [column for column in header if column.startswith("NEIS")]
    metadata_columns = [column for column in header if column not in {"cgST", *locus_columns}]
    if len(locus_columns) != 1329:
        print(f"cgMLST v3 profile 表应包含 1329 个 loci，实际为 {len(locus_columns)}，跳过。")
        return []

    samples: list[dict[str, object]] = []
    selected_hits = sorted(hits_paths) if hits_paths is not None else sorted(output_root.rglob("*.pubmlst_allele_hits.tsv"))
    for hits_path in selected_hits:
        sample_name = hits_path.name[: -len(".pubmlst_allele_hits.tsv")]
        calls: dict[str, str] = {}
        ambiguous: set[str] = set()
        for hit in _read_pubmlst_hits(hits_path):
            locus = str(hit.get("locus") or "").strip()
            if locus not in locus_columns:
                continue
            if _safe_float(hit.get("pident")) < 100.0 or _safe_float(hit.get("allele_coverage")) < 1.0:
                continue
            allele = _cgmlst_allele_number(locus, str(hit.get("allele") or ""))
            if not allele:
                continue
            if locus in calls and calls[locus] != allele:
                ambiguous.add(locus)
                calls.pop(locus, None)
            elif locus not in ambiguous:
                calls[locus] = allele

        profile = tuple(calls.get(locus, "N") for locus in locus_columns)
        samples.append({
            "sample": sample_name,
            "directory": hits_path.parent,
            "calls": calls,
            "ambiguous": ambiguous,
            "profile": profile,
            "called_profile": [(index, value) for index, value in enumerate(profile) if value != "N"],
            "match": None,
            "match_method": "",
            "compatible_matches": [],
        })

    if not samples:
        return []

    wanted_profiles: dict[tuple[str, ...], list[dict[str, object]]] = {}
    for sample in samples:
        wanted_profiles.setdefault(sample["profile"], []).append(sample)

    with profiles_path.open("r", encoding="utf-8-sig", errors="replace", newline="") as handle:
        reader = csv.DictReader(handle, delimiter="\t")
        for row in reader:
            profile = tuple(str(row.get(locus) or "N").strip() or "N" for locus in locus_columns)
            match = {"cgST": str(row.get("cgST") or "").strip()}
            match.update({column: str(row.get(column) or "").strip() for column in metadata_columns})
            matches = wanted_profiles.get(profile)
            if matches:
                for sample in matches:
                    sample["match"] = match
                    sample["match_method"] = "exact"
                wanted_profiles.pop(profile, None)
            for sample in samples:
                if sample["match"] or len(sample["compatible_matches"]) > 1:
                    continue
                called = sample["called_profile"]
                if len(locus_columns) - len(called) > 25:
                    continue
                if all(profile[index] == value for index, value in called):
                    sample["compatible_matches"].append(match)

    outputs: list[Path] = []
    for sample in samples:
        sample_name = str(sample["sample"])
        sample_dir = Path(sample["directory"])
        calls = sample["calls"]
        ambiguous = sample["ambiguous"]
        compatible_matches = sample["compatible_matches"]
        if not sample["match"] and len(compatible_matches) == 1:
            sample["match"] = compatible_matches[0]
            sample["match_method"] = "compatible"
        match = sample["match"] or {}
        exact_loci = len(calls)
        missing_loci = len(locus_columns) - exact_loci
        status = (
            "matched"
            if match
            else (
                "ambiguous"
                if len(compatible_matches) > 1
                else ("incomplete" if missing_loci > 25 else "unassigned")
            )
        )

        profile_path = sample_dir / f"{sample_name}.cgmlst_v3_profile.tsv"
        with profile_path.open("w", encoding="utf-8", newline="") as handle:
            writer = csv.writer(handle, delimiter="\t")
            writer.writerow(["sample", *locus_columns])
            writer.writerow([sample_name, *sample["profile"]])

        result_path = sample_dir / f"{sample_name}.cgmlst_v3_result.tsv"
        result = {
            "sample": sample_name,
            "scheme": "N. meningitidis cgMLST v3",
            "cgST": match.get("cgST", "-"),
            "status": status,
            "match_method": sample["match_method"] or "-",
            "compatible_candidate_count": len(compatible_matches),
            "exact_loci": exact_loci,
            "missing_loci": missing_loci,
            "ambiguous_loci": len(ambiguous),
            "completion_percent": round(exact_loci * 100 / len(locus_columns), 2),
            **{column: match.get(column, "-") for column in metadata_columns},
        }
        with result_path.open("w", encoding="utf-8", newline="") as handle:
            writer = csv.DictWriter(handle, fieldnames=list(result), delimiter="\t")
            writer.writeheader()
            writer.writerow(result)
        outputs.extend([profile_path, result_path])
    return outputs


def _cgmlst_allele_number(locus: str, allele_id: str) -> str:
    text = allele_id.strip()
    prefix = f"{locus}_"
    if text.startswith(prefix):
        text = text[len(prefix):]
    return text if text and text != "N" else ""


def main() -> int:
    args = parse_args()
    delivery_root = Path(args.delivery_root).expanduser().resolve()
    _install_delivery_import_path(delivery_root)

    if args.check_deps:
        missing = check_fasta_only_deps(delivery_root, skip_serotype=args.skip_serotype)
        if missing:
            print("缺少依赖:")
            for item in missing:
                print(f"- {item}")
            return 2
        print("FASTA-only 流程依赖检查通过")
        return 0

    target_loci = [item.strip() for item in str(args.target_loci or "").split(",") if item.strip()]
    if args.pubmlst_only:
        output_root = Path(args.output).expanduser().resolve()
        print("==> 仅刷新 PubMLST allele BLAST 鉴定")
        pubmlst_outputs = run_pubmlst_allele_blast(output_root, int(args.thread or 1), target_loci=target_loci or None)
        print("==> 使用 bigsdb.txt 进行 N. meningitidis cgMLST v3 分型")
        cgmlst_outputs = run_nm_cgmlst_v3_typing(output_root)
        print(f"PubMLST allele 输出: {len(pubmlst_outputs)} 个文件")
        print(f"cgMLST v3 输出: {len(cgmlst_outputs)} 个文件")
        return 0 if pubmlst_outputs or cgmlst_outputs or target_loci else 1

    if not str(args.input or "").strip():
        raise ValueError("输入必须是 fasta 文件、fasta 目录或 CSV/TSV 样本表")

    samples = discover_samples(Path(args.input))
    pipeline_args = _build_pipeline_args(args)
    pipeline_config = _configure_runtime(pipeline_args, multiprocessing.cpu_count())

    print("==> 启动本项目脑膜炎奈瑟菌 FASTA-only 流程")
    print(f"交付流程目录: {delivery_root}")
    print(f"样本数: {len(samples)}")
    print(f"输出: {Path(args.output).expanduser().resolve()}")
    sys.stdout.flush()

    run_samples(samples, pipeline_config)

    print("==> 开始 PubMLST allele BLAST 鉴定")
    pubmlst_outputs = run_pubmlst_allele_blast(Path(pipeline_config.ofn).resolve(), int(args.thread or 1), target_loci=target_loci or None)
    print("==> 使用 bigsdb.txt 进行 N. meningitidis cgMLST v3 分型")
    cgmlst_outputs = run_nm_cgmlst_v3_typing(Path(pipeline_config.ofn).resolve())

    amr_outputs: list[Path] = []
    if not args.skip_amr_postprocess:
        from run_neisseria_meningitidis_pipeline import _postprocess_neisseria_amr

        print("==> 开始补充脑膜炎奈瑟菌耐药位点判读")
        amr_outputs = _postprocess_neisseria_amr(Path(pipeline_config.ofn).resolve())

    print("==> FASTA-only 流程完成")
    for mlst in sorted(Path(pipeline_config.ofn).resolve().rglob("*.mlst_Stat.txt")):
        print(f"MLST: {mlst}")
    for serotype in sorted(Path(pipeline_config.ofn).resolve().rglob("*_serotype_result.tsv")):
        print(f"血清型: {serotype}")
    for output in amr_outputs:
        print(f"耐药位点结果: {output}")
    for output in pubmlst_outputs:
        print(f"PubMLST allele命中: {output}")
    for output in cgmlst_outputs:
        print(f"cgMLST v3分型: {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
