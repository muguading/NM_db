from __future__ import annotations

import json
import hashlib
import os
import re
import shutil
import subprocess
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import unquote
from urllib.request import Request, urlopen


BASE_URL = "https://rest.pubmlst.org/db/pubmlst_neisseria_seqdef"
DEFAULT_ROOT = Path(
    os.environ.get(
        "NM_PUBMLST_ROOT",
        str(Path(__file__).resolve().parent / "data" / "pubmlst" / "neisseria_meningitidis_api"),
    )
).expanduser()
BLAST_DB_DIR_NAME = "allele_dbs"
PUBMLST_EXACT_INDEX_NAME = "exact_allele_index.json"
UPDATE_CHECKPOINT_NAME = "update_checkpoint.json"
VERSION_DIR_NAME = "versions"
VERSION_FILES_DIR_NAME = "files"
REGISTRY_NAME = "locus_version_registry.json"
LOCUS_VERSION_DIR_NAME = "locus_versions"
SNAPSHOT_ITEMS = ("alleles", "blast", "loci.json", "manifest.jsonl", "summary.json", "update_status.json", UPDATE_CHECKPOINT_NAME)


def build_pubmlst_overview(root: Path = DEFAULT_ROOT) -> dict[str, Any]:
    root = root.resolve()
    allele_dir = root / "alleles"
    loci = _load_locus_meta(root)
    locus_count = len(loci)
    total_alleles = sum(int(item.get("allele_count") or 0) for item in loci)
    coding_count = sum(1 for item in loci if item.get("coding_sequence") is True)
    variable_count = sum(1 for item in loci if item.get("length_varies") is True)
    fasta_files = sorted(allele_dir.glob("*.fasta")) if allele_dir.is_dir() else []
    json_files = sorted(allele_dir.glob("*.json")) if allele_dir.is_dir() else []
    summary = _read_json(root / "summary.json")
    update_state = _read_json(root / "update_status.json")
    blast_state = _read_json(root / "blast" / "blast_db.json")

    return {
        "source_database": "pubmlst_neisseria_seqdef",
        "base_url": BASE_URL,
        "root": str(root),
        "allele_dir": str(allele_dir),
        "locus_count": locus_count,
        "total_alleles": total_alleles,
        "coding_locus_count": coding_count,
        "variable_length_locus_count": variable_count,
        "fasta_file_count": len(fasta_files),
        "metadata_file_count": len(json_files),
        "last_downloaded_at": _last_downloaded_at(loci, summary),
        "authenticated": bool(os.environ.get("PUBMLST_API_KEY", "").strip()) or bool(summary.get("authenticated")) or bool(update_state.get("authenticated")),
        "pubmlst_note": summary.get("pubmlst_note") or _access_note(),
        "top_loci": sorted(loci, key=lambda item: int(item.get("allele_count") or 0), reverse=True)[:20],
        "loci": sorted(loci, key=lambda item: str(item.get("locus") or item.get("safe_name") or "").lower()),
        "recent_updates": update_state.get("updated_loci", [])[:20] if isinstance(update_state.get("updated_loci"), list) else [],
        "last_update": update_state if update_state else {},
        "blast_db": blast_state,
        "versions": list_pubmlst_versions(root),
    }


ProgressCallback = Callable[[dict[str, Any]], None]
CancelChecker = Callable[[], bool]


class PubmlstOperationCancelled(Exception):
    pass


def list_pubmlst_versions(root: Path = DEFAULT_ROOT, *, limit: int = 20) -> list[dict[str, Any]]:
    registry = _ensure_pubmlst_registry(root)
    snapshots = registry.get("snapshots") if isinstance(registry.get("snapshots"), list) else []
    if snapshots:
        versions: list[dict[str, Any]] = []
        version_by_fingerprint: dict[str, dict[str, Any]] = {}
        for payload in sorted((item for item in snapshots if isinstance(item, dict)), key=lambda item: str(item.get("created_at") or ""), reverse=True):
            fingerprint = _registry_snapshot_fingerprint(payload)
            if fingerprint in version_by_fingerprint:
                folded = _public_registry_snapshot_payload(payload)
                folded.pop("folded_versions", None)
                visible = version_by_fingerprint[fingerprint]
                visible.setdefault("folded_versions", []).append(folded)
                visible["folded_count"] = len(visible.get("folded_versions") or [])
                continue
            public_payload = _public_registry_snapshot_payload(payload)
            public_payload["folded_versions"] = []
            public_payload["folded_count"] = 0
            version_by_fingerprint[fingerprint] = public_payload
            versions.append(public_payload)
            if len(versions) >= limit:
                break
        return versions

    version_root = root.resolve() / VERSION_DIR_NAME
    if not version_root.is_dir():
        return []
    versions: list[dict[str, Any]] = []
    version_by_fingerprint: dict[str, dict[str, Any]] = {}
    for meta_path in sorted(version_root.glob("*/version.json"), key=lambda item: item.stat().st_mtime, reverse=True):
        try:
            payload = _read_json(meta_path)
            if not payload:
                continue
            fingerprint = _pubmlst_version_fingerprint(payload)
            if fingerprint in version_by_fingerprint:
                folded = _public_pubmlst_version_payload(payload)
                folded.pop("folded_versions", None)
                visible = version_by_fingerprint[fingerprint]
                visible.setdefault("folded_versions", []).append(folded)
                visible["folded_count"] = len(visible.get("folded_versions") or [])
                continue
            public_payload = _public_pubmlst_version_payload(payload)
            public_payload["folded_versions"] = []
            public_payload["folded_count"] = 0
            version_by_fingerprint[fingerprint] = public_payload
            versions.append(public_payload)
        except Exception:
            continue
        if len(versions) >= limit:
            break
    return versions


def snapshot_pubmlst_version(
    root: Path = DEFAULT_ROOT,
    *,
    operator: str = "",
    reason: str = "manual",
    note: str = "",
    update_state: dict[str, Any] | None = None,
) -> dict[str, Any]:
    root = root.resolve()
    root.mkdir(parents=True, exist_ok=True)
    created_at = datetime.now(timezone.utc).isoformat()
    label = f"pubmlst-{reason}-{datetime.now(timezone.utc).strftime('%Y%m%d-%H%M%S-%f')}"
    registry = _ensure_pubmlst_registry(root)
    current_state = _registry_active_state(registry)
    previous_snapshot = _latest_registry_snapshot(registry)
    previous_state = previous_snapshot.get("locus_states") if isinstance(previous_snapshot, dict) and isinstance(previous_snapshot.get("locus_states"), dict) else {}
    changed_loci = sorted(
        safe_name
        for safe_name, version_key in current_state.items()
        if str(previous_state.get(safe_name) or "") != str(version_key or "")
    )
    deleted_loci = sorted(set(previous_state) - set(current_state))
    if previous_snapshot and not changed_loci and not deleted_loci:
        previous_public = _public_registry_snapshot_payload(previous_snapshot)
        previous_public.update(
            {
                "status": "unchanged",
                "skipped": True,
                "requested_reason": reason,
                "requested_at": created_at,
                "message": "PubMLST 当前状态与最近版本完全一致，未创建重复快照。",
            }
        )
        return previous_public
    active_records = _registry_active_records(registry)
    payload = {
        "version_id": label,
        "version_label": label,
        "storage_mode": "locus_registry",
        "schema_version": 2,
        "base_version_id": str((previous_snapshot or {}).get("version_id") or ""),
        "reason": reason,
        "note": note,
        "operator": operator,
        "created_at": created_at,
        "source_database": "pubmlst_neisseria_seqdef",
        "root": str(root),
        "registry_path": str(root / REGISTRY_NAME),
        "locus_states": current_state,
        "changed_loci": changed_loci,
        "deleted_loci": deleted_loci,
        "changed_file_count": len(changed_loci),
        "deleted_file_count": len(deleted_loci),
        "locus_count": len(active_records),
        "total_alleles": sum(int(item.get("allele_count") or 0) for item in active_records),
        "fasta_file_count": sum(1 for item in active_records if item.get("fasta_path")),
        "last_downloaded_at": max([str(item.get("downloaded_at") or "") for item in active_records if item.get("downloaded_at")], default=""),
        "update_summary": update_state or _read_json(root / "update_status.json"),
    }
    registry.setdefault("snapshots", []).append(payload)
    registry["updated_at"] = created_at
    _write_pubmlst_registry(root, registry)
    return _public_registry_snapshot_payload(payload)


def restore_pubmlst_version(root: Path = DEFAULT_ROOT, *, version_id: str, operator: str = "") -> dict[str, Any]:
    root = root.resolve()
    safe_id = _safe_pubmlst_version_id(version_id)
    registry = _ensure_pubmlst_registry(root)
    metadata = _registry_snapshot_by_id(registry, safe_id)
    if not metadata:
        return _restore_legacy_pubmlst_version(root, version_id=safe_id, operator=operator)
    snapshot_pubmlst_version(root, operator=operator, reason="pre-rollback", note=f"回退到 {safe_id} 前自动保护")
    _activate_registry_snapshot(registry, metadata)
    restored_at = datetime.now(timezone.utc).isoformat()
    registry["updated_at"] = restored_at
    _write_pubmlst_registry(root, registry)
    _materialize_active_registry(root, registry)
    restored_at = datetime.now(timezone.utc).isoformat()
    restore_marker = {
        "status": "restored",
        "phase": "rollback",
        "restored_version_id": safe_id,
        "restored_at": restored_at,
        "operator": operator,
    }
    (root / "update_status.json").write_text(json.dumps({**(_read_json(root / "update_status.json") or {}), **restore_marker}, ensure_ascii=False, indent=2), encoding="utf-8")
    return {
        "status": "ok",
        "restored_version": _public_registry_snapshot_payload(metadata),
        "restored_at": restored_at,
        "overview": build_pubmlst_overview(root),
    }


