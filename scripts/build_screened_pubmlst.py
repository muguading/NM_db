#!/usr/bin/env python3
from __future__ import annotations

import argparse
import csv
import json
import shutil
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


CORE_AND_CLINICAL_LOCI = {
    "abcZ", "adk", "aroE", "fumC", "gdh", "pdhC", "pgm",
    "porA", "porB", "fHbp", "fHbp_DNAfrag_Pasteur",
    "penA", "rpoB", "gyrA", "mtrR", "dhpS", "NG_penA", "NG_gyrA", "NG_parC",
}
TARGET_ROOT = Path("/var/lib/nm-portal/data/pubmlst/neisseria_meningitidis_api")
EXACT_INDEX_NAME = "exact_allele_index.json"
EXACT_INDEX_JSONL_NAME = "exact_allele_index.jsonl"
EXACT_INDEX_SQLITE_NAME = "exact_allele_index.sqlite"


def read_json(path: Path) -> dict[str, Any]:
    if not path.is_file():
        return {}
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
        return payload if isinstance(payload, dict) else {}
    except (OSError, json.JSONDecodeError):
        return {}


def cgmlst_loci(profile_path: Path) -> set[str]:
    with profile_path.open(encoding="utf-8", errors="replace", newline="") as handle:
        header = next(csv.reader(handle, delimiter="\t"))
    return {item.strip() for item in header if item.strip().startswith("NEIS")}


def rewrite_path(value: object, source_root: Path) -> str:
    text = str(value or "")
    if not text:
        return ""
    try:
        relative = Path(text).resolve().relative_to(source_root.resolve())
    except (OSError, ValueError):
        return text
    return str(TARGET_ROOT / relative)


def copy_blast_prefix(source_prefix: Path, target_prefix: Path) -> int:
    count = 0
    target_prefix.parent.mkdir(parents=True, exist_ok=True)
    for source in source_prefix.parent.glob(f"{source_prefix.name}.*"):
        if source.is_file():
            shutil.copy2(source, target_prefix.parent / source.name)
            count += 1
    return count


