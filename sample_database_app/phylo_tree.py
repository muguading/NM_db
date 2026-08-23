from __future__ import annotations

import csv
import json
import os
import re
import select
import shutil
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Callable

from .pubmlst_knowledge import DEFAULT_ROOT as PUBMLST_ROOT
from .pubmlst_knowledge import safe_filename


def _extra_tool_dirs() -> list[str]:
    candidates: list[Path] = []
    fasta_prefix = os.environ.get("NM_FASTA_PIPELINE_PREFIX", "").strip()
    if fasta_prefix:
        candidates.append(Path(fasta_prefix).expanduser() / "bin")
    conda_root = Path(os.environ.get("NM_CONDA_ROOT", "/opt/nm-genome-database/micromamba")).expanduser()
    candidates.extend(
        [
            conda_root / "envs" / "nm_fasta_pipeline" / "bin",
            conda_root / "bin",
            Path("/usr/local/bin"),
            Path.home() / "mambaforge" / "envs" / "nm_fasta_pipeline" / "bin",
            Path.home() / "miniforge3" / "envs" / "nm_fasta_pipeline" / "bin",
            Path.home() / "miniconda3" / "envs" / "nm_fasta_pipeline" / "bin",
            Path.home() / "anaconda3" / "envs" / "nm_fasta_pipeline" / "bin",
            Path.home() / "mambaforge" / "bin",
            Path.home() / "miniforge3" / "bin",
            Path.home() / "miniconda3" / "bin",
            Path.home() / "anaconda3" / "bin",
        ]
    )
    seen: set[str] = set()
    resolved: list[str] = []
    for path in candidates:
        text = str(path)
        if text in seen:
            continue
        seen.add(text)
        resolved.append(text)
    return resolved


class TreeBuildCancelled(Exception):
    """Raised when the user cancels a running tree build."""


def preview_phylogenetic_tree_inputs(
    records: list[dict[str, Any]],
    *,
    mode: str,
    method: str = "ml",
    locus: str = "",
    mst_distance_source: str = "locus_sequence",
) -> dict[str, Any]:
    mode = str(mode or "whole_genome").strip()
    method = str(method or "ml").strip()
    locus = str(locus or "").strip()
    selected_count = len(records)
    eligible: list[dict[str, str]] = []
    skipped: list[dict[str, str]] = []

    if mode == "locus":
        if not locus:
            return {
                "ok": False,
                "selected_count": selected_count,
                "eligible_count": 0,
                "reason": "按 locus 建树必须填写 locus 名称",
                "eligible_samples": [],
                "skipped_samples": [],
            }
        allele_fasta = _locus_allele_fasta_path(locus)
        allele_sequences = _read_fasta_dict(allele_fasta) if allele_fasta.is_file() else {}
        requires_sequence = method == "ml" or str(mst_distance_source or "locus_sequence") == "locus_sequence"
        for record in records:
            sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
            allele_id = _locus_allele_for_record(record, locus)
            if not allele_id:
                skipped.append({"sample": sample_name, "reason": f"未找到 {locus} allele best-hit"})
                continue
            sequence = _allele_sequence_for_locus(allele_sequences, locus, allele_id) if requires_sequence else "profile"
            if requires_sequence and not sequence:
                skipped.append({"sample": sample_name, "reason": f"{locus}_{allele_id} 缺少 allele 序列"})
                continue
            eligible.append({"sample": sample_name, "allele": allele_id})
        reason = f"Locus {locus} 可用于建树的样本为 {len(eligible)} 个"
    else:
        for record in records:
            sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
            fasta = Path(str(record.get("final_fasta_path") or "")).expanduser()
            if fasta.is_file():
                eligible.append({"sample": sample_name, "fasta": str(fasta)})
            else:
                skipped.append({"sample": sample_name, "reason": "缺少 final fasta"})
        reason = f"全基因组可用于建树的样本为 {len(eligible)} 个"

    ok = len(eligible) >= 3
    return {
        "ok": ok,
        "selected_count": selected_count,
        "eligible_count": len(eligible),
        "skipped_count": len(skipped),
        "reason": reason if ok else f"{reason}，少于 3 个",
        "eligible_samples": eligible[:20],
        "skipped_samples": skipped[:20],
        "mode": mode,
        "method": method,
        "locus": locus,
    }


