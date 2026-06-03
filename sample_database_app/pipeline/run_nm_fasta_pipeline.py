#!/usr/bin/env python3
from __future__ import annotations

import argparse
import csv
import gzip
import json
import multiprocessing
import os
import re
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass
from pathlib import Path
from types import SimpleNamespace


PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_DELIVERY_ROOT = Path("/Users/wuhhh/Desktop/徐老师/代码/metagenomic/delivery/neisseria_meningitidis_pipeline")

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
FIXED_CONDA_BIN = Path("/home/dell/miniconda3/bin/conda")
DEFAULT_PUBMLST_ALLELE_DIR = PROJECT_ROOT / "sample_database_app" / "data" / "pubmlst" / "neisseria_meningitidis_api" / "alleles"
DEFAULT_PUBMLST_BLAST_INDEX = PROJECT_ROOT / "sample_database_app" / "data" / "pubmlst" / "neisseria_meningitidis_api" / "blast" / "blast_db.json"
DEFAULT_NM_AMR_SITE_TABLE = PROJECT_ROOT / "sample_database_app" / "NM_mutate" / "neisseria_meningitidis_snp_amr_associations_literature_updated.csv"
DEFAULT_NM_REF_FASTA = PROJECT_ROOT / "sample_database_app" / "data" / "reference" / "neisseria_meningitidis_ref.fna"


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


