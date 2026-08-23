#!/usr/bin/env python3
from __future__ import annotations

import argparse
import csv
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path


DEFAULT_INSTALL_ROOT = Path(os.environ.get("NM_INSTALL_ROOT", "/opt/nm-genome-database")).expanduser()
DEFAULT_CONDA_ROOT = Path(os.environ.get("NM_CONDA_ROOT", str(DEFAULT_INSTALL_ROOT / "micromamba"))).expanduser()
SEROTYPE_COLUMNS = ("SEROGROUP", "MLST", "PorA", "FetA", "PorB", "fHbp", "NHBA", "NadA", "BAST")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="独立运行脑膜炎奈瑟菌血清型鉴定（meningotype）。")
    parser.add_argument("-i", "--input", required=True, help="输入 FASTA")
    parser.add_argument("-o", "--output", default="", help="输出 TSV；默认写入 <输入名>_serotype_result.tsv")
    parser.add_argument("--json", default="", help="可选 JSON 摘要输出路径")
    parser.add_argument("-t", "--threads", type=int, default=2, help="线程数")
    parser.add_argument("--env", default=os.environ.get("NM_MENINGOTYPE_ENV", ""), help="Micromamba/Conda 环境名，默认自动查找")
    parser.add_argument("--env-prefix", default=os.environ.get("NM_MENINGOTYPE_PREFIX", ""), help="直接指定 meningotype 环境路径")
    parser.add_argument("--conda-root", default=str(DEFAULT_CONDA_ROOT), help="Micromamba/Conda 根目录")
    return parser.parse_args()


def resolve_env_prefix(args: argparse.Namespace) -> Path:
    return resolve_env_prefix_from_settings(args.env_prefix, args.env, args.conda_root)


def resolve_env_prefix_from_settings(env_prefix: str = "", env_name: str = "", conda_root: str | Path | None = None) -> Path:
    env_prefix = env_prefix or os.environ.get("NM_MENINGOTYPE_PREFIX", "")
    env_name = env_name or os.environ.get("NM_MENINGOTYPE_ENV", "")
    conda_root = Path(conda_root or DEFAULT_CONDA_ROOT).expanduser()
    if env_prefix:
        prefix = Path(env_prefix).expanduser()
        python_bin = prefix / "bin" / "python"
        if python_bin.is_file() and _python_has_meningotype(prefix):
            return prefix
        raise FileNotFoundError(f"指定的环境不可用或未安装 meningotype: {prefix}\n{_meningotype_import_error(prefix)}")

    candidates = [env_name] if env_name else []
    candidates.extend(["meningotype", "nm_auxiliary", "nm_fasta_pipeline"])
    seen: set[str] = set()
    diagnostics: list[str] = []
    for name in candidates:
        name = str(name or "").strip()
        if not name or name in seen:
            continue
        seen.add(name)
        prefix = conda_root / "envs" / name
        python_bin = prefix / "bin" / "python"
        if not python_bin.is_file():
            diagnostics.append(f"- {name}: 缺少 {python_bin}")
            continue
        if (prefix / "bin" / "meningotype").is_file() or _python_has_meningotype(prefix):
            return prefix
        diagnostics.append(f"- {name}: Python 存在，但无法 import meningotype\n{_meningotype_import_error(prefix)}")
    raise FileNotFoundError(
        "未找到可用的 meningotype 环境。请先安装专用 meningotype 环境，或设置 NM_MENINGOTYPE_PREFIX/NM_MENINGOTYPE_ENV。\n"
        + "\n".join(diagnostics)
    )


