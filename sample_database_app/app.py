from __future__ import annotations

import csv
import gzip
import mimetypes
import hashlib
import io
import json
import os
import re
import shutil
import sqlite3
import subprocess
import tempfile
import threading
import uuid
import zipfile
import secrets
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any
from urllib.parse import urlencode, unquote

from flask import Flask, Response, abort, jsonify, redirect, render_template, request, send_file, send_from_directory, session, url_for
from werkzeug.security import check_password_hash

from .phylo_tree import DEFAULT_TREE_ANNOTATION_FIELDS, TreeBuildCancelled, build_phylogenetic_tree, preview_phylogenetic_tree_inputs
from .nm_typing_knowledge import build_nm_typing_knowledge, interpret_nm_typing, save_nm_typing_review
from .pubmlst_knowledge import DEFAULT_ROOT as PUBMLST_DEFAULT_ROOT
from .pubmlst_knowledge import (
    PubmlstOperationCancelled,
    build_pubmlst_overview,
    delete_pubmlst_version,
    preview_pubmlst_updates,
    restore_pubmlst_version,
    snapshot_pubmlst_version,
    update_pubmlst_alleles,
)
from .sample_library_manager import (
    FIXED_SUSPECTED_SYNDROME,
    MENINGITIDIS_PATHOGEN_TYPE,
    MENINGITIDIS_SAMPLE_TYPE,
    MENINGITIDIS_SPECIES_NAME,
    SampleLibraryManager,
    analysis_run_root,
)
from .store import SAMPLE_LIBRARY_COLUMNS, PortalStore, utc_now_iso


APP_ROOT = Path(__file__).resolve().parent
STATIC_ROOT = APP_ROOT / "static"
STATIC_CACHE_MAX_AGE = 31_536_000
STATIC_FALLBACK_MAX_AGE = 3_600
STATIC_COMPRESSIBLE_SUFFIXES = {".css", ".js", ".json", ".map", ".svg"}

try:
    import brotli
except ImportError:  # production dependencies install Brotli; development can still serve gzip.
    brotli = None


def static_build_version() -> str:
    digest = hashlib.sha256()
    for path in sorted(
        (candidate for candidate in STATIC_ROOT.rglob("*") if candidate.is_file() and candidate.suffix in STATIC_COMPRESSIBLE_SUFFIXES),
        key=lambda candidate: candidate.relative_to(STATIC_ROOT).as_posix(),
    ):
        digest.update(path.relative_to(STATIC_ROOT).as_posix().encode("utf-8"))
        digest.update(b"\0")
        digest.update(path.read_bytes())
    return digest.hexdigest()[:16]


STATIC_BUILD_VERSION = static_build_version()
DATA_ROOT = Path(os.environ.get("SAMPLE_DB_DATA_ROOT", str(APP_ROOT / "data"))).expanduser().resolve()
PUBLIC_ROOT = Path(os.environ.get("SAMPLE_DB_PUBLIC_ROOT", str(APP_ROOT / "public"))).expanduser().resolve()
FRONTEND_STYLESHEETS = [
    "css/00-tokens-base.css",
    "css/10-shell.css",
    "css/20-shared-controls.css",
    "css/30-samples.css",
    "css/80-responsive.css",
]
WORKSPACE_STYLESHEETS = {
    "analysis": ("css/40-analysis.css",),
    "surveillance": ("css/50-surveillance.css",),
    "knowledge": ("css/60-governance.css", "css/70-access.css"),
    "governance": ("css/60-governance.css",),
    "access": ("css/70-access.css",),
}
ALL_FRONTEND_STYLESHEETS = tuple(dict.fromkeys([
    *FRONTEND_STYLESHEETS,
    *(stylesheet for stylesheets in WORKSPACE_STYLESHEETS.values() for stylesheet in stylesheets),
]))
SECRET_FILE = DATA_ROOT / ".session_secret"
SECRET_PLACEHOLDERS = {"", "sample-db-local-dev", "REPLACE_WITH_RANDOM_SECRET"}
AMR_SITE_TABLE = Path(
    os.environ.get(
        "NM_AMR_SITE_TABLE",
        str(APP_ROOT / "NM_mutate" / "neisseria_meningitidis_snp_amr_associations_literature_updated.csv"),
    )
).expanduser()
AMR_SITE_COLUMNS = [
    "rule_id",
    "drug_class",
    "drug",
    "gene",
    "nucleotide_change",
    "protein_change",
    "association",
    "evidence_strength",
    "notes",
    "source",
]
LOCUS_EVIDENCE_STRONG_THRESHOLD = 95.0
LOCUS_EVIDENCE_MODERATE_THRESHOLD = 90.0
MLST_CORE_LOCI = ("abcZ", "adk", "aroE", "fumC", "gdh", "pdhC", "pgm")
GENE_NEIGHBORHOOD_LINK_MIN_IDENTITY = 80.0

ADVANCED_SAMPLE_FILTER_FIELDS = {
    "sample_name": {"label": "样本名称", "sql": "sample_name", "type": "text"},
    "genome_id": {"label": "基因组编号", "sql": "genome_id", "type": "text"},
    "sample_alias": {"label": "样本别名", "sql": "sample_alias", "type": "text"},
    "task_name": {"label": "任务名称", "sql": "task_name", "type": "text"},
    "owner": {"label": "负责人", "sql": "owner", "type": "text"},
    "owner_group": {"label": "机构", "sql": "owner_group", "type": "text"},
    "species_name": {"label": "物种", "sql": "COALESCE(NULLIF(species_name, ''), NULLIF(mlst_species_name, ''))", "type": "text"},
    "pathogen_type": {"label": "类型", "sql": "pathogen_type", "type": "text"},
    "mlst_st": {"label": "ST", "sql": "mlst_st", "type": "text"},
    "serotype_result": {"label": "血清型", "sql": "serotype_result", "type": "text"},
    "sample_source": {"label": "来源", "sql": "sample_source", "type": "text"},
    "collection_date": {"label": "采样日期", "sql": "collection_date", "type": "text"},
    "collection_year": {"label": "采样年份", "sql": "CASE WHEN collection_date GLOB '[12][0-9][0-9][0-9]*' THEN substr(collection_date, 1, 4) ELSE '' END", "type": "text"},
    "country": {"label": "国家/地区", "sql": "country", "type": "text"},
    "host_info": {"label": "宿主信息", "sql": "host_info", "type": "text"},
    "sample_type": {"label": "样本类型", "sql": "sample_type", "type": "text"},
    "sequencing_method": {"label": "测序方式", "sql": "sequencing_method", "type": "text"},
    "metadata_status": {"label": "主档状态", "sql": "metadata_status_cache", "type": "text"},
    "analysis_status": {"label": "分析状态", "sql": "CASE WHEN analysis_status_cache != '' THEN analysis_status_cache ELSE 'pending' END", "type": "text"},
    "genome_length": {"label": "基因组长度", "sql": "COALESCE(NULLIF(total_length, ''), NULLIF(genome_length, ''))", "type": "number"},
    "q30_rate": {"label": "Q30", "sql": "q30_rate", "type": "number"},
    "completeness": {"label": "完整性", "sql": "completeness", "type": "number"},
    "contamination": {"label": "污染率", "sql": "contamination", "type": "number"},
    "contig_count": {"label": "Contig 数", "sql": "contig_count", "type": "number"},
    "plasmid_count": {"label": "质粒数", "sql": "plasmid_count", "type": "number"},
    "resistance_count": {"label": "耐药基因数", "sql": "resistance_count", "type": "number"},
    "virulence_count": {"label": "毒力基因数", "sql": "virulence_count", "type": "number"},
    "resistance_gene_hits": {"label": "耐药基因", "sql": "resistance_gene_hits", "type": "text"},
    "virulence_gene_hits": {"label": "毒力基因", "sql": "virulence_gene_hits", "type": "text"},
    "amr_mutation_hits": {"label": "耐药突变", "sql": "amr_mutation_hits", "type": "text"},
    "note": {"label": "备注", "sql": "note", "type": "text"},
    "imported_at": {"label": "导入时间", "sql": "imported_at", "type": "text"},
    "updated_at": {"label": "更新时间", "sql": "updated_at", "type": "text"},
}


class ValidationError(Exception):
    pass


class LoginRequired(Exception):
    pass


def resolve_secret_key() -> str:
    configured = str(os.environ.get("SAMPLE_DB_SECRET") or "").strip()
    if configured and configured not in SECRET_PLACEHOLDERS:
        return configured
    return load_or_create_persistent_secret(SECRET_FILE)


def load_or_create_persistent_secret(path: Path) -> str:
    try:
        if path.is_file():
            existing = path.read_text(encoding="utf-8").strip()
            if existing and existing not in SECRET_PLACEHOLDERS:
                return existing
        path.parent.mkdir(parents=True, exist_ok=True)
        secret = secrets.token_hex(32)
        path.write_text(secret + "\n", encoding="utf-8")
        path.chmod(0o600)
        return secret
    except OSError as exc:
        raise RuntimeError(f"无法创建持久会话密钥: {path}") from exc


def session_lifetime() -> timedelta:
    try:
        days = int(os.environ.get("SAMPLE_DB_SESSION_DAYS", "30"))
    except ValueError:
        days = 30
    return timedelta(days=max(1, min(days, 3650)))


def mark_authenticated_session(user: dict[str, Any]) -> None:
    session.clear()
    session.permanent = True
    session["authenticated"] = True
    session["username"] = user["username"]
    session["role"] = app_role(user.get("role"))
    session["group_name"] = user.get("group_name") or "闵中心医院"
    session["display_name"] = user.get("display_name") or ""