def _install_fasta_only_compatibility(assembly_module) -> None:
    def enhance_plasmid_results_fasta_safe(finalfa, Pre, log_path="asb.log"):
        pd = assembly_module.pd
        placeholder = Path(f"{Pre}_plaspredict.tsv")
        if not placeholder.is_file():
            _write_plasflow_placeholder(finalfa, placeholder)
        with open(log_path, "a", encoding="utf-8") as logf:
            subprocess.run(f"staramr search {finalfa} -o staramr_result -n 30", shell=True, stdout=logf, stderr=logf)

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
        sample_bin_dir = Path(f"{Pre}_bin_genome_out")
        sample_bin_dir.mkdir(exist_ok=True)
        shutil.copyfile(finalfa, sample_bin_dir / f"{Pre}.fna")
        Path("checkm2").write_text("FASTA-only 流程未配置 CheckM2 数据库，本步骤已跳过。\n", encoding="utf-8")
        subprocess.run(f"seqkit stat {finalfa} -b -T -a > {Pre}.fasum.tsv", shell=True)
        fadb = pd.read_table(f"{Pre}.fasum.tsv")
        assdict = {
            "Contig数量": fadb["num_seqs"].tolist()[0],
            "N50长度": fadb["N50"].tolist()[0],
            "组装基因组长度": fadb["sum_len"].tolist()[0],
            "最长片段长度": fadb["max_len"].tolist()[0],
            "污染率": "-",
            "完整性": "-",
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
        subprocess.run(f"mlst --quiet --csv {pre}.final.fasta > {pre}_mlst.csv", shell=True)
        mlst_gene = pd.read_table(f"{pre}_mlst.csv", sep=",", header=None) if os.path.isfile(f"{pre}_mlst.csv") else pd.DataFrame()
        if mlst_gene.empty or mlst_gene.shape[1] <= 4:
            subprocess.run(f"mlst --scheme {scheme} --quiet --csv {pre}.final.fasta > {pre}_mlst.csv", shell=True)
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
                subprocess.run(f"seqkit grep -p {gene}_{gene_num} {allele_fasta} >> mlst_all.fa", shell=True)

        if os.path.isfile("mlst_all.fa") and os.path.getsize("mlst_all.fa") > 0:
            with open("mlst.log", "w", encoding="utf-8") as mlst_log:
                subprocess.run(f"dnadiff mlst_all.fa {pre}.final.fasta", shell=True, stdout=mlst_log, stderr=mlst_log)
                subprocess.run("show-coords -lTH out.delta|sort -k7nr > mlst.coords", shell=True, stdout=mlst_log, stderr=mlst_log)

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
                subprocess.run(f"show-aligns out.delta {gene_name} {seq_name}|sed -n '/-- Alignments/,/--   END/p' > {gene_name}_gene_show.txt", shell=True)
        else:
            strain_typing_module._write_placeholder_mlst(pre, mlst_species)

        strain_typing_module._update_checkm_with_mlst(pre, mlst_species)
        print(mlst_species, pre)
        return mlst_species, mlst_st

    def serotype_nm_local(pre: str, threads: int | None = None):
        pd = strain_typing_module.pd
        thread_num = int(threads or 10)
        result_path = f"{pre}_serotype_result.tsv"
        conda_bin = shutil.which("conda") or shutil.which("mamba")
        serotype_env = os.environ.get("NM_MENINGOTYPE_ENV")
        if not serotype_env:
            serotype_env = "meningotype_git" if Path("/opt/homebrew/Caskroom/mambaforge/base/envs/meningotype_git").is_dir() else "meningotype"
        conda_root = Path(conda_bin).resolve().parents[1] if conda_bin else Path("/opt/homebrew/Caskroom/mambaforge/base")
        serotype_env_bin = conda_root / "envs" / serotype_env / "bin"
        meningotype_bin = serotype_env_bin / "meningotype"
        cached_ispcr = conda_root / "pkgs" / "ispcr-33-h18d8cf3_6" / "bin"
        if meningotype_bin.is_file():
            shim_dir = Path(".nm_meningotype_shims").resolve()
            shim_dir.mkdir(exist_ok=True)
            has_blast_shim = False
            for blast_name in ("blastn", "blastx"):
                real_blast = serotype_env_bin / blast_name
                if not real_blast.is_file():
                    continue
                blast_shim = shim_dir / blast_name
                blast_shim.write_text(
                    "#!/usr/bin/env bash\n"
                    "real_blast=" + repr(str(real_blast)) + "\n"
                    "args=()\n"
                    "for arg in \"$@\"; do\n"
                    "  arg=\"${arg%\\\"}\"\n"
                    "  arg=\"${arg#\\\"}\"\n"
                    "  arg=\"${arg%\\'}\"\n"
                    "  arg=\"${arg#\\'}\"\n"
                    "  args+=(\"$arg\")\n"
                    "done\n"
                    "exec \"$real_blast\" \"${args[@]}\"\n",
                    encoding="utf-8",
                )
                blast_shim.chmod(0o755)
                has_blast_shim = True
            runner_script = shim_dir / "meningotype_compat.py"
            runner_script.write_text(
                "from __future__ import annotations\n"
                "import io\n"
                "import subprocess\n"
                "from meningotype import meningotype as m\n"
                "\n"
                "class CompatStringIO(io.StringIO):\n"
                "    def write(self, value):\n"
                "        if isinstance(value, bytes):\n"
                "            value = value.decode('utf-8', errors='replace')\n"
                "        return super().write(value)\n"
                "\n"
                "def nm_mlst_compat(f):\n"
                "    proc = subprocess.Popen(['mlst', '--scheme=neisseria', '--quiet', f], stdout=subprocess.PIPE, stderr=subprocess.PIPE)\n"
                "    output = proc.communicate()[0]\n"
                "    if isinstance(output, bytes):\n"
                "        output = output.decode('utf-8', errors='replace')\n"
                "    parts = output.split('\\t')\n"
                "    return parts[2] if len(parts) > 2 else '-'\n"
                "\n"
                "def seqBLAST_compat(query, db, blast, outfmt, perc_identity=90, evalue='1e-20', num_threads=1, culling_limit=1, dust='no', fasta_data=None, **extra):\n"
                "    command = [blast, '-query', query, '-db', db]\n"
                "    if perc_identity is not None and blast != 'blastx':\n"
                "        command.extend(['-perc_identity', str(perc_identity)])\n"
                "    command.extend(['-evalue', str(evalue), '-outfmt', outfmt, '-culling_limit', str(culling_limit), '-num_threads', str(num_threads)])\n"
                "    for option in ('dust', 'seg', 'query_gencode', 'matrix', 'comp_based_stats'):\n"
                "        if blast == 'blastx' and option == 'dust':\n"
                "            continue\n"
                "        value = extra.get(option, dust if option == 'dust' else None)\n"
                "        if value is not None:\n"
                "            command.extend(['-' + option, str(value)])\n"
                "    if str(extra.get('ungapped', '')).lower() in {'1', 'true', 'yes'}:\n"
                "        command.append('-ungapped')\n"
                "    result = subprocess.run(command, input=fasta_data if query == '-' else None, capture_output=True, text=True, check=True)\n"
                "    return result.stdout, result.stderr\n"
                "\n"
                "m.StringIO = CompatStringIO\n"
                "m.nm_mlst = nm_mlst_compat\n"
                "m.run_blast.seqBLAST = seqBLAST_compat\n"
                "raise SystemExit(m.main())\n",
                encoding="utf-8",
            )
            python_bin = serotype_env_bin / "python"
            command = [
                str(python_bin if python_bin.is_file() else meningotype_bin),
                *( [str(runner_script)] if python_bin.is_file() else [] ),
                f"{pre}.final.fasta",
                "--all",
                "--cpus",
                str(thread_num),
            ]
            run_env = os.environ.copy()
            path_parts = [str(serotype_env_bin)]
            if (cached_ispcr / "isPcr").is_file():
                path_parts.insert(0, str(cached_ispcr))
            if has_blast_shim:
                path_parts.insert(0, str(shim_dir))
            path_parts.append(run_env.get("PATH", ""))
            run_env["PATH"] = os.pathsep.join(path_parts)
            with open(result_path, "w", encoding="utf-8") as handle:
                completed = subprocess.run(command, stdout=handle, stderr=subprocess.STDOUT, env=run_env)
        elif conda_bin:
            command = [
                conda_bin,
                "run",
                "--no-capture-output",
                "-n",
                serotype_env,
                "meningotype",
                f"{pre}.final.fasta",
                "--all",
                "--cpus",
                str(thread_num),
            ]
            with open(result_path, "w", encoding="utf-8") as handle:
                completed = subprocess.run(command, stdout=handle, stderr=subprocess.STDOUT)
        else:
            completed = subprocess.CompletedProcess([], 127)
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

        raw = pd.read_table(result_path, sep="\t").fillna("-")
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
    return shutil.which("conda") is not None or FIXED_CONDA_BIN.is_file()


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
    blastn = shutil.which("blastn") or str(Path("/opt/homebrew/Caskroom/mambaforge/base/envs/nm_fasta_pipeline/bin/blastn"))
    final_fastas = [
        path for path in sorted(output_root.rglob("*.final.fasta"))
        if "staramr_result" not in {part.lower() for part in path.parts}
    ]
    if not final_fastas:
        return []
    if len(final_fastas) == 1:
        return _blast_sample_against_pubmlst_dbs(final_fastas[0], dbs, blastn, threads, target_locus_set=target_locus_set)
    return _blast_samples_against_pubmlst_dbs(final_fastas, dbs, blastn, threads, target_locus_set=target_locus_set)


def _blast_samples_against_pubmlst_dbs(final_fastas: list[Path], dbs: list[dict[str, object]], blastn: str, threads: int, *, target_locus_set: set[str] | None = None) -> list[Path]:
    sample_dirs = {path.name[: -len(".final.fasta")]: path.parent for path in final_fastas}
    sample_hits: dict[str, list[dict[str, object]]] = {sample_name: [] for sample_name in sample_dirs}
    errors: list[dict[str, str]] = []
    worker_count = max(1, min(int(threads or 1), 8))

    with tempfile.TemporaryDirectory(prefix="pubmlst_blast_query_") as temp_dir:
        combined_query = Path(temp_dir) / "samples.fasta"
        _write_combined_pubmlst_query(final_fastas, combined_query)
        with ThreadPoolExecutor(max_workers=worker_count) as pool:
            future_map = {
                pool.submit(_blast_one_locus_db, combined_query, db, blastn): db
                for db in dbs
            }
            for future in as_completed(future_map):
                db = future_map[future]
                try:
                    for hit in future.result():
                        sample_name, query_name = _split_combined_query_id(str(hit.get("query") or ""))
                        if sample_name not in sample_hits:
                            continue
                        next_hit = dict(hit)
                        next_hit["query"] = query_name
                        sample_hits[sample_name].append(next_hit)
                except Exception as exc:
                    errors.append({"locus": str(db.get("locus") or db.get("safe_name") or ""), "error": str(exc)})

    outputs: list[Path] = []
    for sample_name, hits in sample_hits.items():
        sample_dir = sample_dirs[sample_name]
        hits_path = sample_dir / f"{sample_name}.pubmlst_allele_hits.tsv"
        best_path = sample_dir / f"{sample_name}.pubmlst_allele_best.tsv"
        if target_locus_set:
            hits = _merge_pubmlst_locus_rows(_read_pubmlst_hits(hits_path), hits, target_locus_set)
        hits = _sort_pubmlst_hits(hits)
        _write_pubmlst_hits(hits_path, hits, errors=errors)
        best_hits: dict[str, dict[str, object]] = {}
        for hit in hits:
            locus = str(hit.get("locus") or "")
            if locus and locus not in best_hits:
                best_hits[locus] = hit
        if target_locus_set:
            best_hits = {
                str(hit.get("locus") or ""): hit
                for hit in _merge_pubmlst_locus_rows(_read_pubmlst_hits(best_path), list(best_hits.values()), target_locus_set)
                if str(hit.get("locus") or "")
            }
        _write_pubmlst_hits(best_path, _sort_pubmlst_hits(list(best_hits.values())), errors=[])
        outputs.extend([hits_path, best_path])
    return outputs


def _write_combined_pubmlst_query(final_fastas: list[Path], output: Path) -> None:
    with output.open("w", encoding="utf-8") as out:
        for final_fasta in final_fastas:
            sample_name = final_fasta.name[: -len(".final.fasta")]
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


def _blast_sample_against_pubmlst_dbs(final_fasta: Path, dbs: list[dict[str, object]], blastn: str, threads: int, *, target_locus_set: set[str] | None = None) -> list[Path]:
    sample_dir = final_fasta.parent
    sample_name = final_fasta.name[: -len(".final.fasta")]
    hits_path = sample_dir / f"{sample_name}.pubmlst_allele_hits.tsv"
    best_path = sample_dir / f"{sample_name}.pubmlst_allele_best.tsv"
    worker_count = max(1, min(int(threads or 1), 8))
    hits: list[dict[str, object]] = []
    errors: list[dict[str, str]] = []

    with ThreadPoolExecutor(max_workers=worker_count) as pool:
        future_map = {
            pool.submit(_blast_one_locus_db, final_fasta, db, blastn): db
            for db in dbs
        }
        for future in as_completed(future_map):
            db = future_map[future]
            try:
                hits.extend(future.result())
            except Exception as exc:
                errors.append({"locus": str(db.get("locus") or db.get("safe_name") or ""), "error": str(exc)})

    if target_locus_set:
        hits = _merge_pubmlst_locus_rows(_read_pubmlst_hits(hits_path), hits, target_locus_set)
    hits = _sort_pubmlst_hits(hits)
    _write_pubmlst_hits(hits_path, hits, errors=errors)
    best_hits: dict[str, dict[str, object]] = {}
    for hit in hits:
        locus = str(hit.get("locus") or "")
        if locus and locus not in best_hits:
            best_hits[locus] = hit
    if target_locus_set:
        best_hits = {
            str(hit.get("locus") or ""): hit
            for hit in _merge_pubmlst_locus_rows(_read_pubmlst_hits(best_path), list(best_hits.values()), target_locus_set)
            if str(hit.get("locus") or "")
        }
    _write_pubmlst_hits(best_path, _sort_pubmlst_hits(list(best_hits.values())), errors=[])
    return [hits_path, best_path]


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
            "locus": str(db.get("locus") or db.get("safe_name") or ""),
            "allele": sseqid,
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
    retained = [
        row for row in existing_rows
        if str(row.get("locus") or "").strip() not in target_locus_set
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


def _safe_float(value: object) -> float:
    try:
        return float(str(value))
    except Exception:
        return 0.0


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
        print(f"PubMLST allele 输出: {len(pubmlst_outputs)} 个文件")
        return 0 if pubmlst_outputs or target_loci else 1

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
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