def _python_has_meningotype(prefix: Path) -> bool:
    python_bin = prefix / "bin" / "python"
    completed = subprocess.run(
        [str(python_bin), "-c", "import meningotype"],
        text=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    return completed.returncode == 0


def _meningotype_import_error(prefix: Path) -> str:
    python_bin = prefix / "bin" / "python"
    if not python_bin.is_file():
        return f"  {python_bin} 不存在"
    completed = subprocess.run(
        [str(python_bin), "-c", "import meningotype; print(meningotype.__file__)"],
        text=True,
        capture_output=True,
    )
    output = "\n".join(part for part in [completed.stdout.strip(), completed.stderr.strip()] if part)
    return "\n".join(f"  {line}" for line in (output or f"returncode={completed.returncode}").splitlines())


def write_runner(shim_dir: Path) -> Path:
    runner = shim_dir / "meningotype_compat.py"
    runner.write_text(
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
        "    result = subprocess.run(['mlst', '--scheme=neisseria', '--quiet', f], capture_output=True, text=True)\n"
        "    output = result.stdout or ''\n"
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
        "if hasattr(m, 'run_blast'):\n"
        "    m.run_blast.seqBLAST = seqBLAST_compat\n"
        "raise SystemExit(m.main())\n",
        encoding="utf-8",
    )
    return runner


def write_blast_shims(shim_dir: Path, env_bin: Path) -> bool:
    wrote = False
    for name in ("blastn", "blastx"):
        real = env_bin / name
        if not real.is_file():
            continue
        shim = shim_dir / name
        shim.write_text(
            "#!/usr/bin/env bash\n"
            f"real_blast={str(real)!r}\n"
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
        shim.chmod(0o755)
        wrote = True
    return wrote


def run_meningotype(fasta: Path, output: Path, env_prefix: Path, threads: int) -> int:
    output.parent.mkdir(parents=True, exist_ok=True)
    shim_dir = output.parent / ".nm_meningotype_shims"
    shim_dir.mkdir(parents=True, exist_ok=True)
    runner = write_runner(shim_dir)
    env_bin = env_prefix / "bin"
    has_blast_shim = write_blast_shims(shim_dir, env_bin)

    command = [str(env_bin / "python"), str(runner), str(fasta), "--all", "--cpus", str(max(1, int(threads or 1)))]
    run_env = os.environ.copy()
    path_parts = [str(env_bin)]
    cached_ispcr = env_prefix.parents[1] / "pkgs" / "ispcr-33-h18d8cf3_6" / "bin"
    if (cached_ispcr / "isPcr").is_file():
        path_parts.insert(0, str(cached_ispcr))
    if has_blast_shim:
        path_parts.insert(0, str(shim_dir))
    path_parts.append(run_env.get("PATH", ""))
    run_env["PATH"] = os.pathsep.join(path_parts)
    run_env["SHELL"] = "/bin/bash"
    run_env["CONDA_PREFIX"] = str(env_prefix)
    run_env["CONDA_DEFAULT_ENV"] = env_prefix.name
    run_env["PYTHONWARNINGS"] = "ignore::UserWarning"

    with output.open("w", encoding="utf-8") as handle:
        completed = subprocess.run(command, stdout=handle, stderr=subprocess.STDOUT, env=run_env)
    return completed.returncode


def read_summary(tsv_path: Path) -> dict[str, str]:
    return parse_serotype_summary(tsv_path)


def parse_serotype_summary(tsv_path: Path) -> dict[str, str]:
    if not tsv_path.is_file() or tsv_path.stat().st_size == 0:
        return {}
    with tsv_path.open("r", encoding="utf-8", errors="replace", newline="") as handle:
        reader = csv.DictReader(handle, delimiter="\t")
        row = next(reader, None) or {}
    return {column: str(row.get(column) or "-") for column in SEROTYPE_COLUMNS if column in row}


def looks_like_meningotype_error(value: str) -> bool:
    text = str(value or "").strip().lower()
    return bool(text) and (
        text.startswith("error:")
        or "check file exists" in text
        or "traceback" in text
        or "no such file" in text
    )


def serotype_summary_has_error(summary: dict[str, str]) -> bool:
    return any(looks_like_meningotype_error(value) for value in summary.values())


def main() -> int:
    args = parse_args()
    fasta = Path(args.input).expanduser().resolve()
    if not fasta.is_file():
        print(f"输入 FASTA 不存在: {fasta}", file=sys.stderr)
        return 2
    output = Path(args.output).expanduser().resolve() if args.output else fasta.with_name(f"{fasta.stem}_serotype_result.tsv").resolve()
    env_prefix = resolve_env_prefix(args)
    returncode = run_meningotype(fasta, output, env_prefix, args.threads)
    summary = read_summary(output)
    effective_returncode = 1 if returncode != 0 or serotype_summary_has_error(summary) else 0
    if args.json:
        Path(args.json).expanduser().resolve().write_text(
            json.dumps(
                {
                    "input": str(fasta),
                    "output": str(output),
                    "env_prefix": str(env_prefix),
                    "returncode": effective_returncode,
                    "raw_returncode": returncode,
                    "summary": summary,
                },
                ensure_ascii=False,
                indent=2,
            )
            + "\n",
            encoding="utf-8",
        )
    print(json.dumps({"output": str(output), "returncode": effective_returncode, "raw_returncode": returncode, "summary": summary}, ensure_ascii=False))
    return effective_returncode


if __name__ == "__main__":
    raise SystemExit(main())