def delete_pubmlst_version(root: Path = DEFAULT_ROOT, *, version_id: str, operator: str = "") -> dict[str, Any]:
    root = root.resolve()
    safe_id = _safe_pubmlst_version_id(version_id)
    registry = _ensure_pubmlst_registry(root)
    snapshots = registry.get("snapshots") if isinstance(registry.get("snapshots"), list) else []
    if any(str(item.get("version_id") or "") == safe_id for item in snapshots if isinstance(item, dict)):
        registry["snapshots"] = [item for item in snapshots if not (isinstance(item, dict) and str(item.get("version_id") or "") == safe_id)]
        registry["updated_at"] = datetime.now(timezone.utc).isoformat()
        _write_pubmlst_registry(root, registry)
        return {
            "status": "deleted",
            "deleted_version_id": safe_id,
            "operator": operator,
            "storage_mode": "locus_registry",
            "rebased_dependents": [],
        }

    version_root = root / VERSION_DIR_NAME
    snapshot_dir = (version_root / safe_id).resolve()
    if version_root.resolve() not in snapshot_dir.parents or not snapshot_dir.is_dir():
        raise FileNotFoundError(f"PubMLST 版本不存在: {safe_id}")

    metadata = _read_json(snapshot_dir / "version.json")
    base_version_id = str(metadata.get("base_version_id") or "").strip()
    base_metadata = _read_pubmlst_version_metadata(root, base_version_id) if base_version_id else None
    base_manifest = _pubmlst_version_manifest(root, base_metadata) if base_metadata else {}
    direct_dependents = _direct_pubmlst_dependents(root, safe_id)
    rewrite_results: list[dict[str, Any]] = []

    for dependent_id, _dependent_metadata in direct_dependents:
        materialized_dir = version_root / f".{dependent_id}.rebase.tmp"
        if materialized_dir.exists():
            shutil.rmtree(materialized_dir)
        materialized_dir.mkdir(parents=True)
        try:
            _materialize_pubmlst_version(root, dependent_id, materialized_dir)
            rewrite_results.append(_rewrite_pubmlst_delta_version(root, dependent_id, base_version_id, base_manifest, materialized_dir))
        finally:
            shutil.rmtree(materialized_dir, ignore_errors=True)

    shutil.rmtree(snapshot_dir)
    return {
        "status": "deleted",
        "deleted_version_id": safe_id,
        "operator": operator,
        "rebased_dependents": rewrite_results,
    }


def _safe_pubmlst_version_id(version_id: str) -> str:
    safe_id = str(version_id or "").strip()
    if not safe_id or "/" in safe_id or "\\" in safe_id or safe_id.startswith("."):
        raise ValueError("PubMLST 版本 ID 不合法")
    return safe_id


def _ensure_pubmlst_registry(root: Path) -> dict[str, Any]:
    root = root.resolve()
    registry = _read_json(root / REGISTRY_NAME)
    if registry.get("schema_version") == 2 and isinstance(registry.get("loci"), dict):
        return registry
    created_at = datetime.now(timezone.utc).isoformat()
    registry = {
        "schema_version": 2,
        "storage_mode": "locus_registry",
        "source_database": "pubmlst_neisseria_seqdef",
        "created_at": created_at,
        "updated_at": created_at,
        "loci": {},
        "snapshots": [],
    }
    for meta in _load_locus_meta_files(root):
        _upsert_registry_locus_version(registry, root, meta, created_at=created_at)
    _write_pubmlst_registry(root, registry)
    return registry


def _rebuild_pubmlst_registry_from_active_files(root: Path) -> dict[str, Any]:
    previous = _read_json(root / REGISTRY_NAME)
    previous_snapshots = previous.get("snapshots") if isinstance(previous.get("snapshots"), list) else []
    created_at = datetime.now(timezone.utc).isoformat()
    registry = {
        "schema_version": 2,
        "storage_mode": "locus_registry",
        "source_database": "pubmlst_neisseria_seqdef",
        "created_at": created_at,
        "updated_at": created_at,
        "loci": {},
        "snapshots": previous_snapshots,
    }
    for meta in _load_locus_meta_files(root):
        _upsert_registry_locus_version(registry, root, meta, created_at=created_at)
    _write_pubmlst_registry(root, registry)
    return registry


def _write_pubmlst_registry(root: Path, registry: dict[str, Any]) -> None:
    root = root.resolve()
    root.mkdir(parents=True, exist_ok=True)
    path = root / REGISTRY_NAME
    temp_path = path.with_suffix(".tmp")
    temp_path.write_text(json.dumps(registry, ensure_ascii=False, indent=2), encoding="utf-8")
    temp_path.replace(path)


def _registry_active_state(registry: dict[str, Any]) -> dict[str, str]:
    loci = registry.get("loci") if isinstance(registry.get("loci"), dict) else {}
    return {
        str(safe_name): str(payload.get("active_version_id") or "")
        for safe_name, payload in loci.items()
        if isinstance(payload, dict) and str(payload.get("active_version_id") or "")
    }


def _registry_active_records(registry: dict[str, Any]) -> list[dict[str, Any]]:
    loci = registry.get("loci") if isinstance(registry.get("loci"), dict) else {}
    records: list[dict[str, Any]] = []
    for safe_name, locus_payload in loci.items():
        if not isinstance(locus_payload, dict):
            continue
        active_version_id = str(locus_payload.get("active_version_id") or "")
        versions = locus_payload.get("versions") if isinstance(locus_payload.get("versions"), dict) else {}
        record = versions.get(active_version_id)
        if isinstance(record, dict):
            active_safe_name = str(record.get("safe_name") or safe_name)
            records.append({
                **record,
                "safe_name": active_safe_name,
                "active": True,
                "fasta_path": str(record.get("fasta_path") or record.get("fasta") or ""),
                "fasta": f"alleles/{active_safe_name}.fasta",
            })
    return records


def _latest_registry_snapshot(registry: dict[str, Any]) -> dict[str, Any] | None:
    snapshots = registry.get("snapshots") if isinstance(registry.get("snapshots"), list) else []
    valid = [item for item in snapshots if isinstance(item, dict)]
    if not valid:
        return None
    return max(valid, key=lambda item: str(item.get("created_at") or ""))


def _registry_snapshot_by_id(registry: dict[str, Any], version_id: str) -> dict[str, Any] | None:
    snapshots = registry.get("snapshots") if isinstance(registry.get("snapshots"), list) else []
    for snapshot in snapshots:
        if isinstance(snapshot, dict) and str(snapshot.get("version_id") or "") == version_id:
            return snapshot
    return None


def _registry_snapshot_fingerprint(payload: dict[str, Any]) -> str:
    states = payload.get("locus_states") if isinstance(payload.get("locus_states"), dict) else {}
    digest = hashlib.sha256(json.dumps(sorted(states.items()), ensure_ascii=False, separators=(",", ":")).encode("utf-8")).hexdigest()
    return f"registry:{digest}"


def _public_registry_snapshot_payload(payload: dict[str, Any]) -> dict[str, Any]:
    public_payload = {
        key: value
        for key, value in payload.items()
        if key not in {"locus_states"}
    }
    public_payload.setdefault("storage_mode", "locus_registry")
    public_payload.setdefault("changed_file_count", len(payload.get("changed_loci") if isinstance(payload.get("changed_loci"), list) else []))
    public_payload.setdefault("deleted_file_count", len(payload.get("deleted_loci") if isinstance(payload.get("deleted_loci"), list) else []))
    public_payload.setdefault("file_count", len(payload.get("locus_states") if isinstance(payload.get("locus_states"), dict) else {}))
    return public_payload


