from __future__ import annotations

import csv
import json
import os
import re
import shutil
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Callable

from .pubmlst_knowledge import DEFAULT_ROOT as PUBMLST_ROOT
from .pubmlst_knowledge import safe_filename


EXTRA_TOOL_DIRS = [
    "/opt/homebrew/Caskroom/mambaforge/base/bin",
    "/opt/homebrew/bin",
    "/usr/local/bin",
    str(Path.home() / "mambaforge" / "bin"),
    str(Path.home() / "miniforge3" / "bin"),
    str(Path.home() / "miniconda3" / "bin"),
    str(Path.home() / "anaconda3" / "bin"),
]


def build_phylogenetic_tree(
    records: list[dict[str, Any]],
    *,
    output_root: Path,
    mode: str,
    locus: str = "",
    label: str = "",
    note: str = "",
    model: str = "GTR+G",
    bootstrap: int | str = 0,
    threads: int | str = "AUTO",
    seed: int | str = "",
    progress_callback: Callable[[dict[str, Any]], None] | None = None,
) -> dict[str, Any]:
    mode = str(mode or "whole_genome").strip()
    if mode not in {"whole_genome", "locus"}:
        raise ValueError("建树类型只支持 whole_genome 或 locus")
    if mode == "locus" and not str(locus or "").strip():
        raise ValueError("按 locus 建树时必须填写 locus 名称")
    if len(records) < 3:
        raise ValueError("最大似然树至少需要 3 个样本")
    tree_parameters = _normalize_tree_parameters(model=model, bootstrap=bootstrap, threads=threads, seed=seed)

    mafft = _resolve_executable("mafft", env_var="MAFFT_PATH", aliases=["mafft"])
    iqtree = _resolve_executable("IQ-TREE", env_var="IQTREE_PATH", aliases=["iqtree3", "iqtree2", "iqtree"])
    if not mafft:
        raise RuntimeError(_missing_tool_message("mafft", "MAFFT_PATH"))
    if not iqtree:
        raise RuntimeError(_missing_tool_message("iqtree3/iqtree2/iqtree", "IQTREE_PATH"))

    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    safe_locus = safe_filename(locus) if locus else "whole_genome"
    run_dir = output_root / f"{run_id}_{mode}_{safe_locus}"
    run_dir.mkdir(parents=True, exist_ok=True)

    input_fasta = run_dir / "input.fasta"
    included = _write_locus_fasta(records, input_fasta, locus) if mode == "locus" else _write_whole_genome_fasta(records, input_fasta)
    if len(included) < 3:
        raise ValueError("可用于建树的样本少于 3 个")

    _emit_progress(progress_callback, stage="alignment", progress=8, message="正在写入建树 FASTA")
    alignment = run_dir / "alignment.fasta"
    with alignment.open("w", encoding="utf-8") as handle:
        completed = subprocess.run([mafft, "--auto", "--quiet", str(input_fasta)], text=True, stdout=handle, stderr=subprocess.PIPE)
    if completed.returncode != 0:
        raise RuntimeError((completed.stderr or "mafft failed").strip())
    _emit_progress(progress_callback, stage="iqtree", progress=22, message="序列比对完成，启动 IQ-TREE")

    iqtree_args = [
        iqtree,
        "-s",
        str(alignment),
        "-m",
        tree_parameters["model"],
        "-nt",
        tree_parameters["threads"],
    ]
    if tree_parameters["bootstrap"]:
        bootstrap_flag = "-B" if tree_parameters["bootstrap"] >= 1000 else "-b"
        iqtree_args.extend([bootstrap_flag, str(tree_parameters["bootstrap"])])
    if tree_parameters["seed"]:
        iqtree_args.extend(["-seed", str(tree_parameters["seed"])])
    _run_iqtree_with_progress(iqtree_args, run_dir, tree_parameters, progress_callback)
    _emit_progress(progress_callback, stage="finalizing", progress=96, message="IQ-TREE 完成，正在读取 treefile")

    treefile = Path(str(alignment) + ".treefile")
    if not treefile.is_file():
        raise RuntimeError("IQ-TREE 未生成 treefile")
    newick = treefile.read_text(encoding="utf-8", errors="replace").strip()
    result = {
        "status": "completed",
        "tree_id": run_dir.name,
        "run_id": run_id,
        "label": str(label or "").strip(),
        "note": str(note or "").strip(),
        "mode": mode,
        "method": "maximum_likelihood",
        "locus": str(locus or ""),
        "parameters": tree_parameters,
        "sample_count": len(included),
        "included_samples": included,
        "metadata": _tree_metadata(records, included),
        "output_dir": str(run_dir),
        "input_fasta": str(input_fasta),
        "alignment_fasta": str(alignment),
        "treefile": str(treefile),
        "newick": newick,
    }
    _write_metadata_tsv(run_dir / "grapetree_metadata.tsv", result["metadata"])
    (run_dir / "tree_result.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def _emit_progress(progress_callback: Callable[[dict[str, Any]], None] | None, **payload: Any) -> None:
    if progress_callback:
        progress_callback(payload)


def _run_iqtree_with_progress(
    iqtree_args: list[str],
    run_dir: Path,
    tree_parameters: dict[str, Any],
    progress_callback: Callable[[dict[str, Any]], None] | None,
) -> None:
    process = subprocess.Popen(
        iqtree_args,
        cwd=run_dir,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        bufsize=1,
    )
    log_lines: list[str] = []
    last_progress = 22
    bootstrap_total = int(tree_parameters.get("bootstrap") or 0)
    stream = process.stdout
    if stream:
        for raw_line in stream:
            line = raw_line.strip()
            if not line:
                continue
            log_lines.append(line)
            parsed = _parse_iqtree_progress(line, bootstrap_total)
            if not parsed:
                continue
            progress = max(last_progress, int(parsed["progress"]))
            last_progress = progress
            parsed["progress"] = progress
            parsed["log_line"] = line
            _emit_progress(progress_callback, **parsed)
    return_code = process.wait()
    if return_code != 0:
        raise RuntimeError("\n".join(log_lines[-12:]) or "iqtree failed")


def _parse_iqtree_progress(line: str, bootstrap_total: int) -> dict[str, Any] | None:
    replicate_match = re.search(r"START BOOTSTRAP REPLICATE NUMBER\s+(\d+)", line, re.IGNORECASE)
    if replicate_match:
        current = int(replicate_match.group(1))
        total = max(bootstrap_total, current, 1)
        progress = 70 + round((min(current, total) / total) * 25)
        return {
            "stage": "bootstrap",
            "progress": progress,
            "bootstrap_current": current,
            "bootstrap_total": total,
            "message": f"Bootstrap 重复 {current}/{total}",
        }
    ufboot_match = re.search(r"replicate\s+(\d+)\s*/\s*(\d+)", line, re.IGNORECASE)
    if ufboot_match:
        current = int(ufboot_match.group(1))
        total = int(ufboot_match.group(2))
        progress = 70 + round((min(current, total) / max(total, 1)) * 25)
        return {
            "stage": "bootstrap",
            "progress": progress,
            "bootstrap_current": current,
            "bootstrap_total": total,
            "message": f"Bootstrap 重复 {current}/{total}",
        }
    lowered = line.lower()
    if "computing initial" in lowered or "initial parsimony" in lowered:
        return {"stage": "tree_search", "progress": 32, "message": "正在生成初始树"}
    if "optimizing" in lowered or "log-likelihood" in lowered:
        return {"stage": "tree_search", "progress": 48, "message": "正在优化最大似然树"}
    if "best-fit model" in lowered or "model of substitution" in lowered:
        return {"stage": "model", "progress": 36, "message": "正在评估替换模型"}
    if "bootstrap" in lowered and bootstrap_total:
        return {"stage": "bootstrap", "progress": 70, "message": f"开始 Bootstrap，共 {bootstrap_total} 次"}
    return None


def _resolve_executable(label: str, *, env_var: str, aliases: list[str]) -> str:
    configured = os.environ.get(env_var, "").strip()
    if configured:
        configured_path = Path(configured).expanduser()
        if configured_path.is_file() and os.access(configured_path, os.X_OK):
            return str(configured_path)

    for alias in aliases:
        found = shutil.which(alias)
        if found:
            return found

    for directory in EXTRA_TOOL_DIRS:
        base = Path(directory).expanduser()
        for alias in aliases:
            candidate = base / alias
            if candidate.is_file() and os.access(candidate, os.X_OK):
                return str(candidate)
    return ""


def _missing_tool_message(command_label: str, env_var: str) -> str:
    searched = "、".join(EXTRA_TOOL_DIRS[:3])
    return f"未找到 {command_label}，无法构建最大似然树。请把可执行文件加入 PATH，或设置 {env_var}。已额外检查：{searched}"


def _normalize_tree_parameters(
    *,
    model: str | int,
    bootstrap: int | str,
    threads: int | str,
    seed: int | str,
) -> dict[str, Any]:
    normalized_model = str(model or "GTR+G").strip().upper()
    if not re.fullmatch(r"[A-Z0-9+._-]{1,40}", normalized_model):
        raise ValueError("IQ-TREE 模型参数包含不支持的字符")

    try:
        normalized_bootstrap = int(bootstrap or 0)
    except (TypeError, ValueError) as exc:
        raise ValueError("Bootstrap 必须是数字") from exc
    if normalized_bootstrap not in {0, 100, 500, 1000}:
        raise ValueError("Bootstrap 只能选择 0、100、500 或 1000")

    normalized_threads = str(threads or "AUTO").strip().upper()
    if normalized_threads != "AUTO":
        try:
            thread_count = int(normalized_threads)
        except (TypeError, ValueError) as exc:
            raise ValueError("线程数必须是 AUTO 或 1-16 的整数") from exc
        if thread_count < 1 or thread_count > 16:
            raise ValueError("线程数必须是 AUTO 或 1-16 的整数")
        normalized_threads = str(thread_count)

    normalized_seed = ""
    if str(seed or "").strip():
        try:
            seed_number = int(str(seed).strip())
        except (TypeError, ValueError) as exc:
            raise ValueError("随机种子必须是整数") from exc
        if seed_number < 1 or seed_number > 2147483647:
            raise ValueError("随机种子必须在 1-2147483647 之间")
        normalized_seed = str(seed_number)

    return {
        "model": normalized_model,
        "bootstrap": normalized_bootstrap,
        "threads": normalized_threads,
        "seed": normalized_seed,
    }


def _write_whole_genome_fasta(records: list[dict[str, Any]], output: Path) -> list[str]:
    included: list[str] = []
    with output.open("w", encoding="utf-8") as handle:
        for record in records:
            fasta = Path(str(record.get("final_fasta_path") or "")).expanduser()
            if not fasta.is_file():
                continue
            sample_name = str(record.get("sample_name") or record.get("sample_key") or fasta.stem)
            sequence = "N" * 100
            parts = _read_fasta_sequences(fasta)
            if parts:
                sequence = ("N" * 100).join(parts)
            handle.write(f">{_safe_id(sample_name)}\n")
            _write_wrapped(handle, sequence)
            included.append(sample_name)
    return included


def _write_locus_fasta(records: list[dict[str, Any]], output: Path, locus: str) -> list[str]:
    locus_safe = safe_filename(locus)
    allele_fasta = PUBMLST_ROOT / "blast" / "normalized_fasta" / f"{locus_safe}.fasta"
    if not allele_fasta.is_file():
        allele_fasta = PUBMLST_ROOT / "alleles" / f"{locus_safe}.fasta"
    if not allele_fasta.is_file():
        raise FileNotFoundError(f"未找到 locus allele FASTA: {locus}")
    allele_sequences = _read_fasta_dict(allele_fasta)
    included: list[str] = []
    with output.open("w", encoding="utf-8") as handle:
        for record in records:
            allele_id = _locus_allele_for_record(record, locus)
            if not allele_id:
                continue
            sequence = allele_sequences.get(allele_id)
            if not sequence:
                continue
            sample_name = str(record.get("sample_name") or record.get("sample_key") or allele_id)
            handle.write(f">{_safe_id(sample_name)}\n")
            _write_wrapped(handle, sequence)
            included.append(sample_name)
    return included


def _locus_allele_for_record(record: dict[str, Any], locus: str) -> str:
    metadata = _metadata_map(record)
    best_path = Path(str(metadata.get("analysis_pubmlst_allele_best_path") or "")).expanduser()
    if not best_path.is_file():
        return ""
    with best_path.open("r", encoding="utf-8", errors="replace", newline="") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            if str(row.get("locus") or "").strip().lower() == str(locus).strip().lower():
                return str(row.get("allele") or "").strip()
    return ""


def _metadata_map(record: dict[str, Any]) -> dict[str, Any]:
    try:
        items = json.loads(record.get("custom_metadata_json") or "[]")
    except Exception:
        items = []
    result: dict[str, Any] = {}
    for item in items if isinstance(items, list) else []:
        if isinstance(item, dict) and item.get("key"):
            result[str(item["key"])] = item.get("value")
    return result


def _tree_metadata(records: list[dict[str, Any]], included_samples: list[str]) -> list[dict[str, str]]:
    included = set(included_samples)
    rows: list[dict[str, str]] = []
    for record in records:
        sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
        if sample_name not in included:
            continue
        rows.append({
            "sample": sample_name,
            "tree_id": _safe_id(sample_name),
            "genome_id": str(record.get("genome_id") or record.get("sample_alias") or ""),
            "mlst_st": str(record.get("mlst_st") or ""),
            "serotype": str(record.get("serotype_result") or ""),
            "source": str(record.get("sample_source") or record.get("country") or ""),
            "collection_date": str(record.get("collection_date") or ""),
            "metadata_status": str(record.get("metadata_completion_label") or ""),
            "owner": str(record.get("owner") or ""),
        })
    return rows


def _write_metadata_tsv(path: Path, rows: list[dict[str, str]]) -> None:
    headers = ["sample", "tree_id", "genome_id", "mlst_st", "serotype", "source", "collection_date", "metadata_status", "owner"]
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=headers, delimiter="\t")
        writer.writeheader()
        writer.writerows(rows)


def _read_fasta_sequences(path: Path) -> list[str]:
    return list(_read_fasta_dict(path).values())


def _read_fasta_dict(path: Path) -> dict[str, str]:
    records: dict[str, str] = {}
    current = ""
    parts: list[str] = []
    for raw_line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        line = raw_line.strip()
        if not line:
            continue
        if line.startswith(">"):
            if current and parts:
                records[current] = "".join(parts).upper()
            current = line[1:].strip().split()[0].strip("'\"")
            parts = []
        else:
            parts.append(line)
    if current and parts:
        records[current] = "".join(parts).upper()
    return records


def _safe_id(value: str) -> str:
    return re.sub(r"[^A-Za-z0-9._-]+", "_", str(value or "sample")).strip("._") or "sample"


def _write_wrapped(handle, sequence: str) -> None:
    sequence = re.sub(r"[^A-Za-z.-]+", "N", sequence.upper())
    for index in range(0, len(sequence), 80):
        handle.write(sequence[index:index + 80] + "\n")