def copy_exact_index(source: Path, output: Path, selected_safe_names: set[str]) -> dict[str, Any]:
    payload = read_json(source / "blast" / EXACT_INDEX_NAME)
    loci = payload.get("loci")
    if not isinstance(loci, list):
        return {"path": "", "locus_count": 0, "allele_count": 0}
    selected_loci: list[dict[str, Any]] = []
    allele_count = 0
    for item in loci:
        if not isinstance(item, dict) or str(item.get("safe_name") or "") not in selected_safe_names:
            continue
        next_item = dict(item)
        next_item["normalized_fasta"] = ""
        next_item.pop("alleles", None)
        selected_loci.append(next_item)
        allele_count += int(next_item.get("allele_count") or 0)
    if not selected_loci:
        return {"path": "", "locus_count": 0, "allele_count": 0}
    next_payload = dict(payload)
    next_payload["root"] = str(TARGET_ROOT)
    next_payload["loci"] = selected_loci
    next_payload["locus_count"] = len(selected_loci)
    next_payload["allele_count"] = allele_count
    next_payload["jsonl_path"] = EXACT_INDEX_JSONL_NAME
    target_path = output / "blast" / EXACT_INDEX_NAME
    source_jsonl = source / "blast" / str(payload.get("jsonl_path") or EXACT_INDEX_JSONL_NAME)
    if source_jsonl.is_file():
        target_jsonl = output / "blast" / EXACT_INDEX_JSONL_NAME
        target_sqlite = output / "blast" / EXACT_INDEX_SQLITE_NAME
        if target_sqlite.exists():
            target_sqlite.unlink()
        conn = sqlite3.connect(target_sqlite)
        conn.execute("PRAGMA journal_mode=OFF")
        conn.execute("PRAGMA synchronous=OFF")
        conn.execute("CREATE TABLE alleles(seed TEXT NOT NULL,locus TEXT NOT NULL,safe_name TEXT NOT NULL,allele TEXT NOT NULL,length INTEGER NOT NULL,sequence_hash TEXT NOT NULL)")
        batch: list[tuple[str, str, str, str, int, str]] = []
        with source_jsonl.open("r", encoding="utf-8") as source_handle, target_jsonl.open("w", encoding="utf-8") as target_handle:
            for raw_line in source_handle:
                try:
                    item = json.loads(raw_line)
                except json.JSONDecodeError:
                    continue
                if isinstance(item, dict) and str(item.get("safe_name") or "") in selected_safe_names:
                    target_handle.write(json.dumps(item, ensure_ascii=False, separators=(",", ":")) + "\n")
                    batch.append((
                        str(item.get("seed") or ""),
                        str(item.get("locus") or ""),
                        str(item.get("safe_name") or ""),
                        str(item.get("allele") or ""),
                        int(item.get("length") or 0),
                        str(item.get("sequence_hash") or ""),
                    ))
                    if len(batch) >= 10000:
                        conn.executemany("INSERT INTO alleles VALUES (?,?,?,?,?,?)", batch)
                        batch = []
        if batch:
            conn.executemany("INSERT INTO alleles VALUES (?,?,?,?,?,?)", batch)
        conn.execute("CREATE INDEX idx_alleles_seed ON alleles(seed)")
        conn.commit()
        conn.close()
        next_payload["sqlite_path"] = EXACT_INDEX_SQLITE_NAME
    target_path.write_text(json.dumps(next_payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return {"path": str(TARGET_ROOT / "blast" / EXACT_INDEX_NAME), "locus_count": len(selected_loci), "allele_count": allele_count}


def main() -> None:
    parser = argparse.ArgumentParser(description="筛选脑膜炎奈瑟菌业务所需的 PubMLST 当前数据")
    parser.add_argument("--source", required=True)
    parser.add_argument("--cgmlst-profiles", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument(
        "--mode",
        choices=("business-panel", "all-current"),
        default="business-panel",
        help="business-panel 保留业务 panel；all-current 保留 manifest 中全部当前 locus",
    )
    args = parser.parse_args()

    source = Path(args.source).expanduser().resolve()
    output = Path(args.output).expanduser().resolve()
    if output.exists():
        shutil.rmtree(output)
    (output / "alleles").mkdir(parents=True)
    (output / "blast" / "allele_dbs").mkdir(parents=True)

    business_requested = cgmlst_loci(Path(args.cgmlst_profiles).expanduser().resolve()) | CORE_AND_CLINICAL_LOCI
    manifest_records: dict[str, dict[str, Any]] = {}
    manifest_lines = (source / "manifest.jsonl").read_text(encoding="utf-8").splitlines()
    for line in manifest_lines:
        try:
            item = json.loads(line)
        except json.JSONDecodeError:
            continue
        manifest_records[str(item.get("safe_name") or item.get("locus") or "").strip()] = item
    current_file_loci = {path.stem for path in (source / "alleles").glob("*.json")}
    requested = current_file_loci if args.mode == "all-current" else business_requested

    records: list[dict[str, Any]] = []
    rejected: dict[str, int] = {}
    for safe_name in sorted(requested):
        metadata = source / "alleles" / f"{safe_name}.json"
        item = read_json(metadata) or manifest_records.get(safe_name, {})
        if not item:
            rejected["missing_metadata"] = rejected.get("missing_metadata", 0) + 1
            continue
        if args.mode != "all-current" and item.get("active") is False:
            rejected["inactive_or_error"] = rejected.get("inactive_or_error", 0) + 1
            continue
        if args.mode != "all-current" and str(item.get("data_type") or "").lower() != "dna":
            rejected["not_dna"] = rejected.get("not_dna", 0) + 1
            continue
        fasta = source / "alleles" / f"{safe_name}.fasta"
        if not fasta.is_file() or not metadata.is_file():
            rejected["missing_current_files"] = rejected.get("missing_current_files", 0) + 1
            continue
        shutil.copy2(fasta, output / "alleles" / fasta.name)
        shutil.copy2(metadata, output / "alleles" / metadata.name)
        item["fasta"] = f"alleles/{safe_name}.fasta"
        item["fasta_path"] = item["fasta"]
        records.append(item)

    selected = {str(item.get("safe_name") or "") for item in records}
    blast_state = read_json(source / "blast" / "blast_db.json")
    selected_dbs: list[dict[str, Any]] = []
    blast_file_count = 0
    for item in blast_state.get("dbs", []):
        if not isinstance(item, dict) or str(item.get("safe_name") or "") not in selected:
            continue
        source_prefix = Path(str(item.get("db_prefix") or ""))
        target_prefix = output / "blast" / "allele_dbs" / source_prefix.name
        copied = copy_blast_prefix(source_prefix, target_prefix)
        if copied == 0:
            rejected["missing_blast_index"] = rejected.get("missing_blast_index", 0) + 1
            continue
        blast_file_count += copied
        next_item = dict(item)
        next_item["source_fasta"] = str(TARGET_ROOT / "alleles" / f"{item['safe_name']}.fasta")
        next_item["normalized_fasta"] = ""
        next_item["db_prefix"] = str(TARGET_ROOT / "blast" / "allele_dbs" / source_prefix.name)
        selected_dbs.append(next_item)

    selected_with_blast = {str(item.get("safe_name") or "") for item in selected_dbs}
    exact_index_state = copy_exact_index(source, output, selected_with_blast)
    if args.mode == "business-panel":
        records = [item for item in records if str(item.get("safe_name") or "") in selected_with_blast]
    selected_records = {str(item.get("safe_name") or "") for item in records}
    missing_requested = sorted(requested - selected_records)
    (output / "manifest.jsonl").write_text(
        "".join(json.dumps(item, ensure_ascii=False) + "\n" for item in records),
        encoding="utf-8",
    )
    loci_payload = read_json(source / "loci.json")
    loci_payload["loci"] = [
        url for url in loci_payload.get("loci", [])
        if str(url).rstrip("/").split("/")[-1].strip("'") in selected_with_blast
    ]
    loci_payload["records"] = len(loci_payload["loci"])
    (output / "loci.json").write_text(json.dumps(loci_payload, ensure_ascii=False, indent=2), encoding="utf-8")

    now = datetime.now(timezone.utc).isoformat()
    report = {
        "status": "ready",
        "screened_at": now,
        "mode": args.mode,
        "strategy": (
            "all current allele FASTA/metadata loci; DNA loci include runtime BLAST indexes"
            if args.mode == "all-current"
            else "cgMLST v3 loci + core MLST + clinical typing/AMR loci; active DNA current versions only"
        ),
        "source_locus_count": len(manifest_lines),
        "current_file_locus_count": len(current_file_loci),
        "requested_locus_count": len(requested),
        "selected_locus_count": len(records),
        "selected_blast_db_count": len(selected_dbs),
        "blast_file_count": blast_file_count,
        "missing_requested_count": len(missing_requested),
        "missing_requested_loci": missing_requested,
        "rejected": rejected,
        "excluded_directories": ["versions", "locus_versions", "blast/normalized_fasta", "legacy mirrors"],
    }
    summary = read_json(source / "summary.json")
    summary.update(report)
    summary["output_root"] = str(TARGET_ROOT)
    summary["allele_dir"] = str(TARGET_ROOT / "alleles")
    summary["manifest"] = str(TARGET_ROOT / "manifest.jsonl")
    (output / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    blast_state.update(report)
    blast_state["root"] = str(TARGET_ROOT)
    blast_state["db_dir"] = str(TARGET_ROOT / "blast" / "allele_dbs")
    blast_state["normalized_fasta_dir"] = ""
    blast_state["db_count"] = len(selected_dbs)
    blast_state["locus_count"] = len(selected_dbs)
    blast_state["exact_index"] = exact_index_state.get("path", "")
    blast_state["exact_index_locus_count"] = exact_index_state.get("locus_count", 0)
    blast_state["exact_index_allele_count"] = exact_index_state.get("allele_count", 0)
    blast_state["dbs"] = selected_dbs
    blast_state["errors"] = []
    blast_state["error_count"] = 0
    (output / "blast" / "blast_db.json").write_text(json.dumps(blast_state, ensure_ascii=False, indent=2), encoding="utf-8")
    (output / "screening_report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