def _upsert_registry_locus_version(registry: dict[str, Any], root: Path, meta: dict[str, Any], *, created_at: str | None = None) -> dict[str, Any] | None:
    safe_name = safe_filename(str(meta.get("safe_name") or meta.get("locus") or ""))
    if not safe_name:
        return None
    root = root.resolve()
    source_fasta = root / str(meta.get("fasta") or f"alleles/{safe_name}.fasta")
    if not source_fasta.is_file():
        return None
    digest = _sha256_file(source_fasta)
    version_id = f"{safe_name}-{digest[:16]}"
    version_dir = root / LOCUS_VERSION_DIR_NAME / safe_name
    version_dir.mkdir(parents=True, exist_ok=True)
    version_fasta = version_dir / f"{version_id}.fasta"
    if not version_fasta.is_file():
        shutil.copy2(source_fasta, version_fasta)
    version_meta = {
        **meta,
        "locus": str(meta.get("locus") or safe_name),
        "safe_name": safe_name,
        "locus_version_id": version_id,
        "active": True,
        "fasta_path": version_fasta.relative_to(root).as_posix(),
        "fasta": version_fasta.relative_to(root).as_posix(),
        "allele_count": int(meta.get("allele_count") or count_fasta_records(version_fasta.read_text(encoding="utf-8", errors="replace"))),
        "sha256": digest,
        "created_at": created_at or str(meta.get("downloaded_at") or datetime.now(timezone.utc).isoformat()),
        "downloaded_at": str(meta.get("downloaded_at") or created_at or datetime.now(timezone.utc).isoformat()),
    }
    locus_entry = registry.setdefault("loci", {}).setdefault(
        safe_name,
        {
            "locus": version_meta["locus"],
            "safe_name": safe_name,
            "active_version_id": version_id,
            "versions": {},
        },
    )
    versions = locus_entry.setdefault("versions", {})
    for existing in versions.values():
        if isinstance(existing, dict):
            existing["active"] = False
    versions[version_id] = version_meta
    locus_entry["locus"] = version_meta["locus"]
    locus_entry["safe_name"] = safe_name
    locus_entry["active_version_id"] = version_id
    return version_meta


def _activate_registry_snapshot(registry: dict[str, Any], snapshot: dict[str, Any]) -> None:
    states = snapshot.get("locus_states") if isinstance(snapshot.get("locus_states"), dict) else {}
    loci = registry.get("loci") if isinstance(registry.get("loci"), dict) else {}
    for safe_name, locus_payload in loci.items():
        if not isinstance(locus_payload, dict):
            continue
        target_version_id = str(states.get(safe_name) or "")
        versions = locus_payload.get("versions") if isinstance(locus_payload.get("versions"), dict) else {}
        if target_version_id and target_version_id in versions:
            locus_payload["active_version_id"] = target_version_id
        for version_id, version_payload in versions.items():
            if isinstance(version_payload, dict):
                version_payload["active"] = version_id == locus_payload.get("active_version_id")


def _materialize_active_registry(root: Path, registry: dict[str, Any]) -> None:
    root = root.resolve()
    allele_dir = root / "alleles"
    allele_dir.mkdir(parents=True, exist_ok=True)
    records: list[dict[str, Any]] = []
    for record in _registry_active_records(registry):
        safe_name = safe_filename(str(record.get("safe_name") or record.get("locus") or ""))
        source = root / str(record.get("fasta_path") or record.get("fasta") or "")
        if not safe_name or not source.is_file():
            continue
        active_fasta = allele_dir / f"{safe_name}.fasta"
        shutil.copy2(source, active_fasta)
        active_meta = {
            **record,
            "active": True,
            "fasta": active_fasta.relative_to(root).as_posix(),
            "fasta_path": record.get("fasta_path") or source.relative_to(root).as_posix(),
        }
        (allele_dir / f"{safe_name}.json").write_text(json.dumps(active_meta, ensure_ascii=False, indent=2), encoding="utf-8")
        records.append(active_meta)
    _write_manifest(root, sorted(records, key=lambda item: str(item.get("safe_name") or item.get("locus") or "").lower()), [])