def create_app() -> Flask:
    app = Flask(__name__, static_folder=None)
    app.secret_key = resolve_secret_key()
    app.config["MAX_CONTENT_LENGTH"] = 256 * 1024 * 1024
    app.config["SESSION_COOKIE_NAME"] = os.environ.get("SAMPLE_DB_SESSION_COOKIE_NAME", "nm_genome_database_session")
    app.config["SESSION_COOKIE_HTTPONLY"] = True
    app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
    app.config["SESSION_COOKIE_SECURE"] = os.environ.get("SAMPLE_DB_HTTPS", "0") == "1"
    app.config["PERMANENT_SESSION_LIFETIME"] = session_lifetime()
    app.config["SESSION_REFRESH_EACH_REQUEST"] = True
    analysis_jobs: dict[str, dict[str, Any]] = {}
    analysis_jobs_lock = threading.Lock()
    analysis_sample_keys: set[str] = set()
    analysis_sample_keys_lock = threading.Lock()
    analysis_preview_jobs: dict[str, dict[str, Any]] = {}
    analysis_preview_jobs_lock = threading.Lock()
    tree_jobs: dict[str, dict[str, Any]] = {}
    tree_jobs_lock = threading.Lock()
    tree_job_root = DATA_ROOT / "tree_jobs"
    tree_job_root.mkdir(parents=True, exist_ok=True)
    pubmlst_jobs: dict[str, dict[str, Any]] = {}
    pubmlst_jobs_lock = threading.Lock()
    export_jobs: dict[str, dict[str, Any]] = {}
    export_jobs_lock = threading.Lock()

    store = PortalStore.from_project_root(DATA_ROOT)
    manager = SampleLibraryManager(
        store=store,
        resolve_report_source=lambda _task, _sample: {"mode": "single", "report_dir": ""},
        build_report_payload=lambda _task, _sample: {},
        resolve_report_sample_name=lambda _task, _path: "",
        human_bp=human_bp,
    )

    def reserve_analysis_samples(sample_keys: list[str], action: str) -> None:
        normalized = {str(key or "").strip() for key in sample_keys if str(key or "").strip()}
        with analysis_sample_keys_lock:
            locked = analysis_sample_keys.intersection(normalized)
            if locked:
                raise ValidationError(f"{'、'.join(sorted(locked)[:3])} 正在分析，暂不能{action}")
            analysis_sample_keys.update(normalized)

    def release_analysis_samples(sample_keys: list[str]) -> None:
        with analysis_sample_keys_lock:
            analysis_sample_keys.difference_update(str(key or "").strip() for key in sample_keys)

    @app.get("/api/health")
    def health():
        with store.connect() as conn:
            conn.execute("SELECT 1").fetchone()
        return jsonify({"status": "ok"})

    @app.get("/api/system/status")
    def system_status():
        ensure_session()
        with analysis_jobs_lock:
            active_analysis_jobs = len([job for job in analysis_jobs.values() if is_analysis_job_active(job)])
        with tree_jobs_lock:
            active_tree_jobs = len([job for job in tree_jobs.values() if is_tree_job_active(job)])
        with pubmlst_jobs_lock:
            active_pubmlst_jobs = len([job for job in pubmlst_jobs.values() if is_pubmlst_job_active(job)])
        with export_jobs_lock:
            active_export_jobs = len([job for job in export_jobs.values() if job.get("status") in {"queued", "running"}])
        return jsonify(build_system_status_payload(
            store=store,
            manager=manager,
            active_jobs={
                "analysis": active_analysis_jobs,
                "tree": active_tree_jobs,
                "pubmlst": active_pubmlst_jobs,
                "export": active_export_jobs,
            },
        ))

    def static_asset_response(filename: str, *, immutable: bool):
        source_path = (STATIC_ROOT / str(filename or "")).resolve()
        if STATIC_ROOT not in source_path.parents or not source_path.is_file():
            abort(404)

        encoding = request.accept_encodings.best_match(["br", "gzip", "identity"])
        if encoding == "br" and brotli is None:
            encoding = "gzip"
        if source_path.suffix not in STATIC_COMPRESSIBLE_SUFFIXES:
            encoding = "identity"

        sidecar_suffix = {"br": "br", "gzip": "gz"}.get(encoding, "")
        sidecar_path = source_path.with_name(f"{source_path.name}.{sidecar_suffix}") if sidecar_suffix else source_path
        use_sidecar = bool(sidecar_suffix and sidecar_path.is_file())
        served_filename = f"{filename}.{sidecar_suffix}" if use_sidecar else filename
        cache_seconds = STATIC_CACHE_MAX_AGE if immutable else STATIC_FALLBACK_MAX_AGE
        response = send_from_directory(STATIC_ROOT, served_filename, conditional=True, max_age=cache_seconds)
        response.headers["Cache-Control"] = (
            f"public, max-age={cache_seconds}" + (", immutable" if immutable else "")
        )
        response.vary.add("Accept-Encoding")

        if encoding in {"br", "gzip"}:
            if not use_sidecar and response.status_code == 200:
                response.direct_passthrough = False
                payload = response.get_data()
                compressed = brotli.compress(payload, quality=5) if encoding == "br" and brotli is not None else gzip.compress(payload, compresslevel=5, mtime=0)
                response.set_data(compressed)
            if use_sidecar or response.status_code == 200:
                response.headers["Content-Encoding"] = encoding
                content_type, _ = mimetypes.guess_type(filename)
                if content_type:
                    response.headers["Content-Type"] = content_type
        return response

    @app.get("/static/v/<asset_version>/<path:filename>")
    def static_asset(asset_version: str, filename: str):
        if asset_version != STATIC_BUILD_VERSION:
            abort(404)
        return static_asset_response(filename, immutable=True)

    @app.get("/static/<path:filename>")
    def legacy_static_asset(filename: str):
        return static_asset_response(filename, immutable=False)

    @app.context_processor
    def inject_static_asset_urls() -> dict[str, Any]:
        def static_asset_url(filename: str) -> str:
            return url_for("static_asset", asset_version=STATIC_BUILD_VERSION, filename=filename)

        return {
            "static_asset_url": static_asset_url,
            "static_asset_prefix": url_for("static_asset", asset_version=STATIC_BUILD_VERSION, filename=""),
            "static_build_version": STATIC_BUILD_VERSION,
        }

    @app.errorhandler(ValidationError)
    def handle_validation_error(exc: ValidationError):
        return jsonify({"error": str(exc)}), 400

    @app.errorhandler(KeyError)
    def handle_not_found(exc: KeyError):
        return jsonify({"error": str(exc)}), 404

    @app.errorhandler(PermissionError)
    def handle_permission_error(exc: PermissionError):
        return jsonify({"error": str(exc)}), 403

    @app.errorhandler(LoginRequired)
    def handle_login_required(exc: LoginRequired):
        return jsonify({"error": str(exc)}), 401

    @app.get("/login")
    def login_page():
        if session.get("authenticated"):
            return redirect(url_for("index"))
        return render_template("login.html")

    @app.get("/api/login/profile")
    def login_profile():
        username = str(request.args.get("username") or "").strip()
        if not username:
            return jsonify({"found": False})
        try:
            user = store.get_user(username)
        except KeyError:
            return jsonify({"found": False})
        return jsonify({
            "found": True,
            "username": user.get("username") or username,
            "display_name": user.get("display_name") or "",
            "role": app_role(user.get("role")),
            "group_name": user.get("group_name") or "",
        })

    @app.get("/")
    def index():
        if not session.get("authenticated"):
            return redirect(url_for("login_page"))
        ensure_session()
        return render_template("index.html")

    @app.post("/api/login")
    def login():
        payload = request.get_json(force=True)
        username = str(payload.get("username") or "").strip()
        password = str(payload.get("password") or "").strip()
        configured_password = os.environ.get("SAMPLE_DB_PASSWORD")
        if not username:
            raise ValidationError("请输入用户 ID")
        if not password:
            raise ValidationError("请输入密码")
        stored_user = store.authenticate(username, password)
        if stored_user:
            mark_authenticated_session(stored_user)
            return jsonify(current_user())
        if configured_password is None or password != configured_password:
            raise ValidationError("用户 ID 或密码错误")
        mark_authenticated_session({
            "username": username,
            "role": "user",
            "group_name": "闵中心医院",
            "display_name": "",
        })
        return jsonify(current_user())

    @app.post("/api/logout")
    def logout():
        session.clear()
        return jsonify({"status": "logged_out"})

    @app.get("/api/me")
    def me():
        ensure_session()
        return jsonify(current_user())

    @app.get("/api/me/account")
    def get_my_account():
        ensure_session()
        try:
            user = store.get_user(current_user()["username"])
        except KeyError:
            user = current_user()
        return jsonify(serialize_admin_user(user))

    @app.put("/api/me/account")
    def update_my_account():
        ensure_session()
        current = current_user()
        payload = request.get_json(force=True) or {}
        display_name = str(payload.get("display_name") or "").strip()
        current_password = str(payload.get("current_password") or "")
        new_password = str(payload.get("password") or "")
        try:
            user_with_hash = store.get_user_with_hash(current["username"])
        except KeyError:
            raise
        if new_password:
            if not current_password:
                raise ValidationError("请输入当前密码")
            if not check_password_hash(str(user_with_hash.get("password_hash") or ""), current_password):
                raise ValidationError("当前密码不正确")
        try:
            user = store.update_user(
                current["username"],
                display_name=display_name,
                new_password=new_password.strip() or None,
            )
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        session["display_name"] = user.get("display_name") or ""
        session["role"] = app_role(user.get("role"))
        session["group_name"] = user.get("group_name") or "闵中心医院"
        return jsonify(serialize_admin_user(user))

    @app.post("/api/session")
    def update_session():
        ensure_session()
        if os.environ.get("SAMPLE_DB_ALLOW_SESSION_SWITCH", "0") != "1":
            raise ValidationError("当前环境已禁用会话身份切换")
        payload = request.get_json(force=True)
        username = str(payload.get("username") or "admin").strip() or "admin"
        role = str(payload.get("role") or "admin").strip() or "admin"
        group_name = str(payload.get("group_name") or "闵中心医院").strip()
        if role not in {"admin", "group_admin", "user"}:
            raise ValidationError("角色只支持 admin、group_admin 或 user")
        session["username"] = username
        session["role"] = role
        session["group_name"] = group_name
        return jsonify(current_user())

    @app.get("/api/admin/users")
    def list_admin_users():
        ensure_admin_session()
        return jsonify({"items": [serialize_admin_user(item) for item in store.list_users()]})

    @app.post("/api/admin/users")
    def create_admin_user():
        ensure_admin_session()
        payload = request.get_json(force=True) or {}
        username = str(payload.get("username") or "").strip()
        password = str(payload.get("password") or "").strip()
        role = app_role(payload.get("role"))
        display_name = str(payload.get("display_name") or "").strip()
        group_name = str(payload.get("group_name") or "").strip()
        if not username:
            raise ValidationError("用户名不能为空")
        if not password:
            raise ValidationError("请设置登录密码")
        try:
            user = store.create_user(
                username=username,
                password=password,
                role=role,
                display_name=display_name,
                group_name=group_name,
            )
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify(serialize_admin_user(user))

    @app.put("/api/admin/users/<username>")
    def update_admin_user(username: str):
        ensure_admin_session()
        payload = request.get_json(force=True) or {}
        next_username = str(payload.get("username") or "").strip()
        display_name = str(payload.get("display_name") or "").strip()
        group_name = str(payload.get("group_name") or "").strip()
        new_password = str(payload.get("password") or "").strip()
        try:
            user = store.update_user(
                username,
                new_username=next_username or None,
                role=app_role(payload.get("role")),
                display_name=display_name,
                group_name=group_name,
                new_password=new_password or None,
            )
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        if current_user()["username"] == username and user["username"] != username:
            session["username"] = user["username"]
        return jsonify(serialize_admin_user(user))

    @app.delete("/api/admin/users/<username>")
    def delete_admin_user(username: str):
        ensure_admin_session()
        target_user = store.get_user(username)
        if app_role(target_user.get("role")) == "admin":
            raise ValidationError("管理员账号不允许删除")
        if current_user()["username"] == username:
            raise ValidationError("不能删除当前登录账号")
        try:
            store.delete_user(username)
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify({"deleted": True, "username": username})

    @app.get("/api/database/samples")
    def list_samples():
        ensure_session()
        scope = str(request.args.get("scope", "main") or "main").strip()
        items = manager.list_visible(scope=scope, **current_acl())
        return jsonify({"items": items})

    @app.post("/api/database/samples/query")
    def query_samples():
        ensure_session()
        payload = request.get_json(force=True) or {}
        result = query_visible_samples(manager, payload, current_acl())
        return jsonify(result)

    @app.post("/api/database/samples/summary")
    def summarize_samples():
        ensure_session()
        payload = request.get_json(force=True) or {}
        acl = current_acl()
        summary = build_samples_summary_sql(manager, payload, acl)
        if summary is not None:
            return jsonify(summary)
        records = query_visible_sample_records(manager, payload, acl)
        return jsonify(build_samples_summary(records, normalized_scope_for_acl(payload.get("scope") or "main", acl)))

    @app.post("/api/database/samples/facets")
    def sample_facets():
        ensure_session()
        payload = request.get_json(force=True) or {}
        acl = current_acl()
        facets = build_sample_facets_sql(manager, payload, acl)
        if facets is not None:
            return jsonify(facets)
        records = query_visible_sample_records(manager, payload, acl, include_search=False, include_filters=False)
        return jsonify({"scope": normalized_scope_for_acl(payload.get("scope") or "main", acl), "facets": build_sample_facets(records)})

    @app.post("/api/database/exports")
    def create_database_export():
        ensure_session()
        payload = request.get_json(force=True) or {}
        job_id = f"export_{uuid.uuid4().hex}"
        job = {
            "job_id": job_id,
            "status": "queued",
            "progress": 0,
            "message": "导出任务已创建",
            "created_at": utc_now_iso(),
            "updated_at": utc_now_iso(),
            "download_url": "",
            "error": "",
            "filename": "",
            "path": "",
        }
        with export_jobs_lock:
            export_jobs[job_id] = job
        thread = threading.Thread(
            target=run_database_export_job,
            args=(job_id, payload, current_acl(), manager, export_jobs, export_jobs_lock),
            daemon=True,
        )
        thread.start()
        return jsonify(serialize_export_job(job)), 202

    @app.get("/api/database/exports/<job_id>")
    def get_database_export(job_id: str):
        ensure_session()
        with export_jobs_lock:
            job = dict(export_jobs.get(job_id) or {})
        if not job:
            raise KeyError(f"导出任务不存在: {job_id}")
        return jsonify(serialize_export_job(job))

    @app.get("/api/database/exports/<job_id>/download")
    def download_database_export(job_id: str):
        ensure_session()
        with export_jobs_lock:
            job = dict(export_jobs.get(job_id) or {})
        if not job:
            raise KeyError(f"导出任务不存在: {job_id}")
        if job.get("status") != "completed" or not job.get("path"):
            raise ValidationError("导出任务尚未完成")
        file_path = Path(str(job["path"]))
        if not file_path.is_file():
            raise KeyError(f"导出文件不存在: {job_id}")
        return send_file(file_path, mimetype="application/zip", as_attachment=True, download_name=job.get("filename") or file_path.name)

    @app.get("/api/database/samples/<path:sample_key>")
    def get_sample(sample_key: str):
        ensure_session()
        return jsonify(manager.get_visible(sample_key, **current_acl()))

    @app.get("/api/database/samples/<path:sample_key>/analysis-result")
    def get_sample_analysis_result(sample_key: str):
        ensure_session()
        acl = current_acl()
        record = manager.get_visible(sample_key, **acl)
        result = build_sample_analysis_result(record, store.project_root)
        if result.get("status") != "ok":
            result["related_analysis_results"] = related_visible_analysis_results(
                record,
                manager=manager,
                project_root=store.project_root,
                acl=acl,
            )
        return jsonify(result)

    @app.get("/api/database/samples/<path:sample_key>/review-package")
    def download_sample_review_package(sample_key: str):
        ensure_session()
        record = manager.get_visible(sample_key, **current_acl())
        result = build_sample_analysis_result(record, store.project_root)
        buffer = build_review_package_zip(record, result, store.project_root)
        filename = f"{safe_filename(record.get('sample_name') or record.get('sample_key') or 'sample')}_review_package.zip"
        return send_file(buffer, mimetype="application/zip", as_attachment=True, download_name=filename)

    @app.get("/api/database/research-cohorts")
    def list_research_cohorts():
        ensure_session()
        scope = normalized_scope(request.args.get("scope") or "main")
        user = current_user()
        items = store.list_research_cohorts(
            scope=scope,
            owner=user["username"],
            group_name=user["group_name"],
            role=user["role"],
        )
        return jsonify({"items": items})

    @app.post("/api/database/research-cohorts")
    def create_research_cohort():
        ensure_session()
        payload = request.get_json(force=True) or {}
        user = current_user()
        acl = current_acl()
        scope = normalized_scope(payload.get("scope") or "main")
        sample_keys = [str(item or "").strip() for item in payload.get("sampleKeys") or payload.get("sample_keys") or []]
        sample_keys = list(dict.fromkeys([item for item in sample_keys if item]))
        if not sample_keys:
            raise ValidationError("课题队列至少需要包含一个样本")
        records = []
        for sample_key in sample_keys:
            try:
                records.append(manager.get_visible(sample_key, **acl))
            except KeyError as exc:
                raise ValidationError(f"样本不可见或不存在: {sample_key}") from exc
        cohort = store.upsert_research_cohort(
            {
                "cohort_id": str(payload.get("cohort_id") or payload.get("id") or f"research_cohort_{uuid.uuid4().hex}").strip(),
                "name": payload.get("name"),
                "scope": scope,
                "owner": user["username"],
                "owner_group": user["group_name"],
                "purpose": payload.get("purpose"),
                "include_criteria": payload.get("includeCriteria") or payload.get("include_criteria"),
                "exclude_criteria": payload.get("excludeCriteria") or payload.get("exclude_criteria"),
                "principal_investigator": payload.get("principalInvestigator") or payload.get("principal_investigator"),
                "sample_keys": sample_keys,
                "sample_names": [record.get("sample_name") or record.get("sample_key") or "" for record in records],
                "summary": payload.get("summary") if isinstance(payload.get("summary"), dict) else {},
            }
        )
        return jsonify(cohort)

    @app.delete("/api/database/research-cohorts/<cohort_id>")
    def delete_research_cohort(cohort_id: str):
        ensure_session()
        user = current_user()
        cohort = store.get_research_cohort(cohort_id)
        if user["role"] != "admin" and cohort.get("owner") != user["username"]:
            raise PermissionError("当前用户无权删除这个课题队列")
        store.delete_research_cohort(cohort_id)
        return jsonify({"deleted": True, "cohort_id": cohort_id})

    @app.put("/api/database/samples/<path:sample_key>")
    def update_sample(sample_key: str):
        ensure_session()
        reserve_analysis_samples([sample_key], "编辑")
        try:
            payload = request.get_json(force=True)
            try:
                item = manager.update_visible(
                    sample_key,
                    **current_acl(),
                    genome_id=payload.get("genome_id"),
                    pathogen_type=payload.get("pathogen_type"),
                    sample_alias=payload.get("sample_alias"),
                    taxid=payload.get("taxid"),
                    mlst_st=payload.get("mlst_st"),
                    serotype_result=payload.get("serotype_result"),
                    resistance_gene_hits=payload.get("resistance_gene_hits"),
                    virulence_gene_hits=payload.get("virulence_gene_hits"),
                    resistance_mge_hits=payload.get("resistance_mge_hits"),
                    virulence_mge_hits=payload.get("virulence_mge_hits"),
                    description=payload.get("description"),
                    sample_source=payload.get("sample_source"),
                    collection_date=payload.get("collection_date"),
                    gender=payload.get("gender"),
                    country=payload.get("country"),
                    host_info=payload.get("host_info"),
                    location_json=payload.get("location_json"),
                    sample_type=payload.get("sample_type"),
                    sequencing_method=payload.get("sequencing_method"),
                    genome_length=payload.get("genome_length"),
                    note=payload.get("note"),
                    visibility_scope=payload.get("visibility_scope"),
                    custom_metadata_json=payload.get("custom_metadata_json"),
                    metadata_templates=payload.get("metadata_templates"),
                )
            except ValueError as exc:
                raise ValidationError(str(exc)) from exc
            return jsonify(item)
        finally:
            release_analysis_samples([sample_key])

    @app.post("/api/database/samples/batch-update")
    def batch_update_samples():
        ensure_session()
        payload = request.get_json(force=True)
        acl = current_acl()
        sample_keys = resolve_batch_update_sample_keys(manager, payload, acl)
        if not sample_keys:
            raise ValidationError("请先选择至少一个可编辑样本")
        reserve_analysis_samples(sample_keys, "批量修改")
        try:
            try:
                result = manager.batch_update_visible(
                    sample_keys,
                    **acl,
                    fields=payload.get("fields") or {},
                    custom_metadata_json=payload.get("custom_metadata_json"),
                    metadata_templates=payload.get("metadata_templates"),
                )
            except (PermissionError, ValueError) as exc:
                raise ValidationError(str(exc)) from exc
            return jsonify(result)
        finally:
            release_analysis_samples(sample_keys)

    @app.post("/api/database/samples/batch-delete")
    def batch_delete_samples():
        ensure_session()
        payload = request.get_json(force=True) or {}
        if str(payload.get("selection_scope") or "").strip() == "filtered":
            raise ValidationError("批量删除仅支持明确勾选样本")
        sample_keys = explicit_sample_keys(payload)
        if not sample_keys:
            raise ValidationError("请先选择至少一个要删除的样本")
        reserved_keys: list[str] = []
        skipped: list[dict[str, str]] = []
        with analysis_sample_keys_lock:
            for sample_key in sample_keys:
                if sample_key in analysis_sample_keys:
                    skipped.append({"sample_key": sample_key, "reason": "样本正在分析，暂不能删除"})
                    continue
                analysis_sample_keys.add(sample_key)
                reserved_keys.append(sample_key)
        deleted_count = 0
        try:
            for sample_key in reserved_keys:
                try:
                    manager.delete_visible(sample_key, **current_acl())
                except PermissionError as exc:
                    skipped.append({"sample_key": sample_key, "reason": str(exc) or "当前用户无权删除此样本"})
                except KeyError:
                    skipped.append({"sample_key": sample_key, "reason": "样本不存在或不可见"})
                except ValueError as exc:
                    skipped.append({"sample_key": sample_key, "reason": str(exc) or "样本删除失败"})
                else:
                    deleted_count += 1
            return jsonify({
                "selected_count": len(sample_keys),
                "deleted_count": deleted_count,
                "skipped": skipped,
            })
        finally:
            release_analysis_samples(reserved_keys)

    @app.delete("/api/database/samples/<path:sample_key>")
    def delete_sample(sample_key: str):
        ensure_session()
        reserve_analysis_samples([sample_key], "删除")
        try:
            manager.delete_visible(sample_key, **current_acl())
            return jsonify({"status": "deleted", "sample_key": sample_key})
        finally:
            release_analysis_samples([sample_key])

    @app.post("/api/database/local-import")
    def import_local_sample():
        ensure_session()
        upload = request.files.get("file")
        if upload is None or not upload.filename:
            raise ValidationError("请先选择最终组装 FASTA 文件")
        try:
            payload = json.loads(request.form.get("payload") or "{}")
        except json.JSONDecodeError as exc:
            raise ValidationError("导入信息格式无效") from exc
        if not isinstance(payload, dict):
            raise ValidationError("导入信息格式无效")
        suffix = Path(upload.filename).suffix.lower()
        if suffix not in {".fasta", ".fa", ".fna", ".fas", ".ffn"}:
            raise ValidationError("请选择 .fasta、.fa、.fna、.fas 或 .ffn 文件")
        upload_dir = DATA_ROOT / "local_imports" / uuid.uuid4().hex
        upload_dir.mkdir(parents=True, exist_ok=False)
        fasta_path = upload_dir / f"uploaded{suffix}"
        upload.save(fasta_path)
        scope = normalized_scope(payload.get("library_scope"))
        try:
            result = manager.import_local_sample(
                owner=session["username"],
                owner_group=session["group_name"],
                library_scope=scope,
                sample_name=str(payload.get("sample_name") or "").strip(),
                final_fasta_path=str(fasta_path),
                pathogen_type=MENINGITIDIS_PATHOGEN_TYPE,
                species_name=MENINGITIDIS_SPECIES_NAME,
                mlst_species_name=MENINGITIDIS_SPECIES_NAME,
                mlst_st=str(payload.get("mlst_st") or "").strip(),
                serotype_result=str(payload.get("serotype_result") or "").strip(),
                resistance_gene_hits=str(payload.get("resistance_gene_hits") or "").strip(),
                virulence_gene_hits=str(payload.get("virulence_gene_hits") or "").strip(),
                resistance_mge_hits=str(payload.get("resistance_mge_hits") or "").strip(),
                virulence_mge_hits=str(payload.get("virulence_mge_hits") or "").strip(),
                q20_rate="",
                q30_rate="",
                completeness=str(payload.get("completeness") or "").strip(),
                contamination=str(payload.get("contamination") or "").strip(),
                contig_count=str(payload.get("contig_count") or "").strip(),
                plasmid_count=str(payload.get("plasmid_count") or "").strip(),
                resistance_count=str(payload.get("resistance_count") or "").strip(),
                virulence_count=str(payload.get("virulence_count") or "").strip(),
                genome_id=str(payload.get("genome_id") or "").strip(),
                taxid=str(payload.get("taxid") or "").strip(),
                description=str(payload.get("description") or "").strip(),
                sample_source=str(payload.get("sample_source") or "").strip(),
                collection_date=str(payload.get("collection_date") or "").strip(),
                gender=str(payload.get("gender") or "").strip(),
                country=str(payload.get("country") or "").strip(),
                host_info=str(payload.get("host_info") or "").strip(),
                location_json=json.dumps(payload.get("location") or {}, ensure_ascii=False),
                sample_type=str(payload.get("sample_type") or "").strip() or MENINGITIDIS_SAMPLE_TYPE,
                sequencing_method=str(payload.get("sequencing_method") or "").strip(),
                note=str(payload.get("note") or "").strip(),
                custom_metadata_json=json.dumps(payload.get("custom_metadata_json") or [], ensure_ascii=False),
            )
        except ValueError as exc:
            shutil.rmtree(upload_dir, ignore_errors=True)
            raise ValidationError(str(exc)) from exc
        return jsonify(result)

    @app.post("/api/database/batch-import")
    def batch_import():
        ensure_session()
        upload = request.files.get("file")
        if upload is None or not upload.filename:
            raise ValidationError("请先选择 CSV 或 TSV 文件")
        scope = normalized_scope(request.form.get("library_scope"))
        rows = parse_upload_table(upload.filename, upload.read())
        imported: list[dict[str, Any]] = []
        skipped: list[dict[str, str]] = []
        existing = existing_sample_index(manager, scope=scope, acl=current_acl())
        seen_names: set[str] = set()
        templates = manager.list_metadata_templates()
        for index, row in enumerate(rows, start=2):
            sample_name = str(row.get("sample_name") or "").strip()
            fasta_path = str(row.get("final_fasta_path") or "").strip()
            if not sample_name and not fasta_path:
                continue
            normalized_name = sample_name.lower()
            if normalized_name and (normalized_name in seen_names or normalized_name in existing["by_name"]):
                skipped.append({"row": str(index), "sample_name": sample_name or "-", "reason": "同名样本已存在，默认跳过；覆盖需用户明确选择"})
                continue
            if normalized_name:
                seen_names.add(normalized_name)
            try:
                metadata_items = build_metadata_items(row, templates)
                manager.validate_metadata_items(metadata_items)
                result = manager.import_local_sample(
                    owner=session["username"],
                    owner_group=session["group_name"],
                    library_scope=scope,
                    sample_name=sample_name,
                    final_fasta_path=fasta_path,
                    pathogen_type=MENINGITIDIS_PATHOGEN_TYPE,
                    species_name=MENINGITIDIS_SPECIES_NAME,
                    mlst_species_name=MENINGITIDIS_SPECIES_NAME,
                    mlst_st=str(row.get("mlst_st") or "").strip(),
                    serotype_result=str(row.get("serotype_result") or "").strip(),
                    q20_rate="",
                    q30_rate="",
                    completeness=str(row.get("completeness") or "").strip(),
                    contamination=str(row.get("contamination") or "").strip(),
                    contig_count=str(row.get("contig_count") or "").strip(),
                    plasmid_count=str(row.get("plasmid_count") or "").strip(),
                    resistance_count=str(row.get("resistance_count") or "").strip(),
                    virulence_count=str(row.get("virulence_count") or "").strip(),
                    genome_id=str(row.get("genome_id") or "").strip(),
                    taxid=str(row.get("taxid") or "").strip(),
                    description=str(row.get("description") or "").strip(),
                    sample_source=str(row.get("sample_source") or "").strip(),
                    collection_date=str(row.get("collection_date") or "").strip(),
                    gender=str(row.get("gender") or "").strip(),
                    country=str(row.get("country") or "").strip(),
                    host_info=str(row.get("host_info") or "").strip(),
                    location_json=json.dumps(
                        {
                            "province": str(row.get("province") or "").strip(),
                            "city": str(row.get("city") or "").strip(),
                            "district": str(row.get("district") or "").strip(),
                            "detail": str(row.get("location_detail") or "").strip(),
                        },
                        ensure_ascii=False,
                    ),
                    sample_type=str(row.get("sample_type") or "").strip() or MENINGITIDIS_SAMPLE_TYPE,
                    sequencing_method=str(row.get("sequencing_method") or "").strip(),
                    note=str(row.get("note") or "").strip(),
                    custom_metadata_json=json.dumps(metadata_items, ensure_ascii=False),
                )
                imported.extend(result.get("items") or [])
            except Exception as exc:
                skipped.append({"row": str(index), "sample_name": sample_name or "-", "reason": str(exc)})
        return jsonify({"status": "ok", "imported_count": len(imported), "skipped_count": len(skipped), "items": imported, "skipped": skipped})

    @app.post("/api/database/batch-import/preview")
    def preview_batch_import():
        ensure_session()
        upload = request.files.get("file")
        if upload is None or not upload.filename:
            raise ValidationError("请先选择 CSV 或 TSV 文件")
        scope = normalized_scope(request.form.get("library_scope"))
        rows = parse_upload_table(upload.filename, upload.read())
        return jsonify(build_table_import_preview(rows, scope=scope, manager=manager, acl=current_acl()))

    @app.post("/api/database/batch-fasta-import")
    def batch_fasta_import():
        ensure_session()
        uploads = [upload for upload in request.files.getlist("files") if upload and upload.filename]
        if not uploads:
            raise ValidationError("请先选择包含 FASTA 文件的文件夹")
        scope = normalized_scope(request.form.get("library_scope"))
        imported: list[dict[str, Any]] = []
        skipped: list[dict[str, str]] = []
        existing = existing_sample_index(manager, scope=scope, acl=current_acl())
        seen_names: set[str] = set()
        allowed_suffixes = {".fasta", ".fa", ".fna", ".fas", ".ffn"}
        for upload in uploads:
            original_name = Path(upload.filename).name
            suffix = Path(original_name).suffix.lower()
            if suffix not in allowed_suffixes:
                skipped.append({"sample_name": original_name, "reason": "不是支持的 FASTA 文件"})
                continue
            sample_name = fasta_filename_to_sample_name(original_name)
            normalized_name = sample_name.lower()
            if normalized_name in seen_names or normalized_name in existing["by_name"]:
                skipped.append({"sample_name": sample_name or original_name, "reason": "同名样本已存在，默认跳过；覆盖需用户明确选择"})
                continue
            seen_names.add(normalized_name)
            upload_dir = DATA_ROOT / "local_imports" / uuid.uuid4().hex
            try:
                upload_dir.mkdir(parents=True, exist_ok=False)
                fasta_path = upload_dir / f"uploaded{suffix}"
                upload.save(fasta_path)
                result = manager.import_local_sample(
                    owner=session["username"],
                    owner_group=session["group_name"],
                    library_scope=scope,
                    sample_name=sample_name,
                    final_fasta_path=str(fasta_path),
                    pathogen_type=MENINGITIDIS_PATHOGEN_TYPE,
                    species_name=MENINGITIDIS_SPECIES_NAME,
                    mlst_species_name=MENINGITIDIS_SPECIES_NAME,
                    genome_id=sample_name,
                    sample_type=MENINGITIDIS_SAMPLE_TYPE,
                )
                imported.extend(result.get("items") or [])
            except Exception as exc:
                shutil.rmtree(upload_dir, ignore_errors=True)
                skipped.append({"sample_name": sample_name or original_name, "reason": str(exc)})
        return jsonify({"status": "ok", "imported_count": len(imported), "skipped_count": len(skipped), "items": imported, "skipped": skipped})

    @app.post("/api/database/batch-fasta-import/preview")
    def preview_batch_fasta_import():
        ensure_session()
        uploads = [upload for upload in request.files.getlist("files") if upload and upload.filename]
        if not uploads:
            raise ValidationError("请先选择包含 FASTA 文件的文件夹")
        scope = normalized_scope(request.form.get("library_scope"))
        return jsonify(build_fasta_import_preview(uploads, scope=scope, manager=manager, acl=current_acl()))

    @app.get("/api/database/import-template")
    def import_template():
        ensure_session()
        file_format = str(request.args.get("format") or "csv").strip().lower()
        delimiter = "\t" if file_format == "tsv" else ","
        suffix = "tsv" if file_format == "tsv" else "csv"
        headers = [
            "sample_name", "final_fasta_path", "genome_id", "taxid",
            "mlst_st", "serotype_result", "completeness",
            "contamination", "contig_count", "plasmid_count", "resistance_count", "virulence_count",
            "sample_source", "collection_date", "gender", "country", "province", "city", "district",
            "location_detail", "host_info", "sample_type", "sequencing_method", "description", "note",
        ]
        headers.extend([item["key"] for item in manager.list_metadata_templates() if item.get("key")])
        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=headers, delimiter=delimiter)
        writer.writeheader()
        writer.writerow({"sample_name": "NM-001", "final_fasta_path": "/path/to/NM-001.final.fasta", "sample_type": MENINGITIDIS_SAMPLE_TYPE, "suspected_syndrome": FIXED_SUSPECTED_SYNDROME})
        return Response(
            output.getvalue(),
            mimetype="text/tab-separated-values; charset=utf-8" if suffix == "tsv" else "text/csv; charset=utf-8",
            headers={"Content-Disposition": f"attachment; filename=sample_database_template.{suffix}"},
        )

    @app.get("/api/database/metadata-templates")
    def metadata_templates():
        ensure_session()
        return jsonify({
            "items": manager.list_metadata_templates(),
            "versions": manager.list_metadata_template_versions(),
        })

    @app.put("/api/database/metadata-templates")
    def save_metadata_templates():
        ensure_session()
        try:
            result = manager.save_metadata_templates(
                (request.get_json(force=True) or {}).get("items") or [],
                operator=current_user()["username"],
            )
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify({
            "items": result["items"],
            "changed": result["changed"],
            "versions": manager.list_metadata_template_versions(),
        })

    @app.get("/api/database/metadata-template-versions")
    def metadata_template_versions():
        ensure_session()
        return jsonify({"items": manager.list_metadata_template_versions()})

    @app.post("/api/database/metadata-template-versions/<path:version_id>/restore")
    def restore_metadata_template_version(version_id: str):
        ensure_session()
        try:
            items = manager.restore_metadata_template_version(version_id, operator=current_user()["username"])
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify({"items": items, "versions": manager.list_metadata_template_versions()})

    @app.delete("/api/database/metadata-template-versions/<path:version_id>")
    def delete_metadata_template_version(version_id: str):
        ensure_session()
        try:
            manager.delete_metadata_template_version(version_id)
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify({"versions": manager.list_metadata_template_versions()})

    @app.post("/api/database/samples/<path:sample_key>/submit")
    def submit_sample(sample_key: str):
        ensure_session()
        return jsonify(manager.submit_personal_to_main(sample_key, **current_acl()))

    @app.post("/api/database/samples/<path:sample_key>/analyze")
    def analyze_sample(sample_key: str):
        ensure_session()
        payload = request.get_json(silent=True) or {}
        reserve_analysis_samples([sample_key], "再次启动分析")
        try:
            result = manager.analyze_visible(
                sample_key,
                **current_acl(),
                thread=int(payload.get("thread") or 6),
                skip_serotype=bool(payload.get("skip_serotype") or False),
                run_pipeline=bool(payload.get("run_pipeline", True)),
            )
        except (PermissionError, ValueError) as exc:
            raise ValidationError(str(exc)) from exc
        finally:
            release_analysis_samples([sample_key])
        return jsonify(result)

    @app.post("/api/database/samples/<path:sample_key>/analysis-preview")
    def preview_sample_analysis(sample_key: str):
        ensure_session()
        payload = request.get_json(silent=True) or {}
        try:
            result = manager.preview_fasta_analysis(
                sample_key,
                **current_acl(),
                skip_serotype=bool(payload.get("skip_serotype") or False),
            )
        except (PermissionError, ValueError) as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify(result)

    @app.post("/api/database/analysis-jobs/preview")
    def preview_analysis_job():
        ensure_session()
        payload = request.get_json(force=True) or {}
        acl = current_acl()
        sample_keys = resolve_analysis_sample_keys(manager, payload, acl)
        if not sample_keys:
            raise ValidationError("请先选择至少一个可分析样本")
        now = utc_now_iso()
        job_id = uuid.uuid4().hex
        job = {
            "job_id": job_id,
            "status": "queued",
            "owner": session["username"],
            "group_name": session["group_name"],
            "role": session["role"],
            "total": len(sample_keys),
            "completed": 0,
            "current_sample_key": "",
            "current_sample_name": "",
            "message": "等待开始预检",
            "result": None,
            "items": [
                {
                    "sample_key": sample_key,
                    "sample_name": sample_key,
                    "status": "queued",
                    "decision": "",
                    "reason": "",
                }
                for sample_key in sample_keys
            ],
            "created_at": now,
            "updated_at": now,
            "completed_at": "",
        }
        with analysis_preview_jobs_lock:
            analysis_preview_jobs[job_id] = job
        threading.Thread(
            target=run_analysis_preview_job,
            args=(job_id, sample_keys, acl, bool(payload.get("skip_serotype") or False)),
            daemon=True,
        ).start()
        return jsonify(copy_analysis_preview_job(job_id))

    @app.get("/api/database/analysis-jobs/preview/<job_id>")
    def get_analysis_preview_job(job_id: str):
        ensure_session()
        return jsonify(copy_analysis_preview_job(job_id))

    @app.post("/api/database/analysis-jobs")
    def create_analysis_job():
        ensure_session()
        payload = request.get_json(force=True) or {}
        acl = current_acl()
        sample_keys = resolve_analysis_sample_keys(manager, payload, acl)
        if not sample_keys:
            raise ValidationError("请先选择至少一个可分析样本")
        scope = normalized_scope(payload.get("scope") or request.args.get("scope") or "main")
        thread_count = int(payload.get("thread") or 6)
        run_pipeline = bool(payload.get("run_pipeline", True))
        skip_serotype = bool(payload.get("skip_serotype") or False)
        records = []
        for sample_key in sample_keys:
            record = manager.get_visible(sample_key, **acl)
            if not record.get("can_edit"):
                raise ValidationError(f"当前用户无权分析样本: {record.get('sample_name') or sample_key}")
            if not str(record.get("final_fasta_path") or "").strip():
                raise ValidationError(f"样本缺少 final.fasta: {record.get('sample_name') or sample_key}")
            records.append(record)
        reserve_analysis_samples(sample_keys, "再次加入分析任务")

        now = utc_now_iso()
        job_id = uuid.uuid4().hex
        job = {
            "job_id": job_id,
            "status": "queued",
            "scope": scope,
            "owner": session["username"],
            "group_name": session["group_name"],
            "role": session["role"],
            "total": len(records),
            "completed": 0,
            "failed": 0,
            "current_sample_key": "",
            "current_sample_name": "",
            "control": "running",
            "message": "等待开始",
            "items": [
                {
                    "sample_key": record["sample_key"],
                    "sample_name": record.get("sample_name") or record["sample_key"],
                    "status": "queued",
                    "reason": "",
                }
                for record in records
            ],
            "created_at": now,
            "updated_at": now,
            "completed_at": "",
        }
        with analysis_jobs_lock:
            analysis_jobs[job_id] = job
        worker = threading.Thread(
            target=run_analysis_job,
            args=(job_id, sample_keys, acl, thread_count, skip_serotype, run_pipeline),
            daemon=True,
        )
        worker.start()
        return jsonify(copy_analysis_job(job_id))

    def build_tree_parameters(payload: dict[str, Any], *, selection_scope: str = "") -> dict[str, Any]:
        tree_data_mode = str(payload.get("tree_data_mode") or payload.get("mode") or "whole_genome").strip()
        tree_method = str(payload.get("tree_method") or "ml").strip()
        locus_name = str(payload.get("locus_name") or payload.get("locus") or "").strip()
        default_mst_distance_source = "locus_sequence" if tree_data_mode == "locus" else "snp_distance_matrix"
        return {
            "tree_data_mode": tree_data_mode,
            "tree_method": tree_method,
            "mode": tree_data_mode,
            "locus": locus_name,
            "locus_name": locus_name,
            "label": str(payload.get("tree_name") or payload.get("label") or "").strip(),
            "tree_name": str(payload.get("tree_name") or payload.get("label") or "").strip(),
            "note": str(payload.get("note") or "").strip(),
            "model": str(payload.get("model") or "GTR+G").strip(),
            "bootstrap": payload.get("bootstrap") or 0,
            "threads": payload.get("threads") or "AUTO",
            "seed": payload.get("seed") or "",
            "mst_distance_source": str(payload.get("mst_distance_source") or default_mst_distance_source).strip(),
            "mst_algorithm": str(payload.get("mst_algorithm") or "MSTreeV2").strip(),
            "selection_scope": selection_scope or "explicit",
            "filters": payload.get("filters") or {},
            "search": str(payload.get("search") or "").strip(),
        }

    @app.post("/api/database/tree")
    def create_tree():
        ensure_session()
        payload = request.get_json(force=True)
        acl = current_acl()
        sample_keys = [str(item or "").strip() for item in (payload.get("sample_keys") or []) if str(item or "").strip()]
        selection_scope = str(payload.get("selection_scope") or "").strip()
        if not sample_keys and selection_scope == "filtered":
            sample_keys = tree_sample_keys_from_filtered_query(manager, payload, acl)
        if len(sample_keys) < 3:
            raise ValidationError("构建进化树至少需要 3 个样本")
        parameters = build_tree_parameters(payload, selection_scope=selection_scope)
        if parameters["tree_data_mode"] not in {"locus", "whole_genome"}:
            raise ValidationError("数据来源只支持 locus 或 whole_genome")
        if parameters["tree_method"] not in {"ml", "mst"}:
            raise ValidationError("构树方法只支持 ml 或 mst")
        if parameters["tree_data_mode"] == "locus" and not parameters["locus"]:
            raise ValidationError("按 locus 建树必须填写 locus 名称")
        tree_records = [manager.get_visible(sample_key, **acl) for sample_key in sample_keys]
        precheck = preview_phylogenetic_tree_inputs(
            tree_records,
            mode=parameters["tree_data_mode"],
            method=parameters["tree_method"],
            locus=parameters["locus"],
            mst_distance_source=parameters["mst_distance_source"],
        )
        if not precheck.get("ok"):
            details = []
            skipped = precheck.get("skipped_samples") if isinstance(precheck.get("skipped_samples"), list) else []
            if skipped:
                details = [f"{item.get('sample') or '-'}：{item.get('reason') or '-'}" for item in skipped[:8] if isinstance(item, dict)]
            suffix = f"。示例：{'；'.join(details)}" if details else ""
            raise ValidationError(f"{precheck.get('reason') or '可用于建树的样本少于 3 个'}{suffix}")
        annotation_catalog = tree_annotation_catalog(manager)
        annotation_records = tree_records
        annotation_catalog = [*annotation_catalog, *tree_gene_annotation_catalog(annotation_records)]
        annotation_fields = normalize_tree_annotation_fields(payload.get("annotation_fields"), annotation_catalog)
        parameters["annotation_fields"] = annotation_fields
        parameters["annotation_catalog"] = annotation_catalog
        parameters["input_precheck"] = precheck
        job_id = uuid.uuid4().hex
        now = utc_now_iso()
        with tree_jobs_lock:
            tree_jobs[job_id] = {
                "job_id": job_id,
                "status": "queued",
                "control": "",
                "created_by": str(session.get("username") or ""),
                "owner_group": str(session.get("group_name") or ""),
                "sample_keys": sample_keys,
                "sample_count": len(sample_keys),
                "parameters": parameters,
                "message": "建树任务已进入队列",
                "progress": 0,
                "stage": "queued",
                "bootstrap_current": 0,
                "bootstrap_total": int(parameters.get("bootstrap") or 0) if parameters["tree_method"] == "ml" else 0,
                "log_line": "",
                "result": None,
                "error": "",
                "created_at": now,
                "updated_at": now,
                "completed_at": "",
            }
            persist_tree_job_locked(job_id)
        worker = threading.Thread(target=run_tree_job, args=(job_id, sample_keys, acl, parameters), daemon=True)
        worker.start()
        return jsonify(copy_tree_job(job_id))

    @app.post("/api/database/tree/preview")
    def preview_tree():
        ensure_session()
        payload = request.get_json(force=True)
        acl = current_acl()
        sample_keys = [str(item or "").strip() for item in (payload.get("sample_keys") or []) if str(item or "").strip()]
        selection_scope = str(payload.get("selection_scope") or "").strip()
        if not sample_keys and selection_scope == "filtered":
            sample_keys = tree_sample_keys_from_filtered_query(manager, payload, acl)
        parameters = build_tree_parameters(payload, selection_scope=selection_scope)
        records = [manager.get_visible(sample_key, **acl) for sample_key in sample_keys]
        result = preview_phylogenetic_tree_inputs(
            records,
            mode=parameters["tree_data_mode"],
            method=parameters["tree_method"],
            locus=parameters["locus"],
            mst_distance_source=parameters["mst_distance_source"],
        )
        result["sample_count"] = len(sample_keys)
        result["parameters"] = parameters
        return jsonify(result)

    @app.get("/api/database/tree-jobs/<job_id>")
    def get_tree_job(job_id: str):
        ensure_session()
        acl = current_acl()
        job = copy_tree_job(job_id, acl=acl)
        if not can_view_tree_artifact(job, acl):
            raise PermissionError("无权查看该进化树任务")
        return jsonify(job)

    @app.get("/api/database/tree-jobs/active")
    def get_active_tree_job():
        ensure_session()
        acl = current_acl()
        job = latest_active_tree_job(acl)
        return jsonify({"job": decorate_tree_job_snapshot(job, acl=acl) if job else None})

    @app.post("/api/database/tree-jobs/<job_id>/cancel")
    def cancel_tree_job(job_id: str):
        ensure_session()
        acl = current_acl()
        with tree_jobs_lock:
            ensure_tree_job_loaded_locked(job_id)
            job = tree_jobs.get(job_id)
            if not job:
                raise KeyError(f"建树任务不存在: {job_id}")
            if not can_manage_tree_artifact(job, acl):
                raise PermissionError("无权停止该进化树任务")
            if job.get("status") not in {"queued", "running", "cancelling"}:
                return jsonify(decorate_tree_job_snapshot(dict(job), acl=acl))
            job["control"] = "cancel_requested"
            job["status"] = "cancelling"
            job["stage"] = "cancelling"
            job["message"] = "正在停止进化树构建任务"
            job["updated_at"] = utc_now_iso()
            persist_tree_job_locked(job_id)
            return jsonify(decorate_tree_job_snapshot(dict(job), acl=acl))

    @app.get("/api/database/tree-runs")
    def list_tree_runs():
        ensure_session()
        acl = current_acl()
        root = store.project_root / "tree_runs"
        items: list[dict[str, Any]] = []
        if root.is_dir():
            for result_path in sorted(root.glob("*/tree_result.json"), key=lambda path: path.stat().st_mtime, reverse=True):
                try:
                    result = json.loads(result_path.read_text(encoding="utf-8"))
                except Exception:
                    continue
                if not can_view_tree_artifact(result, acl):
                    continue
                tree_id = str(result.get("tree_id") or result_path.parent.name)
                owner_group = str(result.get("owner_group") or "")
                created_by = str(result.get("created_by") or result.get("owner") or "")
                can_manage = can_manage_tree_artifact(result, acl)
                items.append({
                    "tree_id": tree_id,
                    "run_id": result.get("run_id") or "",
                    "created_by": created_by,
                    "owner_group": owner_group,
                    "can_manage": can_manage,
                    "can_delete": can_manage,
                    "tree_data_mode": result.get("tree_data_mode") or result.get("mode") or "",
                    "tree_method": result.get("tree_method") or ("mst" if result.get("method") == "minimum_spanning_tree" else "ml"),
                    "mode": result.get("mode") or "",
                    "method": result.get("method") or "",
                    "label": result.get("label") or "",
                    "note": result.get("note") or "",
                    "locus": result.get("locus") or "",
                    "parameters": result.get("parameters") or {},
                    "sample_count": result.get("sample_count") or 0,
                    "created_at": result.get("run_id") or result_path.parent.name.split("_", 1)[0],
                    "grapetree_url": url_for("grapetree_tree_view", tree_id=tree_id),
                    "newick_url": url_for("download_tree_newick", tree_id=tree_id),
                    "metadata_url": url_for("download_tree_metadata", tree_id=tree_id),
                })
                if len(items) >= 20:
                    break
        return jsonify({"items": items})

    @app.get("/database/tree-runs/<tree_id>/grapetree")
    def grapetree_tree_view(tree_id: str):
        ensure_session()
        acl = current_acl()
        result, _run_dir = load_tree_result(tree_id)
        if not can_view_tree_artifact(result, acl):
            raise PermissionError("无权查看该进化树结果")
        result = enrich_tree_result_metadata(result, acl, include_gene_values=False)
        annotation_catalog = result.get("annotation_catalog") if isinstance(result.get("annotation_catalog"), list) else tree_annotation_catalog(manager)
        annotation_fields = normalize_tree_annotation_fields(result.get("annotation_fields"), annotation_catalog)
        tree_method = str(result.get("tree_method") or ("mst" if result.get("method") == "minimum_spanning_tree" else "ml"))
        if tree_method == "mst":
            query = urlencode({
                "treeUrl": url_for("download_tree_newick", tree_id=tree_id),
                "metadataUrl": url_for("download_tree_grapetree_metadata", tree_id=tree_id),
                "title": result.get("label") or f"{result.get('locus') or 'whole_genome'} MST",
                "metadataCategory": (annotation_fields[0] if annotation_fields else DEFAULT_TREE_ANNOTATION_FIELDS[0]).get("key", "mlst_st"),
                "portalStorageKey": f"nm-tree-{tree_id}",
                "returnUrl": url_for("index") + "#phylogeny-tab",
            })
            return redirect(url_for("public_asset", filename="GrapeTree-master/MSTree_holder.html") + f"?{query}")
        return render_template(
            "grapetree.html",
            result=result,
            newick_json=json.dumps(result.get("newick") or ""),
            metadata_json=json.dumps(result.get("metadata") or [], ensure_ascii=False),
            annotation_fields_json=json.dumps(annotation_fields, ensure_ascii=False),
            annotation_catalog_json=json.dumps(annotation_catalog, ensure_ascii=False),
            annotation_values_url=url_for("tree_annotation_values", tree_id=tree_id),
            newick_url=url_for("download_tree_newick", tree_id=tree_id),
            metadata_url=url_for("download_tree_metadata", tree_id=tree_id),
            return_url=url_for("index") + "#phylogeny-tab",
        )

    @app.post("/api/database/tree-runs/<tree_id>/annotation-values")
    def tree_annotation_values(tree_id: str):
        ensure_session()
        acl = current_acl()
        payload = request.get_json(silent=True) or {}
        raw_fields = payload.get("fields") if isinstance(payload, dict) else []
        fields = [
            str(item or "").strip()
            for item in (raw_fields if isinstance(raw_fields, list) else [])
            if str(item or "").strip()
        ]
        fields = unique_preserving_order(fields)[:24]
        if not fields:
            return jsonify({"fields": [], "rows": []})
        result, _run_dir = load_tree_result(tree_id)
        if not can_view_tree_artifact(result, acl):
            raise PermissionError("无权查看该进化树结果")
        result = enrich_tree_result_metadata(result, acl, include_gene_values=True)
        rows: list[dict[str, Any]] = []
        for row in result.get("metadata") if isinstance(result.get("metadata"), list) else []:
            if not isinstance(row, dict):
                continue
            rows.append({
                "sample": row.get("sample") or "",
                "tree_id": row.get("tree_id") or row.get("sample") or "",
                "values": {
                    field: row.get(field, "")
                    for field in fields
                    if str(row.get(field, "")).strip()
                },
            })
        return jsonify({"fields": fields, "rows": rows})

    @app.delete("/api/database/tree-runs/<tree_id>")
    def delete_tree_run(tree_id: str):
        ensure_session()
        acl = current_acl()
        result, run_dir = load_tree_result(tree_id)
        if not can_manage_tree_artifact(result, acl):
            raise PermissionError("无权删除该进化树结果")
        shutil.rmtree(run_dir)
        return jsonify({"status": "deleted", "tree_id": tree_id})

    @app.get("/public/<path:filename>")
    def public_asset(filename: str):
        ensure_session()
        requested = Path(unquote(filename))
        if requested.is_absolute() or ".." in requested.parts:
            raise ValidationError("资源路径不合法")
        return send_from_directory(PUBLIC_ROOT, filename)

    @app.get("/api/database/tree-runs/<tree_id>/newick")
    def download_tree_newick(tree_id: str):
        ensure_session()
        acl = current_acl()
        result, _run_dir = load_tree_result(tree_id)
        if not can_view_tree_artifact(result, acl):
            raise PermissionError("无权下载该进化树结果")
        return Response(
            str(result.get("newick") or "") + "\n",
            mimetype="text/plain; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{tree_id}.treefile"'},
        )

    @app.get("/api/database/tree-runs/<tree_id>/metadata")
    def download_tree_metadata(tree_id: str):
        ensure_session()
        acl = current_acl()
        result, run_dir = load_tree_result(tree_id)
        if not can_view_tree_artifact(result, acl):
            raise PermissionError("无权下载该进化树结果")
        result = enrich_tree_result_metadata(result, acl)
        rows = result.get("metadata") if isinstance(result.get("metadata"), list) else []
        if rows:
            headers = unique_preserving_order([
                "sample",
                "tree_id",
                "genome_id",
                *[item.get("key", "") for item in result.get("annotation_catalog", []) if isinstance(item, dict)],
            ])
            lines = ["\t".join(headers)]
            for row in rows:
                if not isinstance(row, dict):
                    continue
                lines.append("\t".join(str(row.get(header, "")).replace("\t", " ").replace("\n", " ").replace("\r", " ") for header in headers))
            text = "\n".join(lines) + "\n"
        else:
            metadata_path = run_dir / "grapetree_metadata.tsv"
            if not metadata_path.is_file():
                raise KeyError("tree metadata not found")
            text = metadata_path.read_text(encoding="utf-8", errors="replace")
        return Response(
            text,
            mimetype="text/tab-separated-values; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{tree_id}.metadata.tsv"'},
        )

    @app.get("/api/database/tree-runs/<tree_id>/grapetree-metadata")
    def download_tree_grapetree_metadata(tree_id: str):
        ensure_session()
        acl = current_acl()
        result, _run_dir = load_tree_result(tree_id)
        if not can_view_tree_artifact(result, acl):
            raise PermissionError("无权下载该进化树结果")
        result = enrich_tree_result_metadata(result, acl)
        rows = result.get("metadata") if isinstance(result.get("metadata"), list) else []
        annotation_catalog = result.get("annotation_catalog") if isinstance(result.get("annotation_catalog"), list) else tree_annotation_catalog(manager)
        dynamic_headers = unique_preserving_order([
            "ID",
            "sample",
            "genome_id",
            *[item.get("key", "") for item in annotation_catalog if isinstance(item, dict)],
            "collection_date",
            "metadata_status",
            "owner",
        ])
        headers = [header for header in dynamic_headers if header]
        lines = ["\t".join(headers)]
        for row in rows:
            if not isinstance(row, dict):
                continue
            values = [(row.get("tree_id") or row.get("sample") or "") if header == "ID" else row.get(header, "") for header in headers]
            lines.append("\t".join(str(value).replace("\t", " ").replace("\n", " ").replace("\r", " ") for value in values))
        return Response(
            "\n".join(lines) + "\n",
            mimetype="text/tab-separated-values; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{tree_id}.grapetree.metadata.tsv"'},
        )

    @app.post("/api/database/gene-neighborhood")
    def build_gene_neighborhood():
        ensure_session()
        payload = request.get_json(force=True)
        sample_keys = [str(item or "").strip() for item in payload.get("sample_keys") or [] if str(item or "").strip()]
        center_gene = str(payload.get("center_gene") or "").strip()
        try:
            flank_bp = int(payload.get("flank_bp") or 10000)
        except (TypeError, ValueError) as exc:
            raise ValidationError("邻域范围必须是数字") from exc
        try:
            blast_identity_threshold = float(payload.get("blast_identity_threshold") or GENE_NEIGHBORHOOD_LINK_MIN_IDENTITY)
        except (TypeError, ValueError) as exc:
            raise ValidationError("BLAST identity 阈值必须是数字") from exc
        flank_bp = max(1000, min(flank_bp, 100000))
        blast_identity_threshold = max(50.0, min(100.0, blast_identity_threshold))
        if not sample_keys:
            raise ValidationError("请先选择至少一个样本")
        if not center_gene:
            raise ValidationError("请输入中心基因名称")
        records = [manager.get_visible(sample_key, **current_acl()) for sample_key in sample_keys]
        rows = [build_neighborhood_row(record, center_gene, flank_bp, store.project_root) for record in records]
        blast_links = build_gene_neighborhood_blast_links(rows, blast_identity_threshold)
        strip_neighborhood_gene_sequences(rows)
        return jsonify({
            "center_gene": center_gene,
            "flank_bp": flank_bp,
            "blast_identity_threshold": blast_identity_threshold,
            "blast_links": blast_links,
            "rows": rows,
        })

    @app.post("/api/database/gene-neighborhood/genes")
    def gene_neighborhood_genes():
        ensure_session()
        payload = request.get_json(force=True)
        sample_keys = [str(item or "").strip() for item in payload.get("sample_keys") or [] if str(item or "").strip()]
        if not sample_keys:
            raise ValidationError("请先选择至少一个样本")
        records = [manager.get_visible(sample_key, **current_acl()) for sample_key in sample_keys]
        options = collect_neighborhood_gene_options(records, store.project_root)
        return jsonify({"items": options})

    def load_tree_result(tree_id: str) -> tuple[dict[str, Any], Path]:
        if not re.fullmatch(r"[A-Za-z0-9_.-]+", tree_id or ""):
            raise KeyError("tree run not found")
        root = (store.project_root / "tree_runs").resolve()
        run_dir = (root / tree_id).resolve()
        if root not in run_dir.parents or not run_dir.is_dir():
            raise KeyError("tree run not found")
        result_path = run_dir / "tree_result.json"
        if not result_path.is_file():
            raise KeyError("tree result not found")
        return json.loads(result_path.read_text(encoding="utf-8")), run_dir

    def enrich_tree_result_metadata(result: dict[str, Any], acl: dict[str, str], *, include_gene_values: bool = True) -> dict[str, Any]:
        result = dict(result)
        rows = result.get("metadata") if isinstance(result.get("metadata"), list) else []
        if not rows:
            return result
        records = visible_tree_metadata_records_for_rows(rows, acl)
        if not records:
            return result
        record_lookup: dict[str, dict[str, Any]] = {}
        for record in records:
            for key in tree_record_match_keys(record):
                record_lookup.setdefault(key, record)
        matched_records: list[dict[str, Any]] = []
        matched_records_by_row: list[dict[str, Any] | None] = []
        enriched_rows: list[dict[str, Any]] = []
        for row in rows:
            if not isinstance(row, dict):
                continue
            enriched = dict(row)
            record = next((record_lookup[key] for key in tree_row_match_keys(row) if key in record_lookup), None)
            if record:
                enriched.update(tree_annotation_values_for_record(record))
                matched_records.append(record)
            matched_records_by_row.append(record)
            enriched_rows.append(enriched)
        unique_matched_records = unique_records_by_identity(matched_records)
        gene_values_by_record = {id(record): tree_record_gene_annotation_values(record) for record in unique_matched_records}
        gene_catalog = tree_gene_annotation_catalog_from_values(gene_values_by_record.values())
        if include_gene_values:
            for enriched, record in zip(enriched_rows, matched_records_by_row):
                if not record:
                    continue
                gene_values = gene_values_by_record.get(id(record)) or tree_record_gene_annotation_values(record)
                for item in gene_catalog:
                    gene_name = parse_tree_gene_key(item["key"])
                    if not gene_name:
                        continue
                    if gene_name in gene_values:
                        enriched[item["key"]] = gene_values[gene_name]
        result["metadata"] = enriched_rows
        if not isinstance(result.get("annotation_catalog"), list):
            result["annotation_catalog"] = tree_annotation_catalog(manager)
        result["annotation_catalog"] = filter_tree_annotation_catalog([*result["annotation_catalog"], *gene_catalog], enriched_rows)
        return result

    def visible_tree_metadata_records_for_rows(rows: list[Any], acl: dict[str, str]) -> list[dict[str, Any]]:
        wanted_keys: set[str] = set()
        for row in rows:
            if isinstance(row, dict):
                wanted_keys.update(tree_row_match_keys(row))
        if not wanted_keys:
            return []
        records: list[dict[str, Any]] = []
        seen: set[str] = set()
        metadata_templates = manager.list_metadata_templates()
        for scope in ("main", "personal"):
            try:
                candidates = manager.store.list_sample_library_by_scope(scope)
            except Exception:
                continue
            for record in candidates:
                if not any(key in wanted_keys for key in tree_record_match_keys(record)):
                    continue
                if not manager._can_view_record(record, **acl):
                    continue
                sample_key = str(record.get("sample_key") or "").strip()
                dedupe_key = sample_key or str(record.get("sample_name") or "")
                if dedupe_key and dedupe_key in seen:
                    continue
                if dedupe_key:
                    seen.add(dedupe_key)
                records.append(manager._enrich_record_permissions(record, list_view=True, metadata_templates=metadata_templates, **acl))
        return records

    def visible_tree_metadata_records(acl: dict[str, str]) -> list[dict[str, Any]]:
        records: list[dict[str, Any]] = []
        seen: set[str] = set()
        for scope in ("main", "personal"):
            try:
                visible = manager.list_visible(scope=scope, **acl)
            except Exception:
                continue
            for record in visible:
                sample_key = str(record.get("sample_key") or "").strip()
                dedupe_key = sample_key or str(record.get("sample_name") or "")
                if dedupe_key and dedupe_key in seen:
                    continue
                if dedupe_key:
                    seen.add(dedupe_key)
                records.append(record)
        return records

    def tree_record_match_keys(record: dict[str, Any]) -> list[str]:
        values = [
            record.get("sample_key"),
            record.get("sample_name"),
            record.get("genome_id"),
            record.get("sample_alias"),
        ]
        keys: list[str] = []
        for value in values:
            text = str(value or "").strip()
            if not text:
                continue
            keys.extend([text, tree_safe_id(text)])
        return unique_preserving_order(keys)

    def tree_row_match_keys(row: dict[str, Any]) -> list[str]:
        values = [row.get("sample"), row.get("sample_name"), row.get("tree_id"), row.get("genome_id")]
        keys: list[str] = []
        for value in values:
            text = str(value or "").strip()
            if not text:
                continue
            keys.extend([text, tree_safe_id(text)])
        return unique_preserving_order(keys)

    @app.get("/api/database/analysis-jobs/<job_id>")
    def get_analysis_job(job_id: str):
        ensure_session()
        job = copy_analysis_job(job_id)
        user = current_user()
        if job.get("owner") != user["username"] or job.get("group_name") != user["group_name"]:
            raise PermissionError("无权查看该批量分析任务")
        return jsonify(job)

    @app.post("/api/database/analysis-jobs/<job_id>/control")
    def control_analysis_job(job_id: str):
        ensure_session()
        payload = request.get_json(force=True) or {}
        action = str(payload.get("action") or "").strip()
        if action not in {"pause", "resume", "stop"}:
            raise ValidationError("任务控制只支持 pause、resume 或 stop")
        job = copy_analysis_job(job_id)
        user = current_user()
        if job.get("owner") != user["username"] or job.get("group_name") != user["group_name"]:
            raise PermissionError("无权控制该批量分析任务")
        if job.get("status") not in {"queued", "running", "pausing", "paused", "stopping"}:
            raise ValidationError("任务已结束，不能继续控制")
        if action == "pause":
            update_analysis_job(job_id, control="pause_requested", status="pausing", message="已请求暂停，当前样本完成后暂停")
        elif action == "resume":
            update_analysis_job(job_id, control="running", status="running", message="已继续批量分析")
        else:
            update_analysis_job(job_id, control="stop_requested", status="stopping", message="已请求停止，当前样本完成后终止剩余队列")
        return jsonify(copy_analysis_job(job_id))

    @app.get("/api/database/analysis-jobs/latest")
    def get_latest_analysis_job():
        ensure_session()
        scope = normalized_scope(request.args.get("scope") or "main")
        user = current_user()
        with analysis_jobs_lock:
            visible_jobs = [
                job
                for job in analysis_jobs.values()
                if job.get("scope") == scope
                and job.get("owner") == user["username"]
                and job.get("group_name") == user["group_name"]
            ]
            visible_jobs.sort(key=lambda item: str(item.get("created_at") or ""), reverse=True)
            latest = dict(visible_jobs[0]) if visible_jobs else None
            if latest:
                latest["items"] = [dict(item) for item in latest.get("items") or []]
        return jsonify({"job": latest})

    @app.get("/api/database/submissions")
    def submissions():
        ensure_session()
        return jsonify({"items": manager.list_submissions(**current_acl())})

    @app.post("/api/database/submissions/<request_id>/review")
    def review_submission(request_id: str):
        ensure_session()
        if session.get("role") != "admin":
            raise PermissionError("只有管理员可以审核")
        payload = request.get_json(force=True)
        try:
            result = manager.review_submission(
                request_id,
                action=str(payload.get("action") or "").strip(),
                admin_username=session["username"],
                note=str(payload.get("note") or "").strip(),
            )
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify(result)

    @app.get("/api/database/version-logs")
    def version_logs():
        ensure_session()
        return jsonify({"items": manager.list_version_logs(**current_acl())})

    @app.get("/api/database/releases")
    def releases():
        ensure_session()
        return jsonify({"items": manager.list_release_versions(**current_acl())})

    @app.post("/api/database/releases")
    def publish_release():
        ensure_session()
        payload = request.get_json(force=True)
        try:
            result = manager.publish_release_version(
                version_label=str(payload.get("version_label") or "").strip(),
                note=str(payload.get("note") or "").strip(),
                **current_acl(),
            )
        except (PermissionError, ValueError) as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify(result)

    @app.post("/api/database/releases/<path:release_id>/restore")
    def restore_release(release_id: str):
        ensure_session()
        try:
            result = manager.restore_release_version(release_id, **current_acl())
        except (PermissionError, ValueError, KeyError) as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify(result)

    @app.get("/api/database/releases/<path:release_id>/restore-preview")
    def restore_release_preview(release_id: str):
        ensure_session()
        try:
            result = manager.preview_release_restore(release_id, **current_acl())
        except (PermissionError, ValueError, KeyError) as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify(result)

    @app.get("/api/knowledge/pubmlst")
    def pubmlst_knowledge():
        ensure_session()
        overview = build_pubmlst_overview()
        overview["amr_sites"] = build_amr_site_knowledge()
        overview["nm_typing"] = build_nm_typing_knowledge()
        return jsonify(overview)

    @app.put("/api/knowledge/nm-typing/review")
    def review_nm_typing_knowledge():
        ensure_admin_session()
        payload = request.get_json(force=True) or {}
        try:
            review = save_nm_typing_review(
                operator=current_user()["username"],
                status=str(payload.get("status") or "reviewed"),
                note=str(payload.get("note") or ""),
                evidence_level=str(payload.get("evidence_level") or "curated"),
            )
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        overview = build_pubmlst_overview()
        overview["amr_sites"] = build_amr_site_knowledge()
        overview["nm_typing"] = build_nm_typing_knowledge()
        return jsonify({"status": "ok", "review": review, "knowledge": overview})

    @app.get("/api/knowledge/pubmlst/files/<path:relative_path>")
    def download_pubmlst_file(relative_path: str):
        ensure_session()
        requested = Path(unquote(relative_path))
        if requested.is_absolute() or ".." in requested.parts or requested.parts[:1] != ("alleles",) or requested.suffix.lower() != ".fasta":
            raise ValidationError("只能下载 PubMLST alleles 目录下的 FASTA 文件")
        allele_dir = (PUBMLST_DEFAULT_ROOT / "alleles").resolve()
        file_path = (PUBMLST_DEFAULT_ROOT / requested).resolve()
        if allele_dir not in file_path.parents or not file_path.is_file():
            raise KeyError("PubMLST FASTA 文件不存在")
        return send_file(file_path, mimetype="text/plain; charset=utf-8", as_attachment=True, download_name=file_path.name)

    @app.put("/api/knowledge/amr-sites")
    def save_amr_sites():
        ensure_admin_session()
        payload = request.get_json(force=True) or {}
        try:
            result = save_amr_site_knowledge(payload.get("rows") or [], operator=current_user()["username"], note=str(payload.get("note") or ""))
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        overview = build_pubmlst_overview()
        overview["amr_sites"] = build_amr_site_knowledge()
        overview["nm_typing"] = build_nm_typing_knowledge()
        return jsonify({"status": "ok", "version": result, "knowledge": overview})

    @app.post("/api/knowledge/pubmlst/jobs")
    def create_pubmlst_job():
        ensure_session()
        payload = request.get_json(silent=True) or {}
        workers = max(1, min(int(payload.get("workers") or 16), 24))
        with pubmlst_jobs_lock:
            active_jobs = [
                dict(job)
                for job in pubmlst_jobs.values()
                if job.get("status") in {"queued", "running"}
            ]
            if active_jobs:
                active_jobs.sort(key=lambda item: str(item.get("started_at") or item.get("created_at") or ""), reverse=True)
                return jsonify(active_jobs[0])
            job_id = uuid.uuid4().hex
            job = {
                "job_id": job_id,
                "status": "queued",
                "phase": "queued",
                "message": "PubMLST 任务已排队",
                "control": "running",
                "percent": 0,
                "completed": 0,
                "total": 0,
                "workers": workers,
                "created_at": utc_now_iso(),
                "updated_at": utc_now_iso(),
                "preview": None,
                "result": None,
                "error": "",
            }
            pubmlst_jobs[job_id] = job
        threading.Thread(target=run_pubmlst_job, args=(job_id, workers), daemon=True).start()
        return jsonify(copy_pubmlst_job(job_id)), 202

    @app.get("/api/knowledge/pubmlst/jobs/current")
    def get_current_pubmlst_job():
        ensure_session()
        with pubmlst_jobs_lock:
            jobs = [dict(job) for job in pubmlst_jobs.values()]
        if not jobs:
            return jsonify({"job": None})
        jobs.sort(key=lambda item: str(item.get("updated_at") or item.get("created_at") or ""), reverse=True)
        active = [job for job in jobs if job.get("status") in {"queued", "running", "cancelling"}]
        return jsonify({"job": active[0] if active else jobs[0]})

    @app.get("/api/knowledge/pubmlst/jobs/<job_id>")
    def get_pubmlst_job(job_id: str):
        ensure_session()
        return jsonify(copy_pubmlst_job(job_id))

    @app.post("/api/knowledge/pubmlst/jobs/<job_id>/cancel")
    def cancel_pubmlst_job(job_id: str):
        ensure_session()
        with pubmlst_jobs_lock:
            job = pubmlst_jobs.get(job_id)
            if not job:
                raise KeyError(f"PubMLST 任务不存在: {job_id}")
            if job.get("status") not in {"queued", "running", "cancelling"}:
                return jsonify(dict(job))
            job["control"] = "cancel_requested"
            job["status"] = "cancelling"
            job["message"] = "正在终止 PubMLST 任务，已发出的远端请求会在返回后停止继续处理"
            job["updated_at"] = utc_now_iso()
            return jsonify(dict(job))

    @app.post("/api/knowledge/pubmlst/check")
    def check_pubmlst_knowledge():
        ensure_session()
        payload = request.get_json(silent=True) or {}
        workers = int(payload.get("workers") or 6)
        try:
            result = preview_pubmlst_updates(workers=workers)
        except RuntimeError as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify(result)

    @app.post("/api/knowledge/pubmlst/update")
    def update_pubmlst_knowledge():
        ensure_session()
        payload = request.get_json(silent=True) or {}
        workers = int(payload.get("workers") or 6)
        try:
            preview = preview_pubmlst_updates(workers=workers)
            if not preview.get("requires_update"):
                return jsonify({
                    "status": "ok",
                    "skipped": True,
                    "message": "PubMLST 已是最新",
                    **preview,
                })
            pre_version = snapshot_pubmlst_version(operator=current_user()["username"], reason="pre-update", note="PubMLST 更新前自动保护")
            result = update_pubmlst_alleles(
                workers=workers,
                target_locus_urls=preview.get("changed_locus_urls"),
            )
            post_version = snapshot_pubmlst_version(operator=current_user()["username"], reason="update", note="PubMLST 更新完成后快照", update_state=result)
        except RuntimeError as exc:
            raise ValidationError(str(exc)) from exc
        result["pre_update_version"] = pre_version
        result["version"] = post_version
        return jsonify(result)

    @app.post("/api/knowledge/pubmlst/versions")
    def create_pubmlst_version():
        ensure_admin_session()
        payload = request.get_json(silent=True) or {}
        result = snapshot_pubmlst_version(
            operator=current_user()["username"],
            reason="manual",
            note=str(payload.get("note") or "手动保存 PubMLST 当前版本"),
        )
        overview = build_pubmlst_overview()
        overview["amr_sites"] = build_amr_site_knowledge()
        overview["nm_typing"] = build_nm_typing_knowledge()
        return jsonify({"status": "ok", "version": result, "knowledge": overview})

    @app.post("/api/knowledge/pubmlst/versions/<path:version_id>/restore")
    def restore_pubmlst_snapshot(version_id: str):
        ensure_admin_session()
        with pubmlst_jobs_lock:
            active_jobs = [job for job in pubmlst_jobs.values() if job.get("status") in {"queued", "running", "cancelling"}]
        if active_jobs:
            raise ValidationError("PubMLST 更新任务正在运行，不能同时执行版本回退")
        try:
            result = restore_pubmlst_version(version_id=version_id, operator=current_user()["username"])
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        overview = result.get("overview") or build_pubmlst_overview()
        overview["amr_sites"] = build_amr_site_knowledge()
        overview["nm_typing"] = build_nm_typing_knowledge()
        return jsonify({"status": "ok", "restore": result, "knowledge": overview})

    @app.delete("/api/knowledge/pubmlst/versions/<path:version_id>")
    def delete_pubmlst_snapshot(version_id: str):
        ensure_admin_session()
        with pubmlst_jobs_lock:
            active_jobs = [job for job in pubmlst_jobs.values() if job.get("status") in {"queued", "running", "cancelling"}]
        if active_jobs:
            raise ValidationError("PubMLST 更新任务正在运行，不能同时删除版本")
        try:
            result = delete_pubmlst_version(version_id=version_id, operator=current_user()["username"])
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        overview = build_pubmlst_overview()
        overview["amr_sites"] = build_amr_site_knowledge()
        overview["nm_typing"] = build_nm_typing_knowledge()
        return jsonify({"status": "ok", "delete": result, "knowledge": overview})

    @app.delete("/api/knowledge/pubmlst/versions")
    def delete_pubmlst_snapshots():
        ensure_admin_session()
        payload = request.get_json(silent=True) or {}
        version_ids = [str(item or "").strip() for item in (payload.get("version_ids") or []) if str(item or "").strip()]
        if not version_ids:
            raise ValidationError("请选择要删除的 PubMLST 版本")
        with pubmlst_jobs_lock:
            active_jobs = [job for job in pubmlst_jobs.values() if job.get("status") in {"queued", "running", "cancelling"}]
        if active_jobs:
            raise ValidationError("PubMLST 更新任务正在运行，不能同时删除版本")
        deleted = []
        for version_id in version_ids:
            try:
                deleted.append(delete_pubmlst_version(version_id=version_id, operator=current_user()["username"]))
            except FileNotFoundError:
                continue
            except ValueError as exc:
                raise ValidationError(str(exc)) from exc
        overview = build_pubmlst_overview()
        overview["amr_sites"] = build_amr_site_knowledge()
        overview["nm_typing"] = build_nm_typing_knowledge()
        return jsonify({"status": "ok", "deleted": deleted, "knowledge": overview})

    def copy_pubmlst_job(job_id: str) -> dict[str, Any]:
        with pubmlst_jobs_lock:
            if job_id not in pubmlst_jobs:
                raise KeyError(f"PubMLST 任务不存在: {job_id}")
            return dict(pubmlst_jobs[job_id])

    def update_pubmlst_job(job_id: str, **updates: Any) -> None:
        with pubmlst_jobs_lock:
            if job_id not in pubmlst_jobs:
                return
            if pubmlst_jobs[job_id].get("control") == "cancel_requested" and updates.get("status") == "running":
                updates["status"] = "cancelling"
            pubmlst_jobs[job_id].update(updates)
            pubmlst_jobs[job_id]["updated_at"] = utc_now_iso()

    def pubmlst_job_control(job_id: str) -> str:
        with pubmlst_jobs_lock:
            return str((pubmlst_jobs.get(job_id) or {}).get("control") or "running")

    def report_pubmlst_progress(job_id: str, event: dict[str, Any]) -> None:
        total = int(event.get("total") or 0)
        completed = int(event.get("completed") or 0)
        percent = int(round((completed / total) * 100)) if total > 0 else 0
        update_pubmlst_job(
            job_id,
            status="running",
            phase=str(event.get("phase") or "running"),
            message=str(event.get("message") or "正在处理 PubMLST"),
            completed=completed,
            total=total,
            percent=max(0, min(percent, 100)),
            changed_count=int(event.get("changed_count") or 0),
            new_count=int(event.get("new_count") or 0),
            updated_count=int(event.get("updated_count") or 0),
            unchanged_count=int(event.get("unchanged_count") or 0),
            error_count=int(event.get("error_count") or 0),
        )

    def run_pubmlst_job(job_id: str, workers: int) -> None:
        update_pubmlst_job(job_id, status="running", phase="checking", message="正在比较远端 locus 与本地 allele 计数", started_at=utc_now_iso())
        try:
            preview = preview_pubmlst_updates(
                workers=workers,
                progress_callback=lambda event: report_pubmlst_progress(job_id, event),
                cancel_checker=lambda: pubmlst_job_control(job_id) == "cancel_requested",
            )
            update_pubmlst_job(
                job_id,
                preview=preview,
                changed_count=int(preview.get("changed_count") or 0),
                new_count=int(preview.get("new_count") or 0),
                updated_count=int(preview.get("updated_count") or 0),
                unchanged_count=int(preview.get("unchanged_count") or 0),
            )
            if not preview.get("requires_update"):
                locus_count = int(preview.get("locus_count") or 0)
                update_pubmlst_job(
                    job_id,
                    status="completed",
                    phase="completed",
                    percent=100,
                    completed=locus_count,
                    total=locus_count,
                    message=f"已检查 {locus_count} 个 locus，未发现 allele 数差异",
                    finished_at=utc_now_iso(),
                )
                return
            update_pubmlst_job(
                job_id,
                status="running",
                phase="updating",
                percent=0,
                completed=0,
                total=int(preview.get("changed_count") or preview.get("locus_count") or 0),
                message=f"发现 {preview.get('changed_count') or 0} 个 locus 有差异，开始同步 FASTA",
            )
            pre_version = snapshot_pubmlst_version(operator="system", reason="pre-update", note=f"PubMLST 任务 {job_id} 更新前自动保护")
            result = update_pubmlst_alleles(
                workers=workers,
                target_locus_urls=preview.get("changed_locus_urls") if preview.get("requires_update") else [],
                progress_callback=lambda event: report_pubmlst_progress(job_id, event),
                cancel_checker=lambda: pubmlst_job_control(job_id) == "cancel_requested",
            )
            version = snapshot_pubmlst_version(operator="system", reason="update", note=f"PubMLST 任务 {job_id} 更新完成后快照", update_state=result)
            result["pre_update_version"] = pre_version
            result["version"] = version
            update_pubmlst_job(
                job_id,
                status="completed",
                phase="completed",
                percent=100,
                completed=int(result.get("synced_locus_count") or result.get("locus_count") or 0),
                total=int(result.get("synced_locus_count") or result.get("locus_count") or 0),
                message=f"PubMLST 更新完成，已同步 {result.get('updated_count') or 0} 个变化 locus",
                result=result,
                finished_at=utc_now_iso(),
            )
        except PubmlstOperationCancelled as exc:
            update_pubmlst_job(job_id, status="cancelled", phase="cancelled", message=str(exc), error="", finished_at=utc_now_iso())
        except RuntimeError as exc:
            update_pubmlst_job(job_id, status="failed", phase="failed", message="PubMLST 任务失败", error=str(exc), finished_at=utc_now_iso())
        except Exception as exc:
            update_pubmlst_job(job_id, status="failed", phase="failed", message="PubMLST 任务异常中断", error=str(exc), finished_at=utc_now_iso())

    def copy_analysis_job(job_id: str) -> dict[str, Any]:
        with analysis_jobs_lock:
            if job_id not in analysis_jobs:
                raise KeyError(f"批量分析任务不存在: {job_id}")
            job = dict(analysis_jobs[job_id])
            job["items"] = [dict(item) for item in analysis_jobs[job_id].get("items") or []]
            return job

    def update_analysis_job(job_id: str, **updates: Any) -> None:
        with analysis_jobs_lock:
            if job_id not in analysis_jobs:
                return
            analysis_jobs[job_id].update(updates)
            analysis_jobs[job_id]["updated_at"] = utc_now_iso()

    def update_analysis_job_item(job_id: str, sample_key: str, **updates: Any) -> None:
        with analysis_jobs_lock:
            job = analysis_jobs.get(job_id)
            if not job:
                return
            for item in job.get("items") or []:
                if item.get("sample_key") == sample_key:
                    item.update(updates)
                    break
            job["updated_at"] = utc_now_iso()

    def copy_analysis_preview_job(job_id: str) -> dict[str, Any]:
        with analysis_preview_jobs_lock:
            if job_id not in analysis_preview_jobs:
                raise KeyError(f"批量预检任务不存在: {job_id}")
            job = dict(analysis_preview_jobs[job_id])
            job["items"] = [dict(item) for item in analysis_preview_jobs[job_id].get("items") or []]
            if isinstance(analysis_preview_jobs[job_id].get("result"), dict):
                job["result"] = dict(analysis_preview_jobs[job_id]["result"])
                job["result"]["items"] = [dict(item) for item in analysis_preview_jobs[job_id]["result"].get("items") or []]
            return job

    def update_analysis_preview_job(job_id: str, **updates: Any) -> None:
        with analysis_preview_jobs_lock:
            if job_id not in analysis_preview_jobs:
                return
            analysis_preview_jobs[job_id].update(updates)
            analysis_preview_jobs[job_id]["updated_at"] = utc_now_iso()

    def update_analysis_preview_job_item(job_id: str, sample_key: str, **updates: Any) -> None:
        with analysis_preview_jobs_lock:
            job = analysis_preview_jobs.get(job_id)
            if not job:
                return
            for item in job.get("items") or []:
                if item.get("sample_key") == sample_key:
                    item.update(updates)
                    break
            job["updated_at"] = utc_now_iso()

    def build_batch_preview_result(items: list[dict[str, Any]]) -> dict[str, Any]:
        skip_items = [item for item in items if item.get("decision") == "skip"]
        partial_items = [item for item in items if item.get("decision") == "partial"]
        run_items = [item for item in items if item.get("decision") == "run"]
        blocked_items = [item for item in items if item.get("decision") == "blocked"]
        if blocked_items:
            decision = "blocked"
            reason = f"{len(blocked_items)} 个样本暂时不能分析，请先处理 FASTA 路径或权限问题"
        elif run_items:
            decision = "confirm"
            reason = f"{len(run_items)} 个样本需要重新运行 pipeline，{len(partial_items)} 个样本只需局部刷新，{len(skip_items)} 个样本预计可跳过"
        elif partial_items:
            decision = "confirm"
            reason = f"{len(partial_items)} 个样本只需局部刷新，{len(skip_items)} 个样本预计可跳过"
        else:
            decision = "skip"
            reason = "所选样本均已有可复用分析结果，启动后将快速跳过重复分析"
        return {
            "decision": decision,
            "total": len(items),
            "will_skip_count": len(skip_items),
            "will_partial_count": len(partial_items),
            "will_run_count": len(run_items),
            "blocked_count": len(blocked_items),
            "requires_confirmation": not blocked_items,
            "reason": reason,
            "items": items,
        }

    def run_analysis_preview_job(job_id: str, sample_keys: list[str], acl: dict[str, str], skip_serotype: bool) -> None:
        update_analysis_preview_job(job_id, status="running", message="正在核对 FASTA、pipeline、PubMLST 索引和已有结果")
        completed = 0
        preview_items: list[dict[str, Any]] = []
        for sample_key in sample_keys:
            try:
                record = manager.get_visible(sample_key, **acl)
                sample_name = str(record.get("sample_name") or sample_key)
                update_analysis_preview_job(
                    job_id,
                    status="running",
                    current_sample_key=sample_key,
                    current_sample_name=sample_name,
                    message=f"正在预检 {sample_name}",
                )
                update_analysis_preview_job_item(job_id, sample_key, status="running", sample_name=sample_name, reason="")
                preview = manager.preview_fasta_analysis(
                    sample_key,
                    **acl,
                    skip_serotype=skip_serotype,
                )
            except Exception as exc:
                preview = {
                    "sample_key": sample_key,
                    "sample_name": sample_key,
                    "decision": "blocked",
                    "will_skip": False,
                    "will_run": False,
                    "reason": str(exc),
                    "details": [],
                }
            preview_items.append(preview)
            completed += 1
            update_analysis_preview_job_item(
                job_id,
                sample_key,
                status="completed",
                sample_name=preview.get("sample_name") or sample_key,
                decision=preview.get("decision") or "",
                reason=preview.get("reason") or "",
            )
            update_analysis_preview_job(job_id, completed=completed)
        result = build_batch_preview_result(preview_items)
        update_analysis_preview_job(
            job_id,
            status="completed",
            completed=completed,
            current_sample_key="",
            current_sample_name="",
            message="批量预检完成，等待用户确认",
            result=result,
            completed_at=utc_now_iso(),
        )

    def analysis_job_control(job_id: str) -> str:
        with analysis_jobs_lock:
            return str((analysis_jobs.get(job_id) or {}).get("control") or "running")

    def cancel_queued_analysis_items(job_id: str, reason: str) -> None:
        with analysis_jobs_lock:
            job = analysis_jobs.get(job_id)
            if not job:
                return
            for item in job.get("items") or []:
                if item.get("status") == "queued":
                    item["status"] = "cancelled"
                    item["reason"] = reason
            job["updated_at"] = utc_now_iso()

    def tree_artifact_owner(artifact: dict[str, Any]) -> tuple[str, str]:
        created_by = str(
            artifact.get("created_by")
            or artifact.get("owner")
            or artifact.get("createdBy")
            or ""
        ).strip()
        owner_group = str(
            artifact.get("owner_group")
            or artifact.get("group_name")
            or artifact.get("ownerGroup")
            or ""
        ).strip()
        return created_by, owner_group

    def can_view_tree_artifact(artifact: dict[str, Any] | None, acl: dict[str, str]) -> bool:
        if not artifact:
            return False
        role = str(acl.get("role") or "")
        if role == "admin":
            return True
        created_by, owner_group = tree_artifact_owner(artifact)
        if not created_by and not owner_group:
            return False
        username = str(acl.get("username") or "").strip()
        group_name = str(acl.get("group_name") or "").strip()
        return bool((created_by and created_by == username) or (owner_group and owner_group == group_name))

    def can_manage_tree_artifact(artifact: dict[str, Any] | None, acl: dict[str, str]) -> bool:
        if not artifact:
            return False
        role = str(acl.get("role") or "")
        if role == "admin":
            return True
        created_by, owner_group = tree_artifact_owner(artifact)
        if not created_by and not owner_group:
            return False
        group_name = str(acl.get("group_name") or "").strip()
        return role == "group_admin" and bool(owner_group and owner_group == group_name)

    def copy_tree_job(job_id: str, acl: dict[str, str] | None = None) -> dict[str, Any]:
        with tree_jobs_lock:
            ensure_tree_job_loaded_locked(job_id)
            if job_id not in tree_jobs:
                raise KeyError(f"建树任务不存在: {job_id}")
            return decorate_tree_job_snapshot(dict(tree_jobs[job_id]), acl=acl)

    def update_tree_job(job_id: str, **updates: Any) -> None:
        with tree_jobs_lock:
            ensure_tree_job_loaded_locked(job_id)
            if job_id not in tree_jobs:
                return
            if tree_jobs[job_id].get("control") == "cancel_requested" and updates.get("status") == "running":
                updates["status"] = "cancelling"
            tree_jobs[job_id].update(updates)
            tree_jobs[job_id]["updated_at"] = utc_now_iso()
            persist_tree_job_locked(job_id)

    def decorate_tree_job_snapshot(job: dict[str, Any], acl: dict[str, str] | None = None) -> dict[str, Any]:
        job = dict(job)
        job["sample_keys"] = list(job.get("sample_keys") or [])
        job["parameters"] = dict(job.get("parameters") or {})
        job["result"] = dict(job.get("result") or {}) if job.get("result") else None
        if job["result"]:
            job["result"] = decorate_tree_result(job["result"])
        if acl:
            job["can_manage"] = can_manage_tree_artifact(job, acl)
            job["can_delete"] = job["can_manage"]
        return job

    def tree_job_path(job_id: str) -> Path:
        if not re.fullmatch(r"[A-Za-z0-9_.-]+", job_id or ""):
            raise KeyError(f"建树任务不存在: {job_id}")
        return tree_job_root / f"{job_id}.json"

    def persist_tree_job_locked(job_id: str) -> None:
        job = tree_jobs.get(job_id)
        if not job:
            return
        path = tree_job_path(job_id)
        tmp_path = path.with_suffix(".json.tmp")
        tmp_path.write_text(json.dumps(job, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp_path.replace(path)

    def ensure_tree_job_loaded_locked(job_id: str) -> None:
        if job_id in tree_jobs:
            return
        path = tree_job_path(job_id)
        if not path.is_file():
            return
        try:
            job = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            return
        if isinstance(job, dict):
            tree_jobs[job_id] = job

    def latest_active_tree_job(acl: dict[str, str] | None = None) -> dict[str, Any] | None:
        active_statuses = {"queued", "running", "cancelling"}
        with tree_jobs_lock:
            for path in sorted(tree_job_root.glob("*.json"), key=lambda item: item.stat().st_mtime, reverse=True):
                ensure_tree_job_loaded_locked(path.stem)
            active = [dict(job) for job in tree_jobs.values() if job.get("status") in active_statuses]
            if acl:
                active = [job for job in active if can_view_tree_artifact(job, acl)]
            active.sort(key=lambda item: str(item.get("updated_at") or item.get("created_at") or ""), reverse=True)
            return active[0] if active else None

    def tree_job_control(job_id: str) -> str:
        with tree_jobs_lock:
            ensure_tree_job_loaded_locked(job_id)
            return str(tree_jobs.get(job_id, {}).get("control") or "")

    def decorate_tree_result(result: dict[str, Any]) -> dict[str, Any]:
        result = dict(result)
        result["grapetree_url"] = url_for("grapetree_tree_view", tree_id=result["tree_id"])
        result["newick_url"] = url_for("download_tree_newick", tree_id=result["tree_id"])
        result["metadata_url"] = url_for("download_tree_metadata", tree_id=result["tree_id"])
        return result

    def persist_tree_result_ownership(result: dict[str, Any], job: dict[str, Any] | None, sample_keys: list[str]) -> dict[str, Any]:
        result = dict(result)
        result["created_by"] = str(result.get("created_by") or (job or {}).get("created_by") or "")
        result["owner_group"] = str(result.get("owner_group") or (job or {}).get("owner_group") or "")
        result["sample_keys"] = list(result.get("sample_keys") or sample_keys or [])
        tree_id = str(result.get("tree_id") or "")
        if tree_id:
            run_dir = (store.project_root / "tree_runs" / tree_id).resolve()
            root = (store.project_root / "tree_runs").resolve()
            if root in run_dir.parents and run_dir.is_dir():
                (run_dir / "tree_result.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
        return result

    def run_tree_job(job_id: str, sample_keys: list[str], acl: dict[str, str], parameters: dict[str, Any]) -> None:
        tree_method = str(parameters.get("tree_method") or "ml")
        method_label = "最小生成树" if tree_method == "mst" else "最大似然树"
        if tree_job_control(job_id) == "cancel_requested":
            update_tree_job(job_id, status="cancelled", stage="cancelled", progress=100, message="进化树构建已停止", completed_at=utc_now_iso())
            return
        update_tree_job(job_id, status="running", stage="preparing", progress=4, message="正在读取样本并准备序列")
        try:
            records = [manager.get_visible(sample_key, **acl) for sample_key in sample_keys]
            update_tree_job(job_id, stage="alignment" if tree_method == "ml" else "profile", progress=8, message="正在准备构树输入")

            def report_tree_progress(progress: dict[str, Any]) -> None:
                update_tree_job(
                    job_id,
                    stage=progress.get("stage") or "running",
                    progress=int(progress.get("progress") or 0),
                    message=str(progress.get("message") or ("正在运行 GrapeTree" if tree_method == "mst" else "正在运行 IQ-TREE")),
                    bootstrap_current=int(progress.get("bootstrap_current") or 0),
                    bootstrap_total=int(progress.get("bootstrap_total") or (parameters.get("bootstrap") if tree_method == "ml" else 0) or 0),
                    log_line=str(progress.get("log_line") or ""),
                )

            result = build_phylogenetic_tree(
                records,
                output_root=store.project_root / "tree_runs",
                mode=str(parameters.get("tree_data_mode") or parameters.get("mode") or "whole_genome"),
                method=tree_method,
                locus=str(parameters.get("locus_name") or parameters.get("locus") or "").strip(),
                label=str(parameters.get("label") or "").strip(),
                note=str(parameters.get("note") or "").strip(),
                model=str(parameters.get("model") or "GTR+G").strip(),
                bootstrap=parameters.get("bootstrap") or 0,
                threads=parameters.get("threads") or "AUTO",
                seed=parameters.get("seed") or "",
                mst_distance_source=str(parameters.get("mst_distance_source") or ("locus_sequence" if parameters.get("tree_data_mode") == "locus" else "snp_distance_matrix")).strip(),
                mst_algorithm=str(parameters.get("mst_algorithm") or "MSTreeV2").strip(),
                annotation_fields=parameters.get("annotation_fields") or DEFAULT_TREE_ANNOTATION_FIELDS,
                annotation_catalog=parameters.get("annotation_catalog") or [],
                progress_callback=report_tree_progress,
                cancel_checker=lambda: tree_job_control(job_id) == "cancel_requested",
            )
            with tree_jobs_lock:
                job_snapshot = dict(tree_jobs.get(job_id) or {})
            result = persist_tree_result_ownership(result, job_snapshot, sample_keys)
            update_tree_job(
                job_id,
                status="completed",
                stage="completed",
                progress=100,
                message=f"{method_label}已生成，纳入 {result.get('sample_count') or 0} 个样本",
                result=result,
                completed_at=utc_now_iso(),
            )
        except TreeBuildCancelled as exc:
            update_tree_job(job_id, status="cancelled", stage="cancelled", progress=100, message="进化树构建已停止", error="", log_line=str(exc), completed_at=utc_now_iso())
        except ValueError as exc:
            update_tree_job(job_id, status="failed", stage="failed", message="建树参数不合法", error=str(exc), completed_at=utc_now_iso())
        except Exception as exc:
            update_tree_job(job_id, status="failed", stage="failed", message="建树失败", error=str(exc), completed_at=utc_now_iso())

    def run_analysis_job(
        job_id: str,
        sample_keys: list[str],
        acl: dict[str, str],
        thread_count: int,
        skip_serotype: bool,
        run_pipeline: bool,
    ) -> None:
        update_analysis_job(job_id, status="running", message="批量分析已启动")
        completed = 0
        failed = 0
        stopped = False
        for sample_key in sample_keys:
            while analysis_job_control(job_id) == "pause_requested":
                update_analysis_job(
                    job_id,
                    status="paused",
                    current_sample_key="",
                    current_sample_name="",
                    message=f"批量分析已暂停，进度 {completed}/{len(sample_keys)}",
                )
                threading.Event().wait(1.0)
            if analysis_job_control(job_id) == "stop_requested":
                stopped = True
                cancel_queued_analysis_items(job_id, "用户停止，未继续分析")
                break
            try:
                record = manager.get_visible(sample_key, **acl)
                sample_name = str(record.get("sample_name") or sample_key)
                update_analysis_job(
                    job_id,
                    status="running",
                    current_sample_key=sample_key,
                    current_sample_name=sample_name,
                    message=f"正在分析 {sample_name}",
                )
                update_analysis_job_item(job_id, sample_key, status="running", reason="")
                result = manager.analyze_visible(
                    sample_key,
                    **acl,
                    thread=thread_count,
                    skip_serotype=skip_serotype,
                    run_pipeline=run_pipeline,
                )
                status = result.get("analysis", {}).get("status") or result.get("status") or ""
                if status == "pipeline_failed":
                    failed += 1
                    update_analysis_job_item(job_id, sample_key, status="failed", reason="流程失败，已回填 FASTA 基础统计")
                elif status == "skipped_unchanged":
                    skip_reason = str(result.get("analysis", {}).get("skip_reason") or "已有结果可复用")
                    update_analysis_job_item(job_id, sample_key, status="completed", reason=f"{skip_reason}，已跳过")
                else:
                    partial_reason = str(result.get("analysis", {}).get("skip_reason") or "")
                    partial_rerun = result.get("analysis", {}).get("pipeline", {}).get("partial_rerun")
                    update_analysis_job_item(
                        job_id,
                        sample_key,
                        status="completed",
                        reason=partial_reason if partial_rerun else "",
                    )
            except Exception as exc:
                failed += 1
                update_analysis_job_item(job_id, sample_key, status="failed", reason=str(exc))
            finally:
                release_analysis_samples([sample_key])
            completed += 1
            update_analysis_job(job_id, completed=completed, failed=failed)
            if analysis_job_control(job_id) == "stop_requested":
                stopped = True
                cancel_queued_analysis_items(job_id, "用户停止，未继续分析")
                break
        with analysis_jobs_lock:
            job_items = list((analysis_jobs.get(job_id) or {}).get("items") or [])
        skipped = len([item for item in job_items if item.get("status") == "completed" and item.get("reason")])
        final_status = "stopped" if stopped else "failed" if failed == len(sample_keys) else "completed"
        if stopped:
            message = f"已停止，完成 {completed - failed} 个，失败 {failed} 个，剩余 {len(sample_keys) - completed} 个未运行"
        elif failed:
            message = f"完成 {completed - failed} 个，失败 {failed} 个"
        elif skipped:
            message = f"已处理 {completed} 个样本，其中 {skipped} 个因未变化跳过"
        else:
            message = f"已完成 {completed} 个样本分析"
        update_analysis_job(
            job_id,
            status=final_status,
            control="stopped" if stopped else "finished",
            current_sample_key="",
            current_sample_name="",
            message=message,
            completed_at=utc_now_iso(),
        )
        release_analysis_samples(sample_keys)

    return app


def ensure_session() -> None:
    if not session.get("authenticated"):
        raise LoginRequired("请先登录")
    session.setdefault("username", "admin")
    session.setdefault("role", "admin")
    session.setdefault("group_name", "闵中心医院")
    session.setdefault("display_name", "")


def ensure_admin_session() -> None:
    ensure_session()
    if current_user()["role"] != "admin":
        raise PermissionError("仅管理员可访问用户管理")


def current_user() -> dict[str, str]:
    ensure_session()
    return {
        "username": str(session.get("username") or "admin"),
        "role": str(session.get("role") or "admin"),
        "group_name": str(session.get("group_name") or "闵中心医院"),
        "display_name": str(session.get("display_name") or ""),
    }


def current_acl() -> dict[str, str]:
    user = current_user()
    return {"role": user["role"], "username": user["username"], "group_name": user["group_name"]}


def is_analysis_job_active(job: dict[str, Any]) -> bool:
    return str(job.get("status") or "") in {"queued", "running"}


def is_tree_job_active(job: dict[str, Any]) -> bool:
    return str(job.get("status") or "") in {"queued", "running"}


def is_pubmlst_job_active(job: dict[str, Any]) -> bool:
    return str(job.get("status") or "") in {"queued", "running"}


def build_system_status_payload(
    *,
    store: PortalStore,
    manager: SampleLibraryManager,
    active_jobs: dict[str, int] | None = None,
) -> dict[str, Any]:
    active_jobs = active_jobs or {}
    try:
        sqlite_runtime = store.sqlite_integrity_report()
        sqlite_runtime_check = {
            "label": "SQLite 完整性",
            "path": str(store.db_path),
            "kind": "integrity",
            "status": sqlite_runtime["status"],
            "detail": (
                "完整性正常"
                if sqlite_runtime["status"] == "ok"
                else "；".join(sqlite_runtime.get("problems") or ["SQLite 完整性检查失败"])
            ),
            "schema_version": sqlite_runtime.get("schema_version", 0),
            "journal_mode": sqlite_runtime.get("journal_mode", ""),
        }
    except Exception as exc:  # pragma: no cover - surfaced as degraded status.
        sqlite_runtime = {"status": "degraded", "problems": [str(exc)]}
        sqlite_runtime_check = {
            "label": "SQLite 完整性",
            "path": str(store.db_path),
            "kind": "integrity",
            "status": "degraded",
            "detail": str(exc),
            "schema_version": 0,
            "journal_mode": "",
        }
    resource_checks = [
        path_status("数据根目录", store.project_root, kind="directory", writable=True),
        path_status("SQLite 主库", store.db_path, kind="file"),
        sqlite_runtime_check,
        path_status("公共资源目录", PUBLIC_ROOT, kind="directory", writable=True),
        path_status("耐药位点规则表", AMR_SITE_TABLE, kind="file"),
        path_status("PubMLST 资源目录", PUBMLST_DEFAULT_ROOT, kind="directory"),
        *[
            path_status(f"前端资源 {filename}", APP_ROOT / "static" / filename, kind="file")
            for filename in ["app.js", *ALL_FRONTEND_STYLESHEETS]
        ],
    ]
    try:
        main_samples = len(store.list_sample_library_by_scope("main"))
        personal_samples = len(store.list_sample_library_by_scope("personal"))
        users = store.list_users()
        templates = manager.list_metadata_templates()
        submissions = store.list_sample_library_submissions()
        releases = store.list_sample_library_release_versions()
    except Exception as exc:  # pragma: no cover - surfaced as degraded status.
        return {
            "status": "degraded",
            "generated_at": utc_now_iso(),
            "error": str(exc),
            "checks": resource_checks,
            "summary": {},
            "active_jobs": active_jobs,
            "database": {"sqlite": sqlite_runtime},
            "recommendations": ["数据库读取失败，请检查数据根目录、SQLite 文件权限和迁移状态。"],
        }
    pending_submissions = [item for item in submissions if item.get("status") == "pending"]
    failed_checks = [item for item in resource_checks if item["status"] != "ok"]
    recommendations: list[str] = []
    if not main_samples and not personal_samples:
        recommendations.append("还没有样本记录；演示前建议导入测试 FASTA 或 CSV/TSV 主档。")
    if not templates:
        recommendations.append("字段模板为空；建议先维护关键主档字段，避免导入后无法判断完整性。")
    if not releases:
        recommendations.append("还没有主库发布版本；交付前建议发布一个基线版本，便于回退。")
    if failed_checks:
        recommendations.append("存在资源或路径检查未通过；请先修复后再进行正式演示。")
    return {
        "status": "degraded" if failed_checks else "ready",
        "generated_at": utc_now_iso(),
        "checks": resource_checks,
        "summary": {
            "main_samples": main_samples,
            "personal_samples": personal_samples,
            "users": len(users),
            "field_templates": len(templates),
            "pending_submissions": len(pending_submissions),
            "releases": len(releases),
        },
        "active_jobs": active_jobs,
        "database": {"sqlite": sqlite_runtime},
        "recommendations": recommendations,
    }


def path_status(label: str, path: Path, *, kind: str, writable: bool = False) -> dict[str, Any]:
    exists = path.is_dir() if kind == "directory" else path.is_file()
    can_write = True
    if writable:
        write_target = path if path.is_dir() else path.parent
        can_write = write_target.exists() and os.access(write_target, os.W_OK)
    status = "ok" if exists and can_write else "missing" if not exists else "read_only"
    return {
        "label": label,
        "path": str(path),
        "kind": kind,
        "status": status,
        "writable": can_write if writable else None,
    }


def normalized_scope(raw_scope: object) -> str:
    requested = str(raw_scope or "").strip()
    if session.get("role") == "admin" and requested in {"main", "personal"}:
        return requested
    return "personal"


def normalized_scope_for_acl(raw_scope: object, acl: dict[str, str]) -> str:
    requested = str(raw_scope or "").strip()
    if acl.get("role") == "admin" and requested in {"main", "personal"}:
        return requested
    return "personal"


def app_role(raw_role: object) -> str:
    role = str(raw_role or "").strip()
    return role if role in {"admin", "group_admin", "user"} else "user"


def serialize_admin_user(user: dict[str, Any]) -> dict[str, Any]:
    return {
        "username": str(user.get("username") or ""),
        "display_name": str(user.get("display_name") or ""),
        "role": app_role(user.get("role")),
        "group_name": str(user.get("group_name") or ""),
        "account_expires_at": str(user.get("account_expires_at") or ""),
        "is_expired": bool(user.get("is_expired")),
        "created_at": str(user.get("created_at") or ""),
        "updated_at": str(user.get("updated_at") or ""),
    }


def human_bp(value: object) -> str:
    try:
        number = int(float(str(value or "0")))
    except Exception:
        return ""
    if number >= 1_000_000:
        return f"{number / 1_000_000:.2f} Mb"
    if number >= 1_000:
        return f"{number / 1_000:.2f} kb"
    return f"{number} bp" if number > 0 else ""


def safe_filename(value: object) -> str:
    text = str(value or "sample").strip() or "sample"
    return re.sub(r"[^A-Za-z0-9_.-]+", "_", text).strip("._") or "sample"


def file_hash(path: Path, algorithm: str) -> str:
    try:
        digest = hashlib.new(algorithm)
        with path.open("rb") as handle:
            for chunk in iter(lambda: handle.read(1024 * 1024), b""):
                digest.update(chunk)
        return digest.hexdigest()
    except Exception:
        return ""


def fasta_path_check(path_text: str) -> tuple[bool, str]:
    path = Path(str(path_text or "").strip()).expanduser()
    if not str(path_text or "").strip():
        return False, "缺少 final_fasta_path"
    if not path.is_file():
        return False, f"final.fasta 不存在: {path}"
    try:
        has_header = False
        has_sequence = False
        with path.open("r", encoding="utf-8", errors="replace") as handle:
            for raw_line in handle:
                line = raw_line.strip()
                if not line:
                    continue
                if line.startswith(">"):
                    has_header = True
                    continue
                if not has_header:
                    return False, "不是合法 FASTA，首个序列前缺少 header"
                if re.search(r"[A-Za-z]", line):
                    has_sequence = True
                    break
        if not has_header:
            return False, "不是合法 FASTA，缺少 header"
        if not has_sequence:
            return False, "FASTA 中没有序列"
        return True, ""
    except UnicodeError:
        return False, "FASTA 文件无法按文本读取"
    except OSError as exc:
        return False, str(exc)


def fasta_upload_check(upload: Any, *, max_bytes: int = 256 * 1024) -> tuple[bool, str]:
    try:
        stream = upload.stream
        position = stream.tell()
    except Exception:
        position = None
    try:
        payload = upload.read(max_bytes + 1)
        text = payload[:max_bytes].decode("utf-8", errors="replace")
        has_header = False
        has_sequence = False
        for raw_line in text.splitlines():
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith(">"):
                has_header = True
                continue
            if not has_header:
                return False, "不是合法 FASTA，首个序列前缺少 header"
            if re.search(r"[A-Za-z]", line):
                has_sequence = True
                break
        if not has_header:
            return False, "不是合法 FASTA，缺少 header"
        if not has_sequence:
            return False, "FASTA 中没有序列"
        return True, ""
    finally:
        try:
            upload.stream.seek(position or 0)
        except Exception:
            pass


def existing_sample_index(manager: SampleLibraryManager, *, scope: str, acl: dict[str, str]) -> dict[str, dict[str, Any]]:
    records = manager.list_visible(scope=scope, **acl)
    by_name: dict[str, dict[str, Any]] = {}
    by_key: dict[str, dict[str, Any]] = {}
    for record in records:
        name = str(record.get("sample_name") or "").strip().lower()
        if name and name not in by_name:
            by_name[name] = record
        key = str(record.get("sample_key") or "").strip()
        if key:
            by_key[key] = record
    return {"by_name": by_name, "by_key": by_key}


def build_preview_response(items: list[dict[str, Any]]) -> dict[str, Any]:
    duplicate_count = sum(1 for item in items if item.get("duplicate"))
    missing_fasta_count = sum(1 for item in items if item.get("reason_code") == "missing_fasta")
    invalid_fasta_count = sum(1 for item in items if item.get("reason_code") == "invalid_fasta")
    failed_count = sum(1 for item in items if item.get("status") == "failed")
    importable_count = sum(1 for item in items if item.get("status") == "ready")
    return {
        "status": "ok",
        "summary": {
            "total_samples": len(items),
            "importable_count": importable_count,
            "failed_count": failed_count,
            "duplicate_count": duplicate_count,
            "missing_fasta_count": missing_fasta_count,
            "invalid_fasta_count": invalid_fasta_count,
        },
        "duplicate_policy": (
            "默认跳过同名已存在样本；覆盖必须由用户明确选择。"
            "复用旧结果仅在输入 FASTA 指纹、软件版本和知识库版本与既有分析签名一致时允许。"
        ),
        "retry_hint": "修正失败原因后，可重新选择文件或重新上传表格继续导入；本预检结果不作为临床诊断结论。",
        "items": items,
    }


def build_table_import_preview(
    rows: list[dict[str, str]],
    *,
    scope: str,
    manager: SampleLibraryManager,
    acl: dict[str, str],
) -> dict[str, Any]:
    existing = existing_sample_index(manager, scope=scope, acl=acl)
    seen_names: set[str] = set()
    items: list[dict[str, Any]] = []
    for index, row in enumerate(rows, start=2):
        sample_name = str(row.get("sample_name") or "").strip()
        fasta_path = str(row.get("final_fasta_path") or "").strip()
        if not sample_name and not fasta_path:
            continue
        normalized_name = sample_name.lower()
        duplicate_record = existing["by_name"].get(normalized_name) if normalized_name else None
        batch_duplicate = bool(normalized_name and normalized_name in seen_names)
        if normalized_name:
            seen_names.add(normalized_name)
        if not fasta_path:
            status, reason, reason_code, fasta_valid = "failed", "缺少 final_fasta_path", "missing_fasta", False
        else:
            fasta_valid, reason = fasta_path_check(fasta_path)
            status = "ready" if fasta_valid else "failed"
            reason_code = "" if fasta_valid else ("missing_fasta" if "不存在" in reason else "invalid_fasta")
        if duplicate_record or batch_duplicate:
            reason = "同名样本已存在，默认导入时会跳过；覆盖需用户明确选择。" if status == "ready" else reason
        items.append({
            "sample_name": sample_name or fasta_filename_to_sample_name(fasta_path),
            "row_or_file": str(index),
            "status": status,
            "reason": reason,
            "reason_code": reason_code,
            "duplicate": bool(duplicate_record or batch_duplicate),
            "existing_sample_key": str((duplicate_record or {}).get("sample_key") or ""),
            "fasta_valid": fasta_valid,
        })
    return build_preview_response(items)


def build_fasta_import_preview(
    uploads: list[Any],
    *,
    scope: str,
    manager: SampleLibraryManager,
    acl: dict[str, str],
) -> dict[str, Any]:
    existing = existing_sample_index(manager, scope=scope, acl=acl)
    seen_names: set[str] = set()
    allowed_suffixes = {".fasta", ".fa", ".fna", ".fas", ".ffn"}
    items: list[dict[str, Any]] = []
    for upload in uploads:
        original_name = Path(upload.filename).name
        suffix = Path(original_name).suffix.lower()
        sample_name = fasta_filename_to_sample_name(original_name)
        normalized_name = sample_name.lower()
        duplicate_record = existing["by_name"].get(normalized_name)
        batch_duplicate = normalized_name in seen_names
        seen_names.add(normalized_name)
        if suffix not in allowed_suffixes:
            status, reason, reason_code, fasta_valid = "failed", "不是支持的 FASTA 文件", "invalid_fasta", False
        else:
            fasta_valid, reason = fasta_upload_check(upload)
            status = "ready" if fasta_valid else "failed"
            reason_code = "" if fasta_valid else "invalid_fasta"
        if duplicate_record or batch_duplicate:
            reason = "同名样本已存在，默认导入时会跳过；覆盖需用户明确选择。" if status == "ready" else reason
        items.append({
            "sample_name": sample_name,
            "row_or_file": original_name,
            "status": status,
            "reason": reason,
            "reason_code": reason_code,
            "duplicate": bool(duplicate_record or batch_duplicate),
            "existing_sample_key": str((duplicate_record or {}).get("sample_key") or ""),
            "fasta_valid": fasta_valid,
        })
    return build_preview_response(items)


def read_json_file(path: Path) -> dict[str, Any]:
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return {}
    return payload if isinstance(payload, dict) else {}


def build_analysis_provenance(record: dict[str, Any], result: dict[str, Any]) -> dict[str, Any]:
    run = result.get("run") if isinstance(result.get("run"), dict) else {}
    provenance_path = Path(metadata_value(record, "analysis_provenance_path") or run.get("provenance_path") or "")
    log_path = Path(metadata_value(record, "analysis_log_path") or run.get("log_path") or "")
    output_dir = Path(metadata_value(record, "analysis_output_dir") or run.get("run_dir") or "")
    payload = read_json_file(provenance_path) if str(provenance_path) else {}
    signature_payload = payload.get("signature_payload") if isinstance(payload.get("signature_payload"), dict) else {}
    input_fasta = signature_payload.get("input_fasta") if isinstance(signature_payload.get("input_fasta"), dict) else {}
    fasta_path = Path(str(record.get("final_fasta_path") or input_fasta.get("path") or "")).expanduser()
    software_versions = payload.get("software_versions") if isinstance(payload.get("software_versions"), dict) else {}
    database_versions = {
        "pubmlst_blast_index": signature_payload.get("pubmlst_blast_index") or {},
        "cgmlst_v3_profiles": signature_payload.get("cgmlst_v3_profiles") or {},
        "delivery_resources": signature_payload.get("delivery_resources") or {},
    }
    failed_reason = result.get("message") if result.get("status") != "ok" else ""
    if not failed_reason:
        failed_reason = metadata_value(record, "analysis_skip_reason")
    return {
        "analysis_status": metadata_value(record, "analysis_status") or ("completed" if result.get("status") == "ok" else str(result.get("status") or "")),
        "analysis_time": metadata_value(record, "analysis_time") or run.get("updated_at") or "",
        "input_fasta_path": str(fasta_path) if str(fasta_path) != "." else "",
        "input_fasta_md5": file_hash(fasta_path, "md5") if fasta_path.is_file() else "",
        "input_fasta_sha256": input_fasta.get("sha256") or (file_hash(fasta_path, "sha256") if fasta_path.is_file() else ""),
        "software_versions": software_versions,
        "database_versions": database_versions,
        "provenance_path": str(provenance_path) if str(provenance_path) != "." else "",
        "pipeline_log_path": str(log_path) if str(log_path) != "." else "",
        "analysis_output_dir": str(output_dir) if str(output_dir) != "." else "",
        "failed_reason": failed_reason or "",
        "disclaimer": "本结果用于科研和监测分析，不作为临床诊断结论。",
    }


def build_sample_analysis_result(record: dict[str, Any], project_root: Path) -> dict[str, Any]:
    sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
    output_dir = scoped_analysis_output_dir(record, project_root)
    run_dir = output_dir if output_dir and output_dir.is_dir() else find_latest_analysis_run(project_root, record)
    sample_dir = find_latest_sample_analysis_dir(run_dir, sample_name) if run_dir else None
    if not run_dir or not sample_dir:
        result = {
            "status": "missing",
            "sample": sample_analysis_record_summary(record),
            "message": "未找到 fasta-only 分析结果目录。",
        }
        result["provenance"] = build_analysis_provenance(record, result)
        return result

    fasta_path = find_analysis_file(sample_dir, f"{sample_name}.fasum.tsv", "*.fasum.tsv")
    mlst_path = find_analysis_file(sample_dir, f"{sample_name}_mlst.csv", "*_mlst.csv")
    mlst_stat_path = find_analysis_file(sample_dir, f"{sample_name}.mlst_Stat.txt", "*.mlst_Stat.txt")
    serotype_path = find_analysis_file(sample_dir, f"{sample_name}_serotype_result.tsv", "*_serotype_result.tsv")
    amr_path = find_analysis_file(sample_dir, f"{sample_name}.neisseria_amr_calls.csv", "*.neisseria_amr_calls.csv")
    card_path = find_analysis_file(sample_dir, f"{sample_name}.card.tsv", "*.card.tsv", "Assem_abricate_CARD.tsv", "Assem_abricate_CARD.txt")
    vfdb_path = find_analysis_file(sample_dir, f"{sample_name}.vfdb.tsv", "*.vfdb.tsv", "Assem_abricate_VFDB.tsv", "Assem_abricate_VFDB.txt")
    mge_path = find_analysis_file(sample_dir, f"{sample_name}.mge_risk_summary.tsv", "*.mge_risk_summary.tsv")
    checkm_path = find_analysis_file(sample_dir, f"{sample_name}.checkm.tsv", "*.checkm.tsv")
    pubmlst_best_path = find_analysis_file(sample_dir, f"{sample_name}.pubmlst_allele_best.tsv", "*.pubmlst_allele_best.tsv")
    cgmlst_result_path = find_analysis_file(sample_dir, f"{sample_name}.cgmlst_v3_result.tsv", "*.cgmlst_v3_result.tsv")
    cgmlst_profile_path = find_analysis_file(sample_dir, f"{sample_name}.cgmlst_v3_profile.tsv", "*.cgmlst_v3_profile.tsv")

    fasta_rows = read_delimited_rows(fasta_path)
    fasta = fasta_rows[0] if fasta_rows else {}
    mlst = parse_mlst_csv(mlst_path)
    mlst_stat_rows = parse_mlst_stat(mlst_stat_path)
    merge_mlst_stat(mlst, mlst_stat_rows)
    serotype_rows = read_delimited_rows(serotype_path)
    serotype = serotype_rows[0] if serotype_rows else {}
    serotype_summary = build_serotype_summary(serotype, record)
    nm_typing_interpretation = interpret_nm_typing(
        st=mlst.get("st") or record.get("mlst_st"),
        serogroup=serotype_summary.get("serogroup_display") or record.get("serotype_result"),
        sample_source=record.get("sample_source"),
        specimen=record.get("sample_type"),
    )
    amr_rows = read_delimited_rows(amr_path)
    card_rows = read_delimited_rows(card_path)
    vfdb_rows = read_delimited_rows(vfdb_path)
    mge_rows = read_delimited_rows(mge_path)
    assembly_rows = read_delimited_rows(sample_dir / "Assem_info.tsv")
    checkm_rows = read_delimited_rows(checkm_path)
    pubmlst_rows = normalize_locus_evidence_rows(read_delimited_rows(pubmlst_best_path, limit=5_000), "PubMLST allele")
    pubmlst_total_rows = count_delimited_data_rows(pubmlst_best_path)
    cgmlst_rows = read_delimited_rows(cgmlst_result_path)
    cgmlst = cgmlst_rows[0] if cgmlst_rows else {}
    mlst_evidence_summary = build_mlst_evidence_summary(mlst.get("loci") or [])

    amr_called = [row for row in amr_rows if str(row.get("status") or "").lower() == "called"]
    mge_by_type = count_field(mge_rows, "gene_type")
    mge_by_risk = count_field(mge_rows, "risk_level")
    files = [
        ("FASTA 摘要", fasta_path),
        ("MLST", mlst_path),
        ("MLST 证据", mlst_stat_path),
        ("血清型", serotype_path),
        ("CARD", card_path),
        ("VFDB", vfdb_path),
        ("PubMLST allele", pubmlst_best_path),
        ("cgMLST v3 分型", cgmlst_result_path),
        ("cgMLST v3 Profile", cgmlst_profile_path),
        ("AMR 突变", amr_path),
        ("组装摘要", sample_dir / "Assem_info.tsv"),
        ("CheckM", checkm_path),
        ("MGE 风险", mge_path),
        ("分析日志", run_dir / "sample_database_analysis.log"),
    ]
    result = {
        "status": "ok",
        "sample": sample_analysis_record_summary(record),
        "run": {
            "run_dir": str(run_dir),
            "sample_dir": str(sample_dir),
            "run_id": run_dir.name,
            "updated_at": run_dir_mtime(run_dir),
        },
        "metrics": {
            "total_length": pick_first(fasta, "sum_len", "总长度") or record.get("genome_length") or record.get("total_length"),
            "contigs": pick_first(fasta, "num_seqs", "序列数") or record.get("contig_count"),
            "n50": pick_first(fasta, "N50"),
            "gc_percent": pick_first(fasta, "GC(%)", "GC%"),
            "mlst_st": mlst.get("st") or record.get("mlst_st"),
            "cgmlst_cgst": pick_first(cgmlst, "cgST"),
            "serogroup": serotype_summary["serogroup_display"],
            "card_count": len(card_rows),
            "vfdb_count": len(vfdb_rows),
            "amr_mutation_count": len(amr_called),
            "mge_risk_count": len(mge_rows),
        },
        "fasta": fasta,
        "typing": {
            "mlst": mlst,
            "cgmlst_v3": cgmlst,
            "serotype": serotype,
            "serotype_summary": serotype_summary,
            "nm_interpretation": nm_typing_interpretation,
            "mlst_stat": mlst_stat_rows,
            "pubmlst_alleles": pubmlst_rows,
            "pubmlst_allele_preview_count": len(pubmlst_rows),
            "pubmlst_allele_total_count": pubmlst_total_rows,
            "evidence_thresholds": {
                "strong": LOCUS_EVIDENCE_STRONG_THRESHOLD,
                "moderate": LOCUS_EVIDENCE_MODERATE_THRESHOLD,
            },
            "mlst_evidence_summary": mlst_evidence_summary,
        },
        "assembly": {"contigs": assembly_rows, "checkm": checkm_rows[0] if checkm_rows else {}},
        "amr": {
            "mutations": amr_called,
            "drug_classes": count_field(amr_called, "drug_class"),
            "genes": card_rows,
        },
        "virulence": {"genes": vfdb_rows},
        "mge": {
            "rows": mge_rows,
            "by_type": mge_by_type,
            "by_risk": mge_by_risk,
        },
        "files": [analysis_file_summary(label, path) for label, path in files],
    }
    result["provenance"] = build_analysis_provenance(record, result)
    return result


def sample_analysis_record_summary(record: dict[str, Any]) -> dict[str, Any]:
    return {
        "sample_key": record.get("sample_key"),
        "sample_name": record.get("sample_name"),
        "genome_id": record.get("genome_id"),
        "owner": record.get("owner"),
        "owner_group": record.get("owner_group"),
        "library_scope": record.get("library_scope"),
        "species_name": record.get("species_name") or record.get("mlst_species_name"),
        "sample_source": record.get("sample_source"),
        "collection_date": record.get("collection_date"),
    }


def related_visible_analysis_results(
    record: dict[str, Any],
    *,
    manager: SampleLibraryManager,
    project_root: Path,
    acl: dict[str, str],
    limit: int = 8,
) -> list[dict[str, Any]]:
    sample_key = str(record.get("sample_key") or "").strip()
    sample_name = str(record.get("sample_name") or "").strip()
    genome_id = str(record.get("genome_id") or "").strip()
    scope = normalized_scope(record.get("library_scope") or "main")
    if not sample_name and not genome_id:
        return []
    related: list[dict[str, Any]] = []
    for candidate in manager.list_visible(scope=scope, **acl):
        candidate_key = str(candidate.get("sample_key") or "").strip()
        if not candidate_key or candidate_key == sample_key:
            continue
        candidate_sample = str(candidate.get("sample_name") or "").strip()
        candidate_genome = str(candidate.get("genome_id") or "").strip()
        if sample_name and candidate_sample != sample_name and genome_id and candidate_genome != genome_id:
            continue
        if sample_name and not genome_id and candidate_sample != sample_name:
            continue
        if genome_id and not sample_name and candidate_genome != genome_id:
            continue
        if not metadata_value(candidate, "analysis_status"):
            continue
        candidate_result = build_sample_analysis_result(candidate, project_root)
        if candidate_result.get("status") != "ok":
            continue
        related.append({
            "sample": candidate_result.get("sample") or sample_analysis_record_summary(candidate),
            "run": candidate_result.get("run") or {},
            "metrics": candidate_result.get("metrics") or {},
        })
        if len(related) >= limit:
            break
    return related


def analysis_file_summary(label: str, path: Path) -> dict[str, Any]:
    exists = path.is_file()
    stat = path.stat() if exists else None
    return {
        "label": label,
        "filename": path.name,
        "path": str(path),
        "exists": exists,
        "size_bytes": stat.st_size if stat else 0,
        "updated_at": datetime_from_timestamp(stat.st_mtime) if stat else "",
    }


def delimited_text(rows: list[dict[str, Any]], keys: list[str] | None = None, *, delimiter: str = ",") -> str:
    if keys is None:
        keys = []
        for row in rows:
            for key in row.keys():
                if key not in keys:
                    keys.append(key)
    output = io.StringIO()
    writer = csv.DictWriter(output, fieldnames=keys, delimiter=delimiter, extrasaction="ignore")
    writer.writeheader()
    for row in rows:
        writer.writerow({key: row.get(key, "") for key in keys})
    return output.getvalue()


def text_kv(payload: dict[str, Any]) -> str:
    lines: list[str] = []
    for key, value in payload.items():
        if isinstance(value, (dict, list)):
            value = json.dumps(value, ensure_ascii=False, sort_keys=True)
        lines.append(f"{key}: {value}")
    return "\n".join(lines) + "\n"


def write_zip_text(zf: zipfile.ZipFile, name: str, content: str, missing_notes: list[str]) -> None:
    if not content.strip():
        missing_notes.append(f"{name}: 没有可写入的数据")
        content = "note\n没有可写入的数据\n"
    zf.writestr(name, content)


def build_review_package_zip(record: dict[str, Any], result: dict[str, Any], project_root: Path) -> io.BytesIO:
    if "provenance" not in result:
        result = dict(result)
        result["provenance"] = build_analysis_provenance(record, result)
    sample = result.get("sample") if isinstance(result.get("sample"), dict) else sample_analysis_record_summary(record)
    metrics = result.get("metrics") if isinstance(result.get("metrics"), dict) else {}
    provenance = result.get("provenance") if isinstance(result.get("provenance"), dict) else {}
    typing = result.get("typing") if isinstance(result.get("typing"), dict) else {}
    amr = result.get("amr") if isinstance(result.get("amr"), dict) else {}
    virulence = result.get("virulence") if isinstance(result.get("virulence"), dict) else {}
    mge = result.get("mge") if isinstance(result.get("mge"), dict) else {}
    assembly = result.get("assembly") if isinstance(result.get("assembly"), dict) else {}
    missing_notes: list[str] = []

    summary_row = {
        "disclaimer": "本结果用于科研和监测分析，不作为临床诊断结论。",
        "sample_key": sample.get("sample_key") or record.get("sample_key") or "",
        "sample_name": sample.get("sample_name") or record.get("sample_name") or "",
        "genome_id": sample.get("genome_id") or record.get("genome_id") or "",
        "analysis_status": provenance.get("analysis_status") or result.get("status") or "",
        "mlst": metrics.get("mlst_st") or record.get("mlst_st") or "",
        "serogroup": metrics.get("serogroup") or record.get("serotype_result") or "",
        "amr_mutation_count": metrics.get("amr_mutation_count") or record.get("amr_mutation_count") or "",
        "virulence_gene_count": metrics.get("vfdb_count") or record.get("virulence_count") or "",
        "mge_count": metrics.get("mge_risk_count") or "",
        "analysis_time": provenance.get("analysis_time") or "",
        "input_fasta_md5": provenance.get("input_fasta_md5") or "",
        "input_fasta_sha256": provenance.get("input_fasta_sha256") or "",
    }
    mlst_row = {
        **(typing.get("mlst") if isinstance(typing.get("mlst"), dict) else {}),
        "serogroup": metrics.get("serogroup") or "",
        "cgmlst_cgst": metrics.get("cgmlst_cgst") or "",
    }
    assembly_rows = []
    if isinstance(assembly.get("checkm"), dict) and assembly.get("checkm"):
        assembly_rows.append({"source": "checkm", **assembly["checkm"]})
    assembly_rows.extend(assembly.get("contigs") or [])

    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as zf:
        write_zip_text(zf, "sample_summary.csv", delimited_text([summary_row]), missing_notes)
        write_zip_text(zf, "analysis_result.csv", delimited_text([summary_row]), missing_notes)
        write_zip_text(zf, "mlst_result.tsv", delimited_text([mlst_row], delimiter="\t"), missing_notes)
        write_zip_text(zf, "resistance_mutation.tsv", delimited_text(amr.get("mutations") or [], delimiter="\t"), missing_notes)
        write_zip_text(zf, "virulence_gene.tsv", delimited_text(virulence.get("genes") or [], delimiter="\t"), missing_notes)
        write_zip_text(zf, "mge_result.tsv", delimited_text(mge.get("rows") or [], delimiter="\t"), missing_notes)
        write_zip_text(zf, "assembly_qc.tsv", delimited_text(assembly_rows, delimiter="\t"), missing_notes)
        zf.writestr("software_versions.txt", text_kv(provenance.get("software_versions") or {}))
        zf.writestr("database_versions.txt", text_kv(provenance.get("database_versions") or {}))
        log_path = Path(str(provenance.get("pipeline_log_path") or ""))
        if log_path.is_file():
            zf.writestr("pipeline_log.txt", log_path.read_text(encoding="utf-8", errors="replace"))
        else:
            missing_notes.append("pipeline_log.txt: 未找到分析日志")
            zf.writestr("pipeline_log.txt", "未找到分析日志\n")
        failed_reason = str(provenance.get("failed_reason") or "")
        if missing_notes:
            failed_reason = "\n".join([failed_reason, *missing_notes]).strip()
        zf.writestr("failed_reason.txt", failed_reason or "未记录失败原因；如结果为空，请核对分析状态和证据文件。\n")
        zf.writestr(
            "input_fasta_md5.txt",
            f"md5: {provenance.get('input_fasta_md5') or ''}\nsha256: {provenance.get('input_fasta_sha256') or ''}\n",
        )
    buffer.seek(0)
    return buffer


def build_serotype_summary(serotype: dict[str, str], record: dict[str, Any]) -> dict[str, str]:
    raw_serogroup = pick_first(serotype, "SEROGROUP", "血清群") or str(record.get("serotype_result") or "").strip()
    error_message = raw_serogroup if is_analysis_error(raw_serogroup) else ""
    return {
        "serogroup_raw": raw_serogroup,
        "serogroup_display": "未判定" if error_message else (raw_serogroup or "未判定"),
        "status": "error" if error_message else ("ok" if raw_serogroup else "missing"),
        "message": error_message,
        "porA": clean_result_token(pick_first(serotype, "PorA", "porA")),
        "fetA": clean_result_token(pick_first(serotype, "FetA", "fetA")),
        "fHbp": clean_result_token(pick_first(serotype, "fHbp", "fhbp")),
    }


def is_analysis_error(value: str) -> bool:
    text = str(value or "").strip()
    if not text:
        return False
    return text.upper().startswith("ERROR") or "Check file exists" in text or "not found" in text.lower()


def clean_result_token(value: str) -> str:
    text = str(value or "").strip()
    return "" if not text or text == "-" or is_analysis_error(text) else text


def build_amr_site_knowledge() -> dict[str, Any]:
    table_path = AMR_SITE_TABLE
    rows: list[dict[str, str]] = []
    if table_path.is_file():
        with table_path.open("r", encoding="utf-8-sig", newline="") as handle:
            reader = csv.DictReader(handle)
            for index, row in enumerate(reader, start=1):
                normalized = {str(key or "").strip(): str(value or "").strip() for key, value in (row or {}).items()}
                if not normalized.get("rule_id"):
                    normalized["rule_id"] = f"amr_rule_{index:04d}"
                rows.append(normalized)

    def counts(field: str) -> list[dict[str, Any]]:
        bucket: dict[str, int] = {}
        for row in rows:
            value = str(row.get(field) or "").strip() or "未标注"
            bucket[value] = bucket.get(value, 0) + 1
        return [
            {"label": label, "count": count}
            for label, count in sorted(bucket.items(), key=lambda item: (-item[1], item[0].lower()))
        ]

    genes = counts("gene")
    drugs = counts("drug")
    drug_classes = counts("drug_class")
    associations = counts("association")
    evidence_strengths = counts("evidence_strength")
    mutation_rows = []
    for row in rows:
        mutation = row.get("protein_change") or row.get("nucleotide_change") or row.get("gene") or ""
        mutation_rows.append(
            {
                "rule_id": row.get("rule_id", ""),
                "drug_class": row.get("drug_class", ""),
                "drug": row.get("drug", ""),
                "gene": row.get("gene", ""),
                "mutation": mutation,
                "nucleotide_change": row.get("nucleotide_change", ""),
                "protein_change": row.get("protein_change", ""),
                "association": row.get("association", ""),
                "evidence_strength": row.get("evidence_strength", ""),
                "notes": row.get("notes", ""),
                "source": row.get("source", ""),
            }
        )

    return {
        "name": "Neisseria meningitidis AMR mutation sites",
        "description": "本地耐药突变位点判读表，用于把 Prokka/GenBank 注释中的关键基因变异解释为药物相关证据。",
        "table_path": str(table_path),
        "exists": table_path.is_file(),
        "updated_at": run_dir_mtime(table_path) if table_path.is_file() else "",
        "site_count": len(rows),
        "gene_count": len(genes),
        "drug_count": len(drugs),
        "drug_class_count": len(drug_classes),
        "strong_count": sum(1 for row in rows if str(row.get("evidence_strength") or "").lower() == "strong"),
        "candidate_count": sum(1 for row in rows if str(row.get("evidence_strength") or "").lower() == "candidate"),
        "genes": genes,
        "drugs": drugs,
        "drug_classes": drug_classes,
        "associations": associations,
        "evidence_strengths": evidence_strengths,
        "rows": mutation_rows,
        "versions": list_amr_site_versions(table_path),
    }


def save_amr_site_knowledge(raw_rows: list[Any], *, operator: str, note: str = "") -> dict[str, Any]:
    if not isinstance(raw_rows, list):
        raise ValueError("耐药位点规则必须是列表")
    previous_rows = build_amr_site_knowledge().get("rows") or []
    rows = normalize_amr_site_rows(raw_rows)
    if not rows:
        raise ValueError("至少保留一条耐药位点规则")
    table_path = AMR_SITE_TABLE
    table_path.parent.mkdir(parents=True, exist_ok=True)
    version_label = f"amr-sites-{datetime.now(timezone.utc).strftime('%Y%m%d-%H%M%S')}"
    version_dir = table_path.parent / "versions"
    version_dir.mkdir(parents=True, exist_ok=True)
    version_csv = version_dir / f"{version_label}.csv"
    version_json = version_dir / f"{version_label}.json"
    changes = compare_amr_site_rows(previous_rows, rows)

    write_amr_site_csv(table_path, rows)
    write_amr_site_csv(version_csv, rows)
    payload = {
        "version_label": version_label,
        "operator": operator,
        "note": note,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "table_path": str(table_path),
        "snapshot_csv": str(version_csv),
        "row_count": len(rows),
        **changes,
    }
    version_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return payload


def normalize_amr_site_rows(raw_rows: list[Any]) -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    seen_ids: set[str] = set()
    for index, raw in enumerate(raw_rows, start=1):
        if not isinstance(raw, dict):
            continue
        row = {column: str(raw.get(column) or "").strip() for column in AMR_SITE_COLUMNS}
        if not any(row.get(column) for column in ("drug_class", "drug", "gene", "nucleotide_change", "protein_change", "association", "evidence_strength")):
            continue
        if not row["rule_id"]:
            row["rule_id"] = f"amr_rule_{uuid.uuid4().hex[:10]}"
        row["rule_id"] = re.sub(r"[^A-Za-z0-9_.-]+", "_", row["rule_id"]).strip("._") or f"amr_rule_{index:04d}"
        while row["rule_id"] in seen_ids:
            row["rule_id"] = f"amr_rule_{uuid.uuid4().hex[:10]}"
        seen_ids.add(row["rule_id"])
        if not row["gene"]:
            raise ValueError(f"第 {index} 条规则缺少 gene")
        if not (row["protein_change"] or row["nucleotide_change"]):
            raise ValueError(f"第 {index} 条规则必须填写 protein_change 或 nucleotide_change")
        if not row["drug"]:
            raise ValueError(f"第 {index} 条规则缺少 drug")
        if not row["drug_class"]:
            raise ValueError(f"第 {index} 条规则缺少 drug_class")
        if not row["association"]:
            raise ValueError(f"第 {index} 条规则缺少 association")
        if not row["evidence_strength"]:
            raise ValueError(f"第 {index} 条规则缺少 evidence_strength")
        rows.append(row)
    return rows


def write_amr_site_csv(path: Path, rows: list[dict[str, str]]) -> None:
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=AMR_SITE_COLUMNS)
        writer.writeheader()
        for row in rows:
            writer.writerow({column: row.get(column, "") for column in AMR_SITE_COLUMNS})


def compare_amr_site_rows(previous_rows: list[Any], next_rows: list[dict[str, str]]) -> dict[str, Any]:
    previous_by_id = {str(row.get("rule_id") or ""): row for row in previous_rows if isinstance(row, dict) and str(row.get("rule_id") or "")}
    next_by_id = {row["rule_id"]: row for row in next_rows}
    added = [row for rule_id, row in next_by_id.items() if rule_id not in previous_by_id]
    deleted = [row for rule_id, row in previous_by_id.items() if rule_id not in next_by_id]
    updated = [
        row
        for rule_id, row in next_by_id.items()
        if rule_id in previous_by_id and {column: str(previous_by_id[rule_id].get(column) or "") for column in AMR_SITE_COLUMNS} != row
    ]
    return {
        "added_count": len(added),
        "updated_count": len(updated),
        "deleted_count": len(deleted),
        "change_count": len(added) + len(updated) + len(deleted),
    }


def list_amr_site_versions(table_path: Path) -> list[dict[str, Any]]:
    version_dir = table_path.parent / "versions"
    if not version_dir.is_dir():
        return []
    versions = []
    for path in sorted(version_dir.glob("*.json"), key=lambda item: item.stat().st_mtime, reverse=True)[:20]:
        payload = {}
        try:
            payload = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            payload = {}
        if isinstance(payload, dict):
            versions.append(payload)
    return versions


def find_latest_analysis_run(project_root: Path, record: dict[str, Any]) -> Path | None:
    candidates: list[Path] = []
    for sample_root in analysis_run_roots(project_root, record):
        if not sample_root.is_dir():
            continue
        direct_output = sample_root / "fasta_only"
        if (direct_output / "fastq_analysis").is_dir():
            candidates.append(direct_output)
        candidates.extend([
            path for path in sample_root.iterdir()
            if path.is_dir() and (path / "fastq_analysis").is_dir()
        ])
    if not candidates:
        return None
    candidates.sort(key=lambda path: path.stat().st_mtime, reverse=True)
    return candidates[0]


def analysis_run_roots(project_root: Path, record: dict[str, Any]) -> list[Path]:
    return [analysis_run_root(project_root, record)]


def scoped_analysis_output_dir(record: dict[str, Any], project_root: Path) -> Path | None:
    output_dir_text = metadata_value(record, "analysis_output_dir")
    if not output_dir_text:
        return None
    output_dir = Path(output_dir_text).expanduser().resolve()
    expected_root = analysis_run_root(project_root, record).resolve()
    try:
        output_dir.relative_to(expected_root)
        return output_dir
    except ValueError:
        pass
    if is_admin_owned_main_record(record) and is_explicit_legacy_analysis_dir(output_dir, record, project_root):
        return output_dir
    return None


def is_admin_owned_main_record(record: dict[str, Any]) -> bool:
    owner = str(record.get("owner") or "").strip()
    scope = str(record.get("library_scope") or "main").strip() or "main"
    return owner == "admin" and scope == "main"


def is_explicit_legacy_analysis_dir(output_dir: Path, record: dict[str, Any], project_root: Path) -> bool:
    legacy_base = (project_root / "analysis_runs").resolve()
    try:
        relative = output_dir.resolve().relative_to(legacy_base)
    except ValueError:
        return False
    if not relative.parts or relative.parts[0] == "by_user":
        return False
    allowed_names = {
        str(record.get("sample_name") or "").strip(),
        str(record.get("genome_id") or "").strip(),
    }
    allowed_names.discard("")
    return bool(allowed_names) and relative.parts[0] in allowed_names


def find_latest_sample_analysis_dir(run_dir: Path, sample_name: str) -> Path | None:
    direct = run_dir / "fastq_analysis" / sample_name
    if direct.is_dir():
        return direct
    if not (run_dir / "fastq_analysis").is_dir():
        return None
    candidates = [path for path in (run_dir / "fastq_analysis").iterdir() if path.is_dir()]
    if not candidates:
        return None
    candidates.sort(key=lambda path: path.stat().st_mtime, reverse=True)
    return candidates[0]


def find_analysis_file(sample_dir: Path, expected_name: str, *fallback_patterns: str) -> Path:
    expected = sample_dir / expected_name
    if expected.is_file():
        return expected
    for pattern in fallback_patterns:
        candidates = [path for path in sample_dir.glob(pattern) if path.is_file()]
        if candidates:
            candidates.sort(key=lambda path: (path.stat().st_mtime, path.name), reverse=True)
            return candidates[0]
    return expected


def read_delimited_rows(path: Path, *, limit: int = 500) -> list[dict[str, str]]:
    if not path.is_file():
        return []
    text = path.read_text(encoding="utf-8-sig", errors="replace")
    first_line = text.splitlines()[0] if text.splitlines() else ""
    delimiter = "\t" if path.suffix.lower() == ".tsv" or "\t" in first_line else ","
    reader = csv.DictReader(io.StringIO(text), delimiter=delimiter)
    rows: list[dict[str, str]] = []
    for row in reader:
        if not row:
            continue
        rows.append({str(key or "").strip(): str(value or "").strip() for key, value in row.items()})
        if len(rows) >= limit:
            break
    return rows


def count_delimited_data_rows(path: Path) -> int:
    if not path.is_file():
        return 0
    with path.open("r", encoding="utf-8-sig", errors="replace") as handle:
        return max(0, sum(1 for line in handle if line.strip()) - 1)


def parse_mlst_csv(path: Path) -> dict[str, Any]:
    if not path.is_file():
        return {}
    rows = list(csv.reader(io.StringIO(path.read_text(encoding="utf-8-sig", errors="replace"))))
    if not rows:
        return {}
    row = [str(item or "").strip() for item in rows[0]]
    loci = []
    for item in row[3:]:
        match = re.match(r"([^()]+)\(([^()]+)\)", item)
        if match:
            loci.append({"locus": match.group(1), "allele": match.group(2)})
    return {"scheme": row[1] if len(row) > 1 else "", "st": row[2] if len(row) > 2 else "", "loci": loci}


def parse_mlst_stat(path: Path) -> list[dict[str, str]]:
    rows = read_delimited_rows(path)
    parsed: list[dict[str, str]] = []
    for row in rows:
        gene_name = pick_first(row, "管家基因", "gene", "locus")
        locus = gene_name.split("_", 1)[0].strip("'\"` ")
        gene_length = pick_first(row, "基因长度", "gene_length")
        alignment_length = pick_first(row, "比对长度", "alignment_length")
        coverage = ratio_percent(alignment_length, gene_length)
        parsed.append(enrich_locus_evidence({
            **row,
            "locus": locus,
            "allele": pick_first(row, "管家基因序号", "allele"),
            "query": pick_first(row, "序列名称", "query"),
            "pident": pick_first(row, "一致性%", "pident"),
            "allele_coverage": coverage,
            "gene_length": gene_length,
            "alignment_length": alignment_length,
            "qstart": pick_first(row, "比对起始位置", "qstart"),
            "qend": pick_first(row, "比对终止位置", "qend"),
            "source": "MLST 证据",
        }))
    return parsed


def merge_mlst_stat(mlst: dict[str, Any], stat_rows: list[dict[str, str]]) -> None:
    by_locus = {str(row.get("locus") or ""): row for row in stat_rows}
    for locus_item in mlst.get("loci") or []:
        stat = by_locus.get(str(locus_item.get("locus") or ""))
        if not stat:
            locus_item["source"] = "MLST 汇总"
            continue
        locus_item.update(
            {
                "source": "MLST 证据",
                "query": stat.get("query") or "",
                "pident": stat.get("pident") or "",
                "allele_coverage": stat.get("allele_coverage") or "",
                "alignment_length": stat.get("alignment_length") or "",
                "gene_length": stat.get("gene_length") or "",
                "qstart": stat.get("qstart") or "",
                "qend": stat.get("qend") or "",
                "pident_display": stat.get("pident_display") or "",
                "allele_coverage_display": stat.get("allele_coverage_display") or "",
                "query_display": stat.get("query_display") or "",
                "evidence_level": stat.get("evidence_level") or "",
                "evidence_label": stat.get("evidence_label") or "",
            }
        )


def normalize_locus_evidence_rows(rows: list[dict[str, str]], source: str) -> list[dict[str, str]]:
    normalized: list[dict[str, str]] = []
    for row in rows:
        locus = str(row.get("locus") or row.get("Locus") or "").strip().strip("'\"`")
        allele = str(row.get("allele") or row.get("Allele") or "").strip().strip("'\"`")
        if locus and allele.startswith(f"{locus}_"):
            allele = allele[len(locus) + 1:]
        normalized.append(enrich_locus_evidence({
            **row,
            "locus": locus,
            "allele": allele,
            "source": str(row.get("source") or source),
        }))
    return normalized


def enrich_locus_evidence(row: dict[str, str]) -> dict[str, str]:
    pident = pick_first(row, "pident", "一致性%")
    coverage = pick_first(row, "allele_coverage", "覆盖率", "coverage")
    evidence_level, evidence_label = locus_evidence_level(pident, coverage)
    query = pick_first(row, "query", "序列名称")
    locus = str(row.get("locus") or "").strip().strip("'\"`")
    allele = str(row.get("allele") or "").strip().strip("'\"`")
    return {
        **row,
        "locus": locus,
        "allele": allele,
        "locus_display": locus or "-",
        "allele_display": allele or "-",
        "pident_display": pident or "未记录",
        "allele_coverage_display": percent_display(coverage) or "未记录",
        "query_display": query or "-",
        "evidence_level": evidence_level,
        "evidence_label": evidence_label,
    }


def locus_evidence_level(identity: str, coverage: str) -> tuple[str, str]:
    pident = parse_percent(identity)
    cover = parse_percent(coverage)
    if pident is None or cover is None:
        return "missing", "缺证据"
    if pident >= LOCUS_EVIDENCE_STRONG_THRESHOLD and cover >= LOCUS_EVIDENCE_STRONG_THRESHOLD:
        return "strong", "强证据"
    if pident >= LOCUS_EVIDENCE_MODERATE_THRESHOLD and cover >= LOCUS_EVIDENCE_MODERATE_THRESHOLD:
        return "moderate", "中等证据"
    return "weak", "弱证据"


def parse_percent(value: str) -> float | None:
    try:
        number = float(str(value or "").strip().rstrip("%"))
    except ValueError:
        return None
    if 0 < number <= 1:
        return number * 100
    return number


def percent_display(value: str) -> str:
    number = parse_percent(value)
    if number is None:
        return ""
    return f"{number:.2f}".rstrip("0").rstrip(".")


def build_mlst_evidence_summary(loci: list[dict[str, Any]]) -> dict[str, Any]:
    by_locus = {str(row.get("locus") or ""): row for row in loci}
    present = [by_locus[locus] for locus in MLST_CORE_LOCI if locus in by_locus]
    strong = sum(1 for row in present if row.get("evidence_level") == "strong")
    needs_attention = sum(1 for row in present if row.get("evidence_level") in {"weak", "missing"})
    return {
        "expected": len(MLST_CORE_LOCI),
        "present": len(present),
        "strong": strong,
        "needs_attention": needs_attention,
        "complete": len(present) == len(MLST_CORE_LOCI),
        "all_strong": len(present) == len(MLST_CORE_LOCI) and strong == len(MLST_CORE_LOCI),
    }


def ratio_percent(numerator: str, denominator: str) -> str:
    try:
        top = float(str(numerator or "").strip())
        bottom = float(str(denominator or "").strip())
    except ValueError:
        return ""
    if bottom <= 0:
        return ""
    value = top / bottom * 100
    return f"{value:.2f}".rstrip("0").rstrip(".")


def count_field(rows: list[dict[str, str]], field: str) -> list[dict[str, Any]]:
    counts: dict[str, int] = {}
    for row in rows:
        value = str(row.get(field) or "未标注").strip() or "未标注"
        counts[value] = counts.get(value, 0) + 1
    return [{"label": label, "count": count} for label, count in sorted(counts.items(), key=lambda item: (-item[1], item[0]))]


def pick_first(row: dict[str, str], *keys: str) -> str:
    for key in keys:
        value = str(row.get(key) or "").strip()
        if value:
            return value
    return ""


def run_dir_mtime(path: Path) -> str:
    try:
        return utc_now_iso() if not path.exists() else datetime_from_timestamp(path.stat().st_mtime)
    except OSError:
        return ""


def datetime_from_timestamp(value: float) -> str:
    from datetime import datetime, timezone
    return datetime.fromtimestamp(value, tz=timezone.utc).isoformat()


def build_neighborhood_row(record: dict[str, Any], center_gene: str, flank_bp: int, project_root: Path) -> dict[str, Any]:
    sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
    gff_path = find_sample_gff(project_root, record)
    if not gff_path:
        return {"sample_key": record.get("sample_key") or sample_name, "sample_name": sample_name, "status": "missing_annotation", "message": "未找到 CDS/GFF 注释文件", "genes": []}
    genes = parse_cds_gff(gff_path)
    sequences = load_neighborhood_gene_sequences(gff_path)
    if sequences:
        for gene in genes:
            sequence = sequences.get(str(gene.get("id") or "")) or sequences.get(str(gene.get("locus_tag") or "")) or sequences.get(str(gene.get("gene") or ""))
            if sequence:
                gene["sequence"] = sequence
    center = find_center_gene(genes, center_gene)
    if not center:
        return {"sample_key": record.get("sample_key") or sample_name, "sample_name": sample_name, "status": "missing_center", "message": f"未找到中心基因 {center_gene}", "annotation_path": str(gff_path), "genes": []}
    window_start = max(1, int(center["mid"]) - flank_bp)
    window_end = int(center["mid"]) + flank_bp
    window_genes = [
        gene for gene in genes
        if gene["seqid"] == center["seqid"] and int(gene["end"]) >= window_start and int(gene["start"]) <= window_end
    ]
    return {
        "sample_key": record.get("sample_key") or sample_name,
        "sample_name": sample_name,
        "status": "ok",
        "annotation_path": str(gff_path),
        "seqid": center["seqid"],
        "window_start": window_start,
        "window_end": window_end,
        "center_gene": center["label"],
        "center_start": center["start"],
        "center_end": center["end"],
        "genes": window_genes,
    }


def build_gene_neighborhood_blast_links(rows: list[dict[str, Any]], identity_threshold: float) -> list[dict[str, Any]]:
    links: list[dict[str, Any]] = []
    ok_rows = [row for row in rows if row.get("status") == "ok" and row.get("genes")]
    for index in range(len(ok_rows) - 1):
        upper = ok_rows[index]
        lower = ok_rows[index + 1]
        query_genes = blast_candidate_genes(upper)
        subject_genes = blast_candidate_genes(lower)
        if not query_genes or not subject_genes:
            continue
        links.extend(run_gene_neighborhood_blast_pair(upper, lower, query_genes, subject_genes, identity_threshold))
    return links


def blast_candidate_genes(row: dict[str, Any]) -> list[dict[str, Any]]:
    return [
        gene for gene in row.get("genes") or []
        if gene.get("sequence")
    ]


def run_gene_neighborhood_blast_pair(
    upper_row: dict[str, Any],
    lower_row: dict[str, Any],
    query_genes: list[dict[str, Any]],
    subject_genes: list[dict[str, Any]],
    identity_threshold: float,
) -> list[dict[str, Any]]:
    blastn = os.environ.get("NM_BLASTN_BIN") or shutil.which("blastn") or "blastn"
    if Path(blastn).is_file() or shutil.which(blastn):
        try:
            return run_gene_neighborhood_blastn(upper_row, lower_row, query_genes, subject_genes, blastn, identity_threshold)
        except Exception:
            return run_gene_neighborhood_local_identity(upper_row, lower_row, query_genes, subject_genes, identity_threshold)
    return run_gene_neighborhood_local_identity(upper_row, lower_row, query_genes, subject_genes, identity_threshold)


def run_gene_neighborhood_blastn(
    upper_row: dict[str, Any],
    lower_row: dict[str, Any],
    query_genes: list[dict[str, Any]],
    subject_genes: list[dict[str, Any]],
    blastn: str,
    identity_threshold: float,
) -> list[dict[str, Any]]:
    with tempfile.TemporaryDirectory(prefix="gene_neighborhood_blast_") as temp_dir:
        temp_path = Path(temp_dir)
        query_path = temp_path / "query.fasta"
        subject_path = temp_path / "subject.fasta"
        write_gene_fasta(query_path, query_genes)
        write_gene_fasta(subject_path, subject_genes)
        completed = subprocess.run(
            [
                blastn,
                "-query", str(query_path),
                "-subject", str(subject_path),
                "-outfmt", "6 qseqid sseqid pident length qlen slen evalue bitscore",
                "-dust", "no",
                "-perc_identity", str(identity_threshold),
                "-max_target_seqs", str(max(1, len(subject_genes))),
            ],
            check=False,
            capture_output=True,
            text=True,
            timeout=20,
        )
        if completed.returncode != 0:
            raise RuntimeError((completed.stderr or completed.stdout or "blastn failed").strip())
        query_by_id = {gene_blast_id(gene): gene for gene in query_genes}
        subject_by_id = {gene_blast_id(gene): gene for gene in subject_genes}
        best: dict[tuple[str, str], dict[str, Any]] = {}
        for line in completed.stdout.splitlines():
            parts = line.split("\t")
            if len(parts) < 8:
                continue
            query_id, subject_id = parts[0], parts[1]
            query_gene = query_by_id.get(query_id)
            subject_gene = subject_by_id.get(subject_id)
            if not query_gene or not subject_gene:
                continue
            pident = safe_float(parts[2])
            align_len = safe_float(parts[3])
            query_len = safe_float(parts[4])
            subject_len = safe_float(parts[5])
            bitscore = safe_float(parts[7])
            coverage = align_len / max(1.0, min(query_len or 0, subject_len or 0))
            if pident < identity_threshold or coverage < 0.5:
                continue
            key = (query_id, subject_id)
            current = best.get(key)
            score = (pident, coverage, bitscore)
            if not current or score > current["score"]:
                best[key] = {
                    "score": score,
                    "link": make_gene_neighborhood_blast_link(upper_row, lower_row, query_gene, subject_gene, pident, coverage, "blastn"),
                }
        return [item["link"] for item in best.values()]


def run_gene_neighborhood_local_identity(
    upper_row: dict[str, Any],
    lower_row: dict[str, Any],
    query_genes: list[dict[str, Any]],
    subject_genes: list[dict[str, Any]],
    identity_threshold: float,
) -> list[dict[str, Any]]:
    links: list[dict[str, Any]] = []
    for query_gene in query_genes:
        for subject_gene in subject_genes:
            identity = simple_sequence_identity(str(query_gene.get("sequence") or ""), str(subject_gene.get("sequence") or ""))
            coverage = simple_sequence_coverage(str(query_gene.get("sequence") or ""), str(subject_gene.get("sequence") or ""))
            if identity >= identity_threshold and coverage >= 0.5:
                links.append(make_gene_neighborhood_blast_link(upper_row, lower_row, query_gene, subject_gene, identity, coverage, "local_identity"))
    return links


def make_gene_neighborhood_blast_link(
    upper_row: dict[str, Any],
    lower_row: dict[str, Any],
    query_gene: dict[str, Any],
    subject_gene: dict[str, Any],
    identity: float,
    coverage: float,
    method: str,
) -> dict[str, Any]:
    return {
        "source_sample": upper_row.get("sample_name") or upper_row.get("sample_key") or "",
        "target_sample": lower_row.get("sample_name") or lower_row.get("sample_key") or "",
        "source_gene": gene_identifier(query_gene),
        "target_gene": gene_identifier(subject_gene),
        "source_product": query_gene.get("product") or "",
        "target_product": subject_gene.get("product") or "",
        "identity": round(float(identity), 3),
        "coverage": round(float(coverage), 3),
        "method": method,
    }


def strip_neighborhood_gene_sequences(rows: list[dict[str, Any]]) -> None:
    for row in rows:
        for gene in row.get("genes") or []:
            gene.pop("sequence", None)


def load_neighborhood_gene_sequences(gff_path: Path) -> dict[str, str]:
    candidates = [
        gff_path.with_suffix(".fasta"),
        gff_path.with_name(gff_path.name.replace(".CDS.gff", ".gene.fasta")),
        gff_path.with_name(gff_path.name.replace(".gene.gff", ".gene.fasta")),
        gff_path.parent / f"{gff_path.stem}.ffn",
    ]
    candidates.extend(gff_path.parent.glob("*_prokka/*.ffn"))
    for path in candidates:
        if path.is_file():
            sequences = read_fasta_sequences(path)
            if sequences:
                return sequences
    return {}


def read_fasta_sequences(path: Path) -> dict[str, str]:
    sequences: dict[str, str] = {}
    current_id = ""
    chunks: list[str] = []
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith(">"):
            if current_id and chunks:
                sequences[current_id] = "".join(chunks).upper()
            current_id = line[1:].split()[0].strip()
            chunks = []
        else:
            chunks.append(re.sub(r"[^A-Za-z]", "", line))
    if current_id and chunks:
        sequences[current_id] = "".join(chunks).upper()
    return sequences


def write_gene_fasta(path: Path, genes: list[dict[str, Any]]) -> None:
    lines: list[str] = []
    for gene in genes:
        sequence = str(gene.get("sequence") or "").strip().upper()
        if not sequence:
            continue
        lines.append(f">{gene_blast_id(gene)}")
        lines.extend(sequence[index:index + 80] for index in range(0, len(sequence), 80))
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def gene_blast_id(gene: dict[str, Any]) -> str:
    return re.sub(r"[^A-Za-z0-9_.:-]+", "_", gene_identifier(gene)) or "gene"


def gene_identifier(gene: dict[str, Any]) -> str:
    return str(gene.get("id") or gene.get("locus_tag") or gene.get("gene") or gene.get("label") or "").strip()


def gene_product_key(gene: dict[str, Any]) -> str:
    return str(gene.get("product") or "").strip().lower()


def safe_float(value: Any) -> float:
    try:
        return float(value)
    except (TypeError, ValueError):
        return 0.0


def simple_sequence_identity(query: str, subject: str) -> float:
    if not query or not subject:
        return 0.0
    length = min(len(query), len(subject))
    if length <= 0:
        return 0.0
    matches = sum(1 for index in range(length) if query[index] == subject[index])
    return matches / length * 100.0


def simple_sequence_coverage(query: str, subject: str) -> float:
    if not query or not subject:
        return 0.0
    return min(len(query), len(subject)) / max(1, max(len(query), len(subject)))


def collect_neighborhood_gene_options(records: list[dict[str, Any]], project_root: Path) -> list[dict[str, Any]]:
    counts: dict[str, dict[str, Any]] = {}
    product_counts: dict[str, dict[str, Any]] = {}
    for record in records:
        sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
        gff_path = find_sample_gff(project_root, record)
        if not gff_path:
            continue
        for gene in parse_cds_gff(gff_path):
            for raw_name in [gene.get("gene"), gene.get("locus_tag")]:
                name = str(raw_name or "").strip()
                if not name or name == "CDS":
                    continue
                key = name.lower()
                entry = counts.setdefault(key, {"value": name, "kind": "gene", "count": 0, "products": set(), "samples": set()})
                entry["count"] += 1
                entry["products"].add(str(gene.get("product") or ""))
                entry["samples"].add(sample_name)
            product = str(gene.get("product") or "").strip()
            if product and not is_generic_gene_product(product):
                key = product.lower()
                entry = product_counts.setdefault(key, {"value": product, "kind": "product", "count": 0, "products": {product}, "samples": set()})
                entry["count"] += 1
                entry["samples"].add(sample_name)
    merged = list(counts.values()) + list(product_counts.values())
    merged.sort(key=lambda item: (0 if item["kind"] == "gene" else 1, -len(item["samples"]), -int(item["count"]), str(item["value"]).lower()))
    options: list[dict[str, Any]] = []
    for item in merged[:160]:
        products = [product for product in item["products"] if product]
        products.sort(key=lambda value: (value.lower() == "hypothetical protein", value.lower()))
        options.append({
            "value": item["value"],
            "kind": item["kind"],
            "count": item["count"],
            "sample_count": len(item["samples"]),
            "product": products[0] if products else "",
        })
    return options


def is_generic_gene_product(product: str) -> bool:
    lowered = product.strip().lower()
    return lowered in {"hypothetical protein", "putative protein", "uncharacterized protein"} or lowered.startswith("hypothetical ") or lowered.startswith("putative ")


def find_sample_gff(project_root: Path, record: dict[str, Any]) -> Path | None:
    output_dir = scoped_analysis_output_dir(record, project_root)
    sample_root = output_dir if output_dir and output_dir.is_dir() else analysis_run_root(project_root, record)
    if not sample_root.is_dir():
        return None
    candidates = list(sample_root.glob("**/*.CDS.gff")) + list(sample_root.glob("**/*.gene.gff"))
    candidates = [path for path in candidates if path.is_file()]
    if not candidates:
        return None
    candidates.sort(key=lambda path: (0 if "fasta_only" in path.parts else 1, -path.stat().st_mtime))
    return candidates[0]


def parse_cds_gff(path: Path) -> list[dict[str, Any]]:
    genes: list[dict[str, Any]] = []
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        if not line or line.startswith("#"):
            continue
        parts = line.split("\t")
        if len(parts) < 9 or parts[2] != "CDS":
            continue
        attrs = parse_gff_attributes(parts[8])
        try:
            start = int(parts[3])
            end = int(parts[4])
        except ValueError:
            continue
        gene = attrs.get("gene") or attrs.get("Name") or attrs.get("locus_tag") or attrs.get("ID") or "CDS"
        product = attrs.get("product") or "hypothetical protein"
        genes.append({
            "seqid": parts[0],
            "start": min(start, end),
            "end": max(start, end),
            "mid": (start + end) // 2,
            "strand": parts[6] if parts[6] in {"+", "-"} else "+",
            "gene": gene,
            "label": gene,
            "product": product,
            "locus_tag": attrs.get("locus_tag") or "",
            "id": attrs.get("ID") or "",
        })
    genes.sort(key=lambda item: (item["seqid"], item["start"], item["end"]))
    return genes


def parse_gff_attributes(text: str) -> dict[str, str]:
    attrs: dict[str, str] = {}
    for chunk in text.split(";"):
        if not chunk or "=" not in chunk:
            continue
        key, value = chunk.split("=", 1)
        attrs[key] = unquote(value).replace("+", " ").strip()
    return attrs


def find_center_gene(genes: list[dict[str, Any]], query: str) -> dict[str, Any] | None:
    needle = query.strip().lower()
    if not needle:
        return None
    def identities(gene: dict[str, Any]) -> list[str]:
        return [
            str(gene.get("gene") or "").lower(),
            str(gene.get("label") or "").lower(),
            str(gene.get("locus_tag") or "").lower(),
            str(gene.get("id") or "").lower(),
        ]
    for gene in genes:
        if needle in identities(gene):
            return gene
    for gene in genes:
        if needle in str(gene.get("product") or "").lower() or any(needle in value for value in identities(gene)):
            return gene
    return None


def fasta_filename_to_sample_name(filename: str) -> str:
    sample_name = re.sub(r"\.(?:fasta|fa|fna|fas|ffn)$", "", Path(filename).name, flags=re.IGNORECASE)
    sample_name = re.sub(r"\.final$", "", sample_name, flags=re.IGNORECASE).strip()
    return sample_name or "unnamed-sample"


def parse_upload_table(filename: str, content: bytes) -> list[dict[str, str]]:
    suffix = Path(filename).suffix.lower()
    if suffix not in {".csv", ".tsv", ".txt"}:
        raise ValidationError("独立版批量导入只接受 CSV / TSV / TXT")
    text = content.decode("utf-8-sig")
    lines = text.splitlines()
    if not lines or not text.strip():
        raise ValidationError("导入表格不能为空")
    delimiter = "\t" if suffix in {".tsv", ".txt"} or "\t" in lines[0] else ","
    reader = csv.DictReader(io.StringIO(text), delimiter=delimiter)
    return [{str(k or "").strip(): str(v or "").strip() for k, v in row.items()} for row in reader]


def build_metadata_items(row: dict[str, str], templates: list[dict[str, Any]]) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for template in templates:
        key = str(template.get("key") or "").strip()
        if not key:
            continue
        field_type = str(template.get("type") or "text").strip() or "text"
        if field_type == "location":
            value: Any = {
                "province": row.get(f"{key}_province") or row.get("province") or "",
                "city": row.get(f"{key}_city") or row.get("city") or "",
                "district": row.get(f"{key}_district") or row.get("district") or "",
                "detail": row.get(f"{key}_detail") or row.get("location_detail") or "",
            }
        else:
            value = row.get(key) or ""
        if key == "suspected_syndrome":
            value = FIXED_SUSPECTED_SYNDROME
        if not value and str(template.get("requirement") or "") not in {"required", "recommended"}:
            continue
        items.append(
            {
                "key": key,
                "label": str(template.get("label") or key),
                "type": field_type,
                "options": template.get("options") if isinstance(template.get("options"), list) else [],
                "value": value,
            }
        )
    return items


def query_visible_samples(manager: SampleLibraryManager, payload: dict[str, Any], acl: dict[str, str]) -> dict[str, Any]:
    page = max(1, int_or_default(payload.get("page"), 1))
    page_size = max(1, min(500, int_or_default(payload.get("page_size"), 200)))
    fast_result = query_visible_samples_fast(manager, payload, acl, page=page, page_size=page_size)
    if fast_result is not None:
        return fast_result
    records = query_visible_sample_records(manager, payload, acl)
    total = len(records)
    total_pages = max(1, (total + page_size - 1) // page_size)
    page = min(page, total_pages)
    start = (page - 1) * page_size
    sort = normalize_sample_sort(payload.get("sort"))
    return {
        "items": records[start:start + page_size],
        "page": page,
        "page_size": page_size,
        "total": total,
        "total_pages": total_pages,
        "has_next": page < total_pages,
        "sort": sort,
        "filters_applied": normalize_sample_filters(payload.get("filters")),
        "advanced_filter_applied": normalize_advanced_sample_filter(payload.get("advanced_filter")),
    }


def query_visible_samples_fast(
    manager: SampleLibraryManager,
    payload: dict[str, Any],
    acl: dict[str, str],
    *,
    page: int,
    page_size: int,
) -> dict[str, Any] | None:
    filters = normalize_sample_filters(payload.get("filters"))
    selected_keys = [str(item or "").strip() for item in (payload.get("selected_sample_keys") or payload.get("sample_keys") or []) if str(item or "").strip()]
    if len(selected_keys) > 800 or any(not is_fast_sample_filter(key) for key in filters) or advanced_filter_requires_fallback(payload.get("advanced_filter")):
        return None

    sort = normalize_sample_sort(payload.get("sort"))
    where_sql, params = build_fast_sample_where(payload, acl, filters)
    order_sql = fast_sample_order_sql(sort)
    with manager.store.connect() as conn:
        total = int(conn.execute(f"SELECT COUNT(*) FROM sample_library WHERE {where_sql}", params).fetchone()[0] or 0)
        total_pages = max(1, (total + page_size - 1) // page_size)
        page = min(page, total_pages)
        offset = (page - 1) * page_size
        rows = conn.execute(
            f"""
            SELECT
                {SAMPLE_LIBRARY_COLUMNS}
            FROM sample_library
            WHERE {where_sql}
            ORDER BY {order_sql}
            LIMIT ? OFFSET ?
            """,
            [*params, page_size, offset],
        ).fetchall()

    metadata_templates = manager.list_metadata_templates()
    items = [
        manager._enrich_record_permissions(dict(row), role=acl["role"], username=acl["username"], group_name=acl["group_name"], list_view=True, metadata_templates=metadata_templates)
        for row in rows
    ]
    return {
        "items": items,
        "page": page,
        "page_size": page_size,
        "total": total,
        "total_pages": total_pages,
        "has_next": page < total_pages,
        "sort": sort,
        "filters_applied": filters,
        "advanced_filter_applied": normalize_advanced_sample_filter(payload.get("advanced_filter")),
    }


def is_fast_sample_filter(key: str) -> bool:
    if key.startswith("column:"):
        return key.split(":", 1)[1] in {"sample", "species", "typing", "source", "status"}
    return key in {"metadata_status", "analysis_status", "archive", "mlst_st", "serotype", "source", "year", "owner", "institution", "completeness_min", "contamination_max"}


def build_fast_sample_where(payload: dict[str, Any], acl: dict[str, str], filters: dict[str, list[str]]) -> tuple[str, list[Any]]:
    scope = normalized_scope_for_acl(payload.get("scope") or "main", acl)
    clauses = ["library_scope = ?"]
    params: list[Any] = [scope]
    if acl.get("role") != "admin":
        if scope == "main":
            clauses.append("(visibility_scope = 'public' OR owner_group = ?)")
            params.append(acl.get("group_name") or "")
        else:
            clauses.append("owner = ?")
            params.append(acl.get("username") or "")

    selected_keys = [str(item or "").strip() for item in (payload.get("selected_sample_keys") or payload.get("sample_keys") or []) if str(item or "").strip()]
    if selected_keys:
        add_in_clause(clauses, params, "sample_key", list(dict.fromkeys(selected_keys)))

    search = str(payload.get("search") or "").strip().lower()
    if search:
        fields = ["sample_name", "genome_id", "sample_alias", "task_name", "species_name", "pathogen_type", "owner", "owner_group", "mlst_st", "serotype_result", "sample_source"]
        clauses.append("(" + " OR ".join([f"LOWER({field}) LIKE ?" for field in fields]) + ")")
        params.extend([f"%{search}%"] * len(fields))

    for key, values in filters.items():
        if key.startswith("column:"):
            column_key = key.split(":", 1)[1]
            query = " ".join(values).lower()
            fields = fast_column_filter_fields(column_key)
            clauses.append("(" + " OR ".join([f"LOWER({field}) LIKE ?" for field in fields]) + ")")
            params.extend([f"%{query}%"] * len(fields))
        elif key == "metadata_status":
            add_in_clause(clauses, params, "metadata_status_cache", values)
        elif key == "analysis_status":
            status_clauses = []
            if "pending" in values:
                status_clauses.append("(analysis_status_cache = '')")
            if any(value in {"completed", "complete", "skipped_unchanged"} for value in values):
                status_clauses.append("(analysis_status_cache != '')")
            explicit = [value for value in values if value not in {"pending", "completed", "complete"}]
            if explicit:
                placeholders = ", ".join(["?"] * len(explicit))
                status_clauses.append(f"analysis_status_cache IN ({placeholders})")
                params.extend(explicit)
            if status_clauses:
                clauses.append("(" + " OR ".join(status_clauses) + ")")
        elif key == "archive":
            archive_clauses = []
            for value in values:
                if value == "__analysis_pending__":
                    archive_clauses.append("(analysis_status_cache = '')")
                elif value == "__complete__":
                    archive_clauses.append("(metadata_status_cache = 'complete')")
                elif value == "__missing_required__":
                    archive_clauses.append("(metadata_status_cache = 'missing_required')")
                elif value == "__missing_recommended__":
                    archive_clauses.append("(metadata_status_cache = 'missing_recommended')")
            if archive_clauses:
                clauses.append("(" + " OR ".join(archive_clauses) + ")")
        elif key == "mlst_st":
            add_in_clause(clauses, params, "mlst_st", [normalize_typing_value(value) for value in values])
        elif key == "serotype":
            add_in_clause(clauses, params, "serotype_result", values)
        elif key == "source":
            add_in_clause(clauses, params, "sample_source", values)
        elif key == "year":
            clauses.append("(" + " OR ".join(["collection_date LIKE ?" for _ in values]) + ")")
            params.extend([f"%{value}%" for value in values])
        elif key == "owner":
            add_in_clause(clauses, params, "owner", values)
        elif key == "institution":
            add_in_clause(clauses, params, "owner_group", values)
        elif key == "completeness_min":
            add_numeric_threshold_clause(clauses, params, "completeness", values, ">=")
        elif key == "contamination_max":
            add_numeric_threshold_clause(clauses, params, "contamination", values, "<=")
    advanced_sql, advanced_params = build_advanced_sample_filter_sql(payload.get("advanced_filter"))
    if advanced_sql:
        clauses.append(advanced_sql)
        params.extend(advanced_params)
    return " AND ".join(clauses), params


def fast_column_filter_fields(key: str) -> list[str]:
    if key == "sample":
        return ["sample_name", "genome_id", "sample_alias", "sample_key"]
    if key == "species":
        return ["species_name", "mlst_species_name", "pathogen_type"]
    if key == "typing":
        return ["mlst_st", "serotype_result"]
    if key == "source":
        return ["sample_source", "country", "collection_date", "sample_type", "sequencing_method"]
    if key == "status":
        return ["metadata_status_cache", "analysis_status_cache"]
    return ["sample_name"]


def add_in_clause(clauses: list[str], params: list[Any], field: str, values: list[str]) -> None:
    cleaned = [str(value or "").strip() for value in values if str(value or "").strip()]
    if not cleaned:
        return
    placeholders = ", ".join(["?"] * len(cleaned))
    clauses.append(f"{field} IN ({placeholders})")
    params.extend(cleaned)


def add_numeric_threshold_clause(clauses: list[str], params: list[Any], field: str, values: list[str], operator: str) -> None:
    numeric_values = [parse_float_value(value) for value in values]
    numeric_values = [value for value in numeric_values if value is not None]
    if not numeric_values or operator not in {">=", "<="}:
        return
    threshold = numeric_values[0]
    clauses.append(f"({field} != '' AND CAST({field} AS REAL) {operator} ?)")
    params.append(threshold)


def build_advanced_sample_filter_sql(raw_filter: Any) -> tuple[str, list[Any]]:
    advanced_filter = normalize_advanced_sample_filter(raw_filter)
    conditions = advanced_filter.get("conditions") or []
    if not conditions:
        return "", []
    logic = " OR " if advanced_filter.get("logic") == "or" else " AND "
    clauses: list[str] = []
    params: list[Any] = []
    for condition in conditions:
        clause, condition_params = advanced_sample_condition_sql(condition)
        if clause:
            clauses.append(clause)
            params.extend(condition_params)
    if not clauses:
        return "", []
    return "(" + logic.join(clauses) + ")", params


def advanced_filter_requires_fallback(raw_filter: Any) -> bool:
    advanced_filter = normalize_advanced_sample_filter(raw_filter)
    return False


def advanced_sample_condition_sql(condition: dict[str, str]) -> tuple[str, list[Any]]:
    field_key = condition.get("field") or ""
    if field_key.startswith("metadata:"):
        return advanced_metadata_condition_sql(field_key.split(":", 1)[1], condition)
    field = ADVANCED_SAMPLE_FILTER_FIELDS.get(field_key)
    if not field:
        return "", []
    op = condition.get("op") or "contains"
    value = str(condition.get("value") or "").strip()
    sql_expr = str(field["sql"])
    if op == "empty":
        return f"(TRIM(CAST({sql_expr} AS TEXT)) = '')", []
    if op == "not_empty":
        return f"(TRIM(CAST({sql_expr} AS TEXT)) != '')", []
    if not value:
        return "", []
    if op in {"gt", "gte", "lt", "lte"}:
        numeric_value = parse_float_value(value)
        if numeric_value is None:
            return "", []
        operator = {"gt": ">", "gte": ">=", "lt": "<", "lte": "<="}[op]
        return f"({sql_expr} != '' AND CAST({sql_expr} AS REAL) {operator} ?)", [numeric_value]
    text_expr = f"LOWER(CAST({sql_expr} AS TEXT))"
    text_value = value.lower()
    if op in {"in", "not_in"}:
        values = split_advanced_filter_values(value)
        if not values:
            return "", []
        placeholders = ", ".join(["?"] * len(values))
        operator = "NOT IN" if op == "not_in" else "IN"
        return f"({text_expr} {operator} ({placeholders}))", [item.lower() for item in values]
    if op == "eq":
        return f"({text_expr} = ?)", [text_value]
    if op == "neq":
        return f"({text_expr} != ?)", [text_value]
    if op == "starts_with":
        return f"({text_expr} LIKE ?)", [f"{text_value}%"]
    if op == "ends_with":
        return f"({text_expr} LIKE ?)", [f"%{text_value}"]
    if op == "not_contains":
        return f"({text_expr} NOT LIKE ?)", [f"%{text_value}%"]
    return f"({text_expr} LIKE ?)", [f"%{text_value}%"]


def advanced_metadata_condition_sql(field_key: str, condition: dict[str, str]) -> tuple[str, list[Any]]:
    metadata_key = str(field_key or "").strip()
    if not metadata_key:
        return "", []
    op = condition.get("op") or "contains"
    value = str(condition.get("value") or "").strip()
    base = "sample_library_metadata_index.sample_key = sample_library.sample_key AND sample_library_metadata_index.field_key = ?"
    exists_prefix = f"EXISTS (SELECT 1 FROM sample_library_metadata_index WHERE {base}"
    if op == "empty":
        return f"(NOT {exists_prefix} AND TRIM(value_text) != ''))", [metadata_key]
    if op == "not_empty":
        return f"({exists_prefix} AND TRIM(value_text) != ''))", [metadata_key]
    if not value:
        return "", []
    if op in {"gt", "gte", "lt", "lte"}:
        numeric_value = parse_float_value(value)
        if numeric_value is None:
            return "", []
        operator = {"gt": ">", "gte": ">=", "lt": "<", "lte": "<="}[op]
        return f"({exists_prefix} AND TRIM(value_text) != '' AND CAST(value_text AS REAL) {operator} ?))", [metadata_key, numeric_value]
    text_value = value.lower()
    if op in {"in", "not_in"}:
        values = split_advanced_filter_values(value)
        if not values:
            return "", []
        placeholders = ", ".join(["?"] * len(values))
        if op == "not_in":
            return f"(NOT {exists_prefix} AND value_lower IN ({placeholders})))", [metadata_key, *[item.lower() for item in values]]
        return f"({exists_prefix} AND value_lower IN ({placeholders})))", [metadata_key, *[item.lower() for item in values]]
    if op == "eq":
        return f"({exists_prefix} AND value_lower = ?))", [metadata_key, text_value]
    if op == "neq":
        return f"(NOT {exists_prefix} AND value_lower = ?))", [metadata_key, text_value]
    if op == "starts_with":
        return f"({exists_prefix} AND value_lower LIKE ?))", [metadata_key, f"{text_value}%"]
    if op == "ends_with":
        return f"({exists_prefix} AND value_lower LIKE ?))", [metadata_key, f"%{text_value}"]
    if op == "not_contains":
        return f"(NOT {exists_prefix} AND value_lower LIKE ?))", [metadata_key, f"%{text_value}%"]
    return f"({exists_prefix} AND value_lower LIKE ?))", [metadata_key, f"%{text_value}%"]


def fast_sample_order_sql(sort: dict[str, str]) -> str:
    direction = "ASC" if sort.get("direction") == "asc" else "DESC"
    key = sort.get("key") or "updated_at"
    fields = {
        "sample": "sample_name",
        "species": "species_name",
        "typing": "mlst_st",
        "source": "sample_source",
        "status": "metadata_status_cache",
        "updated_at": "updated_at",
        "mlst_st": "mlst_st",
        "serotype": "serotype_result",
        "sample_source": "sample_source",
        "owner": "owner",
    }
    field = fields.get(key, "updated_at")
    return f"{field} {direction}, sample_name ASC"


def build_samples_summary_sql(manager: SampleLibraryManager, payload: dict[str, Any], acl: dict[str, str]) -> dict[str, Any] | None:
    try:
        templates = manager.list_metadata_templates()
        where_sql, where_params = build_sample_aggregate_where(payload, acl, normalize_sample_filters(payload.get("filters")), templates)
        with manager.store.connect() as conn:
            conn.execute("DROP TABLE IF EXISTS temp.sample_summary_matched")
            conn.execute(
                f"""
                CREATE TEMP TABLE sample_summary_matched AS
                SELECT sample_key
                FROM sample_library
                WHERE {where_sql}
                """,
                where_params,
            )
            conn.execute("CREATE INDEX IF NOT EXISTS temp.idx_sample_summary_matched_key ON sample_summary_matched (sample_key)")
            row = conn.execute(
                """
                SELECT
                    COUNT(*) AS total,
                    SUM(CASE WHEN analysis_status_cache != '' THEN 1 ELSE 0 END) AS analyzed,
                    SUM(CASE WHEN metadata_status_cache = 'complete' THEN 1 ELSE 0 END) AS metadata_complete,
                    SUM(CASE WHEN metadata_status_cache = 'missing_required' THEN 1 ELSE 0 END) AS missing_required,
                    COUNT(DISTINCT NULLIF(COALESCE(NULLIF(species_name, ''), NULLIF(mlst_species_name, '')), '')) AS species_count
                FROM sample_library
                JOIN sample_summary_matched USING (sample_key)
                """,
            ).fetchone()

        scope = normalized_scope_for_acl(payload.get("scope") or "main", acl)
        return {
            "scope": scope,
            "total": int(row["total"] or 0),
            "analyzed": int(row["analyzed"] or 0),
            "metadata_complete": int(row["metadata_complete"] or 0),
            "missing_required": int(row["missing_required"] or 0),
            "species_count": int(row["species_count"] or 0),
            "st_top": sql_top_counts_for_matched(conn, "NULLIF(mlst_st, '')", 10),
            "serotype_top": sql_top_counts_for_matched(conn, "NULLIF(serotype_result, '')", 10),
            "source_distribution": sql_top_counts_for_matched(conn, "NULLIF(sample_source, '')", 12),
            "year_distribution": sql_top_counts_for_matched(conn, sample_year_sql(), 12),
            "resistance_top": sql_hit_top_counts_for_matched(conn, "resistance", 14),
            "virulence_top": sql_hit_top_counts_for_matched(conn, "virulence", 14),
            "amr_mutation_top": sql_hit_top_counts_for_matched(conn, "amr_mutation", 14),
        }
    except sqlite3.Error:
        return None


def build_sample_facets_sql(manager: SampleLibraryManager, payload: dict[str, Any], acl: dict[str, str]) -> dict[str, Any] | None:
    try:
        templates = manager.list_metadata_templates()
        filters = normalize_sample_filters(payload.get("filters"))
        advanced_filter = normalize_advanced_sample_filter(payload.get("advanced_filter"))
        has_search = bool(str(payload.get("search") or "").strip())
        use_matched_cache = has_search or bool(advanced_filter.get("conditions"))
        matched_cache: dict[str, str] = {}
        temp_tables: list[str] = []

        def filters_cache_key(facet_filters: dict[str, list[str]]) -> str:
            return json.dumps({key: facet_filters[key] for key in sorted(facet_filters)}, ensure_ascii=False, sort_keys=True)

        def matched_table(conn: sqlite3.Connection, facet_filters: dict[str, list[str]]) -> str:
            cache_key = filters_cache_key(facet_filters)
            existing = matched_cache.get(cache_key)
            if existing:
                return existing
            table_name = f"sample_facets_matched_{len(matched_cache)}"
            where_sql, where_params = build_sample_aggregate_where(payload, acl, facet_filters, templates)
            conn.execute(f"DROP TABLE IF EXISTS temp.{table_name}")
            conn.execute(
                f"""
                CREATE TEMP TABLE {table_name} AS
                SELECT sample_key
                FROM sample_library
                WHERE {where_sql}
                """,
                where_params,
            )
            conn.execute(f"CREATE INDEX IF NOT EXISTS temp.idx_{table_name}_key ON {table_name} (sample_key)")
            matched_cache[cache_key] = table_name
            temp_tables.append(table_name)
            return table_name

        def facet_counts(conn: sqlite3.Connection, facet_key: str, value_expr: str, limit: int) -> list[dict[str, Any]]:
            facet_filters = filters_without_facet(filters, facet_key)
            if not use_matched_cache:
                where_sql, where_params = build_sample_aggregate_where(payload, acl, facet_filters, templates)
                return sql_top_counts(manager, where_sql, where_params, value_expr, limit)
            return sql_top_counts_for_matched_table(conn, matched_table(conn, facet_filters), value_expr, limit)

        with manager.store.connect() as conn:
            try:
                facets = {
                    "metadata_status": facet_counts(conn, "metadata_status", "NULLIF(metadata_status_cache, '')", 20),
                    "analysis_status": facet_counts(conn, "analysis_status", analysis_status_sql(), 20),
                    "mlst_st": facet_counts(conn, "mlst_st", "NULLIF(mlst_st, '')", 100),
                    "serotype": facet_counts(conn, "serotype", "NULLIF(serotype_result, '')", 100),
                    "source": facet_counts(conn, "source", "NULLIF(sample_source, '')", 100),
                    "year": facet_counts(conn, "year", sample_year_sql(), 50),
                    "owner": facet_counts(conn, "owner", "NULLIF(owner, '')", 100),
                    "institution": facet_counts(conn, "institution", "NULLIF(owner_group, '')", 100),
                }
            finally:
                for table_name in temp_tables:
                    conn.execute(f"DROP TABLE IF EXISTS temp.{table_name}")
        return {"scope": normalized_scope_for_acl(payload.get("scope") or "main", acl), "facets": facets}
    except sqlite3.Error:
        return None


def filters_without_facet(filters: dict[str, list[str]], facet_key: str) -> dict[str, list[str]]:
    omit = {
        "metadata_status": {"metadata_status"},
        "analysis_status": {"analysis_status", "archive"},
        "mlst_st": {"mlst_st"},
        "serotype": {"serotype"},
        "source": {"source"},
        "year": {"year"},
        "owner": {"owner"},
        "institution": {"institution"},
    }.get(facet_key, {facet_key})
    return {key: values for key, values in filters.items() if key not in omit}


def build_sample_aggregate_where(
    payload: dict[str, Any],
    acl: dict[str, str],
    filters: dict[str, list[str]],
    templates: list[dict[str, Any]],
) -> tuple[str, list[Any]]:
    scope = normalized_scope_for_acl(payload.get("scope") or "main", acl)
    clauses = ["library_scope = ?"]
    params: list[Any] = [scope]
    if acl.get("role") != "admin":
        if scope == "main":
            clauses.append("(visibility_scope = 'public' OR owner_group = ?)")
            params.append(acl.get("group_name") or "")
        else:
            clauses.append("owner = ?")
            params.append(acl.get("username") or "")

    search = str(payload.get("search") or "").strip().lower()
    if search:
        fields = ["sample_name", "genome_id", "sample_alias", "task_name", "species_name", "pathogen_type", "owner", "owner_group", "mlst_st", "serotype_result", "sample_source"]
        clauses.append("(" + " OR ".join([f"LOWER({field}) LIKE ?" for field in fields]) + ")")
        params.extend([f"%{search}%"] * len(fields))

    for key, values in filters.items():
        if key.startswith("column:"):
            query = " ".join(values).lower()
            fields = fast_column_filter_fields(key.split(":", 1)[1])
            clauses.append("(" + " OR ".join([f"LOWER({field}) LIKE ?" for field in fields]) + ")")
            params.extend([f"%{query}%"] * len(fields))
        elif key == "metadata_status":
            add_in_clause(clauses, params, "metadata_status_cache", values)
        elif key == "analysis_status":
            status_clauses = []
            if "pending" in values:
                status_clauses.append("(analysis_status_cache = '')")
            if any(value in {"completed", "complete", "skipped_unchanged"} for value in values):
                status_clauses.append("(analysis_status_cache != '')")
            explicit = [value for value in values if value not in {"pending", "completed", "complete"}]
            if explicit:
                placeholders = ", ".join(["?"] * len(explicit))
                status_clauses.append(f"analysis_status_cache IN ({placeholders})")
                params.extend(explicit)
            if status_clauses:
                clauses.append("(" + " OR ".join(status_clauses) + ")")
        elif key == "archive":
            archive_clauses: list[str] = []
            for value in values:
                if value == "__analysis_pending__":
                    archive_clauses.append("(analysis_status_cache = '')")
                elif value == "__complete__":
                    archive_clauses.append("(metadata_status_cache = 'complete')")
                elif value == "__missing_required__":
                    archive_clauses.append("(metadata_status_cache = 'missing_required')")
                elif value == "__missing_recommended__":
                    archive_clauses.append("(metadata_status_cache = 'missing_recommended')")
            if archive_clauses:
                clauses.append("(" + " OR ".join(archive_clauses) + ")")
        elif key == "mlst_st":
            add_in_clause(clauses, params, "mlst_st", [normalize_typing_value(value) for value in values])
        elif key == "serotype":
            add_in_clause(clauses, params, "serotype_result", values)
        elif key == "source":
            add_in_clause(clauses, params, "sample_source", values)
        elif key == "year":
            clauses.append("(" + " OR ".join(["collection_date LIKE ?" for _ in values]) + ")")
            params.extend([f"%{value}%" for value in values])
        elif key == "owner":
            add_in_clause(clauses, params, "owner", values)
        elif key == "institution":
            add_in_clause(clauses, params, "owner_group", values)
        elif key == "completeness_min":
            add_numeric_threshold_clause(clauses, params, "completeness", values, ">=")
        elif key == "contamination_max":
            add_numeric_threshold_clause(clauses, params, "contamination", values, "<=")
    advanced_sql, advanced_params = build_advanced_sample_filter_sql(payload.get("advanced_filter"))
    if advanced_sql:
        clauses.append(advanced_sql)
        params.extend(advanced_params)
    return " AND ".join(clauses), params


def sql_top_counts(manager: SampleLibraryManager, where_sql: str, where_params: list[Any], value_expr: str, limit: int) -> list[dict[str, Any]]:
    with manager.store.connect() as conn:
        rows = conn.execute(
            f"""
            SELECT value, COUNT(*) AS count
            FROM (
                SELECT {value_expr} AS value
                FROM sample_library
                WHERE {where_sql}
            )
            WHERE value IS NOT NULL AND TRIM(CAST(value AS TEXT)) != ''
            GROUP BY value
            ORDER BY count DESC, value ASC
            LIMIT ?
            """,
            [*where_params, limit],
        ).fetchall()
    return [{"value": str(row["value"]), "label": str(row["value"]), "count": int(row["count"] or 0)} for row in rows]


def sql_top_counts_for_matched(conn: sqlite3.Connection, value_expr: str, limit: int) -> list[dict[str, Any]]:
    rows = conn.execute(
        f"""
        SELECT value, COUNT(*) AS count
        FROM (
            SELECT {value_expr} AS value
            FROM sample_library
            JOIN sample_summary_matched USING (sample_key)
        )
        WHERE value IS NOT NULL AND TRIM(CAST(value AS TEXT)) != ''
        GROUP BY value
        ORDER BY count DESC, value ASC
        LIMIT ?
        """,
        (limit,),
    ).fetchall()
    return [{"value": str(row["value"]), "label": str(row["value"]), "count": int(row["count"] or 0)} for row in rows]


def sql_top_counts_for_matched_table(conn: sqlite3.Connection, table_name: str, value_expr: str, limit: int) -> list[dict[str, Any]]:
    rows = conn.execute(
        f"""
        SELECT value, COUNT(*) AS count
        FROM (
            SELECT {value_expr} AS value
            FROM sample_library
            JOIN {table_name} USING (sample_key)
        )
        WHERE value IS NOT NULL AND TRIM(CAST(value AS TEXT)) != ''
        GROUP BY value
        ORDER BY count DESC, value ASC
        LIMIT ?
        """,
        (limit,),
    ).fetchall()
    return [{"value": str(row["value"]), "label": str(row["value"]), "count": int(row["count"] or 0)} for row in rows]


def sql_hit_top_counts_for_matched(conn: sqlite3.Connection, hit_type: str, limit: int) -> list[dict[str, Any]]:
    rows = conn.execute(
        """
        SELECT MIN(hit.value_text) AS value, COUNT(*) AS count
        FROM sample_summary_matched
        JOIN sample_library_hit_index AS hit
          ON hit.sample_key = sample_summary_matched.sample_key
        WHERE hit.hit_type = ?
          AND TRIM(hit.value_text) != ''
        GROUP BY hit.value_lower
        ORDER BY count DESC, value ASC
        LIMIT ?
        """,
        (hit_type, limit),
    ).fetchall()
    return [{"value": str(row["value"]), "label": str(row["value"]), "count": int(row["count"] or 0)} for row in rows]


def analysis_status_sql() -> str:
    return "CASE WHEN analysis_status_cache != '' THEN analysis_status_cache ELSE 'pending' END"


def sample_year_sql() -> str:
    return "CASE WHEN collection_date GLOB '[12][0-9][0-9][0-9]*' THEN substr(collection_date, 1, 4) ELSE '' END"


def query_visible_sample_records(
    manager: SampleLibraryManager,
    payload: dict[str, Any],
    acl: dict[str, str],
    *,
    include_search: bool = True,
    include_filters: bool = True,
) -> list[dict[str, Any]]:
    fast_records = query_visible_sample_records_sql(manager, payload, acl, include_search=include_search, include_filters=include_filters)
    if fast_records is not None:
        return fast_records
    records = manager.list_visible(scope=normalized_scope_for_acl(payload.get("scope") or "main", acl), **acl)
    selected_keys = {str(item or "").strip() for item in (payload.get("selected_sample_keys") or payload.get("sample_keys") or []) if str(item or "").strip()}
    if selected_keys:
        records = [record for record in records if str(record.get("sample_key") or "") in selected_keys]
    search = str(payload.get("search") or "").strip().lower() if include_search else ""
    if search:
        records = [record for record in records if sample_record_matches_search(record, search)]
    filters = normalize_sample_filters(payload.get("filters")) if include_filters else {}
    if filters:
        records = [record for record in records if sample_record_matches_filters(record, filters)]
    advanced_filter = normalize_advanced_sample_filter(payload.get("advanced_filter")) if include_filters else {"logic": "and", "conditions": []}
    if advanced_filter.get("conditions"):
        records = [record for record in records if sample_record_matches_advanced_filter(record, advanced_filter)]
    return sort_sample_records(records, normalize_sample_sort(payload.get("sort")))


def query_visible_sample_records_sql(
    manager: SampleLibraryManager,
    payload: dict[str, Any],
    acl: dict[str, str],
    *,
    include_search: bool = True,
    include_filters: bool = True,
) -> list[dict[str, Any]] | None:
    selected_keys = [str(item or "").strip() for item in (payload.get("selected_sample_keys") or payload.get("sample_keys") or []) if str(item or "").strip()]
    if len(selected_keys) > 800:
        return None
    filters = normalize_sample_filters(payload.get("filters")) if include_filters else {}
    if any(not is_fast_sample_filter(key) for key in filters):
        return None
    query_payload = dict(payload)
    if not include_search:
        query_payload["search"] = ""
    if not include_filters:
        query_payload["filters"] = {}
        query_payload["advanced_filter"] = {"logic": "and", "conditions": []}
    sort = normalize_sample_sort(query_payload.get("sort"))
    where_sql, params = build_fast_sample_where(query_payload, acl, filters)
    order_sql = fast_sample_order_sql(sort)
    try:
        with manager.store.connect() as conn:
            rows = conn.execute(
                f"""
                SELECT
                    {SAMPLE_LIBRARY_COLUMNS}
                FROM sample_library
                WHERE {where_sql}
                ORDER BY {order_sql}
                """,
                params,
            ).fetchall()
    except sqlite3.Error:
        return None
    metadata_templates = manager.list_metadata_templates()
    return [
        manager._enrich_record_permissions(dict(row), role=acl["role"], username=acl["username"], group_name=acl["group_name"], list_view=True, metadata_templates=metadata_templates)
        for row in rows
    ]


def query_visible_sample_projection_sql(
    manager: SampleLibraryManager,
    payload: dict[str, Any],
    acl: dict[str, str],
    *,
    select_sql: str,
    include_search: bool = True,
    include_filters: bool = True,
    require_editable: bool = False,
    require_final_fasta: bool = False,
) -> list[dict[str, Any]] | None:
    selected_keys = [str(item or "").strip() for item in (payload.get("selected_sample_keys") or payload.get("sample_keys") or []) if str(item or "").strip()]
    if len(selected_keys) > 800:
        return None
    filters = normalize_sample_filters(payload.get("filters")) if include_filters else {}
    if any(not is_fast_sample_filter(key) for key in filters):
        return None
    query_payload = dict(payload)
    if not include_search:
        query_payload["search"] = ""
    if not include_filters:
        query_payload["filters"] = {}
        query_payload["advanced_filter"] = {"logic": "and", "conditions": []}
    sort = normalize_sample_sort(query_payload.get("sort"))
    where_sql, params = build_fast_sample_where(query_payload, acl, filters)
    extra_clauses: list[str] = []
    if require_editable:
        editable_sql, editable_params = sample_editable_sql(payload, acl)
        if not editable_sql:
            return []
        extra_clauses.append(editable_sql)
        params.extend(editable_params)
    if require_final_fasta:
        extra_clauses.append("TRIM(final_fasta_path) != ''")
    if extra_clauses:
        where_sql = f"{where_sql} AND " + " AND ".join(extra_clauses)
    order_sql = fast_sample_order_sql(sort)
    try:
        with manager.store.connect() as conn:
            rows = conn.execute(
                f"""
                SELECT {select_sql}
                FROM sample_library
                WHERE {where_sql}
                ORDER BY {order_sql}
                """,
                params,
            ).fetchall()
    except sqlite3.Error:
        return None
    return [dict(row) for row in rows]


def sample_editable_sql(payload: dict[str, Any], acl: dict[str, str]) -> tuple[str, list[Any]]:
    scope = normalized_scope_for_acl(payload.get("scope") or "main", acl)
    role = acl.get("role") or ""
    username = acl.get("username") or ""
    if scope == "main":
        return ("1 = 1", []) if role == "admin" else ("", [])
    return ("owner = ?", [username])


def tree_sample_keys_from_filtered_query(manager: SampleLibraryManager, payload: dict[str, Any], acl: dict[str, str]) -> list[str]:
    rows = query_visible_sample_projection_sql(
        manager,
        payload,
        acl,
        select_sql="sample_key",
        require_final_fasta=True,
    )
    if rows is not None:
        return list(dict.fromkeys([str(row.get("sample_key") or "").strip() for row in rows if str(row.get("sample_key") or "").strip()]))
    records = query_visible_sample_records(manager, payload, acl)
    return list(dict.fromkeys([
        str(record.get("sample_key") or "").strip()
        for record in records
        if str(record.get("sample_key") or "").strip() and str(record.get("final_fasta_path") or "").strip()
    ]))


def resolve_analysis_sample_keys(manager: SampleLibraryManager, payload: dict[str, Any], acl: dict[str, str]) -> list[str]:
    if str(payload.get("selection_scope") or "").strip() == "filtered":
        rows = query_visible_sample_projection_sql(
            manager,
            payload,
            acl,
            select_sql="sample_key",
            require_editable=True,
            require_final_fasta=True,
        )
        if rows is not None:
            return list(dict.fromkeys([str(row.get("sample_key") or "").strip() for row in rows if str(row.get("sample_key") or "").strip()]))
        records = query_visible_sample_records(manager, payload, acl)
        return list(dict.fromkeys([
            str(record.get("sample_key") or "").strip()
            for record in records
            if record.get("can_edit") and str(record.get("sample_key") or "").strip() and str(record.get("final_fasta_path") or "").strip()
        ]))
    return explicit_sample_keys(payload)


def resolve_batch_update_sample_keys(manager: SampleLibraryManager, payload: dict[str, Any], acl: dict[str, str]) -> list[str]:
    if str(payload.get("selection_scope") or "").strip() == "filtered":
        rows = query_visible_sample_projection_sql(
            manager,
            payload,
            acl,
            select_sql="sample_key",
            require_editable=True,
        )
        if rows is not None:
            return list(dict.fromkeys([str(row.get("sample_key") or "").strip() for row in rows if str(row.get("sample_key") or "").strip()]))
        records = query_visible_sample_records(manager, payload, acl)
        return list(dict.fromkeys([
            str(record.get("sample_key") or "").strip()
            for record in records
            if record.get("can_edit") and str(record.get("sample_key") or "").strip()
        ]))
    return explicit_sample_keys(payload)


def explicit_sample_keys(payload: dict[str, Any]) -> list[str]:
    sample_keys = [str(item or "").strip() for item in payload.get("sample_keys") or []]
    return list(dict.fromkeys([item for item in sample_keys if item]))


def normalize_sample_sort(raw_sort: Any) -> dict[str, str]:
    raw = raw_sort if isinstance(raw_sort, dict) else {}
    key = str(raw.get("key") or "updated_at").strip() or "updated_at"
    allowed = {"sample", "species", "typing", "source", "status", "updated_at", "mlst_st", "serotype", "sample_source", "owner"}
    return {"key": key if key in allowed else "updated_at", "direction": "asc" if str(raw.get("direction") or "").lower() == "asc" else "desc"}


def normalize_sample_filters(raw_filters: Any) -> dict[str, list[str]]:
    raw = raw_filters if isinstance(raw_filters, dict) else {}
    filters: dict[str, list[str]] = {}
    for key, raw_value in raw.items():
        values = raw_value if isinstance(raw_value, list) else [raw_value]
        cleaned = [str(value or "").strip() for value in values if str(value or "").strip()]
        if cleaned:
            filters[str(key or "").strip()] = cleaned
    return {key: value for key, value in filters.items() if key}


def normalize_advanced_sample_filter(raw_filter: Any) -> dict[str, Any]:
    raw = raw_filter if isinstance(raw_filter, dict) else {}
    logic = "or" if str(raw.get("logic") or "").lower() == "or" else "and"
    conditions: list[dict[str, str]] = []
    for raw_condition in raw.get("conditions") or []:
        if not isinstance(raw_condition, dict):
            continue
        field = str(raw_condition.get("field") or "").strip()
        op = str(raw_condition.get("op") or "contains").strip()
        value = str(raw_condition.get("value") or "").strip()
        if field not in ADVANCED_SAMPLE_FILTER_FIELDS and not field.startswith("metadata:"):
            continue
        if op not in {"contains", "not_contains", "in", "not_in", "eq", "neq", "starts_with", "ends_with", "gt", "gte", "lt", "lte", "empty", "not_empty"}:
            op = "contains"
        if op not in {"empty", "not_empty"} and not value:
            continue
        conditions.append({"field": field, "op": op, "value": value})
    return {"logic": logic, "conditions": conditions[:20]}


def sample_record_matches_search(record: dict[str, Any], search: str) -> bool:
    haystack = " ".join(str(value or "") for value in [
        record.get("sample_name"), record.get("genome_id"), record.get("sample_alias"), record.get("task_name"),
        record.get("species_name"), record.get("pathogen_type"), record.get("owner"), record.get("owner_group"),
        record.get("mlst_st"), record.get("serotype_result"), record.get("sample_source"),
        metadata_value(record, "ward_department"), metadata_value(record, "surveillance_source"),
    ]).lower()
    return search in haystack


def sample_record_matches_filters(record: dict[str, Any], filters: dict[str, list[str]]) -> bool:
    for key, values in filters.items():
        if key == "metadata_status":
            if str(record.get("metadata_completion_status") or "") not in values:
                return False
        elif key == "analysis_status":
            current = metadata_value(record, "analysis_status")
            if not any(value == current or (value == "completed" and bool(current)) or (value == "pending" and not current) for value in values):
                return False
        elif key == "mlst_st":
            if normalize_typing_value(record.get("mlst_st")) not in {normalize_typing_value(value) for value in values}:
                return False
        elif key == "serotype":
            if normalize_typing_value(record.get("serotype_result")) not in {normalize_typing_value(value) for value in values}:
                return False
        elif key == "source":
            if str(record.get("sample_source") or "").strip() not in values:
                return False
        elif key == "year":
            if sample_collection_year(record.get("collection_date")) not in values:
                return False
        elif key in {"owner", "institution"}:
            if not {str(record.get("owner") or "").strip(), str(record.get("owner_group") or "").strip()}.intersection(values):
                return False
        elif key == "completeness_min":
            threshold = first_numeric_filter_value(values)
            current = parse_float_value(record.get("completeness"))
            if threshold is not None and (current is None or current < threshold):
                return False
        elif key == "contamination_max":
            threshold = first_numeric_filter_value(values)
            current = parse_float_value(record.get("contamination"))
            if threshold is not None and (current is None or current > threshold):
                return False
        elif key.startswith("column:"):
            if " ".join(values).lower() not in sample_table_value(record, key.split(":", 1)[1]).lower():
                return False
        elif key == "archive":
            if not sample_record_matches_archive_filter(record, values):
                return False
    return True


def sample_record_matches_advanced_filter(record: dict[str, Any], advanced_filter: dict[str, Any]) -> bool:
    conditions = advanced_filter.get("conditions") or []
    if not conditions:
        return True
    results = [sample_record_matches_advanced_condition(record, condition) for condition in conditions]
    return any(results) if advanced_filter.get("logic") == "or" else all(results)


def sample_record_matches_advanced_condition(record: dict[str, Any], condition: dict[str, str]) -> bool:
    value = advanced_sample_record_value(record, condition.get("field") or "")
    text = str(value or "").strip()
    op = condition.get("op") or "contains"
    target = str(condition.get("value") or "").strip()
    if op == "empty":
        return not text
    if op == "not_empty":
        return bool(text)
    if op in {"gt", "gte", "lt", "lte"}:
        current = parse_float_value(text)
        expected = parse_float_value(target)
        if current is None or expected is None:
            return False
        if op == "gt":
            return current > expected
        if op == "gte":
            return current >= expected
        if op == "lt":
            return current < expected
        return current <= expected
    left = text.lower()
    right = target.lower()
    if op in {"in", "not_in"}:
        values = {item.lower() for item in split_advanced_filter_values(target)}
        matched = left in values
        return not matched if op == "not_in" else matched
    if op == "eq":
        return left == right
    if op == "neq":
        return left != right
    if op == "starts_with":
        return left.startswith(right)
    if op == "ends_with":
        return left.endswith(right)
    if op == "not_contains":
        return right not in left
    return right in left


def advanced_sample_record_value(record: dict[str, Any], field: str) -> str:
    if field.startswith("metadata:"):
        return str(metadata_value(record, field.split(":", 1)[1]) or "")
    if field == "species_name":
        return str(record.get("species_name") or record.get("mlst_species_name") or "")
    if field == "collection_year":
        return sample_collection_year(record.get("collection_date"))
    if field == "metadata_status":
        return str(record.get("metadata_completion_status") or record.get("metadata_status_cache") or "")
    if field == "analysis_status":
        return str(metadata_value(record, "analysis_status") or record.get("analysis_status_cache") or "pending")
    if field == "genome_length":
        return str(record.get("total_length") or record.get("genome_length") or "")
    return str(record.get(field) or "")


def sample_record_matches_archive_filter(record: dict[str, Any], values: list[str]) -> bool:
    status = str(record.get("metadata_completion_status") or "")
    analyzed = bool(metadata_value(record, "analysis_status"))
    return any(
        (value == "__analysis_pending__" and not analyzed)
        or (value == "__complete__" and status == "complete")
        or (value == "__missing_recommended__" and status == "missing_recommended")
        or (value == "__missing_required__" and status == "missing_required")
        for value in values
    )


def sort_sample_records(records: list[dict[str, Any]], sort: dict[str, str]) -> list[dict[str, Any]]:
    return sorted(records, key=lambda record: sample_table_value(record, sort["key"]).lower(), reverse=sort["direction"] != "asc")


def sample_table_value(record: dict[str, Any], key: str) -> str:
    if key == "sample":
        values = [record.get("sample_name"), record.get("genome_id"), record.get("sample_alias"), record.get("sample_key")]
    elif key == "species":
        values = [record.get("species_name") or record.get("mlst_species_name"), record.get("pathogen_type")]
    elif key == "typing":
        values = [record.get("mlst_st"), record.get("serotype_result")]
    elif key == "source":
        values = [record.get("sample_source"), record.get("country"), record.get("collection_date"), record.get("sample_type"), record.get("sequencing_method")]
    elif key == "status":
        values = [record.get("metadata_completion_label"), record.get("metadata_missing_summary"), metadata_value(record, "analysis_status")]
    elif key == "serotype":
        values = [record.get("serotype_result")]
    elif key == "sample_source":
        values = [record.get("sample_source")]
    else:
        values = [record.get(key)]
    return " ".join(str(value or "") for value in values)


def build_samples_summary(records: list[dict[str, Any]], scope: str) -> dict[str, Any]:
    return {
        "scope": scope,
        "total": len(records),
        "analyzed": sum(1 for record in records if metadata_value(record, "analysis_status")),
        "metadata_complete": sum(1 for record in records if record.get("metadata_completion_status") == "complete"),
        "missing_required": sum(1 for record in records if record.get("metadata_completion_status") == "missing_required"),
        "species_count": len({str(record.get("species_name") or record.get("mlst_species_name") or "").strip() for record in records if str(record.get("species_name") or record.get("mlst_species_name") or "").strip()}),
        "st_top": top_counts([normalize_typing_value(record.get("mlst_st")) for record in records], 10),
        "serotype_top": top_counts([normalize_typing_value(record.get("serotype_result")) for record in records], 10),
        "source_distribution": top_counts([str(record.get("sample_source") or "").strip() for record in records], 12),
        "year_distribution": top_counts([sample_collection_year(record.get("collection_date")) for record in records], 12),
        "resistance_top": top_counts(flatten_gene_values(records, "resistance_gene_hits"), 14),
        "virulence_top": top_counts(flatten_gene_values(records, "virulence_gene_hits"), 14),
        "amr_mutation_top": top_counts(flatten_gene_values(records, "amr_mutation_hits"), 14),
    }


def build_sample_facets(records: list[dict[str, Any]]) -> dict[str, list[dict[str, Any]]]:
    return {
        "metadata_status": top_counts([record.get("metadata_completion_status") for record in records], 20),
        "analysis_status": top_counts([metadata_value(record, "analysis_status") or "pending" for record in records], 20),
        "mlst_st": top_counts([normalize_typing_value(record.get("mlst_st")) for record in records], 100),
        "serotype": top_counts([normalize_typing_value(record.get("serotype_result")) for record in records], 100),
        "source": top_counts([record.get("sample_source") for record in records], 100),
        "year": top_counts([sample_collection_year(record.get("collection_date")) for record in records], 50),
        "owner": top_counts([record.get("owner") for record in records], 100),
        "institution": top_counts([record.get("owner_group") for record in records], 100),
    }


def top_counts(values: list[Any], limit: int) -> list[dict[str, Any]]:
    counts: dict[str, int] = {}
    for value in values:
        label = str(value or "").strip()
        if label:
            counts[label] = counts.get(label, 0) + 1
    return [{"value": value, "label": value, "count": count} for value, count in sorted(counts.items(), key=lambda item: (-item[1], item[0]))[:limit]]


def flatten_gene_values(records: list[dict[str, Any]], field: str) -> list[str]:
    values: list[str] = []
    for record in records:
        raw = str(record.get(field) or metadata_value(record, f"analysis_{field}") or "")
        values.extend(item.strip() for item in re.split(r"[,;；，\n]+", raw) if item.strip())
    return values


def metadata_value(record: dict[str, Any], key: str) -> str:
    try:
        items = json.loads(str(record.get("custom_metadata_json") or "[]"))
    except Exception:
        items = []
    if not isinstance(items, list):
        return ""
    for item in items:
        if isinstance(item, dict) and str(item.get("key") or "") == key:
            value = item.get("value")
            return "" if isinstance(value, (dict, list)) else str(value or "").strip()
    return ""


def tree_annotation_catalog(manager: SampleLibraryManager) -> list[dict[str, str]]:
    catalog: list[dict[str, str]] = []
    seen: set[str] = set()

    def add_field(key: str, label: str) -> None:
        normalized_key = str(key or "").strip()
        if not normalized_key or normalized_key in seen:
            return
        catalog.append({"key": normalized_key, "label": str(label or normalized_key).strip() or normalized_key})
        seen.add(normalized_key)

    for item in DEFAULT_TREE_ANNOTATION_FIELDS:
        add_field(item["key"], item["label"])
    add_field("sample", "样本名称")
    add_field("genome_id", "基因组编号")
    add_field("collection_date", "采样日期")
    add_field("metadata_status", "主档状态")
    add_field("analysis_status", "分析状态")
    add_field("owner", "负责人")
    add_field("owner_group", "机构")
    for key in sample_library_column_keys():
        if key == "custom_metadata_json":
            continue
        label = ADVANCED_SAMPLE_FILTER_FIELDS.get(key, {}).get("label") or sample_field_label(key)
        add_field(key, label)
    for key, config in ADVANCED_SAMPLE_FILTER_FIELDS.items():
        add_field(key, str(config.get("label") or key))
    for item in manager.list_metadata_templates():
        field_key = str(item.get("key") or item.get("field_key") or "").strip()
        if field_key:
            add_field(f"metadata:{field_key}", str(item.get("label") or field_key))
    return catalog


def tree_annotation_values_for_record(record: dict[str, Any]) -> dict[str, str]:
    values: dict[str, str] = {
        "sample": str(record.get("sample_name") or record.get("sample_key") or "").strip(),
        "tree_id": tree_safe_id(str(record.get("sample_name") or record.get("sample_key") or "")),
        "genome_id": str(record.get("genome_id") or record.get("sample_alias") or "").strip(),
        "serotype": str(record.get("serotype_result") or "").strip(),
        "source": str(record.get("sample_source") or record.get("country") or "").strip(),
        "metadata_status": str(record.get("metadata_completion_label") or record.get("metadata_status_cache") or "").strip(),
        "analysis_status": str(metadata_value(record, "analysis_status") or record.get("analysis_status_cache") or "pending").strip(),
    }
    for key, raw_value in record.items():
        normalized_key = str(key or "").strip()
        if not normalized_key or normalized_key in values:
            continue
        if isinstance(raw_value, (dict, list, tuple, set)):
            continue
        values[normalized_key] = str(raw_value or "").strip()
    for item in parse_metadata_items(record.get("custom_metadata_json")):
        metadata_key = str(item.get("key") or "").strip()
        if metadata_key:
            values[f"metadata:{metadata_key}"] = metadata_item_display_value(item)
    return values


def tree_gene_annotation_catalog(records: list[dict[str, Any]]) -> list[dict[str, str]]:
    counts: dict[str, int] = {}
    for record in records:
        for gene in tree_record_gene_annotation_values(record):
            counts[gene] = counts.get(gene, 0) + 1
    return tree_gene_annotation_catalog_from_counts(counts)


def tree_gene_annotation_catalog_from_values(values: Any) -> list[dict[str, str]]:
    counts: dict[str, int] = {}
    for gene_values in values:
        if not isinstance(gene_values, dict):
            continue
        for gene in gene_values:
            counts[gene] = counts.get(gene, 0) + 1
    return tree_gene_annotation_catalog_from_counts(counts)


def tree_gene_annotation_catalog_from_counts(counts: dict[str, int]) -> list[dict[str, str]]:
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0].lower()))
    return [
        {
            "key": tree_gene_key(gene),
            "label": f"基因 {gene}",
        }
        for gene, _count in ordered
    ]


def unique_records_by_identity(records: list[dict[str, Any]]) -> list[dict[str, Any]]:
    unique: list[dict[str, Any]] = []
    seen: set[int] = set()
    for record in records:
        marker = id(record)
        if marker in seen:
            continue
        seen.add(marker)
        unique.append(record)
    return unique


def tree_record_gene_annotation_values(record: dict[str, Any]) -> dict[str, str]:
    gene_sets = tree_record_gene_sets(record)
    allele_map = tree_record_pubmlst_alleles(record)
    values: dict[str, str] = {}
    for gene, allele in allele_map.items():
        values[gene] = allele
    for genes in gene_sets.values():
        for gene in genes:
            values.setdefault(gene, "检出")
    return values


def tree_record_gene_sets(record: dict[str, Any]) -> dict[str, set[str]]:
    metadata_items = parse_metadata_items(record.get("custom_metadata_json"))
    return {
        "resistance": extract_tree_genes(
            record.get("resistance_gene_hits"),
            metadata_items,
            json_key="analysis_resistance_genes_json",
            text_key="analysis_resistance_genes",
        ),
        "virulence": extract_tree_genes(
            record.get("virulence_gene_hits"),
            metadata_items,
            json_key="analysis_virulence_genes_json",
            text_key="analysis_virulence_genes",
        ),
    }


def tree_record_pubmlst_alleles(record: dict[str, Any]) -> dict[str, str]:
    metadata_items = parse_metadata_items(record.get("custom_metadata_json"))
    allele_map: dict[str, str] = {}
    best_path = Path(str(metadata_item_by_key(metadata_items, "analysis_pubmlst_allele_best_path") or "")).expanduser()
    if not best_path.is_file():
        best_path = discover_pubmlst_allele_best_path(record)
    if best_path.is_file():
        try:
            with best_path.open("r", encoding="utf-8", errors="replace", newline="") as handle:
                for row in csv.DictReader(handle, delimiter="\t"):
                    locus = normalize_tree_gene_name(str(row.get("locus") or "").lstrip("'"))
                    allele = normalize_tree_gene_name(row.get("allele"))
                    if locus and allele:
                        allele_map[locus] = allele
        except OSError:
            pass
    if allele_map:
        return allele_map
    summary = str(metadata_item_by_key(metadata_items, "analysis_pubmlst_allele_hits") or "")
    for item in re.split(r"[、,;；\n]+", summary):
        text = str(item or "").strip()
        if ":" not in text:
            continue
        locus, allele = text.split(":", 1)
        locus = normalize_tree_gene_name(locus.lstrip("'"))
        allele = normalize_tree_gene_name(allele)
        if locus and allele:
            allele_map[locus] = allele
    return allele_map


def discover_pubmlst_allele_best_path(record: dict[str, Any]) -> Path:
    analysis_root = DATA_ROOT / "analysis_runs"
    candidates = [
        str(record.get("sample_name") or "").strip(),
        str(record.get("genome_id") or "").strip(),
        str(record.get("sample_key") or "").strip().split("::")[-1],
    ]
    names = [item for item in unique_preserving_order(candidates) if item]
    matched_paths: list[Path] = []
    for name in names:
        direct = analysis_root / name
        if direct.is_dir():
            matched_paths.extend(direct.rglob("*.pubmlst_allele_best.tsv"))
    if not matched_paths and analysis_root.is_dir():
        lowered_names = [name.lower() for name in names]
        for path in analysis_root.rglob("*.pubmlst_allele_best.tsv"):
            haystack = str(path).lower()
            if any(name and name in haystack for name in lowered_names):
                matched_paths.append(path)
    if not matched_paths:
        return Path("")
    return max(matched_paths, key=lambda path: path.stat().st_mtime)


def extract_tree_genes(raw_text: Any, metadata_items: list[dict[str, Any]], *, json_key: str, text_key: str) -> set[str]:
    genes: set[str] = set()
    json_value = metadata_item_by_key(metadata_items, json_key)
    for item in parse_gene_json_list(json_value):
        normalized = normalize_tree_gene_name(item)
        if normalized:
            genes.add(normalized)
    if genes:
        return genes
    text_value = str(raw_text or metadata_item_by_key(metadata_items, text_key) or "")
    for item in re.split(r"[、,;；\n]+", text_value):
        normalized = normalize_tree_gene_name(item)
        if normalized:
            genes.add(normalized)
    return genes


def parse_gene_json_list(raw: Any) -> list[str]:
    if isinstance(raw, list):
        return [str(item) for item in raw]
    try:
        parsed = json.loads(str(raw or "[]"))
    except Exception:
        return []
    if isinstance(parsed, list):
        return [str(item) for item in parsed]
    return []


def metadata_item_by_key(items: list[dict[str, Any]], key: str) -> Any:
    for item in items:
        if isinstance(item, dict) and str(item.get("key") or "") == key:
            return item.get("value")
    return ""


def normalize_tree_gene_name(value: Any) -> str:
    text = str(value or "").strip()
    if not text or text.startswith("等 ") or text.endswith(" 项"):
        return ""
    return re.sub(r"\s+", " ", text)


def tree_gene_key(gene: str) -> str:
    return f"gene:{gene}"


def parse_tree_gene_key(key: str) -> str:
    parts = str(key or "").split(":", 1)
    if len(parts) != 2 or parts[0] != "gene":
        return ""
    return parts[1]


def filter_tree_annotation_catalog(catalog: list[dict[str, str]], rows: list[dict[str, Any]]) -> list[dict[str, str]]:
    filtered: list[dict[str, str]] = []
    seen: set[str] = set()
    for item in catalog:
        if not isinstance(item, dict):
            continue
        key = str(item.get("key") or "").strip()
        if not key or key in seen:
            continue
        if key.startswith("gene:") or any(str((row or {}).get(key) or "").strip() for row in rows if isinstance(row, dict)):
            filtered.append({"key": key, "label": str(item.get("label") or key).strip() or key})
            seen.add(key)
    return filtered


def normalize_tree_annotation_fields(raw_items: Any, catalog: list[dict[str, str]]) -> list[dict[str, str]]:
    catalog_by_key = {str(item.get("key") or ""): str(item.get("label") or item.get("key") or "") for item in catalog if isinstance(item, dict)}
    normalized: list[dict[str, str]] = []
    seen: set[str] = set()
    source = raw_items if isinstance(raw_items, list) and raw_items else DEFAULT_TREE_ANNOTATION_FIELDS
    for item in source:
        key = str((item.get("key") if isinstance(item, dict) else item) or "").strip()
        if not key or key in seen or key not in catalog_by_key:
            continue
        normalized.append({"key": key, "label": catalog_by_key.get(key) or key})
        seen.add(key)
        if len(normalized) >= 12:
            break
    if normalized:
        return normalized
    return [
        {"key": item["key"], "label": catalog_by_key.get(item["key"], item["label"])}
        for item in DEFAULT_TREE_ANNOTATION_FIELDS
        if item["key"] in catalog_by_key
    ] or list(DEFAULT_TREE_ANNOTATION_FIELDS)


def unique_preserving_order(values: list[str]) -> list[str]:
    items: list[str] = []
    seen: set[str] = set()
    for value in values:
        normalized = str(value or "").strip()
        if normalized and normalized not in seen:
            items.append(normalized)
            seen.add(normalized)
    return items


def sample_field_label(key: str) -> str:
    return str(key or "").replace("_", " ").strip().title() or key


def tree_safe_id(value: str) -> str:
    return re.sub(r"[^A-Za-z0-9._-]+", "_", str(value or "sample")).strip("._") or "sample"


def parse_metadata_items(raw: Any) -> list[dict[str, Any]]:
    if isinstance(raw, list):
        return [item for item in raw if isinstance(item, dict)]
    try:
        parsed = json.loads(str(raw or "[]"))
    except Exception:
        return []
    return [item for item in parsed if isinstance(item, dict)] if isinstance(parsed, list) else []


def metadata_item_display_value(item: dict[str, Any]) -> str:
    value = item.get("value")
    if isinstance(value, list):
        return "、".join(str(item).strip() for item in value if str(item).strip())
    if isinstance(value, dict):
        return ""
    return str(value or "").strip()


def sample_library_column_keys() -> list[str]:
    keys: list[str] = []
    seen: set[str] = set()
    for raw_item in str(SAMPLE_LIBRARY_COLUMNS or "").replace("\n", " ").split(","):
        item = raw_item.strip()
        if not item or "(" in item or ")" in item:
            continue
        key = item.split()[-1] if re.search(r"\s+AS\s+", item, re.IGNORECASE) else item.split()[0]
        key = key.strip('"`[] ')
        if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", key or ""):
            continue
        if len(key) <= 1 or key in seen:
            continue
        keys.append(key)
        seen.add(key)
    return keys


def normalize_typing_value(value: Any) -> str:
    text = str(value or "").strip()
    return re.sub(r"(?i)^st\s*", "", text) if re.fullmatch(r"(?i)st\s*\d+", text) else text


def sample_collection_year(value: Any) -> str:
    match = re.search(r"(?:19|20)\d{2}", str(value or ""))
    return match.group(0) if match else ""


def int_or_default(value: Any, default: int) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


def parse_float_value(value: Any) -> float | None:
    try:
        text = str(value or "").strip()
        if not text:
            return None
        return float(text)
    except (TypeError, ValueError):
        return None


def first_numeric_filter_value(values: list[str]) -> float | None:
    for value in values:
        parsed = parse_float_value(value)
        if parsed is not None:
            return parsed
    return None


def split_advanced_filter_values(value: Any) -> list[str]:
    return [
        item.strip()
        for item in re.split(r"[,，、\n]+", str(value or ""))
        if item.strip()
    ]


def run_database_export_job(job_id: str, payload: dict[str, Any], acl: dict[str, str], manager: SampleLibraryManager, export_jobs: dict[str, dict[str, Any]], export_jobs_lock: threading.Lock) -> None:
    def update(**updates: Any) -> None:
        with export_jobs_lock:
            if job_id in export_jobs:
                export_jobs[job_id].update({**updates, "updated_at": utc_now_iso()})

    try:
        update(status="running", progress=10, message="正在按筛选条件读取样本")
        records = query_visible_sample_export_rows(manager, payload, acl)
        update(progress=55, message=f"正在生成 {len(records)} 条样本的 CSV")
        export_dir = Path(tempfile.gettempdir()) / "sample_database_exports"
        export_dir.mkdir(parents=True, exist_ok=True)
        filename = f"samples_export_{job_id}.zip"
        zip_path = export_dir / filename
        manifest = {
            "job_id": job_id,
            "created_at": utc_now_iso(),
            "scope": normalized_scope_for_acl(payload.get("scope") or "main", acl),
            "total": len(records),
            "filters": normalize_sample_filters(payload.get("filters")),
            "sort": normalize_sample_sort(payload.get("sort")),
        }
        with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as archive:
            archive.writestr("samples.csv", samples_export_csv(records))
            archive.writestr("manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2))
        update(status="completed", progress=100, message="导出完成", filename=filename, path=str(zip_path), download_url=f"/api/database/exports/{job_id}/download")
    except Exception as exc:
        update(status="failed", progress=100, message="导出失败", error=str(exc))


def query_visible_sample_export_rows(manager: SampleLibraryManager, payload: dict[str, Any], acl: dict[str, str]) -> list[dict[str, Any]]:
    rows = query_visible_sample_projection_sql(
        manager,
        payload,
        acl,
        select_sql="""
            sample_key,
            sample_name,
            genome_id,
            mlst_st,
            serotype_result,
            sample_source,
            collection_date,
            metadata_status_cache AS metadata_completion_status,
            CASE WHEN analysis_status_cache != '' THEN analysis_status_cache ELSE 'pending' END AS analysis_status,
            owner,
            owner_group,
            updated_at,
            final_fasta_path
        """,
    )
    if rows is not None:
        return rows
    records = query_visible_sample_records(manager, payload, acl)
    export_rows: list[dict[str, Any]] = []
    for record in records:
        row = {field: record.get(field) or "" for field in SAMPLE_EXPORT_FIELDS}
        row["analysis_status"] = metadata_value(record, "analysis_status") or record.get("analysis_status_cache") or "pending"
        row["metadata_completion_status"] = record.get("metadata_completion_status") or record.get("metadata_status_cache") or ""
        export_rows.append(row)
    return export_rows


SAMPLE_EXPORT_FIELDS = ["sample_key", "sample_name", "genome_id", "mlst_st", "serotype_result", "sample_source", "collection_date", "metadata_completion_status", "analysis_status", "owner", "owner_group", "updated_at", "final_fasta_path"]


def samples_export_csv(records: list[dict[str, Any]]) -> str:
    output = io.StringIO()
    writer = csv.DictWriter(output, fieldnames=SAMPLE_EXPORT_FIELDS)
    writer.writeheader()
    for record in records:
        row = {field: record.get(field) or "" for field in SAMPLE_EXPORT_FIELDS}
        writer.writerow(row)
    return output.getvalue()


def serialize_export_job(job: dict[str, Any]) -> dict[str, Any]:
    return {
        "job_id": job.get("job_id") or "",
        "status": job.get("status") or "",
        "progress": job.get("progress") or 0,
        "message": job.get("message") or "",
        "created_at": job.get("created_at") or "",
        "updated_at": job.get("updated_at") or "",
        "download_url": job.get("download_url") or "",
        "error": job.get("error") or "",
        "filename": job.get("filename") or "",
    }


app = create_app()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5070"))
    host = os.environ.get("SAMPLE_DB_HOST", "127.0.0.1")
    debug = os.environ.get("SAMPLE_DB_DEBUG", "0") == "1"
    app.run(host=host, port=port, debug=debug)