def build_phylogenetic_tree(
    records: list[dict[str, Any]],
    *,
    output_root: Path,
    mode: str,
    method: str = "ml",
    locus: str = "",
    label: str = "",
    note: str = "",
    model: str = "GTR+G",
    bootstrap: int | str = 0,
    threads: int | str = "AUTO",
    seed: int | str = "",
    mst_distance_source: str = "locus_sequence",
    mst_algorithm: str = "MSTreeV2",
    annotation_fields: list[dict[str, str]] | None = None,
    annotation_catalog: list[dict[str, str]] | None = None,
    progress_callback: Callable[[dict[str, Any]], None] | None = None,
    cancel_checker: Callable[[], bool] | None = None,
) -> dict[str, Any]:
    mode = str(mode or "whole_genome").strip()
    if mode not in {"whole_genome", "locus"}:
        raise ValueError("建树类型只支持 whole_genome 或 locus")
    method = str(method or "ml").strip()
    if method not in {"ml", "mst"}:
        raise ValueError("构树方法只支持 ml 或 mst")
    if mode == "locus" and not str(locus or "").strip():
        raise ValueError("按 locus 建树时必须填写 locus 名称")
    if len(records) < 3:
        raise ValueError("构建进化树至少需要 3 个样本")
    if method == "mst":
        return _build_minimum_spanning_tree(
            records,
            output_root=output_root,
            mode=mode,
            locus=locus,
            label=label,
            note=note,
            threads=threads,
            seed=seed,
            mst_distance_source=mst_distance_source,
            mst_algorithm=mst_algorithm,
            annotation_fields=annotation_fields,
            annotation_catalog=annotation_catalog,
            progress_callback=progress_callback,
            cancel_checker=cancel_checker,
        )
    tree_parameters = _normalize_tree_parameters(model=model, bootstrap=bootstrap, threads=threads, seed=seed)

    iqtree = _resolve_executable("IQ-TREE", env_var="IQTREE_PATH", aliases=["iqtree3", "iqtree2", "iqtree"])
    if not iqtree:
        raise RuntimeError(_missing_tool_message("iqtree3/iqtree2/iqtree", "IQTREE_PATH"))
    if mode == "locus":
        mafft = _resolve_executable("mafft", env_var="MAFFT_PATH", aliases=["mafft"])
        if not mafft:
            raise RuntimeError(_missing_tool_message("mafft", "MAFFT_PATH"))
    else:
        mafft = ""
        snippy = _resolve_executable("snippy", env_var="SNIPPY_PATH", aliases=["snippy"])
        snippy_core = _resolve_executable("snippy-core", env_var="SNIPPY_CORE_PATH", aliases=["snippy-core"])
        if not snippy or not snippy_core:
            raise RuntimeError("全基因组构树需要 snippy 与 snippy-core。请把可执行文件加入 PATH，或设置 SNIPPY_PATH / SNIPPY_CORE_PATH。")

    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    safe_locus = safe_filename(locus) if locus else "whole_genome"
    run_dir = output_root / f"{run_id}_{mode}_{safe_locus}"
    run_dir.mkdir(parents=True, exist_ok=True)

    if mode == "locus":
        input_fasta = run_dir / "input.fasta"
        included = _write_locus_fasta(records, input_fasta, locus)
        if len(included) < 3:
            raise ValueError("可用于建树的样本少于 3 个")
        _emit_progress(progress_callback, stage="alignment", progress=8, message="正在写入建树 FASTA")
        alignment = run_dir / "alignment.fasta"
        with alignment.open("w", encoding="utf-8") as handle:
            _run_command([mafft, "--auto", "--quiet", str(input_fasta)], stdout=handle, cancel_checker=cancel_checker, error_label="mafft failed")
        alignment_method = "mafft"
        reference_fasta = ""
        snippy_dirs: list[str] = []
        _emit_progress(progress_callback, stage="iqtree", progress=22, message="序列比对完成，启动 IQ-TREE")
    else:
        input_fasta = run_dir / "input.fasta"
        included, alignment, reference_fasta, snippy_dirs = _prepare_whole_genome_snippy_alignment(
            records,
            run_dir,
            threads=tree_parameters["threads"],
            progress_callback=progress_callback,
            cancel_checker=cancel_checker,
        )
        alignment_method = "snippy-core"
        _emit_progress(progress_callback, stage="iqtree", progress=62, message="核心 SNP 对齐完成，启动 IQ-TREE")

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
    _run_iqtree_with_progress(
        iqtree_args,
        run_dir,
        tree_parameters,
        progress_callback,
        cancel_checker,
        start_progress=62 if mode == "whole_genome" else 22,
    )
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
        "tree_data_mode": mode,
        "tree_method": "ml",
        "method": "maximum_likelihood",
        "locus": str(locus or ""),
        "parameters": tree_parameters,
        "alignment_method": alignment_method,
        "sample_count": len(included),
        "included_samples": included,
        "annotation_fields": _normalize_annotation_fields(annotation_fields),
        "annotation_catalog": _normalize_annotation_catalog(annotation_catalog, records),
        "metadata": _tree_metadata(records, included),
        "output_dir": str(run_dir),
        "input_fasta": str(input_fasta),
        "alignment_fasta": str(alignment),
        "reference_fasta": reference_fasta,
        "snippy_dirs": snippy_dirs,
        "treefile": str(treefile),
        "newick": newick,
    }
    _write_metadata_tsv(run_dir / "grapetree_metadata.tsv", result["metadata"], result["annotation_catalog"])
    (run_dir / "tree_result.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def _build_minimum_spanning_tree(
    records: list[dict[str, Any]],
    *,
    output_root: Path,
    mode: str,
    locus: str = "",
    label: str = "",
    note: str = "",
    threads: int | str = "AUTO",
    seed: int | str = "",
    mst_distance_source: str = "locus_sequence",
    mst_algorithm: str = "MSTreeV2",
    annotation_fields: list[dict[str, str]] | None = None,
    annotation_catalog: list[dict[str, str]] | None = None,
    progress_callback: Callable[[dict[str, Any]], None] | None = None,
    cancel_checker: Callable[[], bool] | None = None,
) -> dict[str, Any]:
    tree_parameters = _normalize_mst_parameters(
        threads=threads,
        seed=seed,
        mst_distance_source=mst_distance_source,
        mst_algorithm=mst_algorithm,
    )
    grapetree = _resolve_executable("grapetree", env_var="GRAPETREE_PATH", aliases=["grapetree"])
    if not grapetree:
        raise RuntimeError("未检测到 grapetree，请确认软件环境已正确安装并加入 PATH。")

    mafft = ""
    if mode == "locus":
        mafft = _resolve_executable("mafft", env_var="MAFFT_PATH", aliases=["mafft"])
        if not mafft:
            raise RuntimeError(_missing_tool_message("mafft", "MAFFT_PATH"))
    else:
        snippy = _resolve_executable("snippy", env_var="SNIPPY_PATH", aliases=["snippy"])
        snippy_core = _resolve_executable("snippy-core", env_var="SNIPPY_CORE_PATH", aliases=["snippy-core"])
        if not snippy or not snippy_core:
            raise RuntimeError("全基因组最小生成树需要 snippy 与 snippy-core。请把可执行文件加入 PATH，或设置 SNIPPY_PATH / SNIPPY_CORE_PATH。")

    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    safe_locus = safe_filename(locus) if locus else "whole_genome"
    run_dir = output_root / f"{run_id}_{mode}_{safe_locus}_mst"
    run_dir.mkdir(parents=True, exist_ok=True)

    _emit_progress(progress_callback, stage="profile", progress=10, message="正在生成 GrapeTree 输入")
    included: list[str]
    profile_path: Path
    input_fasta = ""
    alignment_fasta = ""
    alignment_method = "mafft" if mode == "locus" else "snippy-core"
    reference_fasta = ""
    snippy_dirs: list[str] = []
    if mode == "locus":
        input_path = run_dir / "input.fasta"
        included = _write_locus_fasta(records, input_path, locus)
        if len(included) < 3:
            raise ValueError("可用于建树的样本少于 3 个")
        input_fasta = str(input_path)
        alignment_path = run_dir / "locus_alignment.fasta"
        _emit_progress(progress_callback, stage="alignment", progress=18, message="正在进行 locus 序列对齐")
        with alignment_path.open("w", encoding="utf-8") as handle:
            _run_command([mafft, "--auto", "--quiet", str(input_path)], stdout=handle, cancel_checker=cancel_checker, error_label="mafft failed")
        alignment_fasta = str(alignment_path)
        profile_path = alignment_path
    else:
        input_path = run_dir / "input.fasta"
        included, alignment_path, reference_fasta, snippy_dirs = _prepare_whole_genome_snippy_alignment(
            records,
            run_dir,
            threads=tree_parameters["threads"],
            progress_callback=progress_callback,
            cancel_checker=cancel_checker,
        )
        input_fasta = str(input_path)
        alignment_fasta = str(alignment_path)
        profile_path = alignment_path
    if len(included) < 3:
        raise ValueError("可用于建树的样本少于 3 个")

    _emit_progress(progress_callback, stage="grapetree", progress=36, message="正在运行 GrapeTree 生成最小生成树")
    treefile = run_dir / "grapetree_mst.treefile"
    log_path = run_dir / "grapetree.log"
    grapetree_args = [
        grapetree,
        "--profile",
        str(profile_path),
        "--method",
        tree_parameters["mst_algorithm"],
        "--n_proc",
        tree_parameters["threads_for_grapetree"],
    ]
    completed = _run_command(grapetree_args, cwd=run_dir, capture_output=True, cancel_checker=cancel_checker, error_label="grapetree failed", check=False)
    log_path.write_text((completed.stderr or "") + ("\n" if completed.stderr else "") + (completed.stdout or ""), encoding="utf-8")
    if completed.returncode != 0:
        error_text = (completed.stderr or completed.stdout or "grapetree failed").strip()
        if "IndexError: list index out of range" not in error_text:
            raise RuntimeError(error_text)
        newick = _star_newick(included)
    else:
        newick = (completed.stdout or "").strip()
    if not newick:
        raise RuntimeError("GrapeTree 未生成 Newick 输出")
    treefile.write_text(newick + "\n", encoding="utf-8")
    _emit_progress(progress_callback, stage="finalizing", progress=96, message="GrapeTree 完成，正在整理结果文件")

    result = {
        "status": "completed",
        "tree_id": run_dir.name,
        "run_id": run_id,
        "label": str(label or "").strip(),
        "note": str(note or "").strip(),
        "mode": mode,
        "tree_data_mode": mode,
        "tree_method": "mst",
        "method": "minimum_spanning_tree",
        "locus": str(locus or ""),
        "parameters": tree_parameters,
        "alignment_method": alignment_method,
        "sample_count": len(included),
        "included_samples": included,
        "annotation_fields": _normalize_annotation_fields(annotation_fields),
        "annotation_catalog": _normalize_annotation_catalog(annotation_catalog, records),
        "metadata": _tree_metadata(records, included),
        "output_dir": str(run_dir),
        "input_fasta": input_fasta,
        "alignment_fasta": alignment_fasta,
        "reference_fasta": reference_fasta,
        "snippy_dirs": snippy_dirs,
        "profile": str(profile_path),
        "treefile": str(treefile),
        "grapetree_log": str(log_path),
        "newick": newick,
    }
    _write_metadata_tsv(run_dir / "grapetree_metadata.tsv", result["metadata"], result["annotation_catalog"])
    (run_dir / "tree_result.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def _emit_progress(progress_callback: Callable[[dict[str, Any]], None] | None, **payload: Any) -> None:
    if progress_callback:
        progress_callback(payload)


def _check_cancelled(cancel_checker: Callable[[], bool] | None) -> None:
    if cancel_checker and cancel_checker():
        raise TreeBuildCancelled("用户已停止进化树构建")


def _run_command(
    args: list[str],
    *,
    cwd: Path | None = None,
    stdout: Any = subprocess.PIPE,
    capture_output: bool = False,
    cancel_checker: Callable[[], bool] | None = None,
    error_label: str = "command failed",
    check: bool = True,
) -> subprocess.CompletedProcess[str]:
    _check_cancelled(cancel_checker)
    stderr = subprocess.PIPE
    if capture_output:
        stdout = subprocess.PIPE
    process = subprocess.Popen(args, cwd=cwd, text=True, stdout=stdout, stderr=stderr, env=_command_env(args))
    while process.poll() is None:
        try:
            _check_cancelled(cancel_checker)
        except TreeBuildCancelled:
            _terminate_process(process)
            raise
        try:
            process.wait(timeout=0.5)
        except subprocess.TimeoutExpired:
            pass
    out_text = ""
    err_text = ""
    if capture_output:
        out_text, err_text = process.communicate()
    else:
        _out, err_text = process.communicate()
        out_text = _out or ""
    completed = subprocess.CompletedProcess(args, process.returncode or 0, out_text or "", err_text or "")
    if check and completed.returncode != 0:
        raise RuntimeError((completed.stderr or completed.stdout or error_label).strip())
    return completed


def _terminate_process(process: subprocess.Popen[str]) -> None:
    if process.poll() is not None:
        return
    process.terminate()
    try:
        process.wait(timeout=5)
    except subprocess.TimeoutExpired:
        process.kill()
        process.wait(timeout=5)


def _command_env(args: list[str]) -> dict[str, str]:
    env = dict(os.environ)
    if not args:
        return env
    executable = Path(str(args[0])).expanduser()
    if not executable.is_absolute() or not executable.is_file():
        return env
    bin_dir = executable.parent
    prefix = bin_dir.parent
    env["PATH"] = f"{bin_dir}{os.pathsep}{env.get('PATH', '')}"
    if prefix.name and (prefix / "conda-meta").is_dir():
        env["CONDA_PREFIX"] = str(prefix)
        perl_paths = [
            prefix / "lib" / "perl5" / "site_perl",
            prefix / "lib" / "perl5" / "vendor_perl",
            prefix / "lib" / "perl5",
        ]
        existing_perl5lib = env.get("PERL5LIB", "")
        env["PERL5LIB"] = os.pathsep.join([str(path) for path in perl_paths if path.exists()] + ([existing_perl5lib] if existing_perl5lib else []))
    return env


def _prepare_whole_genome_snippy_alignment(
    records: list[dict[str, Any]],
    run_dir: Path,
    *,
    threads: int | str,
    progress_callback: Callable[[dict[str, Any]], None] | None,
    cancel_checker: Callable[[], bool] | None = None,
) -> tuple[list[str], Path, str, list[str]]:
    snippy = _resolve_executable("snippy", env_var="SNIPPY_PATH", aliases=["snippy"])
    snippy_core = _resolve_executable("snippy-core", env_var="SNIPPY_CORE_PATH", aliases=["snippy-core"])
    if not snippy or not snippy_core:
        raise RuntimeError("全基因组构树需要 snippy 与 snippy-core。请把可执行文件加入 PATH，或设置 SNIPPY_PATH / SNIPPY_CORE_PATH。")

    genomes = _whole_genome_inputs(records)
    if len(genomes) < 3:
        raise ValueError("可用于建树的样本少于 3 个")

    input_fasta = run_dir / "input.fasta"
    included = _write_whole_genome_fasta(records, input_fasta)
    reference_name, _reference_id, reference_fasta = genomes[0]
    _emit_progress(progress_callback, stage="snippy", progress=10, message=f"使用 {reference_name} 作为 snippy reference")
    snippy_root = run_dir / "snippy"
    snippy_root.mkdir(parents=True, exist_ok=True)
    cpus = _threads_for_snippy(threads)
    snippy_dirs: list[str] = []
    total = len(genomes)
    for index, (sample_name, sample_id, fasta_path) in enumerate(genomes, start=1):
        _check_cancelled(cancel_checker)
        out_dir = snippy_root / sample_id
        progress = 12 + round((index - 1) / max(total, 1) * 42)
        _emit_progress(progress_callback, stage="snippy", progress=progress, message=f"snippy 变异检测 {index}/{total}: {sample_name}")
        log_path = out_dir.with_suffix(".log")
        args = [
            snippy,
            "--force",
            "--outdir",
            str(out_dir),
            "--ref",
            str(reference_fasta),
            "--ctgs",
            str(fasta_path),
            "--cpus",
            cpus,
        ]
        completed = _run_command(args, capture_output=True, cancel_checker=cancel_checker, error_label="snippy failed", check=False)
        log_path.write_text((completed.stderr or "") + ("\n" if completed.stderr else "") + (completed.stdout or ""), encoding="utf-8")
        if completed.returncode != 0:
            raise RuntimeError((completed.stderr or completed.stdout or f"snippy failed: {sample_name}").strip())
        snippy_dirs.append(str(out_dir))

    _emit_progress(progress_callback, stage="snippy_core", progress=58, message="正在运行 snippy-core 生成核心 SNP 对齐")
    prefix = run_dir / "core"
    core_log = run_dir / "snippy-core.log"
    completed = _run_command([snippy_core, "--prefix", str(prefix), *snippy_dirs], cwd=run_dir, capture_output=True, cancel_checker=cancel_checker, error_label="snippy-core failed", check=False)
    core_log.write_text((completed.stderr or "") + ("\n" if completed.stderr else "") + (completed.stdout or ""), encoding="utf-8")
    if completed.returncode != 0:
        raise RuntimeError((completed.stderr or completed.stdout or "snippy-core failed").strip())
    alignment = run_dir / "core.full.aln"
    if not alignment.is_file():
        alignment = run_dir / "core.aln"
    if not alignment.is_file():
        raise RuntimeError("snippy-core 未生成 core alignment")
    _emit_progress(progress_callback, stage="snippy_core", progress=62, message="snippy-core 完成，已生成核心 SNP 对齐")
    return [sample_name for sample_name, _sample_id, _path in genomes], alignment, str(reference_fasta), snippy_dirs


def _whole_genome_inputs(records: list[dict[str, Any]]) -> list[tuple[str, str, Path]]:
    genomes: list[tuple[str, str, Path]] = []
    seen_ids: set[str] = set()
    for record in records:
        fasta = Path(str(record.get("final_fasta_path") or "")).expanduser()
        if not fasta.is_file():
            continue
        sample_name = str(record.get("sample_name") or record.get("sample_key") or fasta.stem)
        sample_id = _safe_id(sample_name)
        if sample_id in seen_ids:
            sample_id = _safe_id(f"{sample_name}_{len(seen_ids) + 1}")
        seen_ids.add(sample_id)
        genomes.append((sample_name, sample_id, fasta))
    return genomes


def _threads_for_snippy(threads: int | str) -> str:
    normalized = str(threads or "AUTO").strip().upper()
    if normalized == "AUTO":
        return "4"
    try:
        value = int(normalized)
    except (TypeError, ValueError):
        return "4"
    return str(max(1, min(value, 16)))


def _run_iqtree_with_progress(
    iqtree_args: list[str],
    run_dir: Path,
    tree_parameters: dict[str, Any],
    progress_callback: Callable[[dict[str, Any]], None] | None,
    cancel_checker: Callable[[], bool] | None = None,
    start_progress: int = 22,
) -> None:
    _check_cancelled(cancel_checker)
    process = subprocess.Popen(
        iqtree_args,
        cwd=run_dir,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        bufsize=1,
        env=_command_env(iqtree_args),
    )
    log_lines: list[str] = []
    last_progress = int(start_progress or 22)
    bootstrap_total = int(tree_parameters.get("bootstrap") or 0)
    stream = process.stdout
    if stream:
        while process.poll() is None:
            try:
                _check_cancelled(cancel_checker)
            except TreeBuildCancelled:
                _terminate_process(process)
                raise
            ready, _write_ready, _error_ready = select.select([stream], [], [], 0.5)
            if not ready:
                continue
            raw_line = stream.readline()
            if not raw_line:
                continue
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
        for raw_line in stream:
            line = raw_line.strip()
            if line:
                log_lines.append(line)
    while process.poll() is None:
        try:
            _check_cancelled(cancel_checker)
        except TreeBuildCancelled:
            _terminate_process(process)
            raise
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

    for directory in _extra_tool_dirs():
        base = Path(directory).expanduser()
        for alias in aliases:
            candidate = base / alias
            if candidate.is_file() and os.access(candidate, os.X_OK):
                return str(candidate)
    return ""


def _missing_tool_message(command_label: str, env_var: str) -> str:
    searched = "、".join(_extra_tool_dirs()[:3])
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


def _normalize_mst_parameters(
    *,
    threads: int | str,
    seed: int | str,
    mst_distance_source: str,
    mst_algorithm: str,
) -> dict[str, Any]:
    normalized_threads = str(threads or "AUTO").strip().upper()
    if normalized_threads == "AUTO":
        grapetree_threads = "5"
    else:
        try:
            thread_count = int(normalized_threads)
        except (TypeError, ValueError) as exc:
            raise ValueError("线程数必须是 AUTO 或 1-16 的整数") from exc
        if thread_count < 1 or thread_count > 16:
            raise ValueError("线程数必须是 AUTO 或 1-16 的整数")
        normalized_threads = str(thread_count)
        grapetree_threads = normalized_threads

    normalized_seed = ""
    if str(seed or "").strip():
        try:
            seed_number = int(str(seed).strip())
        except (TypeError, ValueError) as exc:
            raise ValueError("随机种子必须是整数") from exc
        if seed_number < 1 or seed_number > 2147483647:
            raise ValueError("随机种子必须在 1-2147483647 之间")
        normalized_seed = str(seed_number)

    source = str(mst_distance_source or "locus_sequence").strip()
    if source not in {"locus_sequence", "snp_distance_matrix", "pairwise_distance"}:
        raise ValueError("MST 距离来源只支持 locus_sequence、snp_distance_matrix 或 pairwise_distance")

    algorithm = str(mst_algorithm or "MSTreeV2").strip()
    if algorithm not in {"MSTreeV2", "MSTree"}:
        raise ValueError("GrapeTree 算法只支持 MSTreeV2 或 MSTree")

    return {
        "threads": normalized_threads,
        "threads_for_grapetree": grapetree_threads,
        "seed": normalized_seed,
        "mst_distance_source": source,
        "mst_algorithm": algorithm,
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


def _write_locus_profile(records: list[dict[str, Any]], output: Path, locus: str) -> list[str]:
    included: list[str] = []
    with output.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.writer(handle, delimiter="\t")
        writer.writerow(["ID", safe_filename(locus)])
        for record in records:
            allele_id = _locus_allele_for_record(record, locus)
            if not allele_id:
                continue
            sample_name = str(record.get("sample_name") or record.get("sample_key") or allele_id)
            writer.writerow([_safe_id(sample_name), allele_id])
            included.append(sample_name)
    return included


def _star_newick(sample_names: list[str]) -> str:
    labels = [_safe_id(name) for name in sample_names if str(name or "").strip()]
    return "(" + ",".join(f"{label}:0" for label in labels) + ");"


def _write_locus_fasta(records: list[dict[str, Any]], output: Path, locus: str) -> list[str]:
    allele_fasta = _locus_allele_fasta_path(locus)
    if not allele_fasta.is_file():
        raise FileNotFoundError(f"未找到 locus allele FASTA: {locus}")
    allele_sequences = _read_fasta_dict(allele_fasta)
    included: list[str] = []
    with output.open("w", encoding="utf-8") as handle:
        for record in records:
            allele_id = _locus_allele_for_record(record, locus)
            if not allele_id:
                continue
            sequence = _allele_sequence_for_locus(allele_sequences, locus, allele_id)
            if not sequence:
                continue
            sample_name = str(record.get("sample_name") or record.get("sample_key") or allele_id)
            handle.write(f">{_safe_id(sample_name)}\n")
            _write_wrapped(handle, sequence)
            included.append(sample_name)
    return included


def _locus_allele_fasta_path(locus: str) -> Path:
    locus_safe = safe_filename(locus)
    allele_fasta = PUBMLST_ROOT / "blast" / "normalized_fasta" / f"{locus_safe}.fasta"
    if not allele_fasta.is_file():
        allele_fasta = PUBMLST_ROOT / "alleles" / f"{locus_safe}.fasta"
    return allele_fasta


def _allele_sequence_for_locus(allele_sequences: dict[str, str], locus: str, allele_id: str) -> str:
    allele = str(allele_id or "").strip()
    if not allele:
        return ""
    locus_safe = safe_filename(locus)
    candidates = [
        allele,
        f"{locus_safe}_{allele}",
        f"{str(locus or '').strip()}_{allele}",
    ]
    for candidate in candidates:
        sequence = allele_sequences.get(candidate)
        if sequence:
            return sequence
    return ""


def _locus_allele_for_record(record: dict[str, Any], locus: str) -> str:
    metadata = _metadata_map(record)
    candidate_paths: list[Path] = []
    best_path = Path(str(metadata.get("analysis_pubmlst_allele_best_path") or "")).expanduser()
    if best_path.is_file():
        candidate_paths.append(best_path)
    discovered = _discover_pubmlst_allele_best_path(record)
    if discovered.is_file() and discovered not in candidate_paths:
        candidate_paths.append(discovered)
    for path in candidate_paths:
        allele = _read_locus_allele_from_best_path(path, locus)
        if allele:
            return allele
    return ""


def _read_locus_allele_from_best_path(best_path: Path, locus: str) -> str:
    with best_path.open("r", encoding="utf-8", errors="replace", newline="") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            if str(row.get("locus") or "").strip().lower() == str(locus).strip().lower():
                return str(row.get("allele") or "").strip()
    return ""


def _discover_pubmlst_allele_best_path(record: dict[str, Any]) -> Path:
    analysis_root = Path(os.environ.get("SAMPLE_DB_DATA_ROOT", str(PUBMLST_ROOT.parent.parent))).expanduser() / "analysis_runs"
    candidates = [
        str(record.get("sample_name") or "").strip(),
        str(record.get("genome_id") or "").strip(),
        str(record.get("sample_key") or "").strip().split("::")[-1],
    ]
    for name in [item for item in candidates if item]:
        direct = analysis_root / name
        if direct.is_dir():
            matches = sorted(direct.rglob("*.pubmlst_allele_best.tsv"), key=lambda path: path.stat().st_mtime, reverse=True)
            if matches:
                return matches[0]
    return Path("")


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


DEFAULT_TREE_ANNOTATION_FIELDS = [
    {"key": "mlst_st", "label": "ST"},
    {"key": "serotype", "label": "血清型"},
    {"key": "source", "label": "来源"},
]

CORE_TREE_METADATA_FIELDS = [
    {"key": "sample", "label": "样本名称"},
    {"key": "tree_id", "label": "树节点 ID"},
    {"key": "genome_id", "label": "基因组编号"},
    *DEFAULT_TREE_ANNOTATION_FIELDS,
    {"key": "collection_date", "label": "采样日期"},
    {"key": "metadata_status", "label": "主档状态"},
    {"key": "owner", "label": "负责人"},
]

TREE_METADATA_SKIP_KEYS = {
    "custom_metadata_json",
    "allele_calls_json",
    "analysis_result_json",
    "report_payload_json",
}


def _tree_metadata(records: list[dict[str, Any]], included_samples: list[str]) -> list[dict[str, str]]:
    included = set(included_samples)
    rows: list[dict[str, str]] = []
    for record in records:
        sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
        if sample_name not in included:
            continue
        row = {
            "sample": sample_name,
            "tree_id": _safe_id(sample_name),
            "genome_id": str(record.get("genome_id") or record.get("sample_alias") or ""),
            "mlst_st": str(record.get("mlst_st") or ""),
            "serotype": str(record.get("serotype_result") or ""),
            "source": str(record.get("sample_source") or record.get("country") or ""),
            "collection_date": str(record.get("collection_date") or ""),
            "metadata_status": str(record.get("metadata_completion_label") or ""),
            "owner": str(record.get("owner") or ""),
        }
        for key, value in record.items():
            normalized_key = str(key or "").strip()
            if not normalized_key or normalized_key in row or normalized_key in TREE_METADATA_SKIP_KEYS:
                continue
            if isinstance(value, (dict, list, tuple, set)):
                continue
            row[normalized_key] = str(value or "")
        for item in _parse_custom_metadata(record.get("custom_metadata_json")):
            metadata_key = str(item.get("key") or "").strip()
            if not metadata_key:
                continue
            row[f"metadata:{metadata_key}"] = _metadata_item_value(item)
        rows.append(row)
    return rows


def _write_metadata_tsv(path: Path, rows: list[dict[str, str]], catalog: list[dict[str, str]] | None = None) -> None:
    preferred_headers = [item["key"] for item in CORE_TREE_METADATA_FIELDS]
    preferred_headers.extend(item.get("key", "") for item in (catalog or []) if item.get("key"))
    dynamic_headers: list[str] = []
    seen: set[str] = set()
    for header in preferred_headers:
        if header and header not in seen:
            seen.add(header)
            dynamic_headers.append(header)
    for row in rows:
        for key in row:
            if key not in seen:
                seen.add(key)
                dynamic_headers.append(key)
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=dynamic_headers, delimiter="\t", extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)


def _normalize_annotation_fields(items: list[dict[str, str]] | None) -> list[dict[str, str]]:
    normalized: list[dict[str, str]] = []
    seen: set[str] = set()
    source = items if isinstance(items, list) and items else DEFAULT_TREE_ANNOTATION_FIELDS
    for item in source:
        if not isinstance(item, dict):
            continue
        key = str(item.get("key") or "").strip()
        if not key or key in seen:
            continue
        label = str(item.get("label") or key).strip() or key
        normalized.append({"key": key, "label": label})
        seen.add(key)
        if len(normalized) >= 12:
            break
    return normalized or list(DEFAULT_TREE_ANNOTATION_FIELDS)


def _normalize_annotation_catalog(items: list[dict[str, str]] | None, records: list[dict[str, Any]]) -> list[dict[str, str]]:
    catalog: list[dict[str, str]] = []
    seen: set[str] = set()
    for item in [*CORE_TREE_METADATA_FIELDS, *((items or []) if isinstance(items, list) else [])]:
        if not isinstance(item, dict):
            continue
        key = str(item.get("key") or "").strip()
        if not key or key in seen:
            continue
        label = str(item.get("label") or key).strip() or key
        catalog.append({"key": key, "label": label})
        seen.add(key)
    for record in records:
        for key in record:
            normalized_key = str(key or "").strip()
            if not normalized_key or normalized_key in seen or normalized_key in TREE_METADATA_SKIP_KEYS:
                continue
            catalog.append({"key": normalized_key, "label": _humanize_field_key(normalized_key)})
            seen.add(normalized_key)
        for item in _parse_custom_metadata(record.get("custom_metadata_json")):
            metadata_key = str(item.get("key") or "").strip()
            key = f"metadata:{metadata_key}" if metadata_key else ""
            if not key or key in seen:
                continue
            catalog.append({"key": key, "label": str(item.get("label") or metadata_key)})
            seen.add(key)
    return catalog


def _parse_custom_metadata(raw: Any) -> list[dict[str, Any]]:
    if isinstance(raw, list):
        return [item for item in raw if isinstance(item, dict)]
    try:
        parsed = json.loads(str(raw or "[]"))
    except (TypeError, ValueError, json.JSONDecodeError):
        return []
    return [item for item in parsed if isinstance(item, dict)] if isinstance(parsed, list) else []


def _metadata_item_value(item: dict[str, Any]) -> str:
    raw = item.get("value")
    if isinstance(raw, list):
        return "、".join(str(value).strip() for value in raw if str(value).strip())
    return str(raw or "").strip()


def _humanize_field_key(key: str) -> str:
    return key.replace("_", " ").strip().title() or key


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