def _sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _restore_legacy_pubmlst_version(root: Path, *, version_id: str, operator: str = "") -> dict[str, Any]:
    safe_id = _safe_pubmlst_version_id(version_id)
    version_root = root / VERSION_DIR_NAME
    snapshot_dir = (version_root / safe_id).resolve()
    if version_root.resolve() not in snapshot_dir.parents or not snapshot_dir.is_dir():
        raise FileNotFoundError(f"PubMLST 版本不存在: {safe_id}")
    metadata = _read_json(snapshot_dir / "version.json")
    snapshot_pubmlst_version(root, operator=operator, reason="pre-rollback", note=f"回退到 {safe_id} 前自动保护")
    materialized_dir = version_root / f".{safe_id}.restore.tmp"
    if materialized_dir.exists():
        shutil.rmtree(materialized_dir)
    materialized_dir.mkdir(parents=True)
    try:
        _materialize_pubmlst_version(root, safe_id, materialized_dir)
    except Exception:
        shutil.rmtree(materialized_dir, ignore_errors=True)
        raise
    for name in SNAPSHOT_ITEMS:
        target = root / name
        if target.is_dir():
            shutil.rmtree(target)
        elif target.exists():
            target.unlink()
    for name in SNAPSHOT_ITEMS:
        source = materialized_dir / name
        target = root / name
        if not source.exists():
            continue
        if source.is_dir():
            shutil.copytree(source, target)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, target)
    shutil.rmtree(materialized_dir, ignore_errors=True)
    registry = _rebuild_pubmlst_registry_from_active_files(root)
    _materialize_active_registry(root, registry)
    restored_at = datetime.now(timezone.utc).isoformat()
    (root / "update_status.json").write_text(
        json.dumps({**(_read_json(root / "update_status.json") or {}), "status": "restored", "phase": "rollback", "restored_version_id": safe_id, "restored_at": restored_at, "operator": operator}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    return {
        "status": "ok",
        "restored_version": _public_pubmlst_version_payload(metadata) if metadata else {"version_id": safe_id, "version_label": safe_id},
        "restored_at": restored_at,
        "overview": build_pubmlst_overview(root),
    }


def _collect_pubmlst_manifest(source_root: Path) -> dict[str, dict[str, Any]]:
    manifest: dict[str, dict[str, Any]] = {}
    for name in SNAPSHOT_ITEMS:
        source = source_root / name
        if source.is_file():
            manifest[name] = _pubmlst_file_meta(source)
            continue
        if not source.is_dir():
            continue
        for path in sorted(item for item in source.rglob("*") if item.is_file()):
            rel_path = path.relative_to(source_root).as_posix()
            manifest[rel_path] = _pubmlst_file_meta(path)
    return manifest


def _pubmlst_file_meta(path: Path) -> dict[str, Any]:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    stat = path.stat()
    return {"sha256": digest.hexdigest(), "size": stat.st_size}


def _pubmlst_version_manifest(root: Path, version: dict[str, Any] | None) -> dict[str, dict[str, Any]]:
    if not version:
        return {}
    manifest = version.get("manifest")
    if isinstance(manifest, dict):
        return {
            str(rel_path): meta
            for rel_path, meta in manifest.items()
            if isinstance(meta, dict) and str(rel_path).strip()
        }
    version_id = str(version.get("version_id") or "").strip()
    if not version_id:
        return {}
    version_dir = root / VERSION_DIR_NAME / version_id
    if not version_dir.is_dir():
        return {}
    return _collect_pubmlst_manifest(version_dir)


def _read_pubmlst_version_metadata(root: Path, version_id: str) -> dict[str, Any] | None:
    safe_id = str(version_id or "").strip()
    if not safe_id:
        return None
    version_root = root / VERSION_DIR_NAME
    version_dir = (version_root / safe_id).resolve()
    if version_root.resolve() not in version_dir.parents or not version_dir.is_dir():
        return None
    payload = _read_json(version_dir / "version.json")
    return payload or None


def _direct_pubmlst_dependents(root: Path, version_id: str) -> list[tuple[str, dict[str, Any]]]:
    version_root = root / VERSION_DIR_NAME
    if not version_root.is_dir():
        return []
    dependents: list[tuple[str, dict[str, Any]]] = []
    for meta_path in version_root.glob("*/version.json"):
        payload = _read_json(meta_path)
        if not payload or str(payload.get("base_version_id") or "") != version_id:
            continue
        dependent_id = str(payload.get("version_id") or meta_path.parent.name).strip()
        if dependent_id:
            dependents.append((dependent_id, payload))
    dependents.sort(key=lambda item: str(item[1].get("created_at") or ""))
    return dependents


def _latest_pubmlst_version_metadata(root: Path) -> dict[str, Any] | None:
    version_root = root / VERSION_DIR_NAME
    if not version_root.is_dir():
        return None
    for meta_path in sorted(version_root.glob("*/version.json"), key=lambda item: item.stat().st_mtime, reverse=True):
        payload = _read_json(meta_path)
        if payload:
            return payload
    return None


def _public_pubmlst_version_payload(payload: dict[str, Any]) -> dict[str, Any]:
    public_payload = {
        key: value
        for key, value in payload.items()
        if key not in {"manifest", "copied_items", "deleted_items"}
    }
    manifest = payload.get("manifest") if isinstance(payload.get("manifest"), dict) else {}
    public_payload.setdefault("file_count", len(manifest))
    public_payload.setdefault("changed_file_count", len(payload.get("copied_items") if isinstance(payload.get("copied_items"), list) else []))
    public_payload.setdefault("deleted_file_count", len(payload.get("deleted_items") if isinstance(payload.get("deleted_items"), list) else []))
    return public_payload


def _pubmlst_version_fingerprint(payload: dict[str, Any]) -> str:
    manifest = payload.get("manifest") if isinstance(payload.get("manifest"), dict) else {}
    if manifest:
        items = [
            [str(rel_path), str((meta if isinstance(meta, dict) else {}).get("sha256") or ""), int((meta if isinstance(meta, dict) else {}).get("size") or 0)]
            for rel_path, meta in sorted(manifest.items())
        ]
        digest = hashlib.sha256(json.dumps(items, ensure_ascii=False, separators=(",", ":")).encode("utf-8")).hexdigest()
        return f"manifest:{digest}"
    return "summary:" + "|".join(
        [
            str(payload.get("source_database") or ""),
            str(payload.get("locus_count") or 0),
            str(payload.get("total_alleles") or 0),
            str(payload.get("fasta_file_count") or 0),
            str(payload.get("last_downloaded_at") or ""),
        ]
    )


def _rewrite_pubmlst_delta_version(
    root: Path,
    version_id: str,
    base_version_id: str,
    base_manifest: dict[str, dict[str, Any]],
    materialized_dir: Path,
) -> dict[str, Any]:
    version_root = root / VERSION_DIR_NAME
    snapshot_dir = (version_root / version_id).resolve()
    metadata = _read_json(snapshot_dir / "version.json")
    current_manifest = _collect_pubmlst_manifest(materialized_dir)
    changed_paths = sorted(
        rel_path
        for rel_path, current_meta in current_manifest.items()
        if base_manifest.get(rel_path, {}).get("sha256") != current_meta.get("sha256")
    )
    deleted_paths = sorted(set(base_manifest) - set(current_manifest))
    files_dir = snapshot_dir / VERSION_FILES_DIR_NAME
    if files_dir.exists():
        shutil.rmtree(files_dir)
    copied_items: list[str] = []
    for rel_path in changed_paths:
        source = materialized_dir / rel_path
        if not source.is_file():
            continue
        target = files_dir / rel_path
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
        copied_items.append(rel_path)
    metadata.update(
        {
            "storage_mode": "delta",
            "schema_version": 1,
            "base_version_id": base_version_id,
            "copied_items": copied_items,
            "deleted_items": deleted_paths,
            "manifest": current_manifest,
            "changed_file_count": len(copied_items),
            "deleted_file_count": len(deleted_paths),
        }
    )
    (snapshot_dir / "version.json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2), encoding="utf-8")
    return {
        "version_id": version_id,
        "base_version_id": base_version_id,
        "changed_file_count": len(copied_items),
        "deleted_file_count": len(deleted_paths),
    }


def _materialize_pubmlst_version(root: Path, version_id: str, target_dir: Path) -> None:
    version_root = root / VERSION_DIR_NAME
    snapshot_dir = (version_root / version_id).resolve()
    if version_root.resolve() not in snapshot_dir.parents or not snapshot_dir.is_dir():
        raise FileNotFoundError(f"PubMLST 版本不存在: {version_id}")
    metadata = _read_json(snapshot_dir / "version.json")
    if metadata.get("storage_mode") != "delta":
        _copy_pubmlst_snapshot_items(snapshot_dir, target_dir)
        return

    base_version_id = str(metadata.get("base_version_id") or "").strip()
    if base_version_id:
        _materialize_pubmlst_version(root, base_version_id, target_dir)

    deleted_items = metadata.get("deleted_items") if isinstance(metadata.get("deleted_items"), list) else []
    for rel_path in deleted_items:
        target = target_dir / str(rel_path or "").strip()
        if target.is_dir():
            shutil.rmtree(target)
        elif target.exists():
            target.unlink()

    files_dir = snapshot_dir / VERSION_FILES_DIR_NAME
    copied_items = metadata.get("copied_items") if isinstance(metadata.get("copied_items"), list) else []
    for rel_path in copied_items:
        rel_text = str(rel_path or "").strip()
        if not rel_text:
            continue
        source = files_dir / rel_text
        target = target_dir / rel_text
        if not source.is_file():
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)


def _copy_pubmlst_snapshot_items(source_root: Path, target_root: Path) -> None:
    for name in SNAPSHOT_ITEMS:
        source = source_root / name
        target = target_root / name
        if not source.exists():
            continue
        if source.is_dir():
            if target.exists():
                shutil.rmtree(target)
            shutil.copytree(source, target)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, target)


def preview_pubmlst_updates(
    root: Path = DEFAULT_ROOT,
    *,
    workers: int = 6,
    progress_callback: ProgressCallback | None = None,
    cancel_checker: CancelChecker | None = None,
) -> dict[str, Any]:
    root = root.resolve()
    api_key = os.environ.get("PUBMLST_API_KEY", "").strip()
    local_records = _load_locus_meta(root)
    local_by_safe = {
        str(item.get("safe_name") or safe_filename(str(item.get("locus") or ""))): item
        for item in local_records
    }
    resume_preview = _preview_resumable_update(root, local_by_safe, api_key)
    if resume_preview is not None:
        _report_progress(
            progress_callback,
            phase="checking",
            completed=int(resume_preview.get("completed") or 0),
            total=int(resume_preview.get("locus_count") or 0),
            message=str(resume_preview.get("message") or "检测到未完成的 PubMLST 更新，可从断点续跑"),
            changed_count=int(resume_preview.get("changed_count") or 0),
        )
        return resume_preview
    incremental = _preview_incremental_locus_updates(root, local_by_safe, api_key, progress_callback, cancel_checker)
    if incremental is not None:
        return incremental

    loci_payload = _fetch_json(f"{BASE_URL}/loci?return_all=1", api_key=api_key)
    loci_urls = loci_payload.get("loci") if isinstance(loci_payload, dict) else []
    if not isinstance(loci_urls, list) or not loci_urls:
        raise RuntimeError("PubMLST 未返回 loci 列表")

    changed: list[dict[str, Any]] = []
    unchanged_count = 0
    new_count = 0
    completed_count = 0
    worker_count = max(1, min(int(workers or 1), 24))
    _report_progress(progress_callback, phase="checking", completed=0, total=len(loci_urls), message="正在比较远端 locus 与本地 allele 计数")

    with ThreadPoolExecutor(max_workers=worker_count) as pool:
        future_map = {
            pool.submit(_preview_single_locus_update, str(locus_url), local_by_safe, api_key): str(locus_url)
            for locus_url in loci_urls
        }
        for future in as_completed(future_map):
            if _should_cancel(cancel_checker):
                _cancel_pending_futures(future_map)
                raise PubmlstOperationCancelled("PubMLST 校验已终止")
            try:
                record = future.result()
            except Exception as exc:
                locus_url = future_map[future]
                locus_id = _locus_id_from_url(locus_url)
                record = {
                    "locus": locus_id,
                    "safe_name": safe_filename(locus_id),
                    "previous_allele_count": 0,
                    "allele_count": 0,
                    "reason": "error",
                    "error": str(exc),
                }
            completed_count += 1
            if record.get("reason") == "unchanged":
                unchanged_count += 1
            else:
                changed.append(record)
                if record.get("reason") == "new":
                    new_count += 1
            _report_progress(
                progress_callback,
                phase="checking",
                completed=completed_count,
                total=len(loci_urls),
                message=f"已校验 {completed_count} / {len(loci_urls)} 个 locus",
                changed_count=len(changed),
                new_count=new_count,
                unchanged_count=unchanged_count,
            )
            if _should_cancel(cancel_checker):
                _cancel_pending_futures(future_map)
                raise PubmlstOperationCancelled("PubMLST 校验已终止")

    changed.sort(key=lambda item: str(item.get("locus") or item.get("safe_name") or "").lower())
    return {
        "checked_at": datetime.now(timezone.utc).isoformat(),
        "locus_count": len(loci_urls),
        "changed_count": len(changed),
        "new_count": new_count,
        "updated_count": len(changed) - new_count,
        "unchanged_count": unchanged_count,
        "requires_update": bool(changed),
        "authenticated": bool(api_key),
        "pubmlst_note": _access_note(),
        "check_mode": "full_locus_count",
        "changed_loci": changed[:50],
        "changed_locus_urls": [str(item.get("locus_url") or "") for item in changed if item.get("locus_url")],
    }


def _preview_incremental_locus_updates(
    root: Path,
    local_by_safe: dict[str, dict[str, Any]],
    api_key: str,
    progress_callback: ProgressCallback | None,
    cancel_checker: CancelChecker | None,
) -> dict[str, Any] | None:
    summary = _read_json(root / "summary.json")
    update_state = _read_json(root / "update_status.json")
    previous_authenticated = bool(summary.get("authenticated") or update_state.get("authenticated"))
    checkpoint = _pubmlst_incremental_checkpoint(root, summary, update_state)
    if not checkpoint:
        return None
    _report_progress(
        progress_callback,
        phase="checking",
        completed=0,
        total=2,
        message=f"正在按官方 API 查询 {checkpoint} 之后新增或更新的 locus",
    )
    added_urls = _fetch_incremental_locus_urls("alleles_added_after", checkpoint, api_key)
    if _should_cancel(cancel_checker):
        raise PubmlstOperationCancelled("PubMLST 校验已终止")
    _report_progress(progress_callback, phase="checking", completed=1, total=2, message="已完成新增 allele locus 查询")
    updated_urls = _fetch_incremental_locus_urls("alleles_updated_after", checkpoint, api_key)
    if _should_cancel(cancel_checker):
        raise PubmlstOperationCancelled("PubMLST 校验已终止")
    changed_urls = sorted({*added_urls, *updated_urls})
    changed: list[dict[str, Any]] = []
    new_count = 0
    for locus_url in changed_urls:
        locus_id = _locus_id_from_url(locus_url)
        safe_name = safe_filename(locus_id)
        local = local_by_safe.get(safe_name) or {}
        local_count = int(local.get("allele_count") or 0)
        reason = "updated" if local else "new"
        if reason == "new":
            new_count += 1
        changed.append(
            {
                "locus": locus_id,
                "safe_name": safe_name,
                "previous_allele_count": local_count,
                "allele_count": None,
                "reason": reason,
                "locus_url": locus_url,
            }
        )
    _report_progress(
        progress_callback,
        phase="checking",
        completed=2,
        total=2,
        message=f"官方 API 返回 {len(changed)} 个可能变化的 locus",
        changed_count=len(changed),
        new_count=new_count,
        unchanged_count=max(0, len(local_by_safe) - len(changed)),
    )
    return {
        "checked_at": datetime.now(timezone.utc).isoformat(),
        "checkpoint": checkpoint,
        "locus_count": len(local_by_safe),
        "changed_count": len(changed),
        "new_count": new_count,
        "updated_count": len(changed) - new_count,
        "unchanged_count": max(0, len(local_by_safe) - len(changed)),
        "requires_update": bool(changed),
        "authenticated": bool(api_key),
        "pubmlst_note": _access_note(),
        "authentication_scope_changed": bool(api_key) != previous_authenticated,
        "check_mode": "incremental_date_filter",
        "changed_loci": changed[:50],
        "changed_locus_urls": changed_urls,
    }


def _preview_resumable_update(root: Path, local_by_safe: dict[str, dict[str, Any]], api_key: str) -> dict[str, Any] | None:
    checkpoint = _read_json(root / UPDATE_CHECKPOINT_NAME)
    if checkpoint.get("status") not in {"running", "cancelled", "failed"}:
        return None
    if bool(checkpoint.get("authenticated")) != bool(api_key):
        return None
    total = int(checkpoint.get("total") or len(local_by_safe) or 0)
    completed = int(checkpoint.get("completed") or 0)
    phase = str(checkpoint.get("phase") or "syncing")
    if total > 0 and completed >= total and phase == "completed":
        return None
    remaining = max(0, total - completed)
    return {
        "checked_at": datetime.now(timezone.utc).isoformat(),
        "checkpoint": str(root / UPDATE_CHECKPOINT_NAME),
        "locus_count": total,
        "completed": completed,
        "changed_count": remaining if remaining else 1,
        "new_count": 0,
        "updated_count": remaining if remaining else 1,
        "unchanged_count": completed,
        "requires_update": True,
        "resume_available": True,
        "resume_phase": phase,
        "authenticated": bool(api_key),
        "pubmlst_note": _access_note(),
        "check_mode": "resume_checkpoint",
        "message": f"检测到未完成的 PubMLST 更新：已完成 {completed}/{total}，将从断点续跑",
        "changed_loci": [],
    }


def _pubmlst_incremental_checkpoint(root: Path, summary: dict[str, Any], update_state: dict[str, Any]) -> str:
    candidates = [
        str(update_state.get("finished_at") or ""),
        str(summary.get("finished_at") or ""),
        _last_downloaded_at(_load_locus_meta(root), summary),
    ]
    checkpoint = max([item for item in candidates if item], default="")
    return checkpoint[:10] if len(checkpoint) >= 10 else ""


def _fetch_incremental_locus_urls(parameter: str, checkpoint: str, api_key: str) -> list[str]:
    payload = _fetch_json(f"{BASE_URL}/loci?return_all=1&{parameter}={checkpoint}", api_key=api_key)
    loci_urls = payload.get("loci") if isinstance(payload, dict) else []
    return [str(item) for item in loci_urls] if isinstance(loci_urls, list) else []


def _preview_single_locus_update(locus_url: str, local_by_safe: dict[str, dict[str, Any]], api_key: str) -> dict[str, Any]:
    locus_id = _locus_id_from_url(locus_url)
    safe_name = safe_filename(locus_id)
    local = local_by_safe.get(safe_name) or {}
    local_count = int(local.get("allele_count") or 0)
    allele_summary = _fetch_locus_allele_summary(locus_url, api_key)
    remote_count = int(allele_summary.get("records") or 0)
    has_local_fasta = bool(local.get("fasta"))
    if not local or not has_local_fasta:
        return {
            "locus": locus_id,
            "safe_name": safe_name,
            "previous_allele_count": local_count,
            "allele_count": remote_count,
            "last_updated": allele_summary.get("last_updated", ""),
            "reason": "new",
            "locus_url": locus_url,
        }
    if remote_count != local_count:
        return {
            "locus": locus_id,
            "safe_name": safe_name,
            "previous_allele_count": local_count,
            "allele_count": remote_count,
            "last_updated": allele_summary.get("last_updated", ""),
            "reason": "updated",
            "locus_url": locus_url,
        }
    return {
        "locus": locus_id,
        "safe_name": safe_name,
        "previous_allele_count": local_count,
        "allele_count": remote_count,
        "last_updated": allele_summary.get("last_updated", ""),
        "reason": "unchanged",
    }


def _locus_id_from_url(locus_url: str) -> str:
    return str(unquote(str(locus_url).rstrip("/").split("/")[-1]))


def _fetch_locus_allele_summary(locus_url: str, api_key: str) -> dict[str, Any]:
    payload = _fetch_json(f"{str(locus_url).rstrip('/')}/alleles?page_size=1", api_key=api_key)
    return {
        "records": _remote_allele_count(payload),
        "last_updated": payload.get("last_updated", ""),
        "message": payload.get("message", ""),
    }


def update_pubmlst_alleles(
    root: Path = DEFAULT_ROOT,
    *,
    workers: int = 6,
    target_locus_urls: list[str] | None = None,
    progress_callback: ProgressCallback | None = None,
    cancel_checker: CancelChecker | None = None,
) -> dict[str, Any]:
    root = root.resolve()
    allele_dir = root / "alleles"
    allele_dir.mkdir(parents=True, exist_ok=True)
    started_at = datetime.now(timezone.utc).isoformat()
    api_key = os.environ.get("PUBMLST_API_KEY", "").strip()

    loci_payload = _fetch_json(f"{BASE_URL}/loci?return_all=1", api_key=api_key)
    loci_urls = loci_payload.get("loci") if isinstance(loci_payload, dict) else []
    if not isinstance(loci_urls, list) or not loci_urls:
        raise RuntimeError("PubMLST 未返回 loci 列表")

    all_loci_urls = [str(item) for item in loci_urls]
    requested_locus_urls = [str(item).strip() for item in (target_locus_urls or []) if str(item).strip()]
    requested_safe_names = {safe_filename(_locus_id_from_url(item)) for item in requested_locus_urls}
    sync_loci_urls = [
        item for item in all_loci_urls
        if safe_filename(_locus_id_from_url(item)) in requested_safe_names
    ] if requested_locus_urls else all_loci_urls
    if requested_locus_urls and not sync_loci_urls:
        raise RuntimeError("PubMLST 差异 locus 列表为空，无法执行增量更新")
    target_safe_names = {safe_filename(_locus_id_from_url(item)) for item in sync_loci_urls}
    incremental_run = bool(requested_locus_urls)

    local_records = _load_locus_meta(root)
    local_by_safe = {str(item.get("safe_name") or safe_filename(str(item.get("locus") or ""))): item for item in local_records}
    unchanged_local_records = [
        dict(item)
        for item in local_records
        if safe_filename(str(item.get("safe_name") or item.get("locus") or "")) not in target_safe_names
    ]
    downloaded: list[dict[str, Any]] = []
    unchanged: list[dict[str, Any]] = list(unchanged_local_records)
    errors: list[dict[str, str]] = []
    remote_records: list[dict[str, Any]] = list(unchanged_local_records)
    synced_records: list[dict[str, Any]] = []
    checkpoint = _load_update_checkpoint(root, sync_loci_urls, authenticated=bool(api_key))
    completed_records = _checkpoint_completed_records(root, checkpoint)
    completed_safe_names = {str(item.get("safe_name") or safe_filename(str(item.get("locus") or ""))) for item in completed_records}
    completed_count = len(completed_records)
    synced_records.extend(completed_records)
    remote_records.extend(completed_records)
    for record in completed_records:
        if record.get("status") in {"downloaded", "updated", "new"}:
            downloaded.append(record)
        else:
            unchanged.append(record)
    checkpoint_payload = {
        "status": "running",
        "phase": "syncing",
        "source_database": "pubmlst_neisseria_seqdef",
        "base_url": BASE_URL,
        "started_at": checkpoint.get("started_at") or started_at,
        "resumed_at": started_at if completed_records else "",
        "authenticated": bool(api_key),
        "incremental": incremental_run,
        "total_locus_count": len(all_loci_urls),
        "total": len(sync_loci_urls),
        "target_safe_names": sorted(target_safe_names),
        "target_locus_urls": sync_loci_urls,
        "completed": completed_count,
        "completed_safe_names": sorted(completed_safe_names),
        "records": synced_records,
        "errors": errors,
    }
    _write_update_checkpoint(root, checkpoint_payload)
    worker_count = max(1, min(int(workers or 1), 8))
    _report_progress(
        progress_callback,
        phase="updating",
        completed=completed_count,
        total=len(sync_loci_urls),
        message=(
            f"正在续跑 {len(sync_loci_urls)} 个变化 locus"
            if completed_count and incremental_run
            else "正在续跑 PubMLST allele FASTA"
            if completed_count
            else f"正在同步 {len(sync_loci_urls)} 个变化 locus"
            if incremental_run
            else "正在同步 PubMLST allele FASTA"
        ),
        updated_count=len(downloaded),
        unchanged_count=len(unchanged),
        error_count=len(errors),
    )

    with ThreadPoolExecutor(max_workers=worker_count) as pool:
        future_map = {
            pool.submit(_sync_locus, str(locus_url), local_by_safe, root, allele_dir, api_key): str(locus_url)
            for locus_url in sync_loci_urls
            if safe_filename(_locus_id_from_url(str(locus_url))) not in completed_safe_names
        }
        for future in as_completed(future_map):
            if _should_cancel(cancel_checker):
                _cancel_pending_futures(future_map)
                checkpoint_payload.update({"status": "cancelled", "phase": "syncing", "finished_at": datetime.now(timezone.utc).isoformat()})
                _write_update_checkpoint(root, checkpoint_payload)
                raise PubmlstOperationCancelled("PubMLST 更新已终止")
            locus_url = future_map[future]
            completed_count += 1
            try:
                record = future.result()
                synced_records.append(record)
                remote_records.append(record)
                completed_safe_names.add(str(record.get("safe_name") or safe_filename(str(record.get("locus") or ""))))
                if record.get("status") in {"downloaded", "updated", "new"}:
                    downloaded.append(record)
                else:
                    unchanged.append(record)
            except Exception as exc:
                errors.append({"locus_url": locus_url, "error": str(exc)})
            checkpoint_payload.update(
                {
                    "completed": completed_count,
                    "completed_safe_names": sorted(completed_safe_names),
                    "records": synced_records,
                    "errors": errors,
                    "updated_at": datetime.now(timezone.utc).isoformat(),
                }
            )
            _write_update_checkpoint(root, checkpoint_payload)
            _report_progress(
                progress_callback,
                phase="updating",
                completed=completed_count,
                total=len(sync_loci_urls),
                message=f"已同步 {completed_count} / {len(sync_loci_urls)} 个变化 locus" if incremental_run else f"已同步 {completed_count} / {len(sync_loci_urls)} 个 locus",
                updated_count=len(downloaded),
                unchanged_count=len(unchanged),
                error_count=len(errors),
            )
            if _should_cancel(cancel_checker):
                _cancel_pending_futures(future_map)
                checkpoint_payload.update({"status": "cancelled", "phase": "syncing", "finished_at": datetime.now(timezone.utc).isoformat()})
                _write_update_checkpoint(root, checkpoint_payload)
                raise PubmlstOperationCancelled("PubMLST 更新已终止")

    remote_records = _dedupe_locus_records(remote_records)
    downloaded = _dedupe_locus_records(downloaded)
    unchanged = _dedupe_locus_records(unchanged)
    remote_records.sort(key=lambda item: str(item.get("locus") or item.get("safe_name") or "").lower())
    registry = _ensure_pubmlst_registry(root)
    registry_updated_at = datetime.now(timezone.utc).isoformat()
    for record in synced_records:
        _upsert_registry_locus_version(registry, root, record, created_at=registry_updated_at)
    registry["updated_at"] = registry_updated_at
    _write_pubmlst_registry(root, registry)
    _materialize_active_registry(root, registry)
    _write_loci_file(root, loci_urls, started_at)
    _write_manifest(root, remote_records, errors)

    finished_at = datetime.now(timezone.utc).isoformat()
    summary = {
        "source_database": "pubmlst_neisseria_seqdef",
        "base_url": BASE_URL,
        "started_at": started_at,
        "finished_at": finished_at,
        "locus_count": len(loci_urls),
        "incremental": incremental_run,
        "synced_locus_count": len(sync_loci_urls),
        "downloaded_or_present": len(remote_records),
        "updated_count": len(downloaded),
        "unchanged_count": len(unchanged),
        "error_count": len(errors),
        "total_alleles": sum(int(item.get("allele_count") or 0) for item in remote_records),
        "output_root": str(root),
        "allele_dir": str(allele_dir),
        "manifest": str(root / "manifest.jsonl"),
        "errors": errors,
        "authenticated": bool(api_key),
        "pubmlst_note": _access_note(),
    }
    update_state = {
        **summary,
        "updated_loci": downloaded[:50],
    }
    checkpoint_payload.update({"status": "running", "phase": "building_blast", "completed": len(sync_loci_urls), "records": synced_records, "errors": errors})
    _write_update_checkpoint(root, checkpoint_payload)
    try:
        blast_state = build_pubmlst_blast_databases(
            root,
            workers=worker_count,
            target_safe_names=sorted(target_safe_names) if incremental_run else None,
            progress_callback=progress_callback,
            cancel_checker=cancel_checker,
        )
    except PubmlstOperationCancelled:
        checkpoint_payload.update({"status": "cancelled", "phase": "building_blast", "finished_at": datetime.now(timezone.utc).isoformat()})
        _write_update_checkpoint(root, checkpoint_payload)
        raise
    update_state["blast_db"] = blast_state
    (root / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    (root / "update_status.json").write_text(json.dumps(update_state, ensure_ascii=False, indent=2), encoding="utf-8")
    checkpoint_payload.update({"status": "completed", "phase": "completed", "finished_at": finished_at, "blast_db": blast_state})
    _write_update_checkpoint(root, checkpoint_payload)
    return update_state


def build_pubmlst_blast_databases(
    root: Path = DEFAULT_ROOT,
    *,
    workers: int = 4,
    target_safe_names: list[str] | None = None,
    progress_callback: ProgressCallback | None = None,
    cancel_checker: CancelChecker | None = None,
) -> dict[str, Any]:
    root = root.resolve()
    allele_dir = root / "alleles"
    blast_dir = root / "blast"
    db_dir = blast_dir / BLAST_DB_DIR_NAME
    normalized_dir = blast_dir / "normalized_fasta"
    blast_dir.mkdir(parents=True, exist_ok=True)
    db_dir.mkdir(parents=True, exist_ok=True)
    normalized_dir.mkdir(parents=True, exist_ok=True)
    started_at = datetime.now(timezone.utc).isoformat()
    existing_state = _read_json(blast_dir / "blast_db.json")
    target_safe_name_set = {safe_filename(str(item)) for item in target_safe_names or [] if str(item).strip()}
    incremental_run = target_safe_names is not None
    records = _load_locus_meta(root)
    nucleotide_records = [
        item for item in records
        if str(item.get("data_type") or "").strip().lower() in {"dna", "nucleotide", ""}
    ]
    if target_safe_name_set:
        nucleotide_records = [
            item for item in nucleotide_records
            if safe_filename(str(item.get("safe_name") or item.get("locus") or "")) in target_safe_name_set
        ]
    makeblastdb = (
        os.environ.get("NM_MAKEBLASTDB_BIN")
        or shutil.which("makeblastdb")
        or "makeblastdb"
    )
    jobs: list[dict[str, Any]] = []
    for item in nucleotide_records:
        locus = str(item.get("locus") or item.get("safe_name") or "").strip()
        safe_name = safe_filename(str(item.get("safe_name") or locus))
        fasta_value = str(item.get("fasta") or "").strip()
        fasta_path = root / fasta_value if fasta_value else allele_dir / f"{safe_name}.fasta"
        if not fasta_path.is_file():
            continue
        jobs.append({"locus": locus, "safe_name": safe_name, "fasta_path": str(fasta_path)})

    if not jobs:
        if incremental_run and isinstance(existing_state.get("dbs"), list):
            finished_at = datetime.now(timezone.utc).isoformat()
            existing_dbs = [item for item in existing_state.get("dbs", []) if isinstance(item, dict)]
            existing_errors = [item for item in existing_state.get("errors", []) if isinstance(item, dict)]
            state = {
                **existing_state,
                "status": existing_state.get("status") or ("ready" if existing_dbs and not existing_errors else "partial" if existing_dbs else "failed"),
                "started_at": started_at,
                "finished_at": finished_at,
                "incremental": True,
                "rebuilt_count": 0,
                "skipped_reason": "目标 locus 中没有 nucleotide FASTA 需要重建",
                "target_safe_names": sorted(target_safe_name_set),
                "exact_index": existing_state.get("exact_index") or str(blast_dir / PUBMLST_EXACT_INDEX_NAME),
                "exact_index_locus_count": existing_state.get("exact_index_locus_count", 0),
                "exact_index_allele_count": existing_state.get("exact_index_allele_count", 0),
            }
            (blast_dir / "blast_db.json").write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")
            _report_progress(progress_callback, phase="building_blast", completed=0, total=0, message="变化 locus 不需要重建 nucleotide BLAST 库")
            return state
        raise RuntimeError("没有可用于 BLAST 建库的 nucleotide allele FASTA")

    dbs: list[dict[str, Any]] = []
    errors: list[dict[str, str]] = []
    completed_count = 0
    worker_count = max(1, min(int(workers or 1), 6))
    _report_progress(
        progress_callback,
        phase="building_blast",
        completed=0,
        total=len(jobs),
        message=f"正在重建 {len(jobs)} 个变化 locus 的 BLAST 库" if incremental_run else "正在重建 PubMLST BLAST 库",
    )
    with ThreadPoolExecutor(max_workers=worker_count) as pool:
        future_map = {
            pool.submit(_build_single_locus_blast_db, job, makeblastdb, normalized_dir, db_dir): job
            for job in jobs
        }
        for future in as_completed(future_map):
            if _should_cancel(cancel_checker):
                _cancel_pending_futures(future_map)
                raise PubmlstOperationCancelled("PubMLST BLAST 建库已终止")
            job = future_map[future]
            completed_count += 1
            try:
                dbs.append(future.result())
            except Exception as exc:
                errors.append({"locus": str(job.get("locus") or job.get("safe_name") or ""), "error": str(exc)})
            _report_progress(
                progress_callback,
                phase="building_blast",
                completed=completed_count,
                total=len(jobs),
                message=f"已建库 {completed_count} / {len(jobs)} 个变化 locus" if incremental_run else f"已建库 {completed_count} / {len(jobs)} 个 locus",
                db_count=len(dbs),
                error_count=len(errors),
            )
            if _should_cancel(cancel_checker):
                _cancel_pending_futures(future_map)
                raise PubmlstOperationCancelled("PubMLST BLAST 建库已终止")

    dbs.sort(key=lambda item: str(item.get("locus") or item.get("safe_name") or "").lower())
    if incremental_run and isinstance(existing_state.get("dbs"), list):
        rebuilt_safe_names = {str(item.get("safe_name") or "") for item in dbs}
        existing_dbs = [
            item for item in existing_state.get("dbs", [])
            if isinstance(item, dict) and str(item.get("safe_name") or "") not in rebuilt_safe_names
        ]
        dbs = [*existing_dbs, *dbs]
        dbs.sort(key=lambda item: str(item.get("locus") or item.get("safe_name") or "").lower())
        previous_errors = [
            item for item in existing_state.get("errors", [])
            if isinstance(item, dict) and safe_filename(str(item.get("safe_name") or item.get("locus") or "")) not in target_safe_name_set
        ]
        errors = [*previous_errors, *errors]
    exact_index_state = _write_pubmlst_exact_index(blast_dir / PUBMLST_EXACT_INDEX_NAME, dbs, root)
    finished_at = datetime.now(timezone.utc).isoformat()
    sequence_count = sum(int(item.get("sequence_count") or 0) for item in dbs)
    state = {
        "status": "ready" if dbs and not errors else "partial" if dbs else "failed",
        "started_at": started_at,
        "finished_at": finished_at,
        "root": str(root),
        "db_dir": str(db_dir),
        "normalized_fasta_dir": str(normalized_dir),
        "db_count": len(dbs),
        "locus_count": len(dbs),
        "sequence_count": sequence_count,
        "exact_index": exact_index_state.get("path", ""),
        "exact_index_locus_count": exact_index_state.get("locus_count", 0),
        "exact_index_allele_count": exact_index_state.get("allele_count", 0),
        "error_count": len(errors),
        "errors": errors,
        "dbs": dbs,
        "incremental": incremental_run,
        "rebuilt_count": completed_count,
        "target_safe_names": sorted(target_safe_name_set) if incremental_run else [],
    }
    (blast_dir / "blast_db.json").write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")
    if not dbs:
        raise RuntimeError("makeblastdb 未成功构建任何 locus BLAST 库")
    return state


def _write_pubmlst_exact_index(index_path: Path, dbs: list[dict[str, Any]], root: Path) -> dict[str, Any]:
    loci: list[dict[str, Any]] = []
    allele_count = 0
    seed_length = 16
    for db in sorted(dbs, key=lambda item: str(item.get("locus") or item.get("safe_name") or "").lower()):
        normalized_fasta = Path(str(db.get("normalized_fasta") or ""))
        if not normalized_fasta.is_file():
            continue
        locus = str(db.get("locus") or db.get("safe_name") or "").strip()
        safe_name = str(db.get("safe_name") or db.get("locus") or "").strip()
        alleles: list[dict[str, Any]] = []
        for header, sequence in _iter_exact_index_fasta_records(normalized_fasta):
            alleles.append({
                "allele": _safe_fasta_id(header),
                "length": len(sequence),
                "seed": sequence[:seed_length],
                "sequence_hash": hashlib.sha256(sequence.encode("ascii")).hexdigest(),
                "canonical_sequence_hash": hashlib.sha256(min(sequence, _reverse_complement(sequence)).encode("ascii")).hexdigest(),
            })
        if not alleles:
            continue
        allele_count += len(alleles)
        loci.append({
            "locus": locus,
            "safe_name": safe_name,
            "normalized_fasta": str(normalized_fasta),
            "allele_count": len(alleles),
            "alleles": alleles,
        })
    payload = {
        "version": 2,
        "index_format": "embedded_hash",
        "built_at": datetime.now(timezone.utc).isoformat(),
        "root": str(root),
        "seed_length": seed_length,
        "locus_count": len(loci),
        "allele_count": allele_count,
        "loci": loci,
    }
    index_path.parent.mkdir(parents=True, exist_ok=True)
    index_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return {"path": str(index_path), "locus_count": len(loci), "allele_count": allele_count}


def _iter_exact_index_fasta_records(path: Path):
    current_header = ""
    sequence_parts: list[str] = []

    def flush():
        if not current_header:
            return None
        sequence = "".join(sequence_parts).replace(" ", "").replace("-", "").replace(".", "").upper()
        if not sequence:
            return None
        return current_header, sequence

    with path.open("r", encoding="utf-8", errors="replace") as handle:
        for raw_line in handle:
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith(">"):
                record = flush()
                if record:
                    yield record
                current_header = line[1:].strip()
                sequence_parts = []
            else:
                sequence_parts.append(line)
        record = flush()
        if record:
            yield record


_REVERSE_COMPLEMENT_TABLE = str.maketrans("ACGTRYSWKMBDHVNacgtryswkmbdhvn", "TGCAYRSWMKVHDBNtgcayrswmkvhdbn")


def _reverse_complement(sequence: str) -> str:
    return sequence.translate(_REVERSE_COMPLEMENT_TABLE)[::-1].upper()


def _report_progress(progress_callback: ProgressCallback | None, **event: Any) -> None:
    if not progress_callback:
        return
    try:
        progress_callback(event)
    except Exception:
        return


def _should_cancel(cancel_checker: CancelChecker | None) -> bool:
    if not cancel_checker:
        return False
    try:
        return bool(cancel_checker())
    except Exception:
        return False


def _cancel_pending_futures(future_map: dict[Any, Any]) -> None:
    for future in future_map:
        if not future.done():
            future.cancel()


def _build_single_locus_blast_db(job: dict[str, Any], makeblastdb: str, normalized_dir: Path, db_dir: Path) -> dict[str, Any]:
    safe_name = safe_filename(str(job.get("safe_name") or job.get("locus") or "locus"))
    locus = str(job.get("locus") or safe_name)
    source = Path(str(job.get("fasta_path") or ""))
    normalized_fasta = normalized_dir / f"{safe_name}.fasta"
    db_prefix = db_dir / safe_name
    sequence_count = _write_normalized_fasta(source, normalized_fasta)
    if sequence_count <= 0:
        raise RuntimeError(f"{locus} 没有 nucleotide FASTA 序列")
    command = [
        makeblastdb,
        "-in",
        str(normalized_fasta),
        "-dbtype",
        "nucl",
        "-out",
        str(db_prefix),
        "-title",
        safe_name,
    ]
    completed = subprocess.run(command, text=True, capture_output=True)
    if completed.returncode != 0:
        raise RuntimeError((completed.stderr or completed.stdout or "makeblastdb failed").strip())
    return {
        "locus": locus,
        "safe_name": safe_name,
        "source_fasta": str(source),
        "normalized_fasta": str(normalized_fasta),
        "db_prefix": str(db_prefix),
        "sequence_count": sequence_count,
        "status": "ready",
    }


def _write_normalized_fasta(source: Path, output: Path) -> int:
    with output.open("w", encoding="utf-8") as handle:
        return _append_normalized_fasta(source, handle)


def _append_normalized_fasta(source: Path, handle) -> int:
    count = 0
    current_header = ""
    sequence_parts: list[str] = []

    def flush() -> None:
        nonlocal count, current_header, sequence_parts
        if not current_header or not sequence_parts:
            sequence_parts = []
            return
        sequence = "".join(sequence_parts).replace(" ", "").replace("-", "").replace(".", "").upper()
        if not sequence or re.search(r"[^ACGTRYSWKMBDHVN]", sequence):
            current_header = ""
            sequence_parts = []
            return
        handle.write(f">{_safe_fasta_id(current_header)}\n")
        for index in range(0, len(sequence), 80):
            handle.write(sequence[index:index + 80] + "\n")
        count += 1
        current_header = ""
        sequence_parts = []

    with source.open("r", encoding="utf-8", errors="replace") as source_handle:
        for raw_line in source_handle:
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith(">"):
                flush()
                current_header = line[1:].strip()
            else:
                sequence_parts.append(line)
        flush()
    return count


def _safe_fasta_id(raw_header: str) -> str:
    header = str(raw_header or "").strip().split()[0].strip("'\"")
    safe = re.sub(r"[^A-Za-z0-9._-]+", "_", header).strip("._")
    return safe or "allele"


def _sync_locus(locus_url: str, local_by_safe: dict[str, dict[str, Any]], root: Path, allele_dir: Path, api_key: str) -> dict[str, Any]:
    locus_payload = _fetch_json(locus_url, api_key=api_key)
    locus_id = str(locus_payload.get("id") or unquote(locus_url.rstrip("/").split("/")[-1]))
    safe_name = safe_filename(locus_id)
    fasta_path = allele_dir / f"{safe_name}.fasta"
    meta_path = allele_dir / f"{safe_name}.json"
    fasta_url = str(locus_payload.get("alleles_fasta") or f"{locus_url}/alleles_fasta")
    local = local_by_safe.get(safe_name) or {}
    local_count = int(local.get("allele_count") or 0)
    allele_summary = _fetch_locus_allele_summary(locus_url, api_key)
    remote_count = int(allele_summary.get("records") or 0)
    needs_download = not fasta_path.is_file() or fasta_path.stat().st_size == 0 or remote_count <= 0 or remote_count != local_count
    status = "unchanged"

    if needs_download:
        fasta_text = _fetch_text(fasta_url, api_key=api_key)
        if not fasta_text.strip().startswith(">"):
            raise RuntimeError(f"{locus_id} 的 alleles_fasta 响应不是 FASTA")
        fasta_path.write_text(fasta_text, encoding="utf-8")
        remote_count = count_fasta_records(fasta_text)
        status = "new" if not local else "updated"

    meta = {
        "locus": locus_id,
        "safe_name": safe_name,
        "data_type": locus_payload.get("data_type", ""),
        "locus_type": locus_payload.get("locus_type", ""),
        "coding_sequence": locus_payload.get("coding_sequence", None),
        "length": locus_payload.get("length", ""),
        "length_varies": locus_payload.get("length_varies", None),
        "allele_count": remote_count,
        "previous_allele_count": local_count,
        "fasta": str(fasta_path.relative_to(root)),
        "locus_url": locus_url,
        "alleles_fasta_url": fasta_url,
        "status": status,
        "downloaded_at": datetime.now(timezone.utc).isoformat(),
        "last_updated": allele_summary.get("last_updated", ""),
        "message": locus_payload.get("message", ""),
    }
    meta_path.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    return meta


def _remote_allele_count(payload: dict[str, Any]) -> int:
    for key in ("allele_count", "records", "alleles"):
        value = payload.get(key)
        if isinstance(value, int):
            return value
        if isinstance(value, list):
            return len(value)
        try:
            if value not in {"", None}:
                return int(value)
        except Exception:
            pass
    return 0


def _load_update_checkpoint(root: Path, loci_urls: list[Any], *, authenticated: bool) -> dict[str, Any]:
    checkpoint = _read_json(root / UPDATE_CHECKPOINT_NAME)
    if checkpoint.get("status") not in {"running", "cancelled", "failed"}:
        return {}
    if bool(checkpoint.get("authenticated")) != bool(authenticated):
        return {}
    previous_total = int(checkpoint.get("total") or 0)
    if previous_total and previous_total != len(loci_urls):
        return {}
    expected_safe_names = sorted({safe_filename(_locus_id_from_url(str(item))) for item in loci_urls})
    checkpoint_safe_names = checkpoint.get("target_safe_names")
    if isinstance(checkpoint_safe_names, list) and sorted(str(item) for item in checkpoint_safe_names) != expected_safe_names:
        return {}
    return checkpoint


def _checkpoint_completed_records(root: Path, checkpoint: dict[str, Any]) -> list[dict[str, Any]]:
    records = checkpoint.get("records")
    if not isinstance(records, list):
        return []
    completed: list[dict[str, Any]] = []
    for record in records:
        if not isinstance(record, dict):
            continue
        safe_name = safe_filename(str(record.get("safe_name") or record.get("locus") or ""))
        if not safe_name:
            continue
        meta_path = root / "alleles" / f"{safe_name}.json"
        meta = _read_json(meta_path)
        if meta:
            completed.append(meta)
        else:
            completed.append(dict(record))
    return completed


def _write_update_checkpoint(root: Path, payload: dict[str, Any]) -> None:
    root.mkdir(parents=True, exist_ok=True)
    path = root / UPDATE_CHECKPOINT_NAME
    temp_path = path.with_suffix(".tmp")
    temp_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    temp_path.replace(path)


def _dedupe_locus_records(records: list[dict[str, Any]]) -> list[dict[str, Any]]:
    deduped: dict[str, dict[str, Any]] = {}
    for record in records:
        safe_name = safe_filename(str(record.get("safe_name") or record.get("locus") or ""))
        if safe_name:
            deduped[safe_name] = record
    return list(deduped.values())


def _load_locus_meta(root: Path) -> list[dict[str, Any]]:
    registry = _read_json(root / REGISTRY_NAME)
    if registry.get("schema_version") == 2 and isinstance(registry.get("loci"), dict):
        records = _registry_active_records(registry)
        if records:
            return records
    return _load_locus_meta_files(root)


def _load_locus_meta_files(root: Path) -> list[dict[str, Any]]:
    manifest_path = root / "manifest.jsonl"
    by_safe_name: dict[str, dict[str, Any]] = {}
    if manifest_path.is_file():
        for line in manifest_path.read_text(encoding="utf-8", errors="replace").splitlines():
            if not line.strip():
                continue
            try:
                item = json.loads(line)
            except Exception:
                continue
            if item.get("status") != "error":
                safe_name = safe_filename(str(item.get("safe_name") or item.get("locus") or ""))
                if safe_name:
                    by_safe_name[safe_name] = item
    allele_dir = root / "alleles"
    if allele_dir.is_dir():
        for meta_path in sorted(allele_dir.glob("*.json")):
            item = _read_json(meta_path)
            if not item:
                continue
            safe_name = safe_filename(str(item.get("safe_name") or item.get("locus") or meta_path.stem))
            if safe_name:
                by_safe_name[safe_name] = item
    return list(by_safe_name.values())


def _read_json(path: Path) -> dict[str, Any]:
    try:
        if path.is_file():
            data = json.loads(path.read_text(encoding="utf-8"))
            return data if isinstance(data, dict) else {}
    except Exception:
        return {}
    return {}


def _write_loci_file(root: Path, loci_urls: list[Any], started_at: str) -> None:
    (root / "loci.json").write_text(
        json.dumps(
            {"source": f"{BASE_URL}/loci?return_all=1", "records": len(loci_urls), "downloaded_at": started_at, "loci": loci_urls},
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )


def _write_manifest(root: Path, records: list[dict[str, Any]], errors: list[dict[str, str]]) -> None:
    with (root / "manifest.jsonl").open("w", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record, ensure_ascii=False) + "\n")
        for error in errors:
            handle.write(json.dumps({"status": "error", **error}, ensure_ascii=False) + "\n")


def _last_downloaded_at(loci: list[dict[str, Any]], summary: dict[str, Any]) -> str:
    values = [str(item.get("downloaded_at") or "") for item in loci if item.get("downloaded_at")]
    values.extend([str(summary.get("finished_at") or ""), str(summary.get("started_at") or "")])
    return max([value for value in values if value], default="")


def _access_note() -> str:
    if os.environ.get("PUBMLST_API_KEY", "").strip():
        return "Authenticated PubMLST REST request using PUBMLST_API_KEY."
    return "Unauthenticated PubMLST REST access may be restricted to records submitted on or before 2024-12-31."


def _fetch_json(url: str, *, api_key: str) -> dict[str, Any]:
    data = json.loads(_fetch_text(url, api_key=api_key))
    return data if isinstance(data, dict) else {}


def _fetch_text(url: str, *, api_key: str, retries: int = 2) -> str:
    last_error: Exception | None = None
    timeout_seconds = max(3, min(int(os.environ.get("PUBMLST_REQUEST_TIMEOUT", "12") or 12), 60))
    for attempt in range(1, retries + 1):
        try:
            headers = {"Accept": "application/json,text/plain,*/*", "User-Agent": "sample-db-pubmlst-knowledge/1.0"}
            if api_key:
                headers["X-API-Key"] = api_key
            with urlopen(Request(url, headers=headers), timeout=timeout_seconds) as response:
                charset = response.headers.get_content_charset() or "utf-8"
                return response.read().decode(charset, errors="replace")
        except HTTPError as exc:
            last_error = exc
            if attempt == retries:
                break
            retry_after = exc.headers.get("Retry-After") if exc.headers else ""
            pause = float(retry_after) if exc.code == 429 and str(retry_after).replace(".", "", 1).isdigit() else 1.5 * attempt
            time.sleep(pause)
        except (URLError, TimeoutError) as exc:
            last_error = exc
            if attempt == retries:
                break
            time.sleep(1.5 * attempt)
    raise RuntimeError(f"failed to fetch {url}: {last_error}")


def count_fasta_records(text: str) -> int:
    return sum(1 for line in text.splitlines() if line.startswith(">"))


def safe_filename(locus_id: str) -> str:
    safe = re.sub(r"[^A-Za-z0-9._-]+", "_", locus_id.strip()).strip("._")
    return safe or "locus"
