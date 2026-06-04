from __future__ import annotations

import csv
import io
import json
import os
import re
import shutil
import subprocess
import tempfile
import threading
import uuid
from pathlib import Path
from typing import Any
from urllib.parse import urlencode, unquote

from flask import Flask, Response, jsonify, redirect, render_template, request, send_file, send_from_directory, session, url_for

from .phylo_tree import build_phylogenetic_tree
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
)
from .store import PortalStore, utc_now_iso


APP_ROOT = Path(__file__).resolve().parent
AMR_SITE_TABLE = APP_ROOT / "NM_mutate" / "neisseria_meningitidis_snp_amr_associations_literature_updated.csv"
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


class ValidationError(Exception):
    pass


class LoginRequired(Exception):
    pass


def create_app() -> Flask:
    app = Flask(__name__)
    app.secret_key = os.environ.get("SAMPLE_DB_SECRET", "sample-db-local-dev")
    app.config["MAX_CONTENT_LENGTH"] = 256 * 1024 * 1024
    analysis_jobs: dict[str, dict[str, Any]] = {}
    analysis_jobs_lock = threading.Lock()
    analysis_preview_jobs: dict[str, dict[str, Any]] = {}
    analysis_preview_jobs_lock = threading.Lock()
    tree_jobs: dict[str, dict[str, Any]] = {}
    tree_jobs_lock = threading.Lock()
    pubmlst_jobs: dict[str, dict[str, Any]] = {}
    pubmlst_jobs_lock = threading.Lock()

    store = PortalStore.from_project_root(APP_ROOT / "data")
    manager = SampleLibraryManager(
        store=store,
        resolve_report_source=lambda _task, _sample: {"mode": "single", "report_dir": ""},
        build_report_payload=lambda _task, _sample: {},
        resolve_report_sample_name=lambda _task, _path: "",
        human_bp=human_bp,
    )

    @app.context_processor
    def inject_static_asset_version() -> dict[str, Any]:
        def static_asset_version(filename: str) -> str:
            path = APP_ROOT / "static" / str(filename or "")
            try:
                return str(int(path.stat().st_mtime))
            except OSError:
                return "1"

        return {"static_asset_version": static_asset_version}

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
            session.clear()
            session["authenticated"] = True
            session["username"] = stored_user["username"]
            session["role"] = app_role(stored_user.get("role"))
            session["group_name"] = stored_user.get("group_name") or "闵中心医院"
            session["display_name"] = stored_user.get("display_name") or ""
            return jsonify(current_user())
        if configured_password is not None and password != configured_password:
            raise ValidationError("用户 ID 或密码错误")
        session.clear()
        session["authenticated"] = True
        session["username"] = username
        session["role"] = "user"
        session["group_name"] = "闵中心医院"
        session["display_name"] = ""
        return jsonify(current_user())

    @app.post("/api/logout")
    def logout():
        session.clear()
        return jsonify({"status": "logged_out"})

    @app.get("/api/me")
    def me():
        ensure_session()
        return jsonify(current_user())

    @app.post("/api/session")
    def update_session():
        ensure_session()
        payload = request.get_json(force=True)
        username = str(payload.get("username") or "admin").strip() or "admin"
        role = str(payload.get("role") or "admin").strip() or "admin"
        group_name = str(payload.get("group_name") or "闵中心医院").strip()
        if role not in {"admin", "user"}:
            raise ValidationError("角色只支持 admin 或 user")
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

    @app.get("/api/database/samples/<path:sample_key>")
    def get_sample(sample_key: str):
        ensure_session()
        return jsonify(manager.get_visible(sample_key, **current_acl()))

    @app.get("/api/database/samples/<path:sample_key>/analysis-result")
    def get_sample_analysis_result(sample_key: str):
        ensure_session()
        record = manager.get_visible(sample_key, **current_acl())
        return jsonify(build_sample_analysis_result(record, store.project_root))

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

    @app.post("/api/database/samples/batch-update")
    def batch_update_samples():
        ensure_session()
        payload = request.get_json(force=True)
        try:
            result = manager.batch_update_visible(
                [str(item or "") for item in (payload.get("sample_keys") or [])],
                **current_acl(),
                fields=payload.get("fields") or {},
                custom_metadata_json=payload.get("custom_metadata_json"),
                metadata_templates=payload.get("metadata_templates"),
            )
        except (PermissionError, ValueError) as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify(result)

    @app.delete("/api/database/samples/<path:sample_key>")
    def delete_sample(sample_key: str):
        ensure_session()
        manager.delete_visible(sample_key, **current_acl())
        return jsonify({"status": "deleted", "sample_key": sample_key})

    @app.post("/api/database/local-import")
    def import_local_sample():
        ensure_session()
        payload = request.get_json(force=True)
        scope = normalized_scope(payload.get("library_scope"))
        try:
            result = manager.import_local_sample(
                owner=session["username"],
                owner_group=session["group_name"],
                library_scope=scope,
                sample_name=str(payload.get("sample_name") or "").strip(),
                final_fasta_path=str(payload.get("final_fasta_path") or "").strip(),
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
        templates = manager.list_metadata_templates()
        for index, row in enumerate(rows, start=2):
            sample_name = str(row.get("sample_name") or "").strip()
            fasta_path = str(row.get("final_fasta_path") or "").strip()
            if not sample_name and not fasta_path:
                continue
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
        return jsonify({"items": manager.list_metadata_templates()})

    @app.put("/api/database/metadata-templates")
    def save_metadata_templates():
        ensure_session()
        try:
            items = manager.save_metadata_templates((request.get_json(force=True) or {}).get("items") or [])
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        return jsonify({"items": items})

    @app.post("/api/database/samples/<path:sample_key>/submit")
    def submit_sample(sample_key: str):
        ensure_session()
        return jsonify(manager.submit_personal_to_main(sample_key, **current_acl()))

    @app.post("/api/database/samples/<path:sample_key>/analyze")
    def analyze_sample(sample_key: str):
        ensure_session()
        payload = request.get_json(silent=True) or {}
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
        sample_keys = [str(item or "").strip() for item in payload.get("sample_keys") or []]
        sample_keys = list(dict.fromkeys([item for item in sample_keys if item]))
        if not sample_keys:
            raise ValidationError("请先选择至少一个可分析样本")
        acl = current_acl()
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
        sample_keys = [str(item or "").strip() for item in payload.get("sample_keys") or []]
        sample_keys = list(dict.fromkeys([item for item in sample_keys if item]))
        if not sample_keys:
            raise ValidationError("请先选择至少一个可分析样本")
        acl = current_acl()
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

    @app.post("/api/database/tree")
    def create_tree():
        ensure_session()
        payload = request.get_json(force=True)
        sample_keys = [str(item or "").strip() for item in (payload.get("sample_keys") or []) if str(item or "").strip()]
        if len(sample_keys) < 3:
            raise ValidationError("构建进化树至少需要 3 个样本")
        acl = current_acl()
        tree_data_mode = str(payload.get("tree_data_mode") or payload.get("mode") or "whole_genome").strip()
        tree_method = str(payload.get("tree_method") or "ml").strip()
        locus_name = str(payload.get("locus_name") or payload.get("locus") or "").strip()
        default_mst_distance_source = "locus_sequence" if tree_data_mode == "locus" else "snp_distance_matrix"
        parameters = {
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
        }
        if parameters["tree_data_mode"] not in {"locus", "whole_genome"}:
            raise ValidationError("数据来源只支持 locus 或 whole_genome")
        if parameters["tree_method"] not in {"ml", "mst"}:
            raise ValidationError("构树方法只支持 ml 或 mst")
        if parameters["tree_data_mode"] == "locus" and not parameters["locus"]:
            raise ValidationError("按 locus 建树必须填写 locus 名称")
        job_id = uuid.uuid4().hex
        now = utc_now_iso()
        with tree_jobs_lock:
            tree_jobs[job_id] = {
                "job_id": job_id,
                "status": "queued",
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
        worker = threading.Thread(target=run_tree_job, args=(job_id, sample_keys, acl, parameters), daemon=True)
        worker.start()
        return jsonify(copy_tree_job(job_id))

    @app.get("/api/database/tree-jobs/<job_id>")
    def get_tree_job(job_id: str):
        ensure_session()
        return jsonify(copy_tree_job(job_id))

    @app.get("/api/database/tree-runs")
    def list_tree_runs():
        ensure_session()
        root = store.project_root / "tree_runs"
        items: list[dict[str, Any]] = []
        if root.is_dir():
            for result_path in sorted(root.glob("*/tree_result.json"), key=lambda path: path.stat().st_mtime, reverse=True):
                try:
                    result = json.loads(result_path.read_text(encoding="utf-8"))
                except Exception:
                    continue
                tree_id = str(result.get("tree_id") or result_path.parent.name)
                items.append({
                    "tree_id": tree_id,
                    "run_id": result.get("run_id") or "",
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
        result, _run_dir = load_tree_result(tree_id)
        tree_method = str(result.get("tree_method") or ("mst" if result.get("method") == "minimum_spanning_tree" else "ml"))
        if tree_method == "mst":
            query = urlencode({
                "treeUrl": url_for("download_tree_newick", tree_id=tree_id),
                "metadataUrl": url_for("download_tree_grapetree_metadata", tree_id=tree_id),
                "title": result.get("label") or f"{result.get('locus') or 'whole_genome'} MST",
                "metadataCategory": "mlst_st",
                "portalStorageKey": f"nm-tree-{tree_id}",
                "returnUrl": url_for("index") + "#phylogeny-tab",
            })
            return redirect(url_for("public_asset", filename="GrapeTree-master/MSTree_holder.html") + f"?{query}")
        return render_template(
            "grapetree.html",
            result=result,
            newick_json=json.dumps(result.get("newick") or ""),
            metadata_json=json.dumps(result.get("metadata") or [], ensure_ascii=False),
            newick_url=url_for("download_tree_newick", tree_id=tree_id),
            metadata_url=url_for("download_tree_metadata", tree_id=tree_id),
            return_url=url_for("index") + "#phylogeny-tab",
        )

    @app.delete("/api/database/tree-runs/<tree_id>")
    def delete_tree_run(tree_id: str):
        ensure_session()
        _result, run_dir = load_tree_result(tree_id)
        shutil.rmtree(run_dir)
        return jsonify({"status": "deleted", "tree_id": tree_id})

    @app.get("/public/<path:filename>")
    def public_asset(filename: str):
        ensure_session()
        requested = Path(unquote(filename))
        if requested.is_absolute() or ".." in requested.parts:
            raise ValidationError("资源路径不合法")
        return send_from_directory(APP_ROOT / "public", filename)

    @app.get("/api/database/tree-runs/<tree_id>/newick")
    def download_tree_newick(tree_id: str):
        ensure_session()
        result, _run_dir = load_tree_result(tree_id)
        return Response(
            str(result.get("newick") or "") + "\n",
            mimetype="text/plain; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{tree_id}.treefile"'},
        )

    @app.get("/api/database/tree-runs/<tree_id>/metadata")
    def download_tree_metadata(tree_id: str):
        ensure_session()
        _result, run_dir = load_tree_result(tree_id)
        metadata_path = run_dir / "grapetree_metadata.tsv"
        if not metadata_path.is_file():
            raise KeyError("tree metadata not found")
        return Response(
            metadata_path.read_text(encoding="utf-8", errors="replace"),
            mimetype="text/tab-separated-values; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{tree_id}.metadata.tsv"'},
        )

    @app.get("/api/database/tree-runs/<tree_id>/grapetree-metadata")
    def download_tree_grapetree_metadata(tree_id: str):
        ensure_session()
        result, _run_dir = load_tree_result(tree_id)
        rows = result.get("metadata") if isinstance(result.get("metadata"), list) else []
        headers = ["ID", "sample", "genome_id", "mlst_st", "serotype", "source", "collection_date", "metadata_status", "owner"]
        lines = ["\t".join(headers)]
        for row in rows:
            if not isinstance(row, dict):
                continue
            values = [
                row.get("tree_id") or row.get("sample") or "",
                row.get("sample") or "",
                row.get("genome_id") or "",
                row.get("mlst_st") or "",
                row.get("serotype") or "",
                row.get("source") or "",
                row.get("collection_date") or "",
                row.get("metadata_status") or "",
                row.get("owner") or "",
            ]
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
        return jsonify(overview)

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

    def copy_tree_job(job_id: str) -> dict[str, Any]:
        with tree_jobs_lock:
            if job_id not in tree_jobs:
                raise KeyError(f"建树任务不存在: {job_id}")
            job = dict(tree_jobs[job_id])
            job["sample_keys"] = list(tree_jobs[job_id].get("sample_keys") or [])
            job["parameters"] = dict(tree_jobs[job_id].get("parameters") or {})
            job["result"] = dict(tree_jobs[job_id].get("result") or {}) if tree_jobs[job_id].get("result") else None
            if job["result"]:
                job["result"] = decorate_tree_result(job["result"])
            return job

    def update_tree_job(job_id: str, **updates: Any) -> None:
        with tree_jobs_lock:
            if job_id not in tree_jobs:
                return
            tree_jobs[job_id].update(updates)
            tree_jobs[job_id]["updated_at"] = utc_now_iso()

    def decorate_tree_result(result: dict[str, Any]) -> dict[str, Any]:
        result = dict(result)
        result["grapetree_url"] = url_for("grapetree_tree_view", tree_id=result["tree_id"])
        result["newick_url"] = url_for("download_tree_newick", tree_id=result["tree_id"])
        result["metadata_url"] = url_for("download_tree_metadata", tree_id=result["tree_id"])
        return result

    def run_tree_job(job_id: str, sample_keys: list[str], acl: dict[str, str], parameters: dict[str, Any]) -> None:
        tree_method = str(parameters.get("tree_method") or "ml")
        method_label = "最小生成树" if tree_method == "mst" else "最大似然树"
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
                progress_callback=report_tree_progress,
            )
            update_tree_job(
                job_id,
                status="completed",
                stage="completed",
                progress=100,
                message=f"{method_label}已生成，纳入 {result.get('sample_count') or 0} 个样本",
                result=result,
                completed_at=utc_now_iso(),
            )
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


def normalized_scope(raw_scope: object) -> str:
    requested = str(raw_scope or "").strip()
    if session.get("role") == "admin" and requested in {"main", "personal"}:
        return requested
    return "personal"


def app_role(raw_role: object) -> str:
    return "admin" if str(raw_role or "").strip() == "admin" else "user"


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


def build_sample_analysis_result(record: dict[str, Any], project_root: Path) -> dict[str, Any]:
    sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
    run_dir = find_latest_analysis_run(project_root, sample_name)
    sample_dir = find_latest_sample_analysis_dir(run_dir, sample_name) if run_dir else None
    if not run_dir or not sample_dir:
        return {
            "status": "missing",
            "sample": sample_analysis_record_summary(record),
            "message": "未找到 fasta-only 分析结果目录。",
        }

    fasta_rows = read_delimited_rows(sample_dir / f"{sample_name}.fasum.tsv")
    fasta = fasta_rows[0] if fasta_rows else {}
    mlst = parse_mlst_csv(sample_dir / f"{sample_name}_mlst.csv")
    mlst_stat_rows = parse_mlst_stat(sample_dir / f"{sample_name}.mlst_Stat.txt")
    merge_mlst_stat(mlst, mlst_stat_rows)
    serotype_rows = read_delimited_rows(sample_dir / f"{sample_name}_serotype_result.tsv")
    serotype = serotype_rows[0] if serotype_rows else {}
    serotype_summary = build_serotype_summary(serotype, record)
    amr_rows = read_delimited_rows(sample_dir / f"{sample_name}.neisseria_amr_calls.csv")
    card_rows = read_delimited_rows(sample_dir / f"{sample_name}.card.tsv")
    vfdb_rows = read_delimited_rows(sample_dir / f"{sample_name}.vfdb.tsv")
    mge_rows = read_delimited_rows(sample_dir / f"{sample_name}.mge_risk_summary.tsv")
    assembly_rows = read_delimited_rows(sample_dir / "Assem_info.tsv")
    checkm_rows = read_delimited_rows(sample_dir / f"{sample_name}.checkm.tsv")
    pubmlst_rows = normalize_locus_evidence_rows(read_delimited_rows(sample_dir / f"{sample_name}.pubmlst_allele_best.tsv"), "PubMLST allele")
    mlst_evidence_summary = build_mlst_evidence_summary(mlst.get("loci") or [])

    amr_called = [row for row in amr_rows if str(row.get("status") or "").lower() == "called"]
    mge_by_type = count_field(mge_rows, "gene_type")
    mge_by_risk = count_field(mge_rows, "risk_level")
    files = [
        ("FASTA 摘要", sample_dir / f"{sample_name}.fasum.tsv"),
        ("MLST", sample_dir / f"{sample_name}_mlst.csv"),
        ("MLST 证据", sample_dir / f"{sample_name}.mlst_Stat.txt"),
        ("血清型", sample_dir / f"{sample_name}_serotype_result.tsv"),
        ("CARD", sample_dir / f"{sample_name}.card.tsv"),
        ("VFDB", sample_dir / f"{sample_name}.vfdb.tsv"),
        ("PubMLST allele", sample_dir / f"{sample_name}.pubmlst_allele_best.tsv"),
        ("AMR 突变", sample_dir / f"{sample_name}.neisseria_amr_calls.csv"),
        ("组装摘要", sample_dir / "Assem_info.tsv"),
        ("CheckM", sample_dir / f"{sample_name}.checkm.tsv"),
        ("MGE 风险", sample_dir / f"{sample_name}.mge_risk_summary.tsv"),
        ("分析日志", run_dir / "sample_database_analysis.log"),
    ]
    return {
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
            "serogroup": serotype_summary["serogroup_display"],
            "card_count": len(card_rows),
            "vfdb_count": len(vfdb_rows),
            "amr_mutation_count": len(amr_called),
            "mge_risk_count": len(mge_rows),
        },
        "fasta": fasta,
        "typing": {
            "mlst": mlst,
            "serotype": serotype,
            "serotype_summary": serotype_summary,
            "mlst_stat": mlst_stat_rows,
            "pubmlst_alleles": pubmlst_rows,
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


def sample_analysis_record_summary(record: dict[str, Any]) -> dict[str, Any]:
    return {
        "sample_key": record.get("sample_key"),
        "sample_name": record.get("sample_name"),
        "genome_id": record.get("genome_id"),
        "species_name": record.get("species_name") or record.get("mlst_species_name"),
        "sample_source": record.get("sample_source"),
        "collection_date": record.get("collection_date"),
    }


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


def find_latest_analysis_run(project_root: Path, sample_name: str) -> Path | None:
    sample_root = project_root / "analysis_runs" / sample_name
    if not sample_root.is_dir():
        return None
    candidates = [
        path for path in sample_root.iterdir()
        if path.is_dir() and (path / "fastq_analysis").is_dir()
    ]
    if not candidates:
        return None
    candidates.sort(key=lambda path: path.stat().st_mtime, reverse=True)
    return candidates[0]


def find_latest_sample_analysis_dir(run_dir: Path, sample_name: str) -> Path | None:
    direct = run_dir / "fastq_analysis" / sample_name
    if direct.is_dir():
        return direct
    candidates = [path for path in (run_dir / "fastq_analysis").iterdir() if path.is_dir()]
    if not candidates:
        return None
    candidates.sort(key=lambda path: path.stat().st_mtime, reverse=True)
    return candidates[0]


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
    gff_path = find_sample_gff(project_root, sample_name)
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
        if gene.get("sequence") and not is_generic_gene_product(str(gene.get("product") or ""))
    ]


def run_gene_neighborhood_blast_pair(
    upper_row: dict[str, Any],
    lower_row: dict[str, Any],
    query_genes: list[dict[str, Any]],
    subject_genes: list[dict[str, Any]],
    identity_threshold: float,
) -> list[dict[str, Any]]:
    blastn = shutil.which("blastn") or "/opt/homebrew/Caskroom/mambaforge/base/envs/nm_fasta_pipeline/bin/blastn"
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
                "-max_target_seqs", "5",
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
            if gene_product_key(query_gene) != gene_product_key(subject_gene):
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
    subjects_by_product: dict[str, list[dict[str, Any]]] = {}
    for gene in subject_genes:
        subjects_by_product.setdefault(gene_product_key(gene), []).append(gene)
    for query_gene in query_genes:
        for subject_gene in subjects_by_product.get(gene_product_key(query_gene), []):
            identity = simple_sequence_identity(str(query_gene.get("sequence") or ""), str(subject_gene.get("sequence") or ""))
            if identity >= identity_threshold:
                links.append(make_gene_neighborhood_blast_link(upper_row, lower_row, query_gene, subject_gene, identity, 1.0, "local_identity"))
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


def collect_neighborhood_gene_options(records: list[dict[str, Any]], project_root: Path) -> list[dict[str, Any]]:
    counts: dict[str, dict[str, Any]] = {}
    product_counts: dict[str, dict[str, Any]] = {}
    for record in records:
        sample_name = str(record.get("sample_name") or record.get("sample_key") or "").strip()
        gff_path = find_sample_gff(project_root, sample_name)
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


def find_sample_gff(project_root: Path, sample_name: str) -> Path | None:
    sample_root = project_root / "analysis_runs" / sample_name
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


def parse_upload_table(filename: str, content: bytes) -> list[dict[str, str]]:
    suffix = Path(filename).suffix.lower()
    if suffix not in {".csv", ".tsv", ".txt"}:
        raise ValidationError("独立版批量导入只接受 CSV / TSV / TXT")
    text = content.decode("utf-8-sig")
    delimiter = "\t" if suffix in {".tsv", ".txt"} or "\t" in text.splitlines()[0] else ","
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


app = create_app()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5070"))
    app.run(host="127.0.0.1", port=port, debug=True)
